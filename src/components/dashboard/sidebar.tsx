"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BookOpen, FolderKanban, KeyRound, LayoutGrid, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/cn";

export const DASHBOARD_NAV = [
  { label: "Overview", href: "/dashboard", icon: LayoutGrid },
  { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "API Keys", href: "/dashboard/api-keys", icon: KeyRound },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
] as const;

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Logo href="/dashboard" />
      </div>
      <nav aria-label="Dashboard" className="flex-1 px-3 py-2">
        <ul className="space-y-0.5">
          {DASHBOARD_NAV.map(({ label, href, icon: Icon }) => {
            const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active ? "bg-brand-50 text-brand-600" : "text-muted hover:bg-surface hover:text-ink",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="space-y-0.5 border-t border-line px-3 py-3">
        <Link href="/docs" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface hover:text-ink">
          <BookOpen className="size-4" aria-hidden /> Documentation
        </Link>
        <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Back to website
        </Link>
      </div>
    </div>
  );
}
