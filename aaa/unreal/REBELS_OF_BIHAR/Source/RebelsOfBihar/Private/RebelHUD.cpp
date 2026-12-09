#include "RebelHUD.h"
#include "RebelCharacter.h"
#include "RebelGameMode.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "GameFramework/PlayerController.h"

void ARebelHUD::DrawHUD()
{
    Super::DrawHUD();
    if (!Canvas || !PlayerOwner) return;
    ARebelCharacter* Player = Cast<ARebelCharacter>(PlayerOwner->GetPawn());
    ARebelGameMode* GM = GetWorld() ? Cast<ARebelGameMode>(GetWorld()->GetAuthGameMode()) : nullptr;
    if (!Player || !GM || !GEngine) return;

    const float X = 36.0f;
    const float Y = Canvas->ClipY - 116.0f;
    const float BarW = 250.0f;
    const float BarH = 16.0f;
    Canvas->SetDrawColor(FColor(18,18,22,210));
    Canvas->DrawRect(X, Y, BarW, BarH);
    Canvas->SetDrawColor(FColor(190,35,45,255));
    Canvas->DrawRect(X, Y, BarW * (Player->Health / FMath::Max(1.0f, Player->MaxHealth)), BarH);
    Canvas->SetDrawColor(FColor::White);
    Canvas->DrawText(GEngine->GetSmallFont(), FString::Printf(TEXT("HP %d   ARMOR %d"),
        FMath::RoundToInt(Player->Health), FMath::RoundToInt(Player->Armor)), X, Y - 22.0f);

    Canvas->SetDrawColor(FColor(18,18,22,210));
    Canvas->DrawRect(X, Y + 25.0f, BarW, BarH);
    Canvas->SetDrawColor(FColor(45,115,210,255));
    Canvas->DrawRect(X, Y + 25.0f, BarW * (Player->Armor / FMath::Max(1.0f, Player->MaxArmor)), BarH);

    const FString AmmoText = FString::Printf(TEXT("AMMO %d   RESERVE %d"),
        Player->MagazineAmmo, Player->ActiveWeaponSlot == 0 ? Player->RifleReserveAmmo : Player->SecondaryReserveAmmo);
    Canvas->SetDrawColor(FColor::White);
    Canvas->DrawText(GEngine->GetSmallFont(), AmmoText, X, Y + 52.0f);

    const FString MatchText = FString::Printf(TEXT("ALIVE %d   KILLS %d"),
        GM->RemainingCombatants, GM->PlayerKills);
    Canvas->DrawText(GEngine->GetSmallFont(), MatchText, Canvas->ClipX - 230.0f, 38.0f);

    if (GM->MatchState == ERebelMatchState::Victory || GM->MatchState == ERebelMatchState::Defeat)
    {
        const FString Result = GM->MatchState == ERebelMatchState::Victory ? TEXT("REBEL WINNER") : TEXT("ELIMINATED");
        const float TextX = Canvas->ClipX * 0.5f - 90.0f;
        Canvas->SetDrawColor(FColor::White);
        Canvas->DrawText(GEngine->GetLargeFont(), Result, TextX, Canvas->ClipY * 0.35f);
    }
}