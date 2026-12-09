'use-client';
import type { Metadata } from "next";
import TemplateProjeto from "@/components/template/projeto";
import { portfolioData } from "@/utils/data/data";

export const metadata: Metadata = {
    title: "Projetos",
    description:
        "Explore os projetos de Hellen Cristina no GitHub: aplicações front-end desenvolvidas com React, Next.js, TypeScript e Tailwind CSS. Código limpo, responsivo e com boas práticas.",
    openGraph: {
        title: "Projetos | Hellen Cristina",
        description:
            "Projetos reais de Hellen Cristina: front-end com React, Next.js e TypeScript. Veja o código, as tecnologias e as soluções criadas.",
        url: "/projetos",
    },
};

export default async function Projetos() {

    return (
        <main className="bg-[url('/backgrounds/backgroundmaindesktop.webp')] relative flex min-h-screen flex-col items-center py-10 text-[#1e0041] overflow-hidden bg-cover bg-no-repeat bg-center">

            <h1 className="text-4xl font-bold text-center my-8">Projetos</h1>
    
            <ul className="mx-auto flex flex-col justify-center lg:flex-row lg:flex-wrap gap-5 w-full">
                {portfolioData.projects
                    .map((projeto) => (
                        <TemplateProjeto key={projeto.id} {...projeto} />
                    ))}
            </ul>
        </main>
    );
}