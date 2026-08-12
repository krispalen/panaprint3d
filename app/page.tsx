import Instagram from "./Instagram";
import Logo from "./Logo";
import Whatsapp from "./Whatsapp";
import FB from "./FB";

export default function Home() {
  return (
    <section className="min-h-svh w-full bg-[url(/background_mobile.png)] bg-cover bg-top bg-no-repeat flex items-center justify-center md:bg-[url(/background.png)] md:bg-cover md:bg-center">
      <div className="bg-black/30 w-full h-screen absolute inset-0" />

      <div className="z-7 flex flex-col items-center justify-center w-full">
        <div className="w-full max-w-6xl">
          <Logo />
        </div>

        <p className="text-center text-white text-2xl mt-4 max-w-xl font-bold">
          De protótipos rápidos a produtos personalizados em escala a
          PanaPrint3D entrega impressão 3D de nível profissional para makers,
          engenheiros e empresas de todos os tamanhos.
        </p>

        <a
          className="bg-white text-black py-4 px-8 rounded-xl font-bold mt-8 hover:-translate-y-1 transition-transform"
          href="https://wa.me/5567992683794"
        >
          SOLICITAR ORÇAMENTO
        </a>

        <div className="flex items-center justify-center gap-8 mt-8">
          <a
            href="https://www.instagram.com/panaprint3d/"
            className="bg-white p-3 rounded-full hover:-translate-y-1 transition-transform"
            target="_blank"
          >
            <Instagram />
          </a>
          <a
            className="bg-white p-3 rounded-full hover:-translate-y-1 transition-transform"
            target="_blank"
            href="https://wa.me/5567992683794"
          >
            <Whatsapp />
          </a>
          <a
            href="https://www.instagram.com/panaprint3d/"
            className="bg-white p-3 rounded-full hover:-translate-y-1 transition-transform"
            target="_blank"
          >
            <FB />
          </a>
        </div>
      </div>
    </section>
  );
}
