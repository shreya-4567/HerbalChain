"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Leaf,
  GanttChartSquare,
  FlaskConical,
  Factory,
  PackageCheck,
  ShieldCheck,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "./ui/separator";

const navLinks = [
  { href: "/", label: "Manufacturer", icon: PackageCheck },
  { href: "/collector", label: "Collector", icon: GanttChartSquare },
  { href: "/lab", label: "Lab", icon: FlaskConical },
  { href: "/processing", label: "Processing", icon: Factory },
  { href: "/regulator", label: "Regulator", icon: ShieldCheck },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg sm:inline-block">
            HerbalChain
          </span>
        </Link>
        <nav className="flex items-center space-x-4 lg:space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-colors hover:text-foreground/80 flex items-center gap-2",
                pathname === link.href
                  ? "text-foreground"
                  : "text-foreground/60"
              )}
            >
              <link.icon className="h-4 w-4" />
              <span className="hidden md:inline">{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
