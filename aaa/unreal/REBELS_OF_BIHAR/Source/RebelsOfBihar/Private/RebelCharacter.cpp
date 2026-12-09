#include "RebelCharacter.h"
#include "Camera/CameraComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/PlayerController.h"
#include "Engine/World.h"
#include "TimerManager.h"
#include "RebelBotCharacter.h"
#include "EngineUtils.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "RebelPickup.h"
#include "Kismet/GameplayStatics.h"
#include "GameFramework/GameUserSettings.h"
#include "RebelMobileSettingsSaveGame.h"

ARebelCharacter::ARebelCharacter()
{
    PrimaryActorTick.bCanEverTick = true;
    bUseControllerRotationYaw = false;
    GetCharacterMovement()->bOrientRotationToMovement = true;
    GetCharacterMovement()->RotationRate = FRotator(0.0f, 540.0f, 0.0f);
    GetCharacterMovement()->MaxWalkSpeed = HipWalkSpeed;
    GetCharacterMovement()->JumpZVelocity = 460.0f;
    GetCharacterMovement()->AirControl = 0.28f;
    GetCharacterMovement()->MaxWalkSpeedCrouched = 220.0f;
    CameraBoom = CreateDefaultSubobject<USpringArmComponent>(TEXT("CameraBoom"));
    CameraBoom->SetupAttachment(RootComponent);
    CameraBoom->TargetArmLength = 360.0f;
    CameraBoom->bUsePawnControlRotation = true;
    CameraBoom->SocketOffset = FVector(0.0f, 65.0f, 65.0f);
    FollowCamera = CreateDefaultSubobject<UCameraComponent>(TEXT("FollowCamera"));
    FollowCamera->SetupAttachment(CameraBoom, USpringArmComponent::SocketName);
    FollowCamera->FieldOfView = HipCameraFOV;
    ParachuteCanopy = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("ParachuteCanopy"));
    ParachuteCanopy->SetupAttachment(RootComponent);
    ParachuteCanopy->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere.Sphere")));
    ParachuteCanopy->SetRelativeLocation(FVector(0,0,205));
    ParachuteCanopy->SetRelativeScale3D(FVector(2.8f,2.8f,0.18f));
    ParachuteCanopy->SetCollisionEnabled(ECollisionEnabled::NoCollision);
    ParachuteCanopy->SetVisibility(false);
    MobileHudButtonPositions.SetNum(13);
    MobileHudButtonPositions[0]=FVector2D(0.88f,0.64f); MobileHudButtonPositions[1]=FVector2D(0.73f,0.72f); MobileHudButtonPositions[2]=FVector2D(0.91f,0.81f);
    MobileHudButtonPositions[3]=FVector2D(0.77f,0.88f); MobileHudButtonPositions[4]=FVector2D(0.91f,0.93f); MobileHudButtonPositions[5]=FVector2D(0.61f,0.88f);
    MobileHudButtonPositions[6]=FVector2D(0.61f,0.73f); MobileHudButtonPositions[7]=FVector2D(0.90f,0.45f); MobileHudButtonPositions[8]=FVector2D(0.40f,0.68f);
    MobileHudButtonPositions[9]=FVector2D(0.18f,0.79f); MobileHudButtonPositions[10]=FVector2D(0.48f,0.83f);
    MobileHudButtonPositions[11]=FVector2D(0.48f,0.72f); MobileHudButtonPositions[12]=FVector2D(0.48f,0.94f);
    MobileHudButtonScales.Init(1.0f,13);
    MobileHudButtonOpacities.Init(0.70f,13);
}
void ARebelCharacter::BeginPlay()
{
    Super::BeginPlay();
    Health = MaxHealth;
    LoadMobileSettings();
    ApplyWeaponSlot();
    OriginalGravityScale = GetCharacterMovement()->GravityScale;
    if (APlayerController* PC = Cast<APlayerController>(Controller)) PC->SetMotionControlsEnabled(true);
    GetWorldTimerManager().SetTimer(DropStartTimer, this, &ARebelCharacter::StartParachuteDrop, 1.5f, false);
}
void ARebelCharacter::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    ProcessMobileTouch(DeltaSeconds);
    if (!GetCharacterMovement()->IsFalling())
    {
        if (bParachuteDeployed) EndParachute();
        bDropStarted = false;
    }
    else if (bDropStarted && !bParachuteDeployed && GetVelocity().Z < -950.0f)
    {
        ToggleParachute();
    }
    if (bParachuteDeployed && GetVelocity().Z < -520.0f)
        GetCharacterMovement()->Velocity.Z = -520.0f;
}
void ARebelCharacter::SetupPlayerInputComponent(UInputComponent* Input)
{
    Super::SetupPlayerInputComponent(Input);
    check(Input);
    Input->BindAxis("MoveForward", this, &ARebelCharacter::MoveForward);
    Input->BindAxis("MoveRight", this, &ARebelCharacter::MoveRight);
    Input->BindAxis("Turn", this, &ARebelCharacter::Turn);
    Input->BindAxis("LookUp", this, &ARebelCharacter::LookUp);
    Input->BindAction("Jump", IE_Pressed, this, &ARebelCharacter::StartJump);
    Input->BindAction("Jump", IE_Released, this, &ARebelCharacter::StopJump);
    Input->BindAction("Fire", IE_Pressed, this, &ARebelCharacter::FireWeapon);
    Input->BindAction("Reload", IE_Pressed, this, &ARebelCharacter::ReloadWeapon);
    Input->BindAction("SwitchWeapon", IE_Pressed, this, &ARebelCharacter::SwitchWeapon);
    Input->BindAction("Sprint", IE_Pressed, this, &ARebelCharacter::StartSprint);
    Input->BindAction("Sprint", IE_Released, this, &ARebelCharacter::StopSprint);
    Input->BindAction("Crouch", IE_Pressed, this, &ARebelCharacter::ToggleCrouch);
    Input->BindAction("Aim", IE_Pressed, this, &ARebelCharacter::StartAim);
    Input->BindAction("Aim", IE_Released, this, &ARebelCharacter::StopAim);
    Input->BindAction("Interact", IE_Pressed, this, &ARebelCharacter::TryInteract);
    Input->BindAction("Parachute", IE_Pressed, this, &ARebelCharacter::ToggleParachute);
}
int32 ARebelCharacter::GetMobileTouchRole(const FVector2D& P, float W, float H) const
{
    const float Unit = FMath::Min(W,H);
    const auto Near = [this,&P,W,H,Unit](float X,float Y,float RadiusScale)
    {
        return FVector2D::Distance(P,FVector2D(W*X,H*Y)) <= Unit*RadiusScale*MobileHudScale;
    };
    if (bMobileHudEditMode) {
        if (Near(0.95f,0.08f,0.045f)) return 15;
        for (int32 I=0; I<MobileHudButtonPositions.Num(); ++I) if (Near(MobileHudButtonPositions[I].X,MobileHudButtonPositions[I].Y,(I==9?0.12f:0.065f)*GetMobileHudButtonScale(I))) return 30+I;
        return 0;
    }
    if (bSettingsMenuOpen) {
        if (Near(0.40f,0.90f,0.055f)) return 23;
        if (Near(0.62f,0.90f,0.055f)) return 22;
        if (Near(0.50f,0.34f,0.055f)) return 16;
        if (Near(0.50f,0.46f,0.055f)) return 17;
        if (Near(0.50f,0.58f,0.055f)) return 18;
        if (Near(0.50f,0.70f,0.055f)) return 19;
        if (Near(0.50f,0.82f,0.055f)) return 20;
        return 0;
    }
    if (Near(0.95f,0.08f,0.045f)) return 15;
    for (int32 I=0; I<9; ++I)
        if (Near(MobileHudButtonPositions[I].X,MobileHudButtonPositions[I].Y,(I==0?0.060f:0.045f)*GetMobileHudButtonScale(I))) return 3+I;
    if (Near(MobileHudButtonPositions[10].X,MobileHudButtonPositions[10].Y,0.045f*GetMobileHudButtonScale(10))) return 13;
    if (Near(MobileHudButtonPositions[11].X,MobileHudButtonPositions[11].Y,0.045f*GetMobileHudButtonScale(11))) return 14;
    if (Near(MobileHudButtonPositions[12].X,MobileHudButtonPositions[12].Y,0.045f*GetMobileHudButtonScale(12))) return 12;
    if (Near(0.48f,0.65f,0.045f)) return 21; // HUD scale
    if (Near(0.48f,0.94f,0.045f)) return 12; // Gyro toggle
    if (Near(0.48f,0.83f,0.045f)) return 13; // Sensitivity cycle
    if (Near(0.48f,0.72f,0.045f)) return 14; // Graphics preset
    if (Near(MobileHudButtonPositions[9].X,MobileHudButtonPositions[9].Y,0.15f*GetMobileHudButtonScale(9))) return 1; // Left movement stick
    if (MobileHudLayoutProfile == 1 ? P.X < W * 0.57f : P.X > W * 0.43f) return 2; // Free camera look side follows handedness
    return 0;
}
void ARebelCharacter::ProcessMobileTouch(float DeltaSeconds)
{
    APlayerController* PC = Cast<APlayerController>(Controller);
    if (!PC || !PC->IsLocalController()) return;
#if PLATFORM_ANDROID
    PC->SetMotionControlsEnabled(true);
    if (!bSettingsMenuOpen && !bMobileHudEditMode && bGyroAimEnabled && (!bGyroOnlyWhileAiming || bIsAiming))
    {
        FVector Tilt=FVector::ZeroVector, RotationRate=FVector::ZeroVector;
        FVector Gravity=FVector::ZeroVector, Acceleration=FVector::ZeroVector;
        PC->GetInputMotionState(Tilt,RotationRate,Gravity,Acceleration);
        const float YawRate = FMath::Abs(RotationRate.Z) < GyroDeadZone ? 0.0f : RotationRate.Z;
        const float PitchRate = FMath::Abs(RotationRate.X) < GyroDeadZone ? 0.0f : RotationRate.X;
        constexpr float RadiansToDegrees = 57.2957795f;
        AddControllerYawInput(YawRate * RadiansToDegrees * GyroSensitivity * DeltaSeconds);
        AddControllerPitchInput(-PitchRate * RadiansToDegrees * GyroSensitivity * DeltaSeconds);
    }
#endif
    int32 ViewX = 0, ViewY = 0;
    PC->GetViewportSize(ViewX, ViewY);
    if (ViewX <= 0 || ViewY <= 0) return;
    for (int32 I=0; I<5; ++I)
    {
        float TX=0.0f, TY=0.0f; bool bPressed=false;
        PC->GetInputTouchState(static_cast<ETouchIndex::Type>(I), TX, TY, bPressed);
        if (bPressed && !bTouchWasDown[I])
        {
            TouchStart[I] = FVector2D(TX,TY);
            TouchLast[I] = TouchStart[I];
            TouchRole[I] = GetMobileTouchRole(TouchStart[I], (float)ViewX, (float)ViewY);
            if (TouchRole[I] == 1) { TouchStart[I] = FVector2D(ViewX*MobileHudButtonPositions[9].X,ViewY*MobileHudButtonPositions[9].Y); bMobileStickActive = true; }
            if (TouchRole[I] >= 30) { ActiveHudDragIndex = TouchRole[I]-30; TouchHoldSeconds[I] = 0.0f; }
            else if (TouchRole[I] == 15 || TouchRole[I] == 16) ToggleSettingsMenu();
                        else if (TouchRole[I] == 17) CycleMobileGraphicsPreset();
                        else if (TouchRole[I] == 18) ToggleGyroAim();
                        else if (TouchRole[I] == 19) CycleTouchSensitivity();
                        else if (TouchRole[I] == 20) CycleJoystickDeadZone();
            else if (TouchRole[I] == 21) CycleMobileHudScale();
            else if (TouchRole[I] == 22) ToggleMobileHudEditMode();
            else if (TouchRole[I] == 23) CycleMobileHudLayoutProfile();
                        else if (TouchRole[I] == 4) StartAim();
            else if (TouchRole[I] == 5) StartJump();
            else if (TouchRole[I] == 6) ToggleCrouch();
            else if (TouchRole[I] == 7) ReloadWeapon();
            else if (TouchRole[I] == 8) SwitchWeapon();
            else if (TouchRole[I] == 9) TryInteract();
            else if (TouchRole[I] == 10) ToggleParachute();
            else if (TouchRole[I] == 11) StartSprint();
            else if (TouchRole[I] == 12) ToggleGyroAim();
            else if (TouchRole[I] == 13) CycleTouchSensitivity();
            else if (TouchRole[I] == 14) CycleMobileGraphicsPreset();
        }
        if (bPressed)
        {
            const FVector2D Current(TX,TY);
            if (TouchRole[I] >= 30 && ActiveHudDragIndex == TouchRole[I]-30)
            {
                TouchHoldSeconds[I] += DeltaSeconds;
                SetMobileHudButtonPosition(ActiveHudDragIndex,FVector2D(Current.X/(float)ViewX,Current.Y/(float)ViewY));
            }
            else if (TouchRole[I] == 1)
            {
                const FVector2D D = Current - TouchStart[I];
                const float Radius = FMath::Max(45.0f, FMath::Min(ViewX,ViewY) * 0.105f * MobileHudScale * GetMobileHudButtonScale(9));
                FVector2D Axis = D / Radius;
                if (Axis.Size() > 1.0f) Axis.Normalize();
                const float DeadZone = JoystickDeadZone;
                MobileStickAxis = Axis;
                MoveForward(FMath::Abs(Axis.Y) < DeadZone ? 0.0f : -Axis.Y);
                MoveRight(FMath::Abs(Axis.X) < DeadZone ? 0.0f : Axis.X);
            }
            else if (TouchRole[I] == 2)
            {
                const FVector2D Delta = Current - TouchLast[I];
                AddControllerYawInput(Delta.X * TouchLookSensitivity);
                AddControllerPitchInput(-Delta.Y * TouchLookSensitivity);
            }
            else if (TouchRole[I] == 3) FireWeapon();
            else if (TouchRole[I] == 4) { /* hold-to-aim */ }
            TouchLast[I] = Current;
        }
        else if (bTouchWasDown[I])
        {
            if (TouchRole[I] >= 30) { const int32 EditedIndex=TouchRole[I]-30; if (FVector2D::Distance(TouchStart[I],TouchLast[I]) < 18.0f) { if (TouchHoldSeconds[I] >= 0.55f) CycleMobileHudButtonOpacity(EditedIndex); else CycleMobileHudButtonScale(EditedIndex); } ActiveHudDragIndex = INDEX_NONE; SaveMobileSettings(); }
            else if (TouchRole[I] == 1) { MoveForward(0.0f); MoveRight(0.0f); MobileStickAxis = FVector2D::ZeroVector; bMobileStickActive = false; }
            else if (TouchRole[I] == 4) StopAim();
            else if (TouchRole[I] == 5) StopJump();
            else if (TouchRole[I] == 11) StopSprint();
            TouchRole[I] = 0;
        }
        bTouchWasDown[I] = bPressed;
    }
}
void ARebelCharacter::ToggleSettingsMenu()
{
    if (bMobileHudEditMode) { bMobileHudEditMode = false; ActiveHudDragIndex = INDEX_NONE; return; }
    bSettingsMenuOpen = !bSettingsMenuOpen;
    if (bSettingsMenuOpen) { StopSprint(); StopAim(); MoveForward(0.0f); MoveRight(0.0f); MobileStickAxis = FVector2D::ZeroVector; bMobileStickActive = false; }
    if (APlayerController* PC = Cast<APlayerController>(Controller)) { PC->SetIgnoreMoveInput(bSettingsMenuOpen); PC->SetIgnoreLookInput(bSettingsMenuOpen); }
}
FVector2D ARebelCharacter::GetMobileHudButtonPosition(int32 Index) const
{
    return MobileHudButtonPositions.IsValidIndex(Index) ? MobileHudButtonPositions[Index] : FVector2D(0.5f,0.5f);
}
void ARebelCharacter::SetMobileHudButtonPosition(int32 Index,const FVector2D& Position)
{
    if (!MobileHudButtonPositions.IsValidIndex(Index)) return;
    MobileHudButtonPositions[Index] = FVector2D(FMath::Clamp(Position.X,0.04f,0.96f),FMath::Clamp(Position.Y,0.08f,0.92f));
}
float ARebelCharacter::GetMobileHudButtonScale(int32 Index) const
{
    return MobileHudButtonScales.IsValidIndex(Index) ? MobileHudButtonScales[Index] : 1.0f;
}
float ARebelCharacter::GetMobileHudButtonOpacity(int32 Index) const
{
    return MobileHudButtonOpacities.IsValidIndex(Index) ? MobileHudButtonOpacities[Index] : 0.70f;
}
void ARebelCharacter::CycleMobileHudButtonScale(int32 Index)
{
    if (!MobileHudButtonScales.IsValidIndex(Index)) return;
    const float Current=MobileHudButtonScales[Index];
    MobileHudButtonScales[Index]=Current<0.90f?1.0f:Current<1.10f?1.20f:0.80f;
}
void ARebelCharacter::CycleMobileHudButtonOpacity(int32 Index)
{
    if (!MobileHudButtonOpacities.IsValidIndex(Index)) return;
    const float Current=MobileHudButtonOpacities[Index];
    MobileHudButtonOpacities[Index]=Current<0.60f?0.70f:Current<0.85f?1.0f:0.45f;
}
void ARebelCharacter::ToggleMobileHudEditMode()
{
    bSettingsMenuOpen = false;
    bMobileHudEditMode = !bMobileHudEditMode;
    ActiveHudDragIndex = INDEX_NONE;
    if (APlayerController* PC = Cast<APlayerController>(Controller)) { PC->SetIgnoreMoveInput(false); PC->SetIgnoreLookInput(false); }
}
void ARebelCharacter::CycleMobileHudLayoutProfile()
{
    MobileHudLayoutProfile = (MobileHudLayoutProfile + 1) % 3;
    static const FVector2D DefaultLayout[13] = { FVector2D(0.88f,0.64f),FVector2D(0.73f,0.72f),FVector2D(0.91f,0.81f),FVector2D(0.77f,0.88f),FVector2D(0.91f,0.93f),FVector2D(0.61f,0.88f),FVector2D(0.61f,0.73f),FVector2D(0.90f,0.45f),FVector2D(0.40f,0.68f),FVector2D(0.18f,0.79f),FVector2D(0.48f,0.83f),FVector2D(0.48f,0.72f),FVector2D(0.48f,0.94f) };
    static const FVector2D LeftHandedLayout[13] = { FVector2D(0.15f,0.64f),FVector2D(0.28f,0.72f),FVector2D(0.10f,0.81f),FVector2D(0.25f,0.88f),FVector2D(0.10f,0.93f),FVector2D(0.42f,0.88f),FVector2D(0.42f,0.73f),FVector2D(0.12f,0.45f),FVector2D(0.60f,0.68f),FVector2D(0.82f,0.79f),FVector2D(0.52f,0.83f),FVector2D(0.52f,0.72f),FVector2D(0.52f,0.94f) };
    const FVector2D* Layout = MobileHudLayoutProfile == 1 ? LeftHandedLayout : DefaultLayout;
    for (int32 I=0; I<13; ++I) { MobileHudButtonPositions[I] = Layout[I]; MobileHudButtonScales[I] = MobileHudLayoutProfile == 2 ? 0.80f : 1.0f; }
    SaveMobileSettings();
}
void ARebelCharacter::CycleMobileHudScale()
{
    if (MobileHudScale < 0.90f) MobileHudScale = 1.0f;
    else if (MobileHudScale < 1.10f) MobileHudScale = 1.20f;
    else MobileHudScale = 0.80f;
    SaveMobileSettings();
}
void ARebelCharacter::CycleJoystickDeadZone()
{
    static const float Values[5] = {0.08f,0.12f,0.16f,0.20f,0.24f};
    int32 Index = 0;
    for (int32 I=0; I<5; ++I) if (FMath::IsNearlyEqual(JoystickDeadZone,Values[I],0.005f)) Index = I;
    JoystickDeadZone = Values[(Index+1)%5];
    SaveMobileSettings();
}
void ARebelCharacter::ToggleGyroAim()
{
    bGyroAimEnabled = !bGyroAimEnabled;
    if (APlayerController* PC = Cast<APlayerController>(Controller))
        PC->SetMotionControlsEnabled(bGyroAimEnabled);
    SaveMobileSettings();
}
void ARebelCharacter::CycleTouchSensitivity()
{
    static const float Presets[] = {0.045f,0.060f,0.075f,0.095f,0.120f};
    TouchSensitivityPreset = (TouchSensitivityPreset + 1) % 5;

    TouchLookSensitivity = Presets[TouchSensitivityPreset];
    SaveMobileSettings();
}
void ARebelCharacter::CycleMobileGraphicsPreset()
{
    MobileGraphicsPreset = (MobileGraphicsPreset + 1) % 3;
    if (UGameUserSettings* Settings = UGameUserSettings::GetGameUserSettings())
    {
        Settings->SetOverallScalabilityLevel(MobileGraphicsPreset);
        Settings->ApplySettings(false);
        Settings->SaveSettings();
    }
    SaveMobileSettings();
}
void ARebelCharacter::LoadMobileSettings()
{
    if (USaveGame* Base = UGameplayStatics::LoadGameFromSlot(TEXT("RebelMobileSettings"), 0))
    {
        if (URebelMobileSettingsSaveGame* Saved = Cast<URebelMobileSettingsSaveGame>(Base))
        {
            bGyroAimEnabled = Saved->bGyroEnabled;
            bGyroOnlyWhileAiming = Saved->bGyroOnlyWhileAiming;
            GyroSensitivity = Saved->GyroSensitivity;
            GyroDeadZone = Saved->GyroDeadZone;
            TouchLookSensitivity = Saved->TouchLookSensitivity;
            JoystickDeadZone = Saved->JoystickDeadZone;
            TouchSensitivityPreset = FMath::Clamp(Saved->TouchSensitivityPreset,0,4);
            MobileGraphicsPreset = FMath::Clamp(Saved->GraphicsPreset,0,2);
            MobileHudScale = FMath::Clamp(Saved->HudScale,0.80f,1.20f);
            MobileHudLayoutProfile = FMath::Clamp(Saved->HudLayoutProfile,0,2);
            if (Saved->HudButtonPositions.Num() == 13) MobileHudButtonPositions = Saved->HudButtonPositions;
            else if (Saved->HudButtonPositions.Num() == 10) for (int32 I=0; I<10; ++I) MobileHudButtonPositions[I] = Saved->HudButtonPositions[I];
            if (Saved->HudButtonScales.Num() == 13) MobileHudButtonScales = Saved->HudButtonScales;
            else if (Saved->HudButtonScales.Num() == 10) for (int32 I=0; I<10; ++I) MobileHudButtonScales[I] = Saved->HudButtonScales[I];
            if (Saved->HudButtonOpacities.Num() == 13) MobileHudButtonOpacities = Saved->HudButtonOpacities;
            else if (Saved->HudButtonOpacities.Num() == 10) for (int32 I=0; I<10; ++I) MobileHudButtonOpacities[I] = Saved->HudButtonOpacities[I];
        }
    }
    if (UGameUserSettings* Settings = UGameUserSettings::GetGameUserSettings())
    {
        Settings->SetOverallScalabilityLevel(MobileGraphicsPreset);
        Settings->ApplySettings(false);
    }
}
void ARebelCharacter::SaveMobileSettings()
{
    URebelMobileSettingsSaveGame* Saved = Cast<URebelMobileSettingsSaveGame>(UGameplayStatics::CreateSaveGameObject(URebelMobileSettingsSaveGame::StaticClass()));
    if (!Saved) return;
    Saved->bGyroEnabled = bGyroAimEnabled;
    Saved->bGyroOnlyWhileAiming = bGyroOnlyWhileAiming;
    Saved->GyroSensitivity = GyroSensitivity;
    Saved->GyroDeadZone = GyroDeadZone;
    Saved->TouchLookSensitivity = TouchLookSensitivity;
    Saved->JoystickDeadZone = JoystickDeadZone;
    Saved->TouchSensitivityPreset = TouchSensitivityPreset;
    Saved->GraphicsPreset = MobileGraphicsPreset;
    Saved->HudScale = MobileHudScale;
    Saved->HudLayoutProfile = MobileHudLayoutProfile;
    Saved->HudButtonPositions = MobileHudButtonPositions;
    Saved->HudButtonScales = MobileHudButtonScales;
    Saved->HudButtonOpacities = MobileHudButtonOpacities;
    UGameplayStatics::SaveGameToSlot(Saved,TEXT("RebelMobileSettings"),0);
}
void ARebelCharacter::TryInteract()
{
    if (bSettingsMenuOpen) return;
    if (Health <= 0.0f || GetWorldTimerManager().IsTimerActive(AllyReviveTimer)) return;
    ARebelBotCharacter* NearestDownedAlly = nullptr;
    float BestAllyDistance = 280.0f;
    for (TActorIterator<ARebelBotCharacter> It(GetWorld()); It; ++It)
    {
        ARebelBotCharacter* Ally = *It;
        if (!Ally || Ally->GetTeamId() != 0 || !Ally->IsKnockedDown()) continue;
        const float D = FVector::Dist(GetActorLocation(), Ally->GetActorLocation());
        if (D < BestAllyDistance) { BestAllyDistance = D; NearestDownedAlly = Ally; }
    }
    if (NearestDownedAlly) { TryReviveAlly(); return; }
    ARebelPickup* NearestPickup = nullptr;
    float BestPickupDistance = 260.0f;
    for (TActorIterator<ARebelPickup> It(GetWorld()); It; ++It)
    {
        const float D = FVector::Dist(GetActorLocation(), It->GetActorLocation());
        if (D < BestPickupDistance) { BestPickupDistance = D; NearestPickup = *It; }
    }
    if (NearestPickup) NearestPickup->Interact(this);
}
void ARebelCharacter::EquipPickupWeapon(bool bPrimaryWeapon)
{
    if (bIsReloading) return;
    if (ActiveWeaponSlot == 0) PrimaryMagazineAmmo = MagazineAmmo;
    else SecondaryMagazineAmmo = MagazineAmmo;
    ActiveWeaponSlot = bPrimaryWeapon ? 0 : 1;
    if (bPrimaryWeapon) { PrimaryMagazineAmmo = 30; RifleReserveAmmo = FMath::Max(RifleReserveAmmo, 60); }
    else { SecondaryMagazineAmmo = 7; SecondaryReserveAmmo = FMath::Max(SecondaryReserveAmmo, 21); }
    ApplyWeaponSlot();
}
void ARebelCharacter::StartParachuteDrop()
{
    if (Health <= 0.0f || !GetCharacterMovement()->IsFalling()) return;
    bDropStarted = true;
}
void ARebelCharacter::ToggleParachute()
{
    if (Health <= 0.0f || !GetCharacterMovement()->IsFalling()) return;
    if (bParachuteDeployed) { EndParachute(); return; }
    bParachuteDeployed = true;
    GetCharacterMovement()->GravityScale = OriginalGravityScale * 0.28f;
    GetCharacterMovement()->AirControl = 0.85f;
    GetCharacterMovement()->Velocity.Z = FMath::Max(GetVelocity().Z, -360.0f);
    if (ParachuteCanopy) ParachuteCanopy->SetVisibility(true);
}
void ARebelCharacter::EndParachute()
{
    bParachuteDeployed = false;
    GetCharacterMovement()->GravityScale = OriginalGravityScale;
    GetCharacterMovement()->AirControl = 0.28f;
    if (ParachuteCanopy) ParachuteCanopy->SetVisibility(false);
}
void ARebelCharacter::TryReviveAlly()
{
    if (Health <= 0.0f || GetWorldTimerManager().IsTimerActive(AllyReviveTimer)) return;
    ARebelBotCharacter* NearestDownedAlly = nullptr;
    float BestDistance = 280.0f;
    for (TActorIterator<ARebelBotCharacter> It(GetWorld()); It; ++It)
    {
        ARebelBotCharacter* Ally = *It;
        if (!Ally || Ally->GetTeamId() != 0 || !Ally->IsKnockedDown()) continue;
        const float Distance = FVector::Dist(GetActorLocation(), Ally->GetActorLocation());
        if (Distance < BestDistance) { BestDistance = Distance; NearestDownedAlly = Ally; }
    }
    if (!NearestDownedAlly) return;
    ReviveTarget = NearestDownedAlly;
    GetCharacterMovement()->MaxWalkSpeed = 0.0f;
    GetWorldTimerManager().SetTimer(AllyReviveTimer, this, &ARebelCharacter::CompleteAllyRevive, 4.0f, false);
}
void ARebelCharacter::CompleteAllyRevive()
{
    ARebelBotCharacter* Ally = ReviveTarget.Get();
    if (Health > 0.0f && Ally && Ally->IsKnockedDown() &&
        FVector::Dist(GetActorLocation(), Ally->GetActorLocation()) <= 320.0f)
    {
        Ally->Revive(45.0f);
    }
    ReviveTarget.Reset();
    if (Health > 0.0f)
        GetCharacterMovement()->MaxWalkSpeed = bIsCrouchedLocal ? 220.0f : bIsAiming ? AimWalkSpeed : bIsSprinting ? SprintWalkSpeed : HipWalkSpeed;
}
void ARebelCharacter::MoveForward(float V)
{
    if (Controller && FMath::Abs(V) > KINDA_SMALL_NUMBER) {
        const FRotator R(0.0f, Controller->GetControlRotation().Yaw, 0.0f);
        AddMovementInput(FRotationMatrix(R).GetUnitAxis(EAxis::X), V);
    }
}
void ARebelCharacter::MoveRight(float V)
{
    if (Controller && FMath::Abs(V) > KINDA_SMALL_NUMBER) {
        const FRotator R(0.0f, Controller->GetControlRotation().Yaw, 0.0f);
        AddMovementInput(FRotationMatrix(R).GetUnitAxis(EAxis::Y), V);
    }
}
void ARebelCharacter::Turn(float V) { AddControllerYawInput(V); }
void ARebelCharacter::LookUp(float V) { AddControllerPitchInput(V); }
void ARebelCharacter::StartJump() { if (!bIsCrouchedLocal) Jump(); }
void ARebelCharacter::StopJump() { StopJumping(); }
void ARebelCharacter::StartSprint()
{
    if (bIsAiming || bIsCrouchedLocal || Health <= 0.0f) return;
    bIsSprinting = true;
    GetCharacterMovement()->MaxWalkSpeed = SprintWalkSpeed;
}
void ARebelCharacter::StopSprint()
{
    bIsSprinting = false;
    GetCharacterMovement()->MaxWalkSpeed = bIsAiming ? AimWalkSpeed : bIsCrouchedLocal ? 220.0f : HipWalkSpeed;
}
void ARebelCharacter::ToggleCrouch()
{
    if (bIsCrouchedLocal) UnCrouch();
    else Crouch();
    bIsCrouchedLocal = !bIsCrouchedLocal;
    if (bIsCrouchedLocal) { StopSprint(); StopAim(); }
    GetCharacterMovement()->MaxWalkSpeed = bIsCrouchedLocal ? 220.0f : bIsSprinting ? SprintWalkSpeed : bIsAiming ? AimWalkSpeed : HipWalkSpeed;
}
void ARebelCharacter::StartAim()
{
    if (bIsCrouchedLocal || Health <= 0.0f || !FollowCamera) return;
    bIsAiming = true;
    bIsSprinting = false;
    GetCharacterMovement()->MaxWalkSpeed = AimWalkSpeed;
    FollowCamera->SetFieldOfView(AimCameraFOV);
    CameraBoom->TargetArmLength = 250.0f;
    CameraBoom->SocketOffset = FVector(0.0f, 45.0f, 55.0f);
}
void ARebelCharacter::StopAim()
{
    bIsAiming = false;
    if (!FollowCamera) return;
    FollowCamera->SetFieldOfView(HipCameraFOV);
    CameraBoom->TargetArmLength = 360.0f;
    CameraBoom->SocketOffset = FVector(0.0f, 65.0f, 65.0f);
    GetCharacterMovement()->MaxWalkSpeed = bIsCrouchedLocal ? 220.0f : bIsSprinting ? SprintWalkSpeed : HipWalkSpeed;
}
void ARebelCharacter::ReceiveDamage(float Amount)
{
    if (Amount <= 0.0f || Health <= 0.0f) return;
    const float Absorbed = FMath::Min(Armor, Amount * 0.55f);
    Armor -= Absorbed;
    const float RemainingDamage = Amount - Absorbed;
    Health = FMath::Clamp(Health - RemainingDamage, 0.0f, MaxHealth);
    if (Health <= 0.0f) {
        StopSprint();
        StopAim();
        DisableInput(Cast<APlayerController>(Controller));
    }
}
void ARebelCharacter::FireWeapon()
{
    if (bSettingsMenuOpen) return;
    if (Health <= 0.0f || MagazineAmmo <= 0 || !FollowCamera || !bCanFire || bIsReloading) return;
    --MagazineAmmo;
    bCanFire = false;
    GetWorldTimerManager().SetTimer(FireCooldownTimer, this, &ARebelCharacter::FinishShotCooldown, FireInterval, false);
    const FVector Start = FollowCamera->GetComponentLocation();
    const FVector End = Start + FollowCamera->GetForwardVector() * 12000.0f;
    FHitResult Hit;
    FCollisionQueryParams Params(SCENE_QUERY_STAT(RebelWeaponTrace), true, this);
    if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility, Params)) {
        if (AActor* Target = Hit.GetActor()) Target->TakeDamage(WeaponDamage, FDamageEvent(), Controller, this);
    }
}
void ARebelCharacter::FinishShotCooldown() { bCanFire = true; }
void ARebelCharacter::ReloadWeapon()
{
    if (bSettingsMenuOpen) return;
    if (bIsReloading || Health <= 0.0f) return;
    const int32 Reserve = ActiveWeaponSlot == 0 ? RifleReserveAmmo : SecondaryReserveAmmo;
    const int32 Need = WeaponMagazineSize - MagazineAmmo;
    if (Need <= 0 || Reserve <= 0) return;
    bIsReloading = true;
    GetWorldTimerManager().SetTimer(ReloadTimer, this, &ARebelCharacter::FinishReload, ActiveWeaponSlot == 0 ? 1.8f : 1.3f, false);
}
void ARebelCharacter::FinishReload()
{
    int32& Reserve = ActiveWeaponSlot == 0 ? RifleReserveAmmo : SecondaryReserveAmmo;
    const int32 Load = FMath::Min(WeaponMagazineSize - MagazineAmmo, Reserve);
    MagazineAmmo += Load;
    Reserve -= Load;
    if (ActiveWeaponSlot == 0) PrimaryMagazineAmmo = MagazineAmmo;
    else SecondaryMagazineAmmo = MagazineAmmo;
    bIsReloading = false;
}
void ARebelCharacter::SwitchWeapon()
{
    if (bSettingsMenuOpen) return;
    if (bIsReloading) return;
    if (ActiveWeaponSlot == 0) PrimaryMagazineAmmo = MagazineAmmo;
    else SecondaryMagazineAmmo = MagazineAmmo;
    ActiveWeaponSlot = 1 - ActiveWeaponSlot;
    ApplyWeaponSlot();
}
void ARebelCharacter::ApplyWeaponSlot()
{
    if (ActiveWeaponSlot == 0) {
        WeaponMagazineSize = 30; WeaponDamage = 18.0f; FireInterval = 0.12f;
        MagazineAmmo = FMath::Clamp(PrimaryMagazineAmmo, 0, WeaponMagazineSize);
    } else {
        WeaponMagazineSize = 7; WeaponDamage = 42.0f; FireInterval = 0.38f;
        MagazineAmmo = SecondaryMagazineAmmo;
    }
}

float ARebelCharacter::TakeDamage(float DamageAmount, FDamageEvent const& DamageEvent, AController* EventInstigator, AActor* DamageCauser)
{
    ReceiveDamage(DamageAmount);
    return FMath::Max(0.0f, DamageAmount);
}

void ARebelCharacter::AddHealth(float Amount)
{
    if (Amount > 0.0f && Health > 0.0f) Health = FMath::Clamp(Health + Amount, 0.0f, MaxHealth);
}
void ARebelCharacter::AddArmor(float Amount)
{
    if (Amount > 0.0f && Health > 0.0f) Armor = FMath::Clamp(Armor + Amount, 0.0f, MaxArmor);
}
void ARebelCharacter::AddAmmo(int32 Amount, bool bForPrimary)
{
    if (Amount <= 0) return;
    if (bForPrimary) RifleReserveAmmo = FMath::Clamp(RifleReserveAmmo + Amount, 0, 240);
    else SecondaryReserveAmmo = FMath::Clamp(SecondaryReserveAmmo + Amount, 0, 90);
}
