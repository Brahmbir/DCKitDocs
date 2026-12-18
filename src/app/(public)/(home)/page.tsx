import Footer from "../../../components/marketing/shared/footer";
import FinalBanner from "./_components/FinalBanner";

import Section from "@/components/marketing/home/SectionContainer";
import { Hero } from "@/components/marketing/home/Hero";
import { PillarCards } from "@/components/marketing/home/PillarCards";
import { ApiPreviewSection } from "@/components/marketing/home/ApiPreviewSection";

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center flex-1">
      <Hero className="max-w-6xl mx-auto pt-24 px-4" />

      <div className="max-w-6xl mx-auto grid gap-20 py-8 pt-18 pb-24">
        <PillarCards />
        <Section>
          <ApiPreviewSection
            csharpCode={csharpCode}
            gdscriptCode={gdscriptCode}
          />
        </Section>
        <Section>
          <FinalBanner />
        </Section>
      </div>
      <Footer />
    </div>
  );
}

const gdscriptCode = `func _ready() -> void:
    # Initialize and register custom free camera commands.
	_register_commands()

func _register_commands() -> void:
	DCKit.register_def(
		DCDefinition
		.new(
			"toggle_free_cam",
			func(_ctx: DCContext) -> DCResult:
				toggle_free_cam()

				DCKit.hide_console()
				return DCResult.ok("Free cam [b]%s[/b]." % ("on" if free_cam else "off")),
			"Toggles the free-flying camera.",
			[],
		)
		.alias("tfc")
	)

	DCKit.register_def(
		DCDefinition
		.new(
			"set_free_cam",
			func(ctx: DCContext) -> DCResult:
				var enabled: bool = (await ctx.arg(0)).value.as_bool()

				if free_cam != enabled:
					toggle_free_cam()

				return DCResult.ok("Free cam [b]%s[/b]." % ("on" if free_cam else "off")),
			"Enables or disables the free-flying camera.",
			[DCDefinition.Param.new("switch").describe("on or off")],
		)
		.alias("sfc")
	)
`;

const csharpCode = `using Godot;

public override void _Ready()
{
    // Initialize and register custom free camera commands.
    RegisterCommands();
}

private void RegisterCommands()
{
    DCKit.RegisterDef(
        new DCDefinition(
            "toggle_free_cam",
            (DCContext ctx) =>
            {
                ToggleFreeCam();
                DCKit.HideConsole();

                return DCResult.Ok(
                    $"Free cam [b]{(freeCam ? "on" : "off")}[/b]."
                );
            },
            "Toggles the free-flying camera.",
            Array.Empty<DCDefinition.Param>()
        ).Alias("tfc")
    );

    DCKit.RegisterDef(
        new DCDefinition(
            "set_free_cam",
            async (DCContext ctx) =>
            {
                bool enabled = (await ctx.Arg(0)).Value.AsBool();

                if (freeCam != enabled)
                    ToggleFreeCam();

                DCKit.HideConsole();

                return DCResult.Ok(
                    $"Free cam [b]{(freeCam ? "on" : "off")}[/b]."
                );
            },
            "Enables or disables the free-flying camera.",
            new[]
            {
                new DCDefinition.Param("switch")
                    .Describe("on or off")
            }
        ).Alias("sfc")
    );
}
`;
