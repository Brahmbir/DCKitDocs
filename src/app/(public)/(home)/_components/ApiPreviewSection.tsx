import { Heading } from "@/components/marketing/home/SectionContainer";
import { Callout } from "@/components/ui/Callout";
import { CodeBlock } from "@/components/ui/CodeBlock";

interface ApiPreviewSectionProps {
  gdscriptCode?: string;
  csharpCode?: string;
}

export default function ApiPreviewSection({
  gdscriptCode = "",
  csharpCode = "",
}: ApiPreviewSectionProps) {
  const filename = true ? "" : "";

  return (
    <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-min">
      <div className="lg:col-span-5 flex flex-col gap-gutter-md">
        <Heading
          tagLine="Zero-Friction Integration"
          heading="Register commands in one call."
        />

        <p className="font-body text-sm leading-6 py-2 text-left text-pretty">
          Enable the plugin in Project Settings and DCKit wires up its autoload
          singleton, variable store, and console UI automatically. Register
          commands anywhere in your scene tree or run them programmatically from
          GDScript.
        </p>

        <Callout title="Release-Safe by Default">
          <p className="font-body text-sm leading-5 text-pretty">
            The console UI spawns automatically in debug builds and stays
            disabled in release exports unless explicitly enabled.
          </p>
        </Callout>
      </div>

      <CodeBlock
        className="lg:col-span-7"
        size="md"
        title="CameraRig"
        variants={[
          {
            filename: "camera_rig.gd",
            lang: "gdscript",
            label: "GDScript",
            code: gdscriptCode,
          },
          {
            filename: "CameraRig.cs",
            lang: "csharp",
            label: "C# (.NET)",
            code: csharpCode,
          },
        ]}
      />
    </div>
  );
}
