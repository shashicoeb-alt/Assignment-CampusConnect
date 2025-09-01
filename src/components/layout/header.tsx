'use client';

import Link from 'next/link';
import { University, PlusCircle, Eye } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/schools', label: 'View Schools', icon: Eye },
  { href: '/add-school', label: 'Add School', icon: PlusCircle },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <University className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              CampusConnect
            </span>
          </Link>
        </div>
        <nav className="flex flex-1 items-center space-x-4 sm:justify-end">
          {navLinks.map((link) => (
            <Button asChild key={link.href} variant={pathname === link.href ? 'default' : 'ghost'} size="sm">
              <Link
                href={link.href}
                className="transition-colors"
              >
                <link.icon className="mr-2 h-4 w-4" />
                {link.label}
              </Link>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}
