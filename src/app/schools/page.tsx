import { getSchools } from '@/app/actions';
import SchoolCard from '@/components/school-card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default async function SchoolsPage() {
  const schools = await getSchools();

  return (
    <div className="bg-primary/5 min-h-screen">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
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
