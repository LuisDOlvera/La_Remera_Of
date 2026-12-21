import Image from "next/image";

const ENLACES = [
  ["Catálogo", "#catalogo"],
  ["Temáticas", "#tematicas"],
  ["Personaliza", "#personaliza"],
  ["Nosotros", "#nosotros"],
  ["Opiniones", "#opiniones"],
  ["Contacto", "#contacto"],
] as const;

export function Encabezado() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-5 pt-4 lg:px-12 lg:pt-6">
      <a href="#inicio" className="shrink-0 rounded-full">
        <Image
          src="/logo.webp"
          alt="La Remera, inicio"
          width={700}
          height={706}
          sizes="112px"
          loading="eager"
          className="w-21 lg:w-28"
        />
      </a>
      <nav aria-label="Principal" className="hidden flex-1 pt-5 pl-6 xl:block">
        <ul className="flex gap-7 text-lg font-bold xl:gap-8">
          {ENLACES.map(([nombre, destino], i) => (
            <li key={destino} className={i === 3 ? "ml-auto" : ""}>
              <a
                href={destino}
                className="underline-offset-6 hover:underline hover:decoration-3"
              >
                {nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <details className="group relative mt-3 xl:hidden">
        <summary className="bg-marino flex min-h-12 cursor-pointer list-none items-center rounded-[10px] px-5 text-lg font-extrabold text-white [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Menú</span>
          <span className="hidden group-open:inline">Cerrar</span>
        </summary>
        <nav
          aria-label="Principal"
          className="shadow-estampa absolute top-14 right-0 w-60 rounded-xl bg-white p-3"
        >
          <ul>
            {ENLACES.map(([nombre, destino]) => (
              <li key={destino}>
                <a
                  href={destino}
                  className="hover:bg-celeste block rounded-lg px-4 py-3 text-lg font-bold"
                >
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>
    </header>
  );
}
