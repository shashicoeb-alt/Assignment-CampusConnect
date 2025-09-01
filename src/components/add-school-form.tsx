'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { useFormStatus } from 'react-dom';
import type { SchoolFormState } from '@/lib/schemas';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2, UploadCloud, X } from 'lucide-react';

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
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      setImagePreviews([]);
      setFiles([]);
    }
  }, [state.success]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles) {
      const newFiles = Array.from(selectedFiles);
      const allFiles = [...files, ...newFiles];
      setFiles(allFiles);

      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      setImagePreviews(prev => [...prev, ...newPreviews]);
    }
  };
  
  const removeImage = (index: number) => {
    const updatedPreviews = [...imagePreviews];
    const updatedFiles = [...files];
    
    updatedPreviews.splice(index, 1);
    updatedFiles.splice(index, 1);
    
    setImagePreviews(updatedPreviews);
    setFiles(updatedFiles);
  };
  
  const handleFormAction = (formData: FormData) => {
    files.forEach(file => {
      formData.append('images', file);
    });
    formAction(formData);
  };

  return (
    <form ref={formRef} action={handleFormAction} className="space-y-8">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-md">School Name</Label>
        <Input id="name" name="name" placeholder="e.g., Springfield Elementary" className="py-6 text-md" />
        {state.errors?.name && <p className="text-sm text-destructive font-medium pt-1">{state.errors.name[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="address" className="text-md">Address</Label>
        <Input id="address" name="address" placeholder="e.g., 123 Main Street" className="py-6 text-md" />
        {state.errors?.address && <p className="text-sm text-destructive font-medium pt-1">{state.errors.address[0]}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <Label htmlFor="city" className="text-md">City</Label>
          <Input id="city" name="city" placeholder="e.g., Springfield" className="py-6 text-md" />
          {state.errors?.city && <p className="text-sm text-destructive font-medium pt-1">{state.errors.city[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="state" className="text-md">State</Label>
          <Input id="state" name="state" placeholder="e.g., Illinois" className="py-6 text-md" />
          {state.errors?.state && <p className="text-sm text-destructive font-medium pt-1">{state.errors.state[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <Label htmlFor="contact" className="text-md">Contact Number</Label>
          <Input id="contact" name="contact" placeholder="e.g., 5551234567" className="py-6 text-md" />
          {state.errors?.contact && <p className="text-sm text-destructive font-medium pt-1">{state.errors.contact[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email_id" className="text-md">Email Address</Label>
          <Input id="email_id" type="email" name="email_id" placeholder="e.g., principal@springfield.edu" className="py-6 text-md" />
          {state.errors?.email_id && <p className="text-sm text-destructive font-medium pt-1">{state.errors.email_id[0]}</p>}
        </div>
      </div>
      
      <div className="space-y-4">
        <Label htmlFor="images" className="text-md">School Images (2-4 images)</Label>
        <Input 
          id="images"
          type="file" 
          accept="image/*"
          multiple
          className="hidden"
          ref={fileInputRef}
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
                  onClick={() => removeImage(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
        {state.errors?.images && <p className="text-sm text-destructive font-medium pt-1">{state.errors.images[0]}</p>}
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
