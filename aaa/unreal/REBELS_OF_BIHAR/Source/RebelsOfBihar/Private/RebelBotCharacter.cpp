#include "RebelBotCharacter.h"
#include "RebelCharacter.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Engine/World.h"
#include "EngineUtils.h"
#include "AIController.h"
#include "TimerManager.h"

ARebelBotCharacter::ARebelBotCharacter()
{
    PrimaryActorTick.bCanEverTick = true;
    AutoPossessAI = EAutoPossessAI::PlacedInWorldOrSpawned;
    AIControllerClass = AAIController::StaticClass();
    GetCharacterMovement()->MaxWalkSpeed = MoveSpeed;
    GetCharacterMovement()->bOrientRotationToMovement = true;
    GetCharacterMovement()->RotationRate = FRotator(0.0f, 420.0f, 0.0f);
}
void ARebelBotCharacter::BeginPlay()
{
    Super::BeginPlay();
    GetWorldTimerManager().SetTimer(ThinkTimer, this, &ARebelBotCharacter::UpdateCombatAI, 0.35f, true);
}
void ARebelBotCharacter::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    FireCooldown = FMath::Max(0.0f, FireCooldown - DeltaSeconds);
}
void ARebelBotCharacter::UpdateCombatAI()
{
    if (bEliminated || !GetWorld()) return;
    ARebelCharacter* Target = nullptr;
    for (TActorIterator<ARebelCharacter> It(GetWorld()); It; ++It)
    {
        if (It->GetHealth() > 0.0f) { Target = *It; break; }
    }
    if (!Target) return;
    const FVector Delta = Target->GetActorLocation() - GetActorLocation();
    const float Distance = Delta.Size();
    if (Distance > DetectionRange) return;
    const FRotator FaceRotation = FRotationMatrix::MakeFromX(FVector(Delta.X, Delta.Y, 0.0f)).Rotator();
    SetActorRotation(FMath::RInterpTo(GetActorRotation(), FaceRotation, 0.35f, 5.0f));
    if (Distance > AttackRange)
    {
        AddMovementInput(Delta.GetSafeNormal2D(), 0.75f);
    }
    else if (FireCooldown <= 0.0f)
    {
        FireAtTarget(Target);
    }
}
void ARebelBotCharacter::FireAtTarget(ARebelCharacter* Target)
{
    if (!Target || !GetWorld()) return;
    FireCooldown = 1.15f;
    const FVector Start = GetActorLocation() + FVector(0,0,65);
    const FVector End = Target->GetActorLocation() + FVector(0,0,55);
    FHitResult Hit;
    FCollisionQueryParams Params(SCENE_QUERY_STAT(RebelBotShot), true, this);
    if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility, Params) && Hit.GetActor() == Target)
    {
        Target->TakeDamage(7.0f, FDamageEvent(), GetController(), this);
    }
}
float ARebelBotCharacter::TakeDamage(float Amount, FDamageEvent const& Event, AController* Instigator, AActor* Causer)
{
    if (bEliminated || Amount <= 0.0f) return 0.0f;
    const float Applied = FMath::Min(Health, Amount);
    Health -= Applied;
    if (Health <= 0.0f)
    {
        bEliminated = true;
        GetWorldTimerManager().ClearTimer(ThinkTimer);
        SetActorEnableCollision(false);
        SetLifeSpan(4.0f);
    }
    return Applied;
}
