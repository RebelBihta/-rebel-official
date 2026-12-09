#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "RebelPickup.generated.h"

UENUM(BlueprintType)
enum class ERebelPickupType : uint8
{
    Health UMETA(DisplayName="Health"),
    Armor UMETA(DisplayName="Armor"),
    RifleAmmo UMETA(DisplayName="Rifle Ammo"),
    SidearmAmmo UMETA(DisplayName="Sidearm Ammo"),
    WeaponRifle UMETA(DisplayName="Rifle Weapon"),
    WeaponSidearm UMETA(DisplayName="Sidearm Weapon")
};

UCLASS()
class REBELS_OF_BIHAR_API ARebelPickup : public AActor
{
    GENERATED_BODY()
public:
    ARebelPickup();
    void ConfigurePickup(ERebelPickupType Type, float Amount);
    void Interact(class ARebelCharacter* Player);
protected:
    UPROPERTY(VisibleAnywhere) class USphereComponent* Trigger;
    UPROPERTY(VisibleAnywhere) class UStaticMeshComponent* Visual;
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="Pickup") ERebelPickupType PickupType = ERebelPickupType::Health;
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="Pickup") float PickupAmount = 35.0f;
    UFUNCTION() void HandleOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComponent, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult);
};