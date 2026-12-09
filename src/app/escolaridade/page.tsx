import { portfolioData } from "@/utils/data/data";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Escolaridade | Hellen Cristina",
  description:
    "Conheça as Escolaridade | Hellen Cristina técnicas de Hellen Cristina: React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Git, GitHub, testes com Jest e muito mais. Stack moderna focada em desenvolvimento Front-End.",
  openGraph: {
    title: "Escolaridade | Hellen Cristina | Hellen Cristina",
    description:
      "Stack técnica de Hellen Cristina: React, Next.js, TypeScript, Tailwind CSS, Git e mais. Front-End Developer com foco em qualidade e boas práticas.",
    url: "/escolaridade",
  },
};

export default function Escolaridade() {
    return (
        <main className="flex min-h-screen flex-col items-center gap-5 bg-[#faf9fc] px-4 py-10 text-[#1e0041]">
            <h1 className="text-4xl font-bold text-center mt-8">Escolaridade</h1>
            {portfolioData.education.map((item, index) => (
                <div key={index} className="w-full max-w-3xl rounded-md border border-[#e5deeb] border-l-2 border-l-[#d9c46c] bg-white p-6 shadow-sm">
                    <h2 className="mb-2 text-2xl font-semibold text-[#1e0041]">{item.degree}</h2>
                    <p className="mb-1 text-lg text-[#46355d]">{item.institution}</p>
                    <p className="text-sm text-[#726a7b]">{item.period}</p>
                    <p className="mt-2 text-[#46355d]">{item.description}</p>
                </div>
            ))}
            <h2 className="mt-4 text-center text-xl font-semibold text-[#1e0041]">Certificados</h2>
            <div className="mt-4 grid w-full max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {portfolioData.certifications.map((course, index) => (
              <div key={index} className="w-full rounded-md border border-[#e5deeb] border-l-2 border-l-[#d9c46c] bg-white p-6 shadow-sm">
                    <h3 className="mb-1 text-lg font-semibold text-[#1e0041]">{course.name}</h3>
                    <p className="text-sm text-[#726a7b]">{course.issuer}</p>
                    <Image className="my-3 h-auto w-full rounded-md border border-[#e5deeb]
                    " src={course.image} alt={`Certificado de ${course.name}`} width={300} height={200} />
                    <p className="mt-2 text-sm text-[#62596c]">{course.category}</p>
                </div>
            ))} 
                  </div>
        </main>
    );
}