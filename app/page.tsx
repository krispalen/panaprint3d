import Instagram from "./Instagram";
import Logo from "./Logo";
import Whatsapp from "./Whatsapp";
import FB from "./FB";

export default function Home() {
  return (
    <section className="min-h-svh w-full bg-[url(/background_mobile.png)] bg-cover bg-center bg-no-repeat flex items-center justify-center md:bg-[url(/background.png)]">
      <div className="bg-black/30 w-full h-screen absolute inset-0" />

      <div className="z-7 flex flex-col items-center justify-center w-full">
        <div className="w-full max-w-6xl">
          <Logo />
        </div>

        <h1 className="text-center text-white text-3xl mt-4 max-w-xl font-bold">
          Transformamos suas ideias em realidade com impressão 3D em Dourados MS
        </h1>

        <p className="text-center text-white text-2xl max-w-xl font-bold">
          Presentes personalizados, chaveiros, decoração, brinquedos, brindes
          empresariais, protótipos e peças sob medida.
        </p>

        <a
          className="bg-white text-black py-4 px-8 rounded-xl font-bold mt-8 hover:-translate-y-1 transition-transform"
          href="https://wa.me/5567992683794?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20PanaPrint3D%20e%20gostaria%20de%20fazer%20um%20or%C3%A7amento.%20Meu%20projeto%20%C3%A9%3A"
          target="_blank"
          rel="noopener noreferrer"
        >
          SOLICITAR ORÇAMENTO
        </a>

        <div className="flex items-center justify-center gap-8 mt-8">
          <a
            href="https://www.instagram.com/panaprint3d/"
            className="bg-white p-3 rounded-full hover:-translate-y-1 transition-transform"
            target="_blank"
            aria-label="Visitar Instagram"
            rel="noopener noreferrer"
          >
            <Instagram />
          </a>
          <a
            className="bg-white p-3 rounded-full hover:-translate-y-1 transition-transform"
            target="_blank"
            href="https://wa.me/5567992683794?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20PanaPrint3D%20e%20gostaria%20de%20fazer%20um%20or%C3%A7amento.%20Meu%20projeto%20%C3%A9%3A"
            aria-label="Visitar WhatsApp"
            rel="noopener noreferrer"
          >
            <Whatsapp />
          </a>
          <a
            href="https://www.facebook.com/share/1HgviRNxBj/"
            className="bg-white p-3 rounded-full hover:-translate-y-1 transition-transform"
            target="_blank"
            aria-label="Visitar Facebook"
            rel="noopener noreferrer"
          >
            <FB />
          </a>
        </div>
      </div>
    </section>
  );
}
