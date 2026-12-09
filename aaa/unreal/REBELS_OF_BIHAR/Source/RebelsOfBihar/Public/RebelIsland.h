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
    UPROPERTY(VisibleAnywhere) class UDirectionalLightComponent* SunLight;
    UPROPERTY(VisibleAnywhere) class USkyLightComponent* SkyLight;
    UPROPERTY(VisibleAnywhere) class USkyAtmosphereComponent* SkyAtmosphere;
    UPROPERTY(Transient) TArray<class UStaticMeshComponent*> GeneratedParts;
    void ClearGeneratedParts();
    void BuildTerrain();
    void BuildLandmark(const FVector& Location, const FVector& Scale, const FLinearColor& Color, int32 Style);
    void AddBlock(const FVector& Location, const FVector& Scale, float Yaw = 0.0f);
    void BuildRoadNetwork();
    void BuildRailway();
    void BuildVillageAndVegetation();
};
