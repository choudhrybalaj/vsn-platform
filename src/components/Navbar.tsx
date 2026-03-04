"use client";

import * as React from "react";
import { Menu, Search, Bell, Sun, Moon, User } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";

import Image from "next/image";

export function Navbar() {
    const { theme, setTheme } = useTheme();
    // Ensure we don't try to render the toggle until the client has mounted
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <nav className="sticky top-0 z-50 h-16 w-full bg-[var(--color-background)] border-b border-slate-800 px-4 flex items-center justify-between">
            {/* Left Section: Brand & Mobile Menu */}
            <div className="flex items-center gap-4">
                <button
                    className="md:hidden p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                    aria-label="Toggle Menu"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <Link href="/" className="flex items-center gap-2">
                    <Image src="/logo.png" alt="VSN Logo" width={80} height={32} className="object-contain w-auto h-8" priority />
                </Link>
            </div>

            {/* Center Section: Search Bar (Hidden on Mobile) */}
            <div className="hidden md:flex flex-1 max-w-xl px-8">
                <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-[var(--color-text-muted)]">
                        <Search className="w-5 h-5" />
                    </div>
                    <input
                        type="text"
                        className="w-full bg-[var(--color-surface)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow border border-slate-700/50"
                        placeholder="Search courses (e.g., CS202), tags, or users..."
                    />
                </div>
            </div>

            {/* Right Section: Actions */}
            <div className="flex items-center gap-2 md:gap-4">
                {/* Toggle Theme Button */}
                {mounted && (
                    <button
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] rounded-full hover:bg-[var(--color-surface)] transition-colors"
                        aria-label="Toggle Theme"
                    >
                        {theme === "dark" ? (
                            <Sun className="w-5 h-5" />
                        ) : (
                            <Moon className="w-5 h-5" />
                        )}
                    </button>
                )}

                {/* Notifications Button */}
                <button
                    className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] rounded-full hover:bg-[var(--color-surface)] transition-colors relative"
                    aria-label="Notifications"
                >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[var(--color-background)]"></span>
                </button>

                {/* Profile Avatar Placeholder */}
                <button
                    className="p-1 rounded-full border border-slate-700 hover:border-slate-500 transition-colors ml-1"
                    aria-label="User Profile"
                >
                    <div className="w-8 h-8 rounded-full bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-text-muted)]">
                        <User className="w-5 h-5" />
                    </div>
                </button>
            </div>
        </nav>
    );
}
