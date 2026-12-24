import { Hero } from "@/components/marketing/home/Hero";
import { PillarCards } from "@/components/marketing/home/PillarCards";
import { ApiPreviewSection } from "@/components/marketing/home/ApiPreviewSection";
import { FinalBanner } from "@/components/marketing/home/FinalBanner";

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center flex-1">
      <Hero className="max-w-6xl mx-auto pt-24 px-4" />

      <div className="max-w-6xl mx-auto grid gap-20 py-8 pt-18 pb-24">
        <PillarCards className="mx-4" />
        <ApiPreviewSection
          className="mx-4"
          gdscriptCode={gdscriptCode}
        />

        <FinalBanner className="mx-4" />
      </div>
    </div>
  );
}

const gdscriptCode = `enum Mode { WALK, RUN }

func _ready() -> void:
	DCKit.register_method("player.heal", heal, "Heals the player.")
	DCKit.register_method("player.mode", set_mode, "Sets the movement mode.")

func _unhandled_key_input(event: InputEvent) -> void:
	if event.is_pressed() and not event.is_echo() and event.keycode == KEY_QUOTELEFT:
		DCKit.toggle_console()

func heal(amount: float = 10.0) -> String:
	return "healed %s" % amount

func set_mode(mode: Mode) -> String:
	return "mode %s" % Mode.keys()[mode]

func _exit_tree() -> void:
	DCKit.unregister("player.heal")
	DCKit.unregister("player.mode")
`;
