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
  { src: "https://imgs.search.brave.com/66-iZ0vUMb3N88RradCfLkDGEfcBzcJx8w5pib1voNI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDI0Njg2/NjAuanBn", alt: "Modern school campus", hint: "school campus" },
  { src: "https://imgs.search.brave.com/7tZaZjdXkNB1wNJKqaUea33J5mnarIPUh0LN3cpygU0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNjg5/MzU2LmpwZw", alt: "Students in a library", hint: "library students" },
  { src: "https://imgs.search.brave.com/WZ3DrpbNO-ToXW5rGIPGkcNdF7r1ll15bV2kbZ2um_w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQz/MTY1NzAxMi9waG90/by90cmluaXR5LWNv/bGxlZ2UtdW5pdmVy/c2l0eS1vZi1jYW1i/cmlkZ2Uta2luZ3Mt/Z2F0ZS1jaGFwZWwt/Zm91bnRhaW4tYW5k/LWdyZWF0LWdhdGUt/aW4tY2FtYnJpZGdl/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz1iaE1lcHIwWFJ5/ZVBfdHV0QkpuXzFh/amJ6N1BGV0xfVUhp/ajBPdzJmOVR3PQ", alt: "Graduation ceremony", hint: "graduation ceremony" },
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
