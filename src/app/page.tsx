import { Button } from '@/components/ui/button';
import { PlusCircle, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <main className="flex-1">
        <section className="w-full h-[60vh] md:h-[80vh] relative">
           <Image
            src="https://picsum.photos/1920/1080"
            alt="University Campus"
            data-ai-hint="university campus"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="container relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl font-headline drop-shadow-lg">
                Welcome to CampusConnect
              </h1>
              <p className="mx-auto max-w-[700px] text-white/90 md:text-xl">
                The modern solution for managing and showcasing school information. Easily add new schools and browse an elegant, searchable directory.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
              <Button asChild size="lg" className="font-bold text-white bg-primary shadow-lg hover:bg-primary/90 hover:shadow-xl transition-shadow w-full sm:w-auto">
                <Link href="/add-school">
                  <PlusCircle className="mr-2 h-5 w-5" /> Add New School
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="font-bold shadow-lg hover:shadow-xl transition-shadow w-full sm:w-auto">
                <Link href="/schools">
                  <Eye className="mr-2 h-5 w-5" /> View Schools
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_650px] lg:gap-20">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">
                    Key Features
                  </div>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary/90">
                    Powerful, Simple, Connected.
                  </h2>
                  <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    CampusConnect provides a seamless experience for educational data management, enriched with AI-powered insights.
                  </p>
                </div>
                <ul className="grid gap-4 py-4">
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-lg font-bold text-primary/90">Effortless Data Entry</h3>
                      <p className="text-sm text-foreground/80">
                        A clean, validated form makes adding new schools a breeze.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-lg font-bold text-primary/90">Beautiful School Showcase</h3>
                      <p className="text-sm text-foreground/80">
                        Browse schools in a responsive, modern card grid layout.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-lg font-bold text-primary/90">AI-Powered Enrichment</h3>
                      <p className="text-sm text-foreground/80">
                        Discover historical significance and founding principles with our GenAI integration.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <Image
                src="https://picsum.photos/1920/1280"
                width="650"
                height="433"
                alt="Feature Image"
                data-ai-hint="modern library"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last shadow-2xl"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
