import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { School, PlusCircle, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative">
          <Image
            src="https://picsum.photos/1920/1080"
            alt="Hero Background"
            data-ai-hint="university campus"
            fill
            className="object-cover -z-10 opacity-20"
          />
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary">
                  Welcome to CampusConnect
                </h1>
                <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
                  The modern solution for managing and showcasing school information. Easily add new schools and browse an elegant, searchable directory.
                </p>
              </div>
              <div className="space-x-4">
                <Button asChild size="lg" className="font-bold">
                  <Link href="/add-school">
                    <PlusCircle className="mr-2 h-5 w-5" /> Add New School
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg" className="font-bold">
                  <Link href="/schools">
                    <Eye className="mr-2 h-5 w-5" /> View Schools
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 bg-muted/40">
          <div className="container px-4 md:px-6">
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_550px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                    Key Features
                  </div>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                    Powerful, Simple, Connected.
                  </h2>
                  <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    CampusConnect provides a seamless experience for educational data management, enriched with AI-powered insights.
                  </p>
                </div>
                <ul className="grid gap-2 py-4">
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-lg font-bold">Effortless Data Entry</h3>
                      <p className="text-sm text-foreground/80">
                        A clean, validated form makes adding new schools a breeze.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-lg font-bold">Beautiful School Showcase</h3>
                      <p className="text-sm text-foreground/80">
                        Browse schools in a responsive, modern card grid layout.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-lg font-bold">AI-Powered Enrichment</h3>
                      <p className="text-sm text-foreground/80">
                        Discover historical significance and founding principles with our GenAI integration.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <Image
                src="https://picsum.photos/550/310"
                width="550"
                height="310"
                alt="Feature Image"
                data-ai-hint="library books"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
