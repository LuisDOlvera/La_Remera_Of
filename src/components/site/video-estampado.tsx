"use client";

import { useEffect, useRef, useState } from "react";

/** Video en bucle del Hero. Muestra el póster si se prefiere menos movimiento. */
export function VideoEstampado() {
  const video = useRef<HTMLVideoElement>(null);
  const pausadoPorUsuario = useRef(false);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    pausadoPorUsuario.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) el.pause();
        // Si el navegador bloquea la reproducción, queda el póster.
        else if (!pausadoPorUsuario.current) el.play().catch(() => {});
      },
      { threshold: 0.25 },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  function alternar() {
    const el = video.current;
    if (!el) return;
    pausadoPorUsuario.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <div className="relative">
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        poster="/video/estampado.webp"
        width={900}
        height={900}
        onPlay={() => setActivo(true)}
        onPause={() => setActivo(false)}
        aria-label="Una mano retira la película y revela el estampado «No manches» sobre una playera azul marino"
        className="aspect-square w-full object-cover"
      >
        <source src="/video/estampado.webm" type="video/webm" />
        <source src="/video/estampado.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={alternar}
        aria-label={activo ? "Pausar video" : "Reproducir video"}
        className="bg-marino hover:bg-tinta absolute right-2 bottom-2 grid size-11 place-items-center rounded-lg text-white transition-colors"
      >
        <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
          <path
            d={activo ? "M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" : "M5 3l12 7-12 7z"}
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}
