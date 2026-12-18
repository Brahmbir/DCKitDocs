import Footer from "../../../components/marketing/shared/footer";
import FinalBanner from "./_components/final_banner";
import IntergrationMatrix from "./_components/integration_matrix";
import { HeroSection } from "./_components/hero_section";
import { PillarCards } from "./_components/pillar_cards";

import Section from "@/components/marketing/home/SectionContainer";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center text-center flex-1">
      <div className="relative bg-fd-background">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#66706455_0.8px,transparent_0.8px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_55%_50%_at_25%_35%,#000_0%,transparent_100%),radial-gradient(ellipse_45%_60%_at_75%_60%,#000_0%,transparent_100%),radial-gradient(ellipse_35%_35%_at_55%_15%,#000_0%,transparent_100%)] mask-no-repeat"
        />
        <div className="relative">
          <HeroSection />
        </div>
      </div>
      <div className="grid gap-20 py-8 pb-24">
        <Section>
          <PillarCards />
        </Section>
        <Section>
          <IntergrationMatrix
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
