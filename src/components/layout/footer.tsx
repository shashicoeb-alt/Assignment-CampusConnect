import Link from 'next/link';
import { University, Home, PlusCircle, Eye } from 'lucide-react';

const footerNavLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/schools', label: 'View Schools', icon: Eye },
  { href: '/add-school', label: 'Add School', icon: PlusCircle },
];

export default function Footer() {
  return (
    <footer className="bg-primary/95 text-primary-foreground shadow-inner">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="flex flex-col md:flex-row items-center justify-between py-6">
          <div className="flex items-center mb-4 md:mb-0">
            <University className="h-10 w-10 mr-3 text-primary-foreground/80" />
            <div className="text-left">
              <div className="text-2xl font-bold font-headline text-white">CampusConnect</div>
              <div className="text-xs text-primary-foreground/70 -mt-1">powered by GenAI</div>
            </div>
          </div>
          
          <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm font-medium">
            {footerNavLinks.map(link => (
              <Link key={link.label} href={link.href}>
                <span className="flex items-center gap-2 hover:underline">
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>
        
        {/* Bottom bar */}
        <div className="py-4 border-t border-primary-foreground/20 text-center text-xs text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} CampusConnect. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
