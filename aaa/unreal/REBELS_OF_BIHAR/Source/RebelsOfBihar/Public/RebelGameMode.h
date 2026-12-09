#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "RebelGameMode.generated.h"
UCLASS()
class REBELS_OF_BIHAR_API ARebelGameMode : public AGameModeBase
{
    GENERATED_BODY()
public:
    ARebelGameMode();
    virtual void BeginPlay() override;
};
