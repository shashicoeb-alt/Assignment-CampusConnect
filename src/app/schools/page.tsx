import { getSchools } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import SchoolList from '@/components/school-list';

const heroImages = [
  { src: "https://picsum.photos/1200/500?random=1", alt: "Modern school campus", hint: "school campus" },
  { src: "https://picsum.photos/1200/500?random=2", alt: "Students in a library", hint: "library students" },
  { src: "https://picsum.photos/1200/500?random=3", alt: "Graduation ceremony", hint: "graduation ceremony" },
];

export default async function SchoolsPage() {
  const schools = await getSchools();

  return (
    <div className="bg-primary/5 min-h-screen">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <section className="mb-12">
           <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {heroImages.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full overflow-hidden rounded-lg shadow-2xl">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      data-ai-hint={image.hint}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center p-4">
                      <h1 className="text-4xl md:text-6xl font-bold font-headline text-white drop-shadow-lg">
                        Find Your Future
                      </h1>
                      <p className="text-lg md:text-xl text-white/90 mt-4 max-w-2xl">
                        Explore our comprehensive directory of schools and discover the perfect place for your education.
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </section>

        <SchoolList schools={schools} />
      </div>
    </div>
  );
}
