"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import clsx from "clsx";
import { User, ShoppingCart, ClipboardClock } from "lucide-react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { status } = useSession();
    const pathname = usePathname();
    const dropdownRef = useRef<HTMLDivElement>(null);

    const links = [
        { href: "/", label: "Home" },
        { href: "/shop", label: "Shop" },
        { href: "/about", label: "About" },
    ];

    /* -------------------- Shrink on Scroll -------------------- */
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    /* -------------------- Click Outside -------------------- */
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300",
                "w-[95%] sm:w-auto max-w-5xl",
                scrolled ? "scale-95 opacity-95" : "scale-100"
            )}
        >
            <div
                className={clsx(
                    "flex flex-wrap items-center justify-center sm:justify-between",
                    "gap-2 sm:gap-4 md:gap-6",
                    "rounded-2xl backdrop-blur shadow-lg transition-all duration-300",
                    "bg-white/80 dark:bg-black/80",
                    "w-full",
                    scrolled
                        ? "px-3 py-2 sm:px-4"
                        : "px-4 py-2 sm:px-6 sm:py-3"
                )}
            >
                {links.map((link) => {
                    const isActive = pathname === link.href;

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={clsx(
                                "px-2 sm:px-3 md:px-4 py-2 rounded-xl font-mono text-xs sm:text-sm transition whitespace-nowrap",
                                "hover:bg-zinc-200 dark:hover:bg-zinc-700",
                                isActive &&
                                "bg-black text-white dark:bg-white dark:text-black"
                            )}
                        >
                            {link.label}
                        </Link>
                    );
                })}

                {/* Separator nur ab sm */}
                <div className="hidden sm:block mx-2 h-6 w-px bg-zinc-300 dark:bg-zinc-700" />

                {status === "authenticated" && (
                    <Link
                        href="/purchaseHistory"
                        className="p-2 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-800 transition"
                    >
                        <ClipboardClock className="w-5 h-5 text-zinc-900 dark:text-white" />
                    </Link>
                )}

                <Link
                    href="/cart"
                    className="p-2 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-800 transition"
                >
                    <ShoppingCart className="w-5 h-5 text-zinc-900 dark:text-white" />
                </Link>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setOpen((prev) => !prev)}
                        className="p-2 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-800 transition cursor-pointer"
                    >
                        <User className="w-5 h-5 text-zinc-900 dark:text-white" />
                    </button>

                    {open && (
                        <div className="absolute right-0 mt-3 w-52 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col text-center gap-2 p-4 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200">
                            {status === "authenticated" && (
                                <Link
                                    onClick={() => setOpen(false)}
                                    href="/acc"
                                    className="block px-4 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono transition"
                                >
                                    Kontodetails
                                </Link>
                            )}

                            <Link
                                onClick={() => setOpen(false)}
                                href="/register"
                                className="block px-4 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono transition"
                            >
                                Registrieren
                            </Link>

                            {status === "authenticated" ? (
                                <button
                                    onClick={() => signOut()}
                                    className="px-4 py-2 mt-2 rounded-xl font-mono bg-zinc-900 text-white dark:bg-white dark:text-black hover:opacity-90 transition w-full cursor-pointer"
                                >
                                    Logout
                                </button>
                            ) : (
                                <button
                                    onClick={() => signIn()}
                                    className="px-4 py-2 mt-2 rounded-xl font-mono bg-zinc-900 text-white dark:bg-white dark:text-black hover:opacity-90 transition w-full cursor-pointer"
                                >
                                    Login
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
