#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "TimerManager.h"
#include "RebelGameMode.generated.h"
UENUM(BlueprintType)
enum class ERebelMatchState : uint8
{
    Waiting UMETA(DisplayName="Waiting"),
    InProgress UMETA(DisplayName="In Progress"),
    Victory UMETA(DisplayName="Victory"),
    Defeat UMETA(DisplayName="Defeat")
};

UCLASS()
class REBELS_OF_BIHAR_API ARebelGameMode : public AGameModeBase
{
    GENERATED_BODY()
public:
    ARebelGameMode();
    virtual void BeginPlay() override;
    void NotifyBotEliminated(AController* KillerController);
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 RemainingCombatants = 40;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 PlayerKills = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 PrototypeRankPoints = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 SurvivalSeconds = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 FinalPlacement = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") ERebelMatchState MatchState = ERebelMatchState::Waiting;
private:
    void EvaluateMatchState();
    FTimerHandle MatchCheckTimer;
    bool bMatchResultLocked = false;
};
