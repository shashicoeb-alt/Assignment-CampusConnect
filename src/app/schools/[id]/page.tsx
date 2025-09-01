import { getSchoolById } from '@/app/actions';
import { enrichSchoolData } from '@/ai/flows/enrich-school-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, Building, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ObjectId } from 'mongodb';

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

  const { enrichedDetails } = await enrichSchoolData({
    name: school.name,
    address: school.address,
    city: school.city,
    state: school.state,
    contact: school.contact,
    email_id: school.email_id,
    image: school.image || '',
  });

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden shadow-lg">
            <div className="relative h-96 w-full">
              <Image
                src={school.image || 'https://picsum.photos/1200/800'}
                alt={school.name}
                data-ai-hint="college campus"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h1 className="text-5xl font-extrabold text-white font-headline tracking-tight">
                  {school.name}
                </h1>
                <Badge variant="secondary" className="mt-2">{school.city}, {school.state}</Badge>
              </div>
            </div>
            <CardContent className="p-8">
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
          <Card className="h-full shadow-lg">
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
