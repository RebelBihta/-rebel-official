#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "RebelCharacter.generated.h"

UCLASS()
class REBELS_OF_BIHAR_API ARebelCharacter : public ACharacter
{
    GENERATED_BODY()
public:
    ARebelCharacter();
    virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override;
    UFUNCTION(BlueprintCallable, Category="Combat") void ReceiveDamage(float Amount);
    UFUNCTION(BlueprintCallable, Category="Combat") void FireWeapon();
    UFUNCTION(BlueprintCallable, Category="Combat") void ReloadWeapon();
    UFUNCTION(BlueprintCallable, Category="Combat") void SwitchWeapon();
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Camera") class USpringArmComponent* CameraBoom;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Camera") class UCameraComponent* FollowCamera;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="Combat") float MaxHealth = 100.0f;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") float Health = 100.0f;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 ActiveWeaponSlot = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 MagazineAmmo = 30;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 RifleReserveAmmo = 120;
protected:
    virtual void BeginPlay() override;
    void MoveForward(float Value);
    void MoveRight(float Value);
    void Turn(float Value);
    void LookUp(float Value);
    void StartJump();
    void StopJump();
};
