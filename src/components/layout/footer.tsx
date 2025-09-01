import Link from 'next/link';
import { University, Mail, Facebook, Linkedin, Instagram, Youtube, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

const socialLinks = [
  { href: '#', icon: Facebook, name: 'Facebook', color: 'bg-blue-600 hover:bg-blue-700' },
  { href: '#', icon: Linkedin, name: 'LinkedIn', color: 'bg-sky-700 hover:bg-sky-800' },
  { href: '#', icon: Instagram, name: 'Instagram', color: 'bg-pink-600 hover:bg-pink-700' },
  { href: '#', icon: Youtube, name: 'YouTube', color: 'bg-red-600 hover:bg-red-700' },
];

const footerNavLinks = [
  { href: '#', label: 'Common Admissions' },
  { href: '#', label: 'School Portal' },
  { href: '/schools', label: 'Find Schools' },
  { href: '#', label: 'Blog' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-primary to-accent/80 text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-3 border-b border-primary-foreground/20">
          <div className="flex items-center space-x-2 text-sm">
            <Mail className="h-5 w-5" />
            <a href="mailto:contact@campusconnect.com" className="hover:underline">
              contact@campusconnect.com
            </a>
          </div>
          <div className="flex items-center space-x-2 mt-3 sm:mt-0">
            {socialLinks.map((social) => (
              <Link key={social.name} href={social.href} passHref>
                 <Button variant="ghost" size="icon" className={`w-8 h-8 ${social.color} text-white`}>
                    <social.icon className="h-4 w-4" />
                    <span className="sr-only">{social.name}</span>
                  </Button>
              </Link>
            ))}
          </div>
        </div>
        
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
                <span className="hover:underline">{link.label}</span>
              </Link>
            ))}
             <Link href="#">
                <span className="hover:underline">Log In</span>
              </Link>
              <Button size="sm" variant="secondary" className="bg-green-500 hover:bg-green-600 text-white">
                Sign Up
              </Button>
               <Button variant="ghost" size="icon" className="w-8 h-8 text-white hover:bg-white/20">
                  <Search className="h-5 w-5" />
                  <span className="sr-only">Search</span>
                </Button>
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
