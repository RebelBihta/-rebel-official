#include "RebelPickup.h"
#include "RebelCharacter.h"
#include "Components/SphereComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/StaticMesh.h"

ARebelPickup::ARebelPickup()
{
    PrimaryActorTick.bCanEverTick = false;
    Trigger = CreateDefaultSubobject<USphereComponent>(TEXT("PickupTrigger"));
    SetRootComponent(Trigger);
    Trigger->SetSphereRadius(115.0f);
    Trigger->SetCollisionEnabled(ECollisionEnabled::QueryOnly);
    Trigger->SetCollisionObjectType(ECC_WorldDynamic);
    Trigger->SetCollisionResponseToAllChannels(ECR_Ignore);
    Trigger->SetCollisionResponseToChannel(ECC_Pawn, ECR_Overlap);
    Trigger->OnComponentBeginOverlap.AddDynamic(this, &ARebelPickup::HandleOverlap);

    Visual = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("PickupVisual"));
    Visual->SetupAttachment(Trigger);
    Visual->SetCollisionEnabled(ECollisionEnabled::NoCollision);
    UStaticMesh* Mesh = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    Visual->SetStaticMesh(Mesh);
    Visual->SetRelativeScale3D(FVector(0.45f));
}
void ARebelPickup::HandleOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
    UPrimitiveComponent* OtherComponent, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult)
{
    // Items are collected deliberately using the Interact key.
}
void ARebelPickup::Interact(ARebelCharacter* Player)
{
    if (!Player || Player->GetHealth() <= 0.0f) return;
    if (PickupType == ERebelPickupType::Health && Player->GetHealth() >= Player->MaxHealth) return;
    if (PickupType == ERebelPickupType::Armor && Player->Armor >= Player->MaxArmor) return;
    if (PickupType == ERebelPickupType::RifleAmmo && Player->RifleReserveAmmo >= 240) return;
    if (PickupType == ERebelPickupType::SidearmAmmo && Player->SecondaryReserveAmmo >= 90) return;
    switch (PickupType)
    {
        case ERebelPickupType::Health: Player->AddHealth(PickupAmount); break;
        case ERebelPickupType::Armor: Player->AddArmor(PickupAmount); break;
        case ERebelPickupType::RifleAmmo: Player->AddAmmo(FMath::RoundToInt(PickupAmount), true); break;
        case ERebelPickupType::SidearmAmmo: Player->AddAmmo(FMath::RoundToInt(PickupAmount), false); break;
        case ERebelPickupType::WeaponRifle: Player->EquipPickupWeapon(true); break;
        case ERebelPickupType::WeaponSidearm: Player->EquipPickupWeapon(false); break;
        default: return;
    }
    Destroy();
}
void ARebelPickup::ConfigurePickup(ERebelPickupType Type, float Amount)
{
    PickupType = Type;
    PickupAmount = FMath::Max(1.0f, Amount);
}
