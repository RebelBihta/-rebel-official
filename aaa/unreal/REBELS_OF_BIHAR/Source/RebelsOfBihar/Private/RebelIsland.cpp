#include "RebelIsland.h"
#include "ProceduralMeshComponent.h"
#include "Components/SceneComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/SkyLightComponent.h"
#include "Components/SkyAtmosphereComponent.h"

ARebelIsland::ARebelIsland()
{
    Root = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
    SetRootComponent(Root);
    Terrain = CreateDefaultSubobject<UProceduralMeshComponent>(TEXT("IslandTerrain"));
    Terrain->SetupAttachment(Root);
    Terrain->bUseAsyncCooking = true;

    SkyAtmosphere = CreateDefaultSubobject<USkyAtmosphereComponent>(TEXT("SkyAtmosphere"));
    SkyAtmosphere->SetupAttachment(Root);
    SkyLight = CreateDefaultSubobject<USkyLightComponent>(TEXT("SkyLight"));
    SkyLight->SetupAttachment(Root);
    SkyLight->bRealTimeCapture = true;
    SunLight = CreateDefaultSubobject<UDirectionalLightComponent>(TEXT("SunLight"));
    SunLight->SetupAttachment(Root);
    SunLight->SetRelativeRotation(FRotator(-42.0f, -32.0f, 0.0f));
    SunLight->SetIntensity(10.0f);
}

void ARebelIsland::OnConstruction(const FTransform& Transform)
{
    Super::OnConstruction(Transform);
    ClearGeneratedParts();
    BuildTerrain();
    BuildRoadNetwork();
    BuildRailway();
    BuildLandmark(FVector(0,0,0), FVector(1,1,1), FLinearColor::White, 0);          // Bihta Town
    BuildLandmark(FVector(2100,-900,0), FVector(1,1,1), FLinearColor::White, 1);   // Industrial Yard
    BuildLandmark(FVector(-2300,1300,0), FVector(1,1,1), FLinearColor::White, 2); // Heritage Gate
    BuildLandmark(FVector(0,3200,0), FVector(1,1,1), FLinearColor::White, 3);     // Education & Tech
    BuildLandmark(FVector(-3200,-2400,0), FVector(1,1,1), FLinearColor::White, 4);// Railway Station
    BuildVillageAndVegetation();
}

void ARebelIsland::ClearGeneratedParts()
{
    for (UStaticMeshComponent* Part : GeneratedParts)
    {
        if (Part) Part->DestroyComponent();
    }
    GeneratedParts.Empty();
}

void ARebelIsland::AddBlock(const FVector& Location, const FVector& Scale, float Yaw)
{
    UStaticMesh* Cube = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cube.Cube"));
    if (!Cube) return;
    UStaticMeshComponent* Part = NewObject<UStaticMeshComponent>(this);
    Part->SetStaticMesh(Cube);
    Part->SetupAttachment(Root);
    Part->SetRelativeLocation(Location);
    Part->SetRelativeRotation(FRotator(0.0f, Yaw, 0.0f));
    Part->SetRelativeScale3D(Scale);
    Part->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
    Part->SetCollisionObjectType(ECC_WorldStatic);
    Part->RegisterComponent();
    GeneratedParts.Add(Part);
}

void ARebelIsland::BuildTerrain()
{
    const int32 Cells = 100;
    const float Step = 100.0f;
    TArray<FVector> Vertices;
    TArray<int32> Triangles;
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
            const float Hills=FMath::PerlinNoise2D(FVector2D(WX/1800.0f,WY/1800.0f))*260.0f
                + FMath::PerlinNoise2D(FVector2D(WX/520.0f,WY/520.0f))*42.0f;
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
            Triangles.Add(A); Triangles.Add(C); Triangles.Add(B);
            Triangles.Add(B); Triangles.Add(C); Triangles.Add(D);
        }
    }
    Terrain->ClearAllMeshSections();
    Terrain->CreateMeshSection_LinearColor(0,Vertices,Triangles,TArray<FVector>(),UVs,Colors,Tangents,true);
    Terrain->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
    Terrain->SetCollisionObjectType(ECC_WorldStatic);
}

void ARebelIsland::BuildRoadNetwork()
{
    // Main asphalt-grey road blockouts and two connecting streets.
    AddBlock(FVector(0,0,8), FVector(5200,1.5f,0.08f));
    AddBlock(FVector(0,0,9), FVector(1.5f,5200,0.08f));
    AddBlock(FVector(1450,1100,8), FVector(1.0f,2100,0.08f), 28.0f);
    AddBlock(FVector(-1700,-950,8), FVector(1.0f,1900,0.08f), -34.0f);
    // Dashed center markings on the main north-south road.
    for (int32 I=-18; I<=18; ++I)
    {
        AddBlock(FVector(0,I*260.0f,15),FVector(0.035f,0.75f,0.012f));
    }
}

void ARebelIsland::BuildRailway()
{
    // Railway corridor: parallel rails and repeated sleepers near the station district.
    AddBlock(FVector(-3200,-2400,22), FVector(1800,0.12f,0.12f), 18.0f);
    AddBlock(FVector(-3200,-2350,22), FVector(1800,0.12f,0.12f), 18.0f);
    for (int32 I=0; I<34; ++I)
    {
        const FVector P(-3200.0f+(I-17)*95.0f, -2375.0f+(I-17)*30.8f, 12.0f);
        AddBlock(P,FVector(0.12f,0.8f,0.08f),18.0f);
    }
    // Platform and station hall blockout.
    AddBlock(FVector(-3200,-2250,35),FVector(520,2.0f,0.25f));
    AddBlock(FVector(-3200,-2100,100),FVector(280,1.0f,1.8f));
}

void ARebelIsland::BuildLandmark(const FVector& P, const FVector& S, const FLinearColor& Color, int32 Style)
{
    if (Style==0)
    {
        for (int32 I=0;I<12;++I)
        {
            const float X=(I%4)*230.0f-345.0f;
            const float Y=(I/4)*250.0f-230.0f;
            const float H=2.0f+((I*7)%5)*0.55f;
            AddBlock(P+FVector(X,Y,75.0f),FVector(0.75f,0.72f,H));
        }
    }
    else if (Style==1)
    {
        for (int32 I=0;I<4;++I)
        {
            AddBlock(P+FVector(I*330.0f-500.0f,0,100),FVector(1.25f,2.2f,2.0f));
        }
        AddBlock(P+FVector(-420,380,210),FVector(0.28f,0.28f,4.2f));
        AddBlock(P+FVector(430,380,180),FVector(0.28f,0.28f,3.6f));
    }
    else if (Style==2)
    {
        AddBlock(P+FVector(-180,0,180),FVector(0.35f,0.55f,3.6f));
        AddBlock(P+FVector(180,0,180),FVector(0.35f,0.55f,3.6f));
        AddBlock(P+FVector(0,0,360),FVector(2.2f,0.65f,0.35f));
        AddBlock(P+FVector(0,0,65),FVector(2.7f,1.0f,0.18f));
    }
    else if (Style==3)
    {
        for (int32 I=0;I<5;++I)
        {
            AddBlock(P+FVector((I-2)*300.0f,0,130),FVector(1.0f,1.3f,2.6f));
            AddBlock(P+FVector((I-2)*300.0f,220,95),FVector(0.8f,0.7f,1.9f));
        }
    }
    else
    {
        AddBlock(P+FVector(0,0,100),FVector(3.2f,1.2f,2.0f));
        AddBlock(P+FVector(0,0,310),FVector(3.8f,1.5f,0.18f));
        AddBlock(P+FVector(-260,0,220),FVector(0.22f,1.4f,2.2f));
        AddBlock(P+FVector(260,0,220),FVector(0.22f,1.4f,2.2f));
    }
}

void ARebelIsland::BuildVillageAndVegetation()
{
    // Small village clusters and simple tree blockouts around the outer districts.
    for (int32 I=0;I<18;++I)
    {
        const float X=-3900.0f+(I%6)*280.0f;
        const float Y=1700.0f+(I/6)*320.0f;
        AddBlock(FVector(X,Y,70),FVector(0.55f,0.5f,1.2f));
        AddBlock(FVector(X,Y,145),FVector(0.62f,0.58f,0.12f));
    }
    UStaticMesh* Cylinder=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
    UStaticMesh* Sphere=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    if (!Cylinder || !Sphere) return;
    for (int32 I=0;I<45;++I)
    {
        const float X=-4500.0f+(I*613)%9000;
        const float Y=-4400.0f+(I*947)%8800;
        UStaticMeshComponent* Trunk=NewObject<UStaticMeshComponent>(this);
        Trunk->SetStaticMesh(Cylinder);
        Trunk->SetupAttachment(Root);
        Trunk->SetRelativeLocation(FVector(X,Y,95));
        Trunk->SetRelativeScale3D(FVector(0.12f,0.12f,0.95f));
        Trunk->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
        Trunk->RegisterComponent();
        GeneratedParts.Add(Trunk);
        UStaticMeshComponent* Crown=NewObject<UStaticMeshComponent>(this);
        Crown->SetStaticMesh(Sphere);
        Crown->SetupAttachment(Root);
        Crown->SetRelativeLocation(FVector(X,Y,230));
        Crown->SetRelativeScale3D(FVector(0.75f,0.75f,0.85f));
        Crown->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Crown->RegisterComponent();
        GeneratedParts.Add(Crown);
    }
}
