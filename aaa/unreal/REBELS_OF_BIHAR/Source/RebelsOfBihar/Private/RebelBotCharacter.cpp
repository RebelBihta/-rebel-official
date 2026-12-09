#include "RebelBotCharacter.h"
#include "RebelCharacter.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Engine/World.h"
#include "EngineUtils.h"
#include "AIController.h"
#include "Navigation/PathFollowingComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "TimerManager.h"
#include "RebelGameMode.h"
#include "GameFramework/Controller.h"

ARebelBotCharacter::ARebelBotCharacter()
{
    PrimaryActorTick.bCanEverTick = true;
    AutoPossessAI = EAutoPossessAI::PlacedInWorldOrSpawned;
    AIControllerClass = AAIController::StaticClass();
    GetCharacterMovement()->MaxWalkSpeed = MoveSpeed;
    GetCharacterMovement()->bOrientRotationToMovement = true;
    GetCharacterMovement()->RotationRate = FRotator(0.0f, 420.0f, 0.0f);
    UStaticMesh* Cube = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cube.Cube"));
    UStaticMesh* Sphere = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    BodyVisual = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("BotBodyVisual"));
    BodyVisual->SetupAttachment(GetCapsuleComponent());
    BodyVisual->SetStaticMesh(Cube);
    BodyVisual->SetRelativeLocation(FVector(0,0,-8));
    BodyVisual->SetRelativeScale3D(FVector(0.48f,0.32f,0.72f));
    BodyVisual->SetCollisionEnabled(ECollisionEnabled::NoCollision);
    HeadVisual = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("BotHeadVisual"));
    HeadVisual->SetupAttachment(GetCapsuleComponent());
    HeadVisual->SetStaticMesh(Sphere);
    HeadVisual->SetRelativeLocation(FVector(0,0,66));
    HeadVisual->SetRelativeScale3D(FVector(0.28f,0.28f,0.28f));
    HeadVisual->SetCollisionEnabled(ECollisionEnabled::NoCollision);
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
    MoveRequestCooldown = FMath::Max(0.0f, MoveRequestCooldown - DeltaSeconds);
    CoverSearchCooldown = FMath::Max(0.0f, CoverSearchCooldown - DeltaSeconds);
}
void ARebelBotCharacter::MoveTowardLocation(const FVector& Destination, float DirectInputScale)
{
    AAIController* AI = Cast<AAIController>(GetController());
    if (AI && MoveRequestCooldown <= 0.0f)
    {
        const EPathFollowingRequestResult::Type Result = AI->MoveToLocation(Destination, 110.0f);
        if (Result != EPathFollowingRequestResult::Failed)
        {
            MoveRequestCooldown = 0.8f;
            return;
        }
    }
    else if (AI && AI->GetMoveStatus() != EPathFollowingStatus::Idle)
    {
        return;
    }
    const FVector Delta = Destination - GetActorLocation();
    AddMovementInput(Delta.GetSafeNormal2D(), DirectInputScale);
}
bool ARebelBotCharacter::FindCoverFromTarget(const AActor* Target, FVector& OutCoverLocation) const
{
    if (!Target || !GetWorld()) return false;
    const FVector TargetPoint = Target->GetActorLocation() + FVector(0, 0, 55);
    const FVector Origin = GetActorLocation();
    const FVector Directions[] = { FVector(1,0,0), FVector(-1,0,0), FVector(0,1,0), FVector(0,-1,0), FVector(0.707f,0.707f,0), FVector(-0.707f,0.707f,0), FVector(0.707f,-0.707f,0), FVector(-0.707f,-0.707f,0) };
    float BestDistance = TNumericLimits<float>::Max();
    bool bFoundCover = false;
    for (const FVector& Direction : Directions)
    {
        const FVector Candidate = Origin + Direction * 420.0f;
        FHitResult Hit;
        FCollisionQueryParams Params(SCENE_QUERY_STAT(RebelBotCoverCheck), true, this);
        Params.AddIgnoredActor(Target);
        if (GetWorld()->LineTraceSingleByChannel(Hit, Candidate + FVector(0,0,55), TargetPoint, ECC_Visibility, Params) && Hit.bBlockingHit)
        {
            const float CandidateDistance = FVector::DistSquared2D(Origin, Candidate);
            if (CandidateDistance < BestDistance) { BestDistance = CandidateDistance; OutCoverLocation = Candidate; bFoundCover = true; }
        }
    }
    return bFoundCover;
}
void ARebelBotCharacter::UpdateCombatAI()
{
    if (bEliminated || bKnockedDown || !GetWorld()) return;
    AActor* Target = nullptr;
    float BestDistance = DetectionRange;
    // Player is the target for hostile factions, while allied bots protect the player.
    if (TeamId != 0)
    {
        for (TActorIterator<ARebelCharacter> It(GetWorld()); It; ++It)
        {
            if (It->GetHealth() > 0.0f)
            {
                const float D = FVector::Dist(GetActorLocation(), It->GetActorLocation());
                if (D < BestDistance) { BestDistance = D; Target = *It; }
            }
        }
    }
    // Different bot squads are enemies; same-squad bots never damage each other.
    for (TActorIterator<ARebelBotCharacter> It(GetWorld()); It; ++It)
    {
        ARebelBotCharacter* Other = *It;
        if (Other == this || Other->IsEliminated() || Other->IsKnockedDown() || Other->GetTeamId() == TeamId) continue;
        const float D = FVector::Dist(GetActorLocation(), Other->GetActorLocation());
        if (D < BestDistance) { BestDistance = D; Target = Other; }
    }
    if (!Target)
    {
        if (TeamId == 0)
        {
            ARebelCharacter* Player = nullptr;
            for (TActorIterator<ARebelCharacter> It(GetWorld()); It; ++It) { Player = *It; break; }
            if (Player && FVector::Dist2D(GetActorLocation(), Player->GetActorLocation()) > 420.0f)
                MoveTowardLocation(Player->GetActorLocation(), 0.65f);
            else if (AAIController* AI = Cast<AAIController>(GetController())) AI->StopMovement();
        }
        else if (AAIController* AI = Cast<AAIController>(GetController())) AI->StopMovement();
        return;
    }
    const FVector Delta = Target->GetActorLocation() - GetActorLocation();
    const float Distance = Delta.Size();
    const FRotator FaceRotation = FRotationMatrix::MakeFromX(FVector(Delta.X, Delta.Y, 0.0f)).Rotator();
    SetActorRotation(FMath::RInterpTo(GetActorRotation(), FaceRotation, 0.35f, 5.0f));
    if (Health <= 40.0f)
    {
        if (!bSeekingCover && CoverSearchCooldown <= 0.0f)
        {
            bSeekingCover = FindCoverFromTarget(Target, CoverLocation);
            CoverSearchCooldown = 3.0f;
        }
        if (bSeekingCover)
        {
            if (FVector::Dist2D(GetActorLocation(), CoverLocation) > 140.0f) MoveTowardLocation(CoverLocation, 0.8f);
            else
            {
                if (AAIController* AI = Cast<AAIController>(GetController())) AI->StopMovement();
                if (FireCooldown <= 0.0f) FireAtTarget(Target);
            }
            return;
        }
    }
    else { bSeekingCover = false; }
    if (Distance > AttackRange) MoveTowardLocation(Target->GetActorLocation(), 0.75f);
    else
    {
        if (AAIController* AI = Cast<AAIController>(GetController())) AI->StopMovement();
        if (FireCooldown <= 0.0f) FireAtTarget(Target);
    }
}
void ARebelBotCharacter::FireAtTarget(AActor* Target)
{
    if (!Target || !GetWorld()) return;
    FireCooldown = 1.15f;
    const FVector Start = GetActorLocation() + FVector(0,0,65);
    const FVector End = Target->GetActorLocation() + FVector(0,0,55);
    FHitResult Hit;
    FCollisionQueryParams Params(SCENE_QUERY_STAT(RebelBotShot), true, this);
    if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility, Params) && Hit.GetActor() == Target)
    {
        if (ARebelCharacter* Player = Cast<ARebelCharacter>(Target))
            Player->TakeDamage(7.0f, FDamageEvent(), GetController(), this);
        else if (ARebelBotCharacter* Bot = Cast<ARebelBotCharacter>(Target))
            Bot->TakeDamage(7.0f, FDamageEvent(), GetController(), this);
    }
}
float ARebelBotCharacter::TakeDamage(float Amount, FDamageEvent const& Event, AController* Instigator, AActor* Causer)
{
    if (bEliminated || Amount <= 0.0f) return 0.0f;
    if (bKnockedDown)
    {
        bKnockedDown = false;
        bEliminated = true;
        GetWorldTimerManager().ClearTimer(BleedOutTimer);
        GetWorldTimerManager().ClearTimer(ThinkTimer);
        SetActorEnableCollision(false);
        SetLifeSpan(4.0f);
        return Amount;
    }
    const float Applied = FMath::Min(Health, Amount);
    Health -= Applied;
    if (Health <= 0.0f && TeamId == 0)
    {
        bKnockedDown = true;
        Health = 0.0f;
        GetWorldTimerManager().SetTimer(BleedOutTimer, this, &ARebelBotCharacter::HandleBleedOut, 25.0f, false);
        GetWorldTimerManager().ClearTimer(ThinkTimer);
        GetCharacterMovement()->DisableMovement();
        SetActorEnableCollision(true);
        SetActorScale3D(FVector(1.0f, 1.0f, 0.35f));
        return Applied;
    }
    if (Health <= 0.0f)
    {
        bEliminated = true;
        if (GetWorld())
        {
            if (ARebelGameMode* GM = Cast<ARebelGameMode>(GetWorld()->GetAuthGameMode()))
                GM->NotifyBotEliminated(Instigator, TeamId);
        }
        GetWorldTimerManager().ClearTimer(ThinkTimer);
        SetActorEnableCollision(false);
        SetLifeSpan(4.0f);
    }
    return Applied;
}

void ARebelBotCharacter::Revive(float RestoreHealth)
{
    if (!bKnockedDown || bEliminated) return;
    bKnockedDown = false;
    GetWorldTimerManager().ClearTimer(BleedOutTimer);
    Health = FMath::Clamp(RestoreHealth, 1.0f, 100.0f);
    SetActorScale3D(FVector::OneVector);
    SetActorEnableCollision(true);
    GetCharacterMovement()->SetMovementMode(MOVE_Walking);
    GetWorldTimerManager().SetTimer(ThinkTimer, this, &ARebelBotCharacter::UpdateCombatAI, 0.35f, true);
}

void ARebelBotCharacter::HandleBleedOut()
{
    if (!bKnockedDown || bEliminated) return;
    bKnockedDown = false;
    bEliminated = true;
    GetWorldTimerManager().ClearTimer(ThinkTimer);
    SetActorEnableCollision(false);
    SetLifeSpan(4.0f);
}
