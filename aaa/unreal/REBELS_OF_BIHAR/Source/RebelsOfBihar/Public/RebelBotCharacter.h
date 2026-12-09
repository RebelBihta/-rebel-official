#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "TimerManager.h"
#include "RebelBotCharacter.generated.h"

UCLASS()
class REBELS_OF_BIHAR_API ARebelBotCharacter : public ACharacter
{
    GENERATED_BODY()
public:
    ARebelBotCharacter();
    void SetTeamId(int32 NewTeamId) { TeamId = NewTeamId; }
    void SetSquadId(int32 NewSquadId) { TeamId = NewSquadId; }
    int32 GetTeamId() const { return TeamId; }
    float GetHealth() const { return Health; }
    bool IsEliminated() const { return bEliminated; }
    bool IsKnockedDown() const { return bKnockedDown; }
    void Revive(float RestoreHealth);
    virtual void Tick(float DeltaSeconds) override;
    virtual float TakeDamage(float DamageAmount, FDamageEvent const& DamageEvent, AController* EventInstigator, AActor* DamageCauser) override;
protected:
    virtual void BeginPlay() override;
private:
    void UpdateCombatAI();
    void FireAtTarget(AActor* Target);
    void HandleBleedOut();
    void MoveTowardLocation(const FVector& Destination, float DirectInputScale);
    bool FindCoverFromTarget(const AActor* Target, FVector& OutCoverLocation) const;
    UPROPERTY(VisibleAnywhere, Category="AI") float Health = 100.0f;
    UPROPERTY(EditDefaultsOnly, Category="AI") float DetectionRange = 4200.0f;
    UPROPERTY(EditDefaultsOnly, Category="AI") float AttackRange = 1900.0f;
    UPROPERTY(EditDefaultsOnly, Category="AI") float MoveSpeed = 340.0f;
    FTimerHandle ThinkTimer;
    FTimerHandle BleedOutTimer;
    float FireCooldown = 0.0f;
    float MoveRequestCooldown = 0.0f;
    float CoverSearchCooldown = 0.0f;
    FVector CoverLocation = FVector::ZeroVector;
    bool bSeekingCover = false;
    bool bEliminated = false;
    bool bKnockedDown = false;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Team") int32 TeamId = 1;
    UPROPERTY(VisibleAnywhere) class UStaticMeshComponent* BodyVisual;
    UPROPERTY(VisibleAnywhere) class UStaticMeshComponent* HeadVisual;
};
