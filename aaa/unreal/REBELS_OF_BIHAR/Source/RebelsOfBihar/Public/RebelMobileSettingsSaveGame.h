#pragma once
#include "CoreMinimal.h"
#include "GameFramework/SaveGame.h"
#include "RebelMobileSettingsSaveGame.generated.h"

UCLASS()
class REBELS_OF_BIHAR_API URebelMobileSettingsSaveGame : public USaveGame
{
    GENERATED_BODY()
public:
    UPROPERTY() bool bGyroEnabled = false;
    UPROPERTY() bool bGyroOnlyWhileAiming = true;
    UPROPERTY() float GyroSensitivity = 0.65f;
    UPROPERTY() float GyroDeadZone = 0.035f;
    UPROPERTY() float TouchLookSensitivity = 0.075f;
    UPROPERTY() float JoystickDeadZone = 0.14f;
    UPROPERTY() int32 TouchSensitivityPreset = 2;
    UPROPERTY() int32 GraphicsPreset = 0;
    UPROPERTY() float HudScale = 1.0f;
    UPROPERTY() int32 HudLayoutProfile = 0;
    UPROPERTY() TArray<FVector2D> HudButtonPositions;
    UPROPERTY() TArray<float> HudButtonScales;
    UPROPERTY() TArray<float> HudButtonOpacities;
};
