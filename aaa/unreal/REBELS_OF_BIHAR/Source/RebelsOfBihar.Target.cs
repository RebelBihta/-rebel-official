using UnrealBuildTool;
public class RebelsOfBiharTarget : TargetRules
{
    public RebelsOfBiharTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.V2;
        ExtraModuleNames.Add("RebelsOfBihar");
    }
}
