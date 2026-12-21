"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Playera } from "./playera";

const TIPOS = ["image/jpeg", "image/png", "image/webp"];
const MAX_MB = 10;

/** Casilla 000: muestra la imagen del visitante sobre una playera, sin subirla. */
export function Casilla() {
  const input = useRef<HTMLInputElement>(null);
  const [vista, setVista] = useState<string>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (vista) return () => URL.revokeObjectURL(vista);
  }, [vista]);

  function elegir(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0];
    evento.target.value = "";
    if (!archivo) return;
    if (!TIPOS.includes(archivo.type)) {
      setError("Ese archivo no es una imagen JPG, PNG o WebP. Elige otro.");
      return;
    }
    if (archivo.size > MAX_MB * 1024 * 1024) {
      setError(`La imagen pesa más de ${MAX_MB} MB. Elige una más ligera.`);
      return;
    }
    setError(undefined);
    setVista(URL.createObjectURL(archivo));
  }

  return (
    <div className="bg-naranja-claro border-tinta flex min-h-72 flex-col rounded-xl border-4 border-dashed p-5 lg:min-h-88 lg:p-6">
      {vista ? (
        <div className="animate-pegar -mx-2 -mt-3" key={vista}>
          <Playera color="blanca" sizes="320px" prioridad>
            {/* eslint-disable-next-line @next/next/no-img-element -- vista local, no pasa por el servidor */}
            <img
              src={vista}
              alt="Tu imagen sobre una playera blanca"
              className="size-full object-contain"
              onError={() => {
                setVista(undefined);
                setError("No pudimos abrir esa imagen. Prueba con otra.");
              }}
            />
          </Playera>
        </div>
      ) : (
        <>
          <p
            aria-hidden="true"
            className="text-7xl leading-none font-black [font-stretch:80%]"
          >
            000
          </p>
          <p className="mt-3 text-xl leading-snug font-semibold">
            Pega tu idea aquí: una foto, un dibujo o una imagen con tu frase.
          </p>
        </>
      )}
      <p role="status" className="py-3 text-base leading-snug font-bold">
        {error ?? (vista ? "Así se vería tu idea." : "")}
      </p>
      <input
        ref={input}
        type="file"
        accept={TIPOS.join(",")}
        onChange={elegir}
        aria-label="Elegir imagen"
        className="hidden"
      />
      <button
        type="button"
        onClick={() => input.current?.click()}
        className="bg-marino hover:bg-tinta mt-auto min-h-16 rounded-[10px] px-4 text-xl font-extrabold text-white transition-colors"
      >
        {vista ? "Cambiar imagen" : "Subir mi idea"}
      </button>
    </div>
  );
}
