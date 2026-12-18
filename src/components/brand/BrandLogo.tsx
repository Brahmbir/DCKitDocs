import Image from "@/components/util/image";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  name?: string;
  className?: string;
}

export function BrandLogo({ name, className }: BrandLogoProps) {
  return (
    <div
      className={cn(
        "group flex items-center gap-2 text-left shrink-0",
        className,
      )}
    >
      <div className="w-8 h-8 flex items-center justify-center text-fd-primary transition-transform group-hover:scale-105">
        <Image
          src="/logos/icon.svg"
          alt="DCKit Icon"
          width={20}
          height={20}
          className="w-full h-full p-1"
        />
      </div>
      {name && (
        <span className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-fd-foreground transition-colors group-hover:text-fd-primary">
          {name}
        </span>
      )}
    </div>
  );
}
