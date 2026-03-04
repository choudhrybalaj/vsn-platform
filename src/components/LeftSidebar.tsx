"use client";

import * as React from "react";
import Link from "next/link";
import { Home, Compass, Library, Users } from "lucide-react";

export function LeftSidebar() {
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <aside className="sticky top-16 h-[calc(100vh-4rem)] w-64 border-r border-slate-800 bg-[var(--color-background)] p-4 hidden md:flex flex-col gap-4">
            <nav className="flex flex-col gap-2">
                <Link
                    href="/"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                    <Home className="h-5 w-5" />
                    <span className="font-medium">Home</span>
                </Link>
                <Link
                    href="/explore"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                    <Compass className="h-5 w-5" />
                    <span className="font-medium">Explore</span>
                </Link>
                <Link
                    href="/library"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                    <Library className="h-5 w-5" />
                    <span className="font-medium">Library</span>
                </Link>
                <Link
                    href="/community"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                    <Users className="h-5 w-5" />
                    <span className="font-medium">Community</span>
                </Link>
            </nav>
        </aside>
    );
}
