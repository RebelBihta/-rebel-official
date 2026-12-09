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
}
void ARebelCharacter::BeginPlay()
{
    Super::BeginPlay();
    Health = MaxHealth;
    ApplyWeaponSlot();
    OriginalGravityScale = GetCharacterMovement()->GravityScale;
    GetWorldTimerManager().SetTimer(DropStartTimer, this, &ARebelCharacter::StartParachuteDrop, 1.5f, false);
}
void ARebelCharacter::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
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
void ARebelCharacter::TryInteract()
{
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
