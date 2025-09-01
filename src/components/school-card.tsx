import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { School } from '@/lib/types';
import { MapPin, Building } from 'lucide-react';

interface SchoolCardProps {
  school: School;
}

export default function SchoolCard({ school }: SchoolCardProps) {
  return (
    <Link href={`/schools/${school.id}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-video relative overflow-hidden">
            <Image
              src={school.image || 'https://picsum.photos/400/300'}
              alt={school.name}
              data-ai-hint="school building"
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="p-4">
             <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">{school.name}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-2 text-sm text-muted-foreground">
             <div className="flex items-start">
               <Building className="h-4 w-4 mr-2 mt-0.5 shrink-0" />
               <p>{school.address}</p>
             </div>
             <div className="flex items-center">
               <MapPin className="h-4 w-4 mr-2 shrink-0" />
               <p>{school.city}, {school.state}</p>
             </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
