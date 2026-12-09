import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com Hellen Cristina — desenvolvedora Front-End disponível para oportunidades de emprego, freelas e colaborações. Conecte-se via LinkedIn, GitHub ou e-mail.",
  openGraph: {
    title: "Contato | Hellen Cristina",
    description:
      "Quer contratar ou colaborar? Entre em contato com Hellen Cristina, Front-End Developer. Disponível para novas oportunidades.",
    url: "/contato",
  },
};

export default function Contato() {
    return (
        <>
            <h1 className="mt-0 w-full bg-[#faf9fc] px-4 pt-8 text-center text-4xl font-bold">Contato</h1>
            <fieldset className="m-0 flex min-h-[calc(100vh-8rem)] w-full flex-col items-center justify-center border-0 bg-[#faf9fc] px-4 py-10">
              <form className="flex w-full max-w-xl flex-col gap-4 rounded-md border border-[#e5deeb] border-l-2 border-l-[#d9c46c] bg-white p-6 shadow-sm sm:p-8">
                <legend className="self-center text-lg font-semibold text-[#1e0041]">Entre em contato comigo</legend>
                <p className="text-center text-[#62596c]">
                  Deixe aqui seu feedback anonimamente ou entre em contato comigo pelas minhas redes sociais, como linkedin, github e instagram.
                </p>
                <label htmlFor="mensagem" className="text-sm font-semibold text-[#46355d]">Sua mensagem:</label>
                <input type="text" id="mensagem" className="w-full rounded-md border border-[#d9d1e2] bg-white px-4 py-2 text-[#1e0041] focus:outline-none focus:ring-2 focus:ring-[#d9c46c]" />
                <button type="submit" className="mt-2 self-start rounded-md bg-[#1e0041] px-4 py-2 text-white transition-colors hover:bg-[#46355d] focus:outline-none focus:ring-2 focus:ring-[#d9c46c] focus:ring-offset-2">
                    Enviar
                </button>
              </form>
            </fieldset>

        </>
    );
}