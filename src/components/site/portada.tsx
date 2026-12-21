import { Casilla } from "./casilla";
import { Ajolote, MiAbue, NoManches } from "./disenos";
import { Estampa } from "./estampa";
import { Playera } from "./playera";
import { VideoEstampado } from "./video-estampado";

const CHICA = "(min-width: 1024px) 18vw, (min-width: 768px) 34vw, 45vw";

export function Portada() {
  return (
    <section
      id="inicio"
      className="grid lg:min-h-svh lg:grid-cols-2"
      aria-labelledby="titulo-portada"
    >
      <div className="bg-naranja lg:to-naranja-tinta px-5 pt-32 pb-10 lg:bg-linear-to-r lg:from-transparent lg:from-88% lg:px-12 lg:pt-44">
        <h1
          id="titulo-portada"
          className="text-[clamp(5rem,24vw,9rem)] leading-[0.86] font-black tracking-[-0.03em] text-white [font-stretch:78%] lg:text-[clamp(6.5rem,10.4vw,11rem)]"
        >
          Falta
          <br />
          la tuya.
        </h1>
        <div className="mt-7 grid gap-6 lg:mt-10 xl:grid-cols-[1fr_1.1fr] xl:gap-10">
          <p className="max-w-[34ch] text-xl leading-snug font-semibold xl:text-[1.375rem]">
            Trae tu idea y la hacemos playera, sudadera, taza o gorra, desde una
            pieza.
          </p>
          <div id="personaliza">
            <Casilla />
          </div>
        </div>
      </div>

      <div className="bg-celeste overflow-hidden px-5 pt-10 pb-12 lg:bg-linear-to-r lg:from-[#7fb8c6] lg:to-transparent lg:to-12% lg:px-8 lg:pt-28">
        <h2 className="sr-only">Diseños de ejemplo</h2>
        <div className="grid grid-cols-2 items-start gap-x-4 gap-y-6 md:grid-cols-[1.55fr_1fr] md:gap-x-5">
          <ul className="contents md:flex md:flex-col md:gap-6">
            <Estampa
              sinMargen
              numero="014"
              nombre="No manches"
              fondo="bg-turquesa"
              className="col-span-2 -rotate-2"
            >
              <VideoEstampado />
            </Estampa>
            <Estampa
              numero="015"
              nombre="No manches"
              fondo="bg-naranja"
              className="ml-auto hidden w-[62%] rotate-1 md:block"
              orden={3}
            >
              <Playera color="celeste" sizes="18vw" prioridad>
                <NoManches tinta="#1d2a63" fondo="#fff" />
              </Playera>
            </Estampa>
          </ul>
          <ul className="contents md:flex md:flex-col md:gap-6">
            <Estampa
              numero="027"
              nombre="Ajolote"
              fondo="bg-marino"
              className="rotate-2"
              orden={1}
            >
              <Playera color="blanca" sizes={CHICA} prioridad>
                <Ajolote cuerpo="#f7a6b8" branquias="#e8577d" tinta="#1d2a63" />
              </Playera>
            </Estampa>
            <Estampa
              numero="031"
              nombre="Mi abue"
              fondo="bg-amarillo"
              className="-rotate-1"
              orden={2}
            >
              <Playera color="turquesa" sizes={CHICA} prioridad>
                <MiAbue tinta="#1d2a63" fondo="#fff" />
              </Playera>
            </Estampa>
          </ul>
        </div>
        <p className="mt-7 text-base font-semibold">
          Diseños de ejemplo, creados para mostrar lo que podemos estampar.
        </p>
      </div>
    </section>
  );
}
