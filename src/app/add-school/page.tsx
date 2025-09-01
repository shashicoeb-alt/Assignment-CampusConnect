'use client';

import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { useRouter } from 'next/navigation';
import { addSchool } from '@/app/actions';
import type { SchoolFormState } from '@/lib/schemas';
import { AddSchoolForm } from '@/components/add-school-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const initialState: SchoolFormState = { success: false, message: '' };

export default function AddSchoolPage() {
  const [state, formAction] = useFormState(addSchool, initialState);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success!',
        description: state.message,
        className: 'bg-green-100 border-green-300 text-green-800',
      });
      router.push('/schools');
    } else if (state.message && !state.errors) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: state.message,
      });
    }
  }, [state, router, toast]);

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-2xl rounded-lg border-2">
          <CardHeader className="text-center bg-primary/5 rounded-t-lg">
            <CardTitle className="text-3xl font-headline text-primary">Add a New School</CardTitle>
            <CardDescription className="pt-2">
              Fill out the form below to add a new school to the CampusConnect directory.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <AddSchoolForm formAction={formAction} serverState={state} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
