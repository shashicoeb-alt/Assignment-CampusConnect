'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import type { SchoolFormState } from '@/lib/schemas';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2, UploadCloud, X } from 'lucide-react';

interface AddSchoolFormProps {
  onFormSubmit: (formData: FormData) => Promise<void>;
  serverState: SchoolFormState;
}

export function AddSchoolForm({ onFormSubmit, serverState }: AddSchoolFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (serverState.success) {
      formRef.current?.reset();
      setImagePreviews([]);
    }
    if (serverState) {
      setIsSubmitting(false);
    }
  }, [serverState]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPreviews = Array.from(files).map(file => URL.createObjectURL(file));
      setImagePreviews(prev => [...prev, ...newPreviews].slice(0, 4));
    }
  };
  
  const removeImage = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const dt = new DataTransfer();
    const input = formRef.current?.elements.namedItem('images') as HTMLInputElement;
    const { files } = input;

    for (let i = 0; i < files!.length; i++) {
        const file = files![i]
        if (index !== i)
        dt.items.add(file) // here you exclude the file. thus removing it.
    }

    input.files = dt.files // Assign the updates list
    handleImageChange({ target: input } as React.ChangeEvent<HTMLInputElement>);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    await onFormSubmit(formData);
  };
  

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-md">School Name</Label>
        <Input id="name" name="name" placeholder="e.g., Springfield Elementary" className="py-6 text-md" />
        {serverState.errors?.name && <p className="text-sm text-destructive font-medium pt-1">{serverState.errors.name[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="address" className="text-md">Address</Label>
        <Input id="address" name="address" placeholder="e.g., 123 Main Street" className="py-6 text-md" />
        {serverState.errors?.address && <p className="text-sm text-destructive font-medium pt-1">{serverState.errors.address[0]}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <Label htmlFor="city" className="text-md">City</Label>
          <Input id="city" name="city" placeholder="e.g., Springfield" className="py-6 text-md" />
          {serverState.errors?.city && <p className="text-sm text-destructive font-medium pt-1">{serverState.errors.city[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="state" className="text-md">State</Label>
          <Input id="state" name="state" placeholder="e.g., Illinois" className="py-6 text-md" />
          {serverState.errors?.state && <p className="text-sm text-destructive font-medium pt-1">{serverState.errors.state[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <Label htmlFor="contact" className="text-md">Contact Number</Label>
          <Input id="contact" name="contact" placeholder="e.g., 5551234567" className="py-6 text-md" />
          {serverState.errors?.contact && <p className="text-sm text-destructive font-medium pt-1">{serverState.errors.contact[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email_id" className="text-md">Email Address</Label>
          <Input id="email_id" type="email" name="email_id" placeholder="e.g., principal@springfield.edu" className="py-6 text-md" />
          {serverState.errors?.email_id && <p className="text-sm text-destructive font-medium pt-1">{serverState.errors.email_id[0]}</p>}
        </div>
      </div>
      
      <div className="space-y-4">
        <Label htmlFor="images" className="text-md">School Images (2-4 images)</Label>
        <Input 
          id="images"
          name="images"
          type="file" 
          accept="image/*"
          multiple
          className="file:sr-only"
          onChange={handleImageChange}
        />
        <Label 
          htmlFor="images"
          className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80 transition-colors"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadCloud className="w-8 h-8 mb-3 text-muted-foreground" />
            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs text-muted-foreground">PNG, JPG, JPEG or WEBP (MAX. 5MB each)</p>
          </div>
        </Label>
        
        {imagePreviews.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {imagePreviews.map((src, index) => (
              <div key={index} className="relative aspect-square rounded-lg overflow-hidden border-2">
                <Image src={src} alt={`Preview ${index + 1}`} fill className="object-cover" />
                <Button 
                  type="button" 
                  size="icon"
                  variant="destructive" 
                  className="absolute top-1 right-1 h-6 w-6 rounded-full"
                  onClick={(e) => removeImage(index, e)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
        {serverState.errors?.images && <p className="text-sm text-destructive font-medium pt-1">{Array.isArray(serverState.errors.images) ? serverState.errors.images[0] : serverState.errors.images}</p>}
      </div>
      
      {serverState.message && !serverState.errors && !serverState.success &&(
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Submission Error</AlertTitle>
          <AlertDescription>{serverState.message}</AlertDescription>
        </Alert>
      )}
      
      <div className="pt-4">
         <Button type="submit" disabled={isSubmitting} className="w-full font-bold text-lg py-6 tracking-wider shadow-lg hover:shadow-xl transition-shadow">
            {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
            {isSubmitting ? 'Submitting...' : 'Add School'}
        </Button>
      </div>
    </form>
  );
}
