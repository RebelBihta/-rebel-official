#include "RebelCharacter.h"
#include "Camera/CameraComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/PlayerController.h"
#include "Engine/World.h"

ARebelCharacter::ARebelCharacter()
{
    PrimaryActorTick.bCanEverTick = false;
    bUseControllerRotationYaw = false;
    GetCharacterMovement()->bOrientRotationToMovement = true;
    GetCharacterMovement()->RotationRate = FRotator(0.0f, 540.0f, 0.0f);
    GetCharacterMovement()->MaxWalkSpeed = 520.0f;
    GetCharacterMovement()->JumpZVelocity = 460.0f;
    GetCharacterMovement()->AirControl = 0.28f;
    CameraBoom = CreateDefaultSubobject<USpringArmComponent>(TEXT("CameraBoom"));
    CameraBoom->SetupAttachment(RootComponent);
    CameraBoom->TargetArmLength = 360.0f;
    CameraBoom->bUsePawnControlRotation = true;
    CameraBoom->SocketOffset = FVector(0.0f, 65.0f, 65.0f);
    FollowCamera = CreateDefaultSubobject<UCameraComponent>(TEXT("FollowCamera"));
    FollowCamera->SetupAttachment(CameraBoom, USpringArmComponent::SocketName);
}
void ARebelCharacter::BeginPlay() { Super::BeginPlay(); Health = MaxHealth; }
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
void ARebelCharacter::StartJump() { Jump(); }
void ARebelCharacter::StopJump() { StopJumping(); }
void ARebelCharacter::ReceiveDamage(float Amount)
{
    if (Amount <= 0.0f || Health <= 0.0f) return;
    Health = FMath::Clamp(Health - Amount, 0.0f, MaxHealth);
    if (Health <= 0.0f) DisableInput(Cast<APlayerController>(Controller));
}
void ARebelCharacter::FireWeapon()
{
    if (Health <= 0.0f || MagazineAmmo <= 0 || !FollowCamera) return;
    --MagazineAmmo;
    const FVector Start = FollowCamera->GetComponentLocation();
    const FVector End = Start + FollowCamera->GetForwardVector() * 12000.0f;
    FHitResult Hit;
    FCollisionQueryParams Params(SCENE_QUERY_STAT(RebelWeaponTrace), true, this);
    if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility, Params)) {
        if (AActor* Target = Hit.GetActor()) Target->TakeDamage(18.0f, FDamageEvent(), Controller, this);
    }
}
void ARebelCharacter::ReloadWeapon()
{
    const int32 Need = 30 - MagazineAmmo;
    const int32 Load = FMath::Min(Need, RifleReserveAmmo);
    MagazineAmmo += Load;
    RifleReserveAmmo -= Load;
}
void ARebelCharacter::SwitchWeapon()
{
    ActiveWeaponSlot = 1 - ActiveWeaponSlot;
    MagazineAmmo = (ActiveWeaponSlot == 0) ? 30 : 5;
}
