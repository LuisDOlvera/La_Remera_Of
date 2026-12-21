import type { ReactNode } from "react";

/** Estampa del álbum: borde blanco, fondo de color, número y nombre. */
export function Estampa({
  numero,
  nombre,
  fondo,
  className = "",
  orden = 0,
  sinMargen = false,
  children,
}: {
  numero: string;
  nombre: string;
  /** Clase de color de fondo, por ejemplo `bg-turquesa`. */
  fondo: string;
  className?: string;
  orden?: number;
  /** La imagen o el video llena toda la estampa. */
  sinMargen?: boolean;
  children: ReactNode;
}) {
  return (
    <li className={className}>
      <figure
        className="animate-pegar shadow-estampa ease-pegar rounded-[10px] bg-white p-2.5 transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.02]"
        style={{ animationDelay: `${orden * 90}ms` }}
      >
        <div
          className={`overflow-hidden rounded-sm ${sinMargen ? "" : "px-[2%] py-[6%]"} ${fondo}`}
        >
          {children}
        </div>
        <figcaption className="flex gap-2 pt-2.5 pb-0.5 pl-1 text-base leading-tight font-extrabold">
          <span className="text-naranja-tinta tabular-nums">{numero}</span>
          {nombre}
        </figcaption>
      </figure>
    </li>
  );
}
