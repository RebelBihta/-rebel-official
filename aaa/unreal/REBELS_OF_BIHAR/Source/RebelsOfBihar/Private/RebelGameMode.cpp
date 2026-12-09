#include "RebelGameMode.h"
#include "RebelCharacter.h"
#include "RebelBotCharacter.h"
#include "RebelPickup.h"
#include "RebelSafeZone.h"
#include "RebelIsland.h"
#include "RebelHUD.h"
#include "RebelBotCharacter.h"
#include "Engine/World.h"
#include "GameFramework/Pawn.h"
#include "GameFramework/PlayerController.h"
#include "TimerManager.h"
#include "EngineUtils.h"

ARebelGameMode::ARebelGameMode()
{
    DefaultPawnClass = ARebelCharacter::StaticClass();
    HUDClass = ARebelHUD::StaticClass();
}

void ARebelGameMode::BeginPlay()
{
    Super::BeginPlay();
    if (!GetWorld()) return;
    GetWorld()->SpawnActor<ARebelIsland>(ARebelIsland::StaticClass(), FVector::ZeroVector, FRotator::ZeroRotator);
    GetWorld()->SpawnActor<ARebelSafeZone>(ARebelSafeZone::StaticClass(), FVector::ZeroVector, FRotator::ZeroRotator);

    APawn* PlayerPawn = GetWorld()->GetFirstPlayerController()
        ? GetWorld()->GetFirstPlayerController()->GetPawn() : nullptr;
    const FVector Center = PlayerPawn ? PlayerPawn->GetActorLocation() : FVector::ZeroVector;
    if (PlayerPawn) PlayerPawn->SetActorLocation(Center + FVector(0,0,3600));
    const FVector PickupSpots[] = {
        FVector(450,350,150), FVector(-700,600,150), FVector(1100,-500,150),
        FVector(-1500,900,150), FVector(2200,500,150), FVector(-2500,-1200,150),
        FVector(300,-2100,150), FVector(3300,1800,150), FVector(-3600,2500,150),
        FVector(800,3300,150), FVector(-900,-3400,150), FVector(3900,-900,150),
        FVector(1700,2400,150), FVector(-2100,3000,150), FVector(2800,-2600,150), FVector(-3200,-2800,150)
    };
    for (int32 I=0; I<15; ++I)
    {
        FActorSpawnParameters PickupParams;
        PickupParams.SpawnCollisionHandlingOverride = ESpawnActorCollisionHandlingMethod::AdjustIfPossibleButAlwaysSpawn;
        ARebelPickup* Pickup = GetWorld()->SpawnActor<ARebelPickup>(ARebelPickup::StaticClass(),
            Center + PickupSpots[I], FRotator::ZeroRotator, PickupParams);
        if (Pickup)
        {
            const ERebelPickupType Type = I == 12 ? ERebelPickupType::WeaponRifle : I == 13 ? ERebelPickupType::WeaponSidearm : static_cast<ERebelPickupType>(I % 4);
            const float Amount = Type == ERebelPickupType::Health ? 35.0f :
                Type == ERebelPickupType::Armor ? 35.0f : Type == ERebelPickupType::RifleAmmo ? 60.0f : 14.0f;
            Pickup->ConfigurePickup(Type, Amount);
        }
    }

    TeamSize = TeamFormat == ERebelTeamFormat::Squad ? 4 :
        TeamFormat == ERebelTeamFormat::Duo ? 2 : 1;
    const int32 AlliedBotCount = TeamSize - 1;
    const int32 BotCount = 39;
    RemainingCombatants = 1 + FMath::DivideAndRoundUp(BotCount - AlliedBotCount, 4); // Player team plus hostile four-player squads.
    MatchState = ERebelMatchState::Waiting;
    if (PlayerPawn) PlayerPawn->DisableInput(Cast<APlayerController>(PlayerPawn->GetController()));
    GetWorldTimerManager().SetTimer(StartMatchTimer, this, &ARebelGameMode::StartLiveMatch, 3.0f, false);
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
        ARebelBotCharacter* Bot = GetWorld()->SpawnActor<ARebelBotCharacter>(
            ARebelBotCharacter::StaticClass(), SpawnLocation, SpawnRotation, Params);
        if (Bot)
        {
            if (Index < AlliedBotCount) Bot->SetTeamId(0);
            else Bot->SetTeamId(1 + ((Index - AlliedBotCount) / 4));
        }
    }
}

void ARebelGameMode::StartLiveMatch()
{
    if (!GetWorld()) return;
    APawn* PlayerPawn = GetWorld()->GetFirstPlayerController()
        ? GetWorld()->GetFirstPlayerController()->GetPawn() : nullptr;
    if (PlayerPawn)
        PlayerPawn->EnableInput(Cast<APlayerController>(PlayerPawn->GetController()));
    MatchState = ERebelMatchState::InProgress;
    GetWorldTimerManager().SetTimer(MatchCheckTimer, this, &ARebelGameMode::EvaluateMatchState, 1.0f, true);
}

void ARebelGameMode::NotifyBotEliminated(AController* KillerController, int32 EliminatedTeamId)
{
    if (bMatchResultLocked) return;
    bool bSquadStillAlive = false;
    for (TActorIterator<ARebelBotCharacter> It(GetWorld()); It; ++It)
    {
        if (!It->IsEliminated() && It->GetTeamId() == EliminatedTeamId) { bSquadStillAlive = true; break; }
    }
    const bool bSquadWiped = EliminatedTeamId != 0 && !bSquadStillAlive;
    if (bSquadWiped) RemainingCombatants = FMath::Max(1, RemainingCombatants - 1);
    APawn* KillerPawn = KillerController ? KillerController->GetPawn() : nullptr;
    if (EliminatedTeamId != 0 && Cast<ARebelCharacter>(KillerPawn))
    {
        ++PlayerKills;
        PrototypeRankPoints += 20;
    }
    EvaluateMatchState();
}
void ARebelGameMode::EvaluateMatchState()
{
    if (bMatchResultLocked || !GetWorld()) return;
    ARebelCharacter* Player = nullptr;
    for (TActorIterator<ARebelCharacter> It(GetWorld()); It; ++It) { Player = *It; break; }
    if (!Player || Player->GetHealth() <= 0.0f)
    {
        FinalPlacement = FMath::Clamp(RemainingCombatants, 1, 40);
        MatchState = ERebelMatchState::Defeat;
        bMatchResultLocked = true;
        GetWorldTimerManager().ClearTimer(MatchCheckTimer);
        return;
    }
    ++SurvivalSeconds;
    if (SurvivalSeconds % 10 == 0) ++PrototypeRankPoints;
    if (RemainingCombatants <= 1)
    {
        FinalPlacement = 1;
        PrototypeRankPoints += 100;
        MatchState = ERebelMatchState::Victory;
        bMatchResultLocked = true;
        GetWorldTimerManager().ClearTimer(MatchCheckTimer);
    }
}
