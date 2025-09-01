
import type { NextApiRequest, NextApiResponse } from 'next';
import nextConnect from 'next-connect';
import multer from 'multer';
import path from 'path';
import fs from 'fs/promises';
import clientPromise from '@/lib/db';
import { schoolSchema } from '@/lib/schemas';
import type { School } from '@/lib/types';

// Extend NextApiRequest to include the 'files' property from multer
interface NextApiRequestWithFiles extends NextApiRequest {
  files: Express.Multer.File[];
}

const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');

// Ensure the upload directory exists
fs.mkdir(uploadDir, { recursive: true }).catch(console.error);

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const ext = path.extname(file.originalname);
      cb(null, `${uniqueSuffix}${ext}`);
    },
  }),
  fileFilter: (req, file, cb) => {
    const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (ACCEPTED_IMAGE_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only .jpg, .jpeg, .png and .webp formats are supported.'));
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  }
});

const apiRoute = nextConnect<NextApiRequestWithFiles, NextApiResponse>({
  onError(error, req, res) {
    console.error('API Error:', error);
    res.status(500).json({ success: false, message: `Something went wrong: ${error.message}` });
  },
  onNoMatch(req, res) {
    res.status(405).json({ success: false, message: `Method ${req.method} not allowed.` });
  },
});

apiRoute.use(upload.array('images', 4));

apiRoute.post(async (req, res) => {
  const files = req.files;
  const body = req.body;

  const dataToValidate = {
    ...body,
    // For Zod validation, we need to pass the file objects
    images: files,
  };

  const validated = schoolSchema.safeParse(dataToValidate);

  if (!validated.success) {
    // Manually delete uploaded files if validation fails
    if (files && files.length > 0) {
      for (const file of files) {
        await fs.unlink(file.path).catch(console.error);
      }
    }
    return res.status(400).json({
      success: false,
      message: 'Form validation failed. Please check the fields.',
      errors: validated.error.flatten().fieldErrors,
    });
  }

  // Once validated, we use the paths for the database
  const { images, ...schoolData } = validated.data;
  const imagePaths = files.map(file => `/schoolImages/${file.filename}`);

  const client = await clientPromise;
  const db = client.db('SchoolData');
  const schoolsCollection = db.collection<Omit<School, 'id' | '_id' | 'created_at'>>('schools');

  await schoolsCollection.insertOne({
    ...schoolData,
    images: imagePaths,
    created_at: new Date(),
  });
  
  res.status(201).json({ success: true, message: 'School added successfully!' });
});

export const config = {
  api: {
    bodyParser: false, // Disabling body parser is essential for multer
  },
};

export default apiRoute;
