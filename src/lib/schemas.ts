import { z } from 'zod';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MIN_FILES = 2;
const MAX_FILES = 4;

export const schoolSchema = z.object({
  name: z.string().min(2, 'School name must be at least 2 characters long.'),
  address: z.string().min(5, 'Address must be at least 5 characters long.'),
  city: z.string().min(2, 'City must be at least 2 characters long.'),
  state: z.string().min(2, 'State must be at least 2 characters long.'),
  contact: z
    .string()
    .min(10, 'Contact number must be at least 10 digits.')
    .regex(/^\d+$/, 'Contact must be a number.'),
  email_id: z.string().email('Invalid email address.'),
  images: z
    .any()
    .refine((files) => files?.length >= MIN_FILES, `At least ${MIN_FILES} images are required.`)
    .refine((files) => files?.length <= MAX_FILES, `A maximum of ${MAX_FILES} images are allowed.`)
    .refine(
      (files) => Array.from(files).every((file: any) => file?.size <= MAX_FILE_SIZE),
      `Each file size should be less than 5MB.`
    )
    .refine(
      (files) => Array.from(files).every((file: any) => ACCEPTED_IMAGE_TYPES.includes(file?.type)),
      'Only .jpg, .jpeg, .png and .webp formats are supported.'
    ),
});

export type SchoolFormState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    address?: string[];
    city?: string[];
    state?: string[];
    contact?: string[];
    email_id?: string[];
    images?: string[];
  };
};
