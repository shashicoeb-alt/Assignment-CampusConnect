import { z } from 'zod';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export const schoolSchema = z.object({
  name: z.string().min(2, 'School name must be at least 2 characters long.'),
  address: z.string().min(5, 'Address must be at least 5 characters long.'),
  city: z.string().min(2, 'City must be at least 2 characters long.'),
  state: z.string().min(2, 'State must be at least 2 characters long.'),
  contact: z.string().min(10, 'Contact number must be at least 10 digits.'),
  email_id: z.string().email('Invalid email address.'),
  image: z
    .any()
    .refine((file) => file?.size > 0, 'School image is required.')
    .refine((file) => file?.size <= MAX_FILE_SIZE, `Max image size is 5MB.`)
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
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
    image?: string[];
  };
};
