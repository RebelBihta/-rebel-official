#pragma once
#include "CoreMinimal.h"
#include "GameFramework/HUD.h"
#include "RebelHUD.generated.h"

UCLASS()
class REBELS_OF_BIHAR_API ARebelHUD : public AHUD
{
    GENERATED_BODY()
public:
    virtual void DrawHUD() override;
};