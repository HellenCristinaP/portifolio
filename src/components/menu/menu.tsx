'use client';
import Link from "next/link";
import { useState } from "react";
import { usePathname } from 'next/navigation';

export default function Menu() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="relative flex direction-row justify-end bg-[#1E0041] p-5">
            <button
                type="button"
                className="text-white md:hidden"
                aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={isMenuOpen}
                aria-controls="primary-navigation"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    {isMenuOpen ? (
                        <path d="M18 6 6 18M6 6l12 12" />
                    ) : (
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    )}
                </svg>
            </button>
            <ul
                id="primary-navigation"
                className={`${isMenuOpen ? "flex" : "hidden"} absolute w-full right-0 top-full z-50 flex-col gap-4 bg-[#1E0041] p-5 shadow-lg md:static md:flex md:flex-row md:justify-end md:items-center md:gap-0 md:space-x-4 md:bg-transparent md:p-0 md:shadow-none`}
            >
                <li>
                    <Link href="/" onClick={() => setIsMenuOpen(false)} className={`hover:text-gray-400 ${pathname === '/' ? 'text-yellow-300' : 'text-white'}`}>
                        Sobre mim
                    </Link>
                </li>
                <li>
                    <Link href="/carreira" onClick={() => setIsMenuOpen(false)} className={`hover:text-gray-400 ${pathname === '/carreira' ? 'text-yellow-300' : 'text-white'}`}>
                        Carreira
                    </Link>
                </li>
                <li>
                    <Link href="/projetos" onClick={() => setIsMenuOpen(false)} className={`hover:text-gray-400 ${pathname === '/projetos' ? 'text-yellow-300' : 'text-white'}`}>
                        Projetos
                    </Link>
                </li>
                <li>
                    <Link href="/escolaridade" onClick={() => setIsMenuOpen(false)} className={`hover:text-gray-400 ${pathname === '/escolaridade' ? 'text-yellow-300' : 'text-white'}`}>
                        Escolaridade
                    </Link>
                </li>
                <li>
                    <Link href="/contato" onClick={() => setIsMenuOpen(false)} className={`hover:text-gray-400 ${pathname === '/contato' ? 'text-yellow-300' : 'text-white'}`}>
                        Contato
                    </Link>
                </li>
            </ul>
        </nav>
    );
}