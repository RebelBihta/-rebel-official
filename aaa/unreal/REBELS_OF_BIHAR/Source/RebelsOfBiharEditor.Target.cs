using UnrealBuildTool;
public class RebelsOfBiharEditorTarget : TargetRules
{
    public RebelsOfBiharEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.V2;
        ExtraModuleNames.Add("RebelsOfBihar");
    }
}
