#include "RebelHUD.h"
#include "RebelCharacter.h"
#include "RebelGameMode.h"
#include "RebelSafeZone.h"
#include "EngineUtils.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "GameFramework/PlayerController.h"
#include "HAL/Platform.h"
#include "HAL/PlatformMemory.h"

void ARebelHUD::DrawHUD()
{
    Super::DrawHUD();
    if (!Canvas || !PlayerOwner) return;
    ARebelCharacter* Player = Cast<ARebelCharacter>(PlayerOwner->GetPawn());
    ARebelGameMode* GM = GetWorld() ? Cast<ARebelGameMode>(GetWorld()->GetAuthGameMode()) : nullptr;
    if (!Player || !GM || !GEngine) return;

#if PLATFORM_ANDROID
    // Responsive touch HUD: left virtual stick + right-side combat cluster.
    const float SW = Canvas->ClipX, SH = Canvas->ClipY;
    const float Unit = FMath::Min(SW,SH);
    const FVector2D StickPos = Player->GetMobileHudButtonPosition(9);
    const float StickX = SW * StickPos.X, StickY = SH * StickPos.Y, StickR = Unit * 0.105f * Player->GetMobileHudScale() * Player->GetMobileHudButtonScale(9);
    Canvas->SetDrawColor(FColor(220,220,230,uint8(65.0f*Player->GetMobileHudButtonOpacity(9))));
    Canvas->DrawRect(StickX-StickR,StickY-StickR,StickR*2,StickR*2);
    const FVector2D StickAxis = Player->GetMobileStickAxis();
    const float KnobX = StickX + StickAxis.X * StickR * 0.62f;
    const float KnobY = StickY + StickAxis.Y * StickR * 0.62f;
    Canvas->SetDrawColor(FColor(220,220,230,Player->IsMobileStickActive() ? 210 : 125));
    Canvas->DrawRect(KnobX-Unit*0.032f,KnobY-Unit*0.032f,Unit*0.064f,Unit*0.064f);
    const auto TouchButton = [this,Unit,Player](float NX,float NY,const TCHAR* Label,bool bPrimary,int32 ControlIndex)
    {
        const float ButtonScale = ControlIndex>=0 ? Player->GetMobileHudButtonScale(ControlIndex) : 1.0f;
        const float ButtonOpacity = ControlIndex>=0 ? Player->GetMobileHudButtonOpacity(ControlIndex) : 0.65f;
        const float Size = Unit * (bPrimary ? 0.105f : 0.075f) * Player->GetMobileHudScale() * ButtonScale;
        const float BX = Canvas->ClipX*NX, BY = Canvas->ClipY*NY;
        Canvas->SetDrawColor(bPrimary ? FColor(190,35,45,uint8(230.0f*ButtonOpacity)) : FColor(35,42,55,uint8(230.0f*ButtonOpacity)));
        Canvas->DrawRect(BX-Size*0.5f,BY-Size*0.5f,Size,Size);
        Canvas->SetDrawColor(FColor::White);
        Canvas->DrawText(GEngine->GetSmallFont(),Label,BX-Size*0.34f,BY-8.0f);
    };
    const FVector2D B0=Player->GetMobileHudButtonPosition(0), B1=Player->GetMobileHudButtonPosition(1), B2=Player->GetMobileHudButtonPosition(2);
    const FVector2D B3=Player->GetMobileHudButtonPosition(3), B4=Player->GetMobileHudButtonPosition(4), B5=Player->GetMobileHudButtonPosition(5);
    const FVector2D B6=Player->GetMobileHudButtonPosition(6), B7=Player->GetMobileHudButtonPosition(7), B8=Player->GetMobileHudButtonPosition(8);
    const FVector2D B10=Player->GetMobileHudButtonPosition(10), B11=Player->GetMobileHudButtonPosition(11), B12=Player->GetMobileHudButtonPosition(12);
    TouchButton(B0.X,B0.Y,TEXT("FIRE"),true,0);
    TouchButton(B1.X,B1.Y,TEXT("ADS"),false,1);
    TouchButton(B2.X,B2.Y,TEXT("JUMP"),false,2);
    TouchButton(B3.X,B3.Y,TEXT("CROUCH"),false,3);
    TouchButton(B4.X,B4.Y,TEXT("RELOAD"),false,4);
    TouchButton(B5.X,B5.Y,TEXT("SWAP"),false,5);
    TouchButton(B6.X,B6.Y,TEXT("USE"),false,6);
    TouchButton(B7.X,B7.Y,TEXT("CHUTE"),false,7);
    TouchButton(B8.X,B8.Y,TEXT("SPRINT"),false,8);
    const FString HudScaleLabel = FString::Printf(TEXT("HUD %.0f%%"),Player->GetMobileHudScale()*100.0f);
    TouchButton(0.48f,0.65f,*HudScaleLabel,false,-1);
    TouchButton(B10.X,B10.Y,TEXT("SENS"),false,10);
    const TCHAR* GraphicsLabel = Player->GetMobileGraphicsPreset()==0 ? TEXT("GFX LOW") : (Player->GetMobileGraphicsPreset()==1 ? TEXT("GFX MID") : TEXT("GFX HIGH"));
    TouchButton(B11.X,B11.Y,GraphicsLabel,false,11);
    TouchButton(B12.X,B12.Y,Player->IsGyroAimEnabled() ? TEXT("GYRO ON") : TEXT("GYRO OFF"),false,12);
    TouchButton(0.95f,0.08f,(Player->IsSettingsMenuOpen() ? TEXT("BACK") : Player->IsMobileHudEditMode() ? TEXT("DONE") : TEXT("MENU")),false,-1);
    const FPlatformMemoryStats MemStats = FPlatformMemory::GetStats();
    Canvas->SetDrawColor(FColor(235,235,245,220));
    Canvas->DrawText(GEngine->GetSmallFont(),FString::Printf(TEXT("FPS %.0f  FREE RAM %d MB"),GEngine->GetAverageFPS(),int32(MemStats.AvailablePhysical/(1024ull*1024ull))),SW-260.0f,SH-34.0f);
    if (Player->IsSettingsMenuOpen())
    {
        Canvas->SetDrawColor(FColor(5,7,12,235));
        Canvas->DrawRect(SW*0.28f,SH*0.20f,SW*0.44f,SH*0.76f);
        Canvas->SetDrawColor(FColor(190,35,45,255));
        Canvas->DrawRect(SW*0.28f,SH*0.20f,SW*0.44f,5.0f);
        Canvas->SetDrawColor(FColor::White);
        Canvas->DrawText(GEngine->GetLargeFont(),TEXT("REBEL SETTINGS"),SW*0.39f,SH*0.23f);
        const auto MenuLine = [this,SW,SH](float Y,const FString& Label)
        {
            Canvas->SetDrawColor(FColor(40,48,62,245));
            Canvas->DrawRect(SW*0.34f,SH*Y,SW*0.32f,SH*0.075f);
            Canvas->SetDrawColor(FColor::White);
            Canvas->DrawText(GEngine->GetSmallFont(),Label,SW*0.37f,SH*Y+SH*0.025f);
        };
        MenuLine(0.34f,TEXT("RESUME"));
        MenuLine(0.46f,FString::Printf(TEXT("GRAPHICS: %s"),Player->GetMobileGraphicsPreset()==0?TEXT("LOW"):Player->GetMobileGraphicsPreset()==1?TEXT("MID"):TEXT("HIGH")));
        MenuLine(0.58f,Player->IsGyroAimEnabled()?TEXT("GYRO: ON"):TEXT("GYRO: OFF"));
        MenuLine(0.70f,FString::Printf(TEXT("LOOK SENSITIVITY: %.2fx"),Player->GetTouchLookSensitivity()/0.075f));
        MenuLine(0.82f,FString::Printf(TEXT("JOYSTICK DEAD-ZONE: %.2f"),Player->GetJoystickDeadZone()));
        Canvas->SetDrawColor(FColor(40,48,62,245));
        Canvas->DrawRect(SW*0.34f,SH*0.90f,SW*0.32f,SH*0.06f);
        Canvas->SetDrawColor(FColor::White);
        const TCHAR* LayoutName = Player->GetMobileHudLayoutProfile()==0?TEXT("DEFAULT"):Player->GetMobileHudLayoutProfile()==1?TEXT("LEFT"):TEXT("COMPACT");
        Canvas->DrawText(GEngine->GetSmallFont(),FString::Printf(TEXT("LAYOUT: %s"),LayoutName),SW*0.37f,SH*0.915f);
        Canvas->DrawText(GEngine->GetSmallFont(),TEXT("EDIT HUD"),SW*0.56f,SH*0.915f);
    }
    if (Player->IsMobileHudEditMode())
    {
        Canvas->SetDrawColor(FColor(190,35,45,230));
        Canvas->DrawRect(SW*0.28f,SH*0.16f,SW*0.44f,SH*0.055f);
        Canvas->SetDrawColor(FColor::White);
        Canvas->DrawText(GEngine->GetSmallFont(),TEXT("DRAG: MOVE  |  TAP: SIZE  |  HOLD: OPACITY  |  DONE"),SW*0.31f,SH*0.175f);
    }
    Canvas->SetDrawColor(FColor(235,235,245,220));
    Canvas->DrawText(GEngine->GetSmallFont(),FString::Printf(TEXT("LOOK %.2fx"),Player->GetTouchLookSensitivity()/0.075f),SW*0.48f-35.0f,SH*0.73f);
#endif

    const float X = 36.0f;
#if PLATFORM_ANDROID
    const float Y = 92.0f;
#else
    const float Y = Canvas->ClipY - 116.0f;
#endif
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

    // Show surviving allied follower bots in Duo/Squad.
    float AllyY = Y + 78.0f;
    int32 AllyNumber = 0;
    for (TActorIterator<ARebelBotCharacter> BotIt(GetWorld()); BotIt; ++BotIt)
    {
        ARebelBotCharacter* Ally = *BotIt;
        if (!Ally || Ally->GetTeamId() != 0 || Ally->IsEliminated()) continue;
        ++AllyNumber;
        const FString AllyText = Ally->IsKnockedDown()
            ? FString::Printf(TEXT("ALLY %d   DOWN - PRESS E"), AllyNumber)
            : FString::Printf(TEXT("ALLY %d   HP %d"), AllyNumber, FMath::RoundToInt(Ally->GetHealth()));
        Canvas->SetDrawColor(Ally->IsKnockedDown() ? FColor(245,175,65,255) : FColor(90,220,145,255));
        Canvas->DrawText(GEngine->GetSmallFont(), AllyText, X, AllyY);
        AllyY += 19.0f;
    }

    Canvas->SetDrawColor(FColor(230,230,235,255));
    Canvas->DrawText(GEngine->GetSmallFont(), TEXT("E  INTERACT / REVIVE     P  PARACHUTE"), X, Canvas->ClipY - 28.0f);
    const FString MatchText = FString::Printf(TEXT("ALIVE %d   KILLS %d"),
        GM->RemainingCombatants, GM->PlayerKills);
    Canvas->DrawText(GEngine->GetSmallFont(), MatchText, Canvas->ClipX - 230.0f, 38.0f);
    const FString ScoreText = FString::Printf(TEXT("MATCH PTS %d   TIME %02d:%02d"),
        GM->PrototypeRankPoints, GM->SurvivalSeconds / 60, GM->SurvivalSeconds % 60);
    Canvas->DrawText(GEngine->GetSmallFont(), ScoreText, Canvas->ClipX - 230.0f, 60.0f);
    const FString TeamText = FString::Printf(TEXT("FORMAT %s   TEAM SIZE %d"),
        GM->TeamFormat == ERebelTeamFormat::Squad ? TEXT("SQUAD") :
        GM->TeamFormat == ERebelTeamFormat::Duo ? TEXT("DUO") : TEXT("SOLO"), GM->TeamSize);
    Canvas->DrawText(GEngine->GetSmallFont(), TeamText, Canvas->ClipX - 230.0f, 104.0f);
    for (TActorIterator<ARebelSafeZone> It(GetWorld()); It; ++It)
    {
        const FString ZoneText = FString::Printf(TEXT("SAFE ZONE %.0f m"),
            It->GetCurrentRadius() / 100.0f);
        Canvas->DrawText(GEngine->GetSmallFont(), ZoneText, Canvas->ClipX - 230.0f, 82.0f);
        break;
    }

    if (GM->MatchState == ERebelMatchState::Waiting)
    {
        Canvas->SetDrawColor(FColor(255,220,130,255));
        Canvas->DrawText(GEngine->GetLargeFont(), TEXT("DROP SEQUENCE - PREPARE TO LAND"), Canvas->ClipX * 0.5f - 180.0f, Canvas->ClipY * 0.28f);
    }
    else if (GM->MatchState == ERebelMatchState::Victory || GM->MatchState == ERebelMatchState::Defeat)
    {
        const FString Result = GM->MatchState == ERebelMatchState::Victory
            ? FString::Printf(TEXT("REBEL WINNER  |  #1  |  %d PTS"), GM->PrototypeRankPoints)
            : FString::Printf(TEXT("ELIMINATED  |  #%d  |  %d PTS"), GM->FinalPlacement, GM->PrototypeRankPoints);
        const float TextX = Canvas->ClipX * 0.5f - 90.0f;
        Canvas->SetDrawColor(FColor::White);
        Canvas->DrawText(GEngine->GetLargeFont(), Result, TextX, Canvas->ClipY * 0.35f);
    }
}