#include "RebelSafeZone.h"
#include "RebelCharacter.h"
#include "RebelBotCharacter.h"
#include "Engine/World.h"
#include "EngineUtils.h"

ARebelSafeZone::ARebelSafeZone()
{
    PrimaryActorTick.bCanEverTick = true;
}
void ARebelSafeZone::BeginPlay()
{
    Super::BeginPlay();
    CurrentRadius = InitialRadius;
}
void ARebelSafeZone::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    ElapsedTime += DeltaSeconds;
    const float Alpha = FMath::Clamp(ElapsedTime / FMath::Max(1.0f, ShrinkDuration), 0.0f, 1.0f);
    CurrentRadius = FMath::Lerp(InitialRadius, FinalRadius, Alpha);
    DamageAccumulator += DeltaSeconds;
    if (DamageAccumulator < 1.0f) return;
    const float DamageStep = DamageAccumulator;
    DamageAccumulator = 0.0f;
    for (TActorIterator<ARebelCharacter> It(GetWorld()); It; ++It)
    {
        ARebelCharacter* Player = *It;
        if (!Player || Player->GetHealth() <= 0.0f) continue;
        const float Distance2D = FVector::Dist2D(Player->GetActorLocation(), GetActorLocation());
        if (Distance2D > CurrentRadius) Player->ReceiveDamage(DamagePerSecond * DamageStep);
    }
    for (TActorIterator<ARebelBotCharacter> It(GetWorld()); It; ++It)
    {
        ARebelBotCharacter* Bot = *It;
        if (!Bot) continue;
        const float Distance2D = FVector::Dist2D(Bot->GetActorLocation(), GetActorLocation());
        if (Distance2D > CurrentRadius)
            Bot->TakeDamage(DamagePerSecond * DamageStep, FDamageEvent(), nullptr, this);
    }
}
