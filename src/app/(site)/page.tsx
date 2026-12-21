import { Encabezado } from "@/components/site/encabezado";
import { Portada } from "@/components/site/portada";

export default function HomePage() {
  return (
    <>
      <Encabezado />
      <main>
        <Portada />
      </main>
    </>
  );
}
