#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "TimerManager.h"
#include "RebelGameMode.generated.h"
UENUM(BlueprintType)
enum class ERebelTeamFormat : uint8
{
    Solo UMETA(DisplayName="Solo"),
    Duo UMETA(DisplayName="Duo"),
    Squad UMETA(DisplayName="Squad")
};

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
    void NotifyBotEliminated(AController* KillerController, int32 EliminatedTeamId);
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Match") ERebelTeamFormat TeamFormat = ERebelTeamFormat::Solo;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 TeamSize = 1;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 RemainingCombatants = 40;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 PlayerKills = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 PrototypeRankPoints = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 SurvivalSeconds = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") int32 FinalPlacement = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Match") ERebelMatchState MatchState = ERebelMatchState::Waiting;
private:
    void EvaluateMatchState();
    void StartLiveMatch();
    FTimerHandle StartMatchTimer;
    FTimerHandle MatchCheckTimer;
    bool bMatchResultLocked = false;
};
