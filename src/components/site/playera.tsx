import Image from "next/image";
import type { ReactNode } from "react";

export type ColorPlayera =
  "blanca" | "turquesa" | "marino" | "naranja" | "celeste";

/** Prenda lisa con un estampado colocado en el pecho. */
export function Playera({
  color,
  children,
  sizes,
  prioridad = false,
}: {
  color: ColorPlayera;
  children?: ReactNode;
  sizes: string;
  prioridad?: boolean;
}) {
  return (
    <div className="relative">
      <Image
        src={`/muestras/tee-${color}.webp`}
        alt=""
        width={1100}
        height={1100}
        sizes={sizes}
        loading={prioridad ? "eager" : "lazy"}
        className="w-full"
      />
      <div className="absolute top-[20%] left-[28%] aspect-square w-[45%]">
        {children}
      </div>
    </div>
  );
}
