#include "RebelGameMode.h"
#include "RebelCharacter.h"
#include "RebelIsland.h"
#include "Engine/World.h"

ARebelGameMode::ARebelGameMode()
{
    DefaultPawnClass = ARebelCharacter::StaticClass();
}

void ARebelGameMode::BeginPlay()
{
    Super::BeginPlay();
    if (GetWorld() && !GetWorld()->GetAuthGameMode()->IsRunningDedicatedServer())
    {
        GetWorld()->SpawnActor<ARebelIsland>(ARebelIsland::StaticClass(), FVector::ZeroVector, FRotator::ZeroRotator);
    }
}
