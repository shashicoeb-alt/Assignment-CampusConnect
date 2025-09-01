import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { School } from '@/lib/types';
import { MapPin, Building } from 'lucide-react';

interface SchoolCardProps {
  school: School;
}

export default function SchoolCard({ school }: SchoolCardProps) {
  const displayImage = school.images && school.images.length > 0 ? school.images[0] : 'https://picsum.photos/400/300';
  
  return (
    <Link href={`/schools/${school.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:-translate-y-2 border-2 rounded-lg">
        <CardHeader className="p-0">
          <div className="aspect-video relative overflow-hidden">
            <Image
              src={displayImage}
              alt={school.name}
              data-ai-hint="school building"
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors truncate">{school.name}</CardTitle>
          <div className="space-y-2 text-sm text-muted-foreground pt-3">
             <div className="flex items-start">
               <Building className="h-4 w-4 mr-2.5 mt-0.5 shrink-0 text-primary/70" />
               <p className="truncate">{school.address}</p>
             </div>
             <div className="flex items-center">
               <MapPin className="h-4 w-4 mr-2.5 shrink-0 text-primary/70" />
               <p className="truncate">{school.city}, {school.state}</p>
             </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
