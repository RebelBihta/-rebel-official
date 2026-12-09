#include "RebelGameMode.h"
#include "RebelCharacter.h"
#include "RebelBotCharacter.h"
#include "RebelIsland.h"
#include "Engine/World.h"
#include "GameFramework/Pawn.h"
#include "GameFramework/PlayerController.h"

ARebelGameMode::ARebelGameMode()
{
    DefaultPawnClass = ARebelCharacter::StaticClass();
}

void ARebelGameMode::BeginPlay()
{
    Super::BeginPlay();
    if (!GetWorld()) return;
    GetWorld()->SpawnActor<ARebelIsland>(ARebelIsland::StaticClass(), FVector::ZeroVector, FRotator::ZeroRotator);

    APawn* PlayerPawn = GetWorld()->GetFirstPlayerController()
        ? GetWorld()->GetFirstPlayerController()->GetPawn() : nullptr;
    const FVector Center = PlayerPawn ? PlayerPawn->GetActorLocation() : FVector::ZeroVector;
    const int32 BotCount = 39;
    const float Radius = 2600.0f;
    for (int32 Index=0; Index<BotCount; ++Index)
    {
        const float Angle = (2.0f * PI * Index) / BotCount;
        const float Ring = Radius + (Index % 3) * 420.0f;
        const FVector SpawnLocation(
            Center.X + FMath::Cos(Angle) * Ring,
            Center.Y + FMath::Sin(Angle) * Ring,
            500.0f);
        const FRotator SpawnRotation(0.0f, FMath::RadiansToDegrees(Angle + PI), 0.0f);
        FActorSpawnParameters Params;
        Params.SpawnCollisionHandlingOverride = ESpawnActorCollisionHandlingMethod::AdjustIfPossibleButAlwaysSpawn;
        GetWorld()->SpawnActor<ARebelBotCharacter>(ARebelBotCharacter::StaticClass(), SpawnLocation, SpawnRotation, Params);
    }
}
