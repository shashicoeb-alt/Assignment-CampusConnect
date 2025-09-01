
'use client';

import Link from 'next/link';
import { University, PlusCircle, Eye } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from 'lucide-react';


const navLinks = [
  { href: '/schools', label: 'View Schools', icon: Eye },
  { href: '/add-school', label: 'Add School', icon: PlusCircle },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4 md:px-6">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <University className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              CampusConnect
            </span>
          </Link>
        </div>
        <nav className="hidden flex-1 items-center space-x-2 sm:justify-end md:flex">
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
        <div className="flex flex-1 items-center justify-end md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-4 text-lg font-medium mt-10">
                 <Link href="/" className="flex items-center space-x-2 mb-4">
                  <University className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline">
                    CampusConnect
                  </span>
                </Link>
                {navLinks.map((link) => (
                   <SheetTrigger asChild key={link.href}>
                      <Link
                        href={link.href}
                        className={`flex items-center gap-4 px-2.5 ${pathname === link.href ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        <link.icon className="h-5 w-5" />
                        {link.label}
                      </Link>
                   </SheetTrigger>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
