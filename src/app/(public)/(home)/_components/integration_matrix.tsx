"use client";

import { Heading } from "@/components/marketing/home/SectionContainer";
import { Callout } from "@/components/ui/Callout";
import { CodeBlock } from "@/components/ui/CodeBlock";

interface IntegrationMatrixProps {
  gdscriptCode?: string;
  csharpCode?: string;
}

export default function IntegrationMatrix({
  gdscriptCode = "",
  csharpCode = "",
}: IntegrationMatrixProps) {
  const filename = true ? "camera_rig.gd" : "CameraRig.cs";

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

      <div className="lg:col-span-7 flex flex-col max-h-124 lg:max-h-96">
        <CodeBlock
          title={filename}
          variants={[
            { lang: "gdscript", label: "GDScript", code: gdscriptCode },
            { lang: "csharp", label: "C# (.NET)", code: csharpCode },
          ]}
        />
      </div>
    </div>
  );
}
