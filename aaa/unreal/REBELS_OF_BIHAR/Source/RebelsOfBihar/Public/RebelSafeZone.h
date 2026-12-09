#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "RebelSafeZone.generated.h"

UCLASS()
class REBELS_OF_BIHAR_API ARebelSafeZone : public AActor
{
    GENERATED_BODY()
public:
    ARebelSafeZone();
    virtual void Tick(float DeltaSeconds) override;
    float GetCurrentRadius() const { return CurrentRadius; }
    float GetElapsedTime() const { return ElapsedTime; }
protected:
    virtual void BeginPlay() override;
private:
    UPROPERTY(EditAnywhere, Category="Zone") float InitialRadius = 5000.0f;
    UPROPERTY(EditAnywhere, Category="Zone") float FinalRadius = 450.0f;
    UPROPERTY(EditAnywhere, Category="Zone") float ShrinkDuration = 240.0f;
    UPROPERTY(EditAnywhere, Category="Zone") float DamagePerSecond = 5.0f;
    UPROPERTY(VisibleAnywhere, Category="Zone") float CurrentRadius = 5000.0f;
    float ElapsedTime = 0.0f;
    float DamageAccumulator = 0.0f;
};