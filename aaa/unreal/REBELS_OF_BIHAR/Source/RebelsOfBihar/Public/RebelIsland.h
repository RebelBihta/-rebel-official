#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "RebelIsland.generated.h"

UCLASS()
class REBELS_OF_BIHAR_API ARebelIsland : public AActor
{
    GENERATED_BODY()
public:
    ARebelIsland();
protected:
    virtual void OnConstruction(const FTransform& Transform) override;
private:
    UPROPERTY(VisibleAnywhere) class USceneComponent* Root;
    UPROPERTY(VisibleAnywhere) class UProceduralMeshComponent* Terrain;
    void BuildTerrain();
    void BuildLandmark(const FVector& Location, const FVector& Scale, const FLinearColor& Color, int32 Style);
};
