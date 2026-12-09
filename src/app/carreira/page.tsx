import type { Metadata } from "next";
import Card from "@/components/card/card";
import { portfolioData } from "@/utils/data/data"

export const metadata: Metadata = {
  title: "Carreira",
  description:
    "Trajetória profissional de Hellen Cristina: formação em Análise e Desenvolvimento de Sistemas (UNIMES), curso de Front-End pela EBAC e experiências que moldaram sua jornada como desenvolvedora.",
  openGraph: {
    title: "Carreira | Hellen Cristina",
    description:
      "Saiba mais sobre a jornada de Hellen Cristina no desenvolvimento Front-End: formação, experiências e metas profissionais.",
    url: "/carreira",
  },
};

export default function Carreira() {

  return (
    <main className="bg-[url('/backgrounds/backgroundmaindesktop.webp')] relative flex min-h-screen flex-col items-center py-10 text-[#1e0041] overflow-hidden bg-cover bg-no-repeat bg-top-left">

      <div className="absolute -left-25 top-0 size-100 inset-0 z-0 bg-[url('/backgrounds/elementdesktop.webp')] bg-no-repeat bg-cover"></div>
      <div className="absolute -right-25 -bottom-25 z-0 size-100 bg-[url('/backgrounds/elementdesktop.webp')] bg-no-repeat bg-cover"></div>


      <div className="relative z-10 w-full">
        <h1 className="text-4xl font-bold text-center mt-8">Carreira</h1>
        <article className="mx-auto w-full max-w-5xl px-4 py-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {portfolioData.career.map((item, index) => {
              return <Card key={index} role={item.role} company={item.company} period={item.period} description={item.description} bullets={item.bullets} skills={item.skills} duration={item.duration} />;
            })}
          </div>
        </article>
      </div>
    </main >
  );
}