import { AddSchoolForm } from '@/components/add-school-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AddSchoolPage() {
  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-primary">Add a New School</CardTitle>
            <CardDescription>
              Fill out the form below to add a new school to the CampusConnect directory.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AddSchoolForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
