'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PlusCircle, Search } from 'lucide-react';
import type { School } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import SchoolCard from './school-card';

interface SchoolListProps {
  schools: School[];
}

export default function SchoolList({ schools }: SchoolListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSchools = schools.filter(school =>
    school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    school.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
        <div className="flex-grow w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by school name, city, or state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-6 text-md w-full"
            />
          </div>
        </div>
        <Button asChild className="shadow-md hover:shadow-lg transition-shadow shrink-0">
          <Link href="/add-school">
            <PlusCircle className="mr-2 h-4 w-4" /> Add School
          </Link>
        </Button>
      </div>

      {filteredSchools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSchools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border-2 border-dashed rounded-lg bg-white">
          <h2 className="text-2xl font-semibold text-primary/90">No Schools Found</h2>
          <p className="text-muted-foreground mt-2">
            Your search for "{searchTerm}" did not match any schools.
          </p>
          <Button asChild className="mt-6 font-bold">
            <Link href="/add-school">
              <PlusCircle className="mr-2 h-4 w-4" /> Add a School
            </Link>
          </Button>
        </div>
      )}
    </>
  );
}
