'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { schoolSchema, type SchoolFormState } from '@/lib/schemas';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2, UploadCloud } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold text-lg py-6 tracking-wider shadow-lg hover:shadow-xl transition-shadow">
      {pending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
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
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schoolSchema),
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };
  
  const { ref: imageRef, ...imageRest } = register('image');

  const allErrors = { ...errors, ...state.errors };

  return (
    <form ref={formRef} action={formAction} className="space-y-8">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-md">School Name</Label>
        <Input id="name" {...register('name')} placeholder="e.g., Springfield Elementary" className="py-6 text-md" />
        {allErrors.name && <p className="text-sm text-destructive font-medium pt-1">{allErrors.name[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="address" className="text-md">Address</Label>
        <Input id="address" {...register('address')} placeholder="e.g., 123 Main Street" className="py-6 text-md" />
        {allErrors.address && <p className="text-sm text-destructive font-medium pt-1">{allErrors.address[0]}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <Label htmlFor="city" className="text-md">City</Label>
          <Input id="city" {...register('city')} placeholder="e.g., Springfield" className="py-6 text-md" />
          {allErrors.city && <p className="text-sm text-destructive font-medium pt-1">{allErrors.city[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="state" className="text-md">State</Label>
          <Input id="state" {...register('state')} placeholder="e.g., Illinois" className="py-6 text-md" />
          {allErrors.state && <p className="text-sm text-destructive font-medium pt-1">{allErrors.state[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <Label htmlFor="contact" className="text-md">Contact Number</Label>
          <Input id="contact" {...register('contact')} placeholder="e.g., 555-123-4567" className="py-6 text-md" />
          {allErrors.contact && <p className="text-sm text-destructive font-medium pt-1">{allErrors.contact[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email_id" className="text-md">Email Address</Label>
          <Input id="email_id" type="email" {...register('email_id')} placeholder="e.g., principal@springfield.edu" className="py-6 text-md" />
          {allErrors.email_id && <p className="text-sm text-destructive font-medium pt-1">{allErrors.email_id[0]}</p>}
        </div>
      </div>
      
      <div className="space-y-4">
        <Label htmlFor="image" className="text-md">School Image</Label>
        <div className="flex items-center gap-6">
          <div className="w-full">
            <Input 
              id="image" 
              type="file" 
              accept="image/*"
              className="hidden"
              {...imageRest}
              ref={imageRef}
              onChange={handleImageChange}
            />
            <Label 
              htmlFor="image"
              className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80 transition-colors"
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-muted-foreground">PNG, JPG, JPEG or WEBP (MAX. 5MB)</p>
              </div>
            </Label>
          </div>
          {imagePreview && (
            <div className="w-48 h-40 relative rounded-lg overflow-hidden border-2 flex-shrink-0">
              <Image src={imagePreview} alt="Image Preview" fill className="object-cover" />
            </div>
          )}
        </div>
        {allErrors.image && <p className="text-sm text-destructive font-medium pt-1">{allErrors.image[0]}</p>}
      </div>
      
      {state.message && !state.errors && !state.success &&(
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Submission Error</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
      
      <div className="pt-4">
        <SubmitButton />
      </div>
    </form>
  );
}
