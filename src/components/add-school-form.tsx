'use client';

import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { schoolSchema, type SchoolFormState } from '@/lib/schemas';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? 'Submitting...' : 'Add School'}
    </Button>
  );
}

interface AddSchoolFormProps {
  formAction: (payload: FormData) => void;
  state: SchoolFormState;
}

export function AddSchoolForm({ formAction, state }: AddSchoolFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schoolSchema),
  });

  const allErrors = { ...errors, ...state.errors };

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">School Name</Label>
        <Input id="name" {...register('name')} placeholder="e.g., Springfield Elementary" />
        {allErrors.name && <p className="text-sm text-destructive">{allErrors.name[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input id="address" {...register('address')} placeholder="e.g., 123 Main Street" />
        {allErrors.address && <p className="text-sm text-destructive">{allErrors.address[0]}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" {...register('city')} placeholder="e.g., Springfield" />
          {allErrors.city && <p className="text-sm text-destructive">{allErrors.city[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">State</Label>
          <Input id="state" {...register('state')} placeholder="e.g., Illinois" />
          {allErrors.state && <p className="text-sm text-destructive">{allErrors.state[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="contact">Contact Number</Label>
          <Input id="contact" {...register('contact')} placeholder="e.g., 555-123-4567" />
          {allErrors.contact && <p className="text-sm text-destructive">{allErrors.contact[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email_id">Email Address</Label>
          <Input id="email_id" type="email" {...register('email_id')} placeholder="e.g., principal@springfield.edu" />
          {allErrors.email_id && <p className="text-sm text-destructive">{allErrors.email_id[0]}</p>}
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="image">School Image</Label>
        <Input id="image" type="file" {...register('image')} accept="image/*" />
        {allErrors.image && <p className="text-sm text-destructive">{allErrors.image[0]}</p>}
      </div>
      
      {state.message && !state.errors && !state.success &&(
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      <SubmitButton />
    </form>
  );
}
