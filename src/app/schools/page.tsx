import { getSchools } from '@/app/actions';
import SchoolCard from '@/components/school-card';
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

        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold font-headline text-primary drop-shadow-sm">
            Our Schools
          </h1>
          <Button asChild className="shadow-md hover:shadow-lg transition-shadow">
            <Link href="/add-school">
              <PlusCircle className="mr-2 h-4 w-4" /> Add School
            </Link>
          </Button>
        </div>

        {schools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {schools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 border-2 border-dashed rounded-lg bg-white">
            <h2 className="text-2xl font-semibold text-primary/90">No Schools Found</h2>
            <p className="text-muted-foreground mt-2">
              There are no schools in the directory yet. Be the first to add one!
            </p>
            <Button asChild className="mt-6 font-bold">
              <Link href="/add-school">
                <PlusCircle className="mr-2 h-4 w-4" /> Add a School
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
