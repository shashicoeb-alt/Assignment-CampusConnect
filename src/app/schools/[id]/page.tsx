import { getSchoolById } from '@/app/actions';
import { enrichSchoolData } from '@/ai/flows/enrich-school-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, Building, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ObjectId } from 'mongodb';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

interface SchoolDetailPageProps {
  params: {
    id: string;
  };
}

export default async function SchoolDetailPage({ params }: SchoolDetailPageProps) {
  if (!ObjectId.isValid(params.id)) {
    notFound();
  }

  const school = await getSchoolById(params.id);

  if (!school) {
    notFound();
  }

  const hasImages = school.images && school.images.length > 0;

  const { enrichedDetails } = await enrichSchoolData({
    name: school.name,
    address: school.address,
    city: school.city,
    state: school.state,
    contact: school.contact,
    email_id: school.email_id,
    image: hasImages ? school.images[0] : '',
  });

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden shadow-lg">
            {hasImages ? (
              <Carousel className="w-full">
                <CarouselContent>
                  {school.images.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="aspect-w-16 aspect-h-9 relative h-96">
                        <Image
                          src={image}
                          alt={`${school.name} - image ${index + 1}`}
                          data-ai-hint="college campus"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
              </Carousel>
            ) : (
              <div className="aspect-w-16 aspect-h-9 relative h-96 bg-muted flex items-center justify-center">
                 <p className="text-muted-foreground">No images available for this school.</p>
              </div>
            )}
            
            <CardHeader className="p-8 border-t">
               <h1 className="text-5xl font-extrabold text-primary font-headline tracking-tight">
                  {school.name}
                </h1>
                <Badge variant="secondary" className="mt-2 w-fit">{school.city}, {school.state}</Badge>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <h2 className="text-2xl font-bold font-headline mb-4 text-primary">Contact Information</h2>
              <div className="space-y-4 text-lg">
                <div className="flex items-center">
                  <Building className="h-6 w-6 mr-4 text-primary" />
                  <span>{school.address}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 mr-4 text-primary" />
                  <span>{school.city}, {school.state}</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 mr-4 text-primary" />
                  <a href={`tel:${school.contact}`} className="hover:underline">{school.contact}</a>
                </div>
                <div className="flex items-center">
                  <Mail className="h-6 w-6 mr-4 text-primary" />
                  <a href={`mailto:${school.email_id}`} className="hover:underline">{school.email_id}</a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="h-full shadow-lg sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl font-headline text-primary">
                <Sparkles className="h-6 w-6 mr-2 text-accent" />
                AI Enriched Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Separator className="mb-4" />
              <p className="text-base leading-relaxed text-foreground/80">
                {enrichedDetails}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
