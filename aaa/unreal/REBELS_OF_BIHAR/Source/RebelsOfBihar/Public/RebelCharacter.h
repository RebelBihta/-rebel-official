#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "TimerManager.h"
#include "RebelCharacter.generated.h"

UCLASS()
class REBELS_OF_BIHAR_API ARebelCharacter : public ACharacter
{
    GENERATED_BODY()
public:
    ARebelCharacter();
    virtual void Tick(float DeltaSeconds) override;
    virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override;
    virtual float TakeDamage(float DamageAmount, FDamageEvent const& DamageEvent, AController* EventInstigator, AActor* DamageCauser) override;
    float GetHealth() const { return Health; }
    bool IsParachuteDeployed() const { return bParachuteDeployed; }
    bool IsMobileStickActive() const { return bMobileStickActive; }
    FVector2D GetMobileStickAxis() const { return MobileStickAxis; }
    bool IsGyroAimEnabled() const { return bGyroAimEnabled; }
    bool IsSettingsMenuOpen() const { return bSettingsMenuOpen; }
    void ToggleSettingsMenu();
    void CycleJoystickDeadZone();
    float GetJoystickDeadZone() const { return JoystickDeadZone; }
    float GetMobileHudScale() const { return MobileHudScale; }
    void CycleMobileHudScale();
    void CycleMobileHudLayoutProfile();
    int32 GetMobileHudLayoutProfile() const { return MobileHudLayoutProfile; }
    void ToggleMobileHudEditMode();
    bool IsMobileHudEditMode() const { return bMobileHudEditMode; }
    FVector2D GetMobileHudButtonPosition(int32 Index) const;
    void SetMobileHudButtonPosition(int32 Index, const FVector2D& Position);
    float GetMobileHudButtonScale(int32 Index) const;
    float GetMobileHudButtonOpacity(int32 Index) const;
    void CycleMobileHudButtonScale(int32 Index);
    void CycleMobileHudButtonOpacity(int32 Index);
    float GetTouchLookSensitivity() const { return TouchLookSensitivity; }
    void ToggleGyroAim();
    void CycleTouchSensitivity();
    void CycleMobileGraphicsPreset();
    int32 GetMobileGraphicsPreset() const { return MobileGraphicsPreset; }
    void LoadMobileSettings();
    void SaveMobileSettings();
    UFUNCTION(BlueprintCallable, Category="Inventory") void AddHealth(float Amount);
    UFUNCTION(BlueprintCallable, Category="Inventory") void AddArmor(float Amount);
    UFUNCTION(BlueprintCallable, Category="Inventory") void AddAmmo(int32 Amount, bool bForPrimary);
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Inventory") float Armor = 0.0f;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="Inventory") float MaxArmor = 100.0f;
    UFUNCTION(BlueprintCallable, Category="Combat") void ReceiveDamage(float Amount);
    UFUNCTION(BlueprintCallable, Category="Combat") void FireWeapon();
    UFUNCTION(BlueprintCallable, Category="Combat") void ReloadWeapon();
    UFUNCTION(BlueprintCallable, Category="Combat") void SwitchWeapon();
    void TryReviveAlly();
    void TryInteract();
    void EquipPickupWeapon(bool bPrimaryWeapon);
    void ToggleParachute();
    void CompleteAllyRevive();
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Camera") class USpringArmComponent* CameraBoom;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Camera") class UCameraComponent* FollowCamera;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="Combat") float MaxHealth = 100.0f;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") float Health = 100.0f;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 ActiveWeaponSlot = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 MagazineAmmo = 30;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 PrimaryMagazineAmmo = 30;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 RifleReserveAmmo = 120;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 SecondaryMagazineAmmo = 5;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Combat") int32 SecondaryReserveAmmo = 30;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Movement") bool bIsSprinting = false;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Movement") bool bIsAiming = false;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Movement") bool bIsCrouchedLocal = false;
protected:
    virtual void BeginPlay() override;
    void MoveForward(float Value);
    void MoveRight(float Value);
    void Turn(float Value);
    void LookUp(float Value);
    void StartJump();
    void StopJump();
    void StartSprint();
    void StopSprint();
    void ToggleCrouch();
    void StartAim();
    void StopAim();
    void FinishReload();
    void FinishShotCooldown();
    void StartParachuteDrop();
    void EndParachute();
    void ProcessMobileTouch(float DeltaSeconds);
    int32 GetMobileTouchRole(const FVector2D& Position, float ScreenW, float ScreenH) const;
    bool bTouchWasDown[5] = {false,false,false,false,false};
    int32 TouchRole[5] = {0,0,0,0,0};
    FVector2D TouchStart[5];
    FVector2D TouchLast[5];
    bool bMobileFireHeld = false;
    bool bMobileStickActive = false;
    bool bSettingsMenuOpen = false;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Mobile Controls") bool bGyroAimEnabled = false;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Mobile Controls") bool bGyroOnlyWhileAiming = true;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Mobile Controls", meta=(ClampMin="0.1",ClampMax="3.0")) float GyroSensitivity = 0.65f;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Mobile Controls", meta=(ClampMin="0.01",ClampMax="0.3")) float GyroDeadZone = 0.035f;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Mobile Controls", meta=(ClampMin="0.02",ClampMax="0.2")) float TouchLookSensitivity = 0.075f;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Mobile Controls", meta=(ClampMin="0.05",ClampMax="0.35")) float JoystickDeadZone = 0.14f;
    int32 TouchSensitivityPreset = 2;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Mobile Controls") int32 MobileGraphicsPreset = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Mobile Controls") float MobileHudScale = 1.0f;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Mobile Controls") int32 MobileHudLayoutProfile = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Mobile Controls") TArray<FVector2D> MobileHudButtonPositions;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Mobile Controls") TArray<float> MobileHudButtonScales;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Mobile Controls") TArray<float> MobileHudButtonOpacities;
    float TouchHoldSeconds[5] = {0,0,0,0,0};
    bool bMobileHudEditMode = false;
    int32 ActiveHudDragIndex = INDEX_NONE;
    FVector2D MobileStickAxis = FVector2D::ZeroVector;
    void ApplyWeaponSlot();
    FTimerHandle ReloadTimer;
    FTimerHandle FireCooldownTimer;
    FTimerHandle AllyReviveTimer;
    FTimerHandle DropStartTimer;
    UPROPERTY(VisibleAnywhere, Category="Movement") class UStaticMeshComponent* ParachuteCanopy;
    bool bParachuteDeployed = false;
    bool bDropStarted = false;
    float OriginalGravityScale = 1.0f;
    TWeakObjectPtr<class ARebelBotCharacter> ReviveTarget;
    bool bCanFire = true;
    bool bIsReloading = false;
    float HipWalkSpeed = 520.0f;
    float SprintWalkSpeed = 760.0f;
    float AimWalkSpeed = 300.0f;
    float HipCameraFOV = 90.0f;
    float AimCameraFOV = 68.0f;
    float FireInterval = 0.12f;
    float WeaponDamage = 18.0f;
    int32 WeaponMagazineSize = 30;
};
