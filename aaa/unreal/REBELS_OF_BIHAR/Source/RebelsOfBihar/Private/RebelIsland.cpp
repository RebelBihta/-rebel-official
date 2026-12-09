#include "RebelIsland.h"
#include "ProceduralMeshComponent.h"
#include "Components/SceneComponent.h"
#include "Engine/World.h"

ARebelIsland::ARebelIsland()
{
    Root = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
    SetRootComponent(Root);
    Terrain = CreateDefaultSubobject<UProceduralMeshComponent>(TEXT("IslandTerrain"));
    Terrain->SetupAttachment(Root);
    Terrain->bUseAsyncCooking = true;
}

void ARebelIsland::OnConstruction(const FTransform& Transform)
{
    Super::OnConstruction(Transform);
    BuildTerrain();
    BuildLandmark(FVector(0,0,0), FVector(1.0f,1.0f,1.0f), FLinearColor(0.12f,0.22f,0.16f), 0);
    BuildLandmark(FVector(2100,-900,0), FVector(1.2f,0.7f,1.0f), FLinearColor(0.22f,0.24f,0.26f), 1);
    BuildLandmark(FVector(-2300,1300,0), FVector(1.0f,1.0f,1.0f), FLinearColor(0.28f,0.25f,0.18f), 2);
    BuildLandmark(FVector(0,3200,0), FVector(1.0f,1.0f,1.0f), FLinearColor(0.16f,0.23f,0.29f), 3);
    BuildLandmark(FVector(-3200,-2400,0), FVector(1.0f,1.0f,1.0f), FLinearColor(0.24f,0.22f,0.18f), 4);
}

void ARebelIsland::BuildTerrain()
{
    const int32 Cells = 100;
    const float Step = 100.0f;
    TArray<FVector> Vertices;
    TArray<int32> Triangles;
    TArray<FVector> Normals;
    TArray<FVector2D> UVs;
    TArray<FLinearColor> Colors;
    TArray<FProcMeshTangent> Tangents;
    Vertices.Reserve((Cells+1)*(Cells+1));
    for (int32 Y=0; Y<=Cells; ++Y)
    {
        for (int32 X=0; X<=Cells; ++X)
        {
            const float WX=(X-Cells*0.5f)*Step;
            const float WY=(Y-Cells*0.5f)*Step;
            const float Edge=FMath::Clamp(1.0f-FMath::Pow(FMath::Max(FMath::Abs(WX),FMath::Abs(WY))/5200.0f,2.0f),0.0f,1.0f);
            const float Hills=(FMath::PerlinNoise2D(FVector2D(WX/1800.0f,WY/1800.0f))*260.0f)+(FMath::PerlinNoise2D(FVector2D(WX/520.0f,WY/520.0f))*42.0f);
            const float Z=FMath::Max(-90.0f,Hills*Edge-70.0f*(1.0f-Edge));
            Vertices.Add(FVector(WX,WY,Z));
            UVs.Add(FVector2D(X/10.0f,Y/10.0f));
            const float Green=FMath::Clamp(0.32f+Z/1100.0f,0.16f,0.48f);
            Colors.Add(FLinearColor(0.16f,Green,0.12f,1.0f));
        }
    }
    for (int32 Y=0;Y<Cells;++Y)
    {
        for (int32 X=0;X<Cells;++X)
        {
            const int32 A=Y*(Cells+1)+X, B=A+1, C=A+(Cells+1), D=C+1;
            Triangles.Append({A,C,B,B,C,D});
        }
    }
    Terrain->CreateMeshSection_LinearColor(0,Vertices,Triangles,Normals,UVs,Colors,Tangents,true);
    Terrain->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
    Terrain->SetCollisionObjectType(ECC_WorldStatic);
}

void ARebelIsland::BuildLandmark(const FVector& Location, const FVector& Scale, const FLinearColor& Color, int32 Style)
{
    const FName LandmarkTag(*FString::Printf(TEXT("IslandLandmark_%d"), Style));
    TArray<UStaticMeshComponent*> ExistingParts;
    GetComponents<UStaticMeshComponent>(ExistingParts);
    for (UStaticMeshComponent* Existing : ExistingParts)
    {
        if (Existing && Existing->ComponentHasTag(LandmarkTag)) return;
    }
    UStaticMeshComponent* Part=NewObject<UStaticMeshComponent>(this);
    Part->ComponentTags.Add(LandmarkTag);
    Part->SetupAttachment(Root);
    Part->RegisterComponent();
    Part->SetRelativeLocation(Location+FVector(0,0,120));
    Part->SetRelativeScale3D(Scale*FVector(1,1,1));
    UStaticMesh* Mesh=nullptr;
    if (Style==2) Mesh=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
    else if (Style==3) Mesh=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cube.Cube"));
    else Mesh=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cube.Cube"));
    if (Mesh) Part->SetStaticMesh(Mesh);
    Part->SetWorldScale3D(Style==1?FVector(14,9,5):Style==3?FVector(34,2,2):FVector(12,12,3));
    Part->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
    UMaterial* Base=LoadObject<UMaterial>(nullptr,TEXT("/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial"));
    if (Base) Part->SetMaterial(0,Base);
}
