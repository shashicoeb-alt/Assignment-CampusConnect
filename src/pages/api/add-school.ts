import type { NextApiRequest, NextApiResponse } from 'next';
import { createRouter } from 'next-connect';
import multer from 'multer';
import path from 'path';
import fs from 'fs/promises';
import clientPromise from '@/lib/db';
import type { SchoolFormState } from '@/lib/schemas';
import type { School } from '@/lib/types';
import { z } from 'zod';

interface NextApiRequestWithFiles extends NextApiRequest {
  files: Express.Multer.File[];
}

const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');

const ensureUploadDir = async () => {
  try {
    await fs.mkdir(uploadDir, { recursive: true });
  } catch (error) {
    console.error('Error creating upload directory:', error);
  }
};
ensureUploadDir();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const mimetype = allowedTypes.test(file.mimetype);
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('File type not supported. Only JPEG, PNG, and WEBP are allowed.'));
  },
});

const router = createRouter<NextApiRequestWithFiles, NextApiResponse<SchoolFormState>>();

router.use(upload.array('images', 4));

const textFieldsSchema = z.object({
  name: z.string().min(2, 'School name must be at least 2 characters long.'),
  address: z.string().min(5, 'Address must be at least 5 characters long.'),
  city: z.string().min(2, 'City must be at least 2 characters long.'),
  state: z.string().min(2, 'State must be at least 2 characters long.'),
  contact: z.string().min(10, 'Contact number must be at least 10 digits.').regex(/^\d+$/, 'Contact must be a number.'),
  email_id: z.string().email('Invalid email address.'),
});

router.post(async (req, res) => {
  try {
    const { body, files } = req;

    // Validate text fields
    const validatedTextFields = textFieldsSchema.safeParse(body);
    if (!validatedTextFields.success) {
      return res.status(400).json({
        success: false,
        message: 'Form validation failed. Please check the text fields.',
        errors: validatedTextFields.error.flatten().fieldErrors,
      });
    }

    // Validate files separately (basic check)
    if (!files || files.length < 2 || files.length > 4) {
      return res.status(400).json({
        success: false,
        message: 'Please upload between 2 and 4 images.',
        errors: {
          images: 'Please upload between 2 and 4 images.',
        },
      });
    }
    
    const imagePaths = files.map(file => `/schoolImages/${file.filename}`);

    const client = await clientPromise;
    const db = client.db('SchoolData');
    const schoolsCollection = db.collection<Omit<School, 'id' | '_id' | 'created_at'>>('schools');
    
    await schoolsCollection.insertOne({
      ...validatedTextFields.data,
      images: imagePaths,
      created_at: new Date(),
    });

    res.status(201).json({ success: true, message: 'School added successfully!' });

  } catch (error) {
    console.error('API Error:', error);
    // Attempt to clean up files on any error
    if (req.files) {
      for (const file of req.files) {
        await fs.unlink(file.path).catch(err => console.error('Failed to cleanup file:', err));
      }
    }
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    res.status(500).json({ success: false, message: errorMessage });
  }
});

export const config = {
  api: {
    bodyParser: false, // Disabling body parser is essential for multer to work
  },
};

export default router.handler({
  onError: (err, req, res) => {
    const error = err as Error;
    console.error('Router Error:', error.stack);
    res.status(500).json({ success: false, message: 'Something went wrong!' });
  },
  onNoMatch: (req, res) => {
    res.status(404).json({ success: false, message: `Method ${req.method} Not Allowed` });
  },
});
