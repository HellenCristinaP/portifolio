import Link from "next/link";
import type { Project } from "@/utils/data/data";

export default function ProjetosPage(projeto: Project) {

    return (
        <li className="flex h-full flex-col overflow-hidden rounded-md border border-[#e5deeb] border-l-2 border-l-[#d9c46c] bg-white text-left shadow-sm">
            <span aria-hidden="true" className="hidden" />
            <div className="flex w-full flex-col items-start gap-3 px-6 pt-6">
                <h2 className="text-lg font-bold tracking-tight text-[#1e0041] sm:text-xl">{projeto.title.charAt(0).toUpperCase() + projeto.title.slice(1)}</h2>
                <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-medium text-[#46355d] sm:text-base">{projeto.headline}</h3>
                    <span className="rounded-md border border-[#e8dcae] bg-[#fffdf5] px-2.5 py-1 text-xs font-medium tracking-wide text-[#5b4b17]">{projeto.number}</span>
                </div>
            </div>
            <p className="block max-w-md px-6 py-5 text-left text-sm leading-relaxed text-[#46355d] sm:text-base">{projeto.description}</p>
            {projeto.techniques && (
                <ul className="mx-6 flex flex-wrap justify-start gap-2">
                    {projeto.techniques.map((technique, index) => (
                        <li
                            key={index}
                            className="rounded-md bg-[#f4f1f8] px-3 py-1 text-sm text-[#46355d]"
                        >
                            {technique}
                        </li>
                    ))}
                </ul>
            )}

            {projeto.technologies && (
                <ul className="mx-6 mt-2 flex flex-wrap justify-start gap-2">
                    {projeto.technologies.map((technology, index) => (
                        <li
                            key={index}
                            className="rounded-md bg-[#f4f1f8] px-3 py-1 text-sm text-[#46355d]"
                        >
                            {technology}
                        </li>
                    ))}
                </ul>
            )}

            <div className="mt-auto flex w-full items-center justify-start gap-2 border-t border-[#e5deeb] bg-[#faf9fc] px-6 py-3 text-sm font-semibold tracking-wide text-[#1e0041]">

                {projeto.liveUrl && (
                    <Link
                        href={projeto.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-[#1e0041] transition-colors hover:bg-[#f1edf6] hover:text-[#5b4b17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9c46c]"
                    >
                        Ver online
                    </Link>
                )}

                <Link
                    href={projeto.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-[#1e0041] transition-colors hover:bg-[#f1edf6] hover:text-[#5b4b17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9c46c]"
                >
                    Ver código
                </Link>
            </div>
        </li>
    )
}