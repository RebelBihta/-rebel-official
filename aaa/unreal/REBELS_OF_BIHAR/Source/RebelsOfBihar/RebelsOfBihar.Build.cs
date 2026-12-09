using UnrealBuildTool;
public class RebelsOfBihar : ModuleRules
{
    public RebelsOfBihar(ReadOnlyTargetRules Target) : base(Target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new string[] { "Core", "CoreUObject", "Engine", "InputCore", "AIModule", "NavigationSystem", "GameplayTasks", "UMG", "ProceduralMeshComponent" });
    }
}
