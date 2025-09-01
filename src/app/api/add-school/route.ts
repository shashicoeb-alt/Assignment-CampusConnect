
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import clientPromise from '@/lib/db';
import { schoolSchema } from '@/lib/schemas';
import { createRouter } from 'next-connect';
import multer from 'multer';
import fs from 'fs/promises';
import path from 'path';

interface NextApiRequestWithFiles extends NextRequest {
  files: Express.Multer.File[];
}

const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');

// Ensure upload directory exists
fs.mkdir(uploadDir, { recursive: true }).catch(console.error);

const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const fileExtension = path.extname(file.originalname);
      cb(null, `${uniqueSuffix}${fileExtension}`);
    },
  }),
});

const router = createRouter<NextApiRequestWithFiles, NextResponse>({
  onError(error, req, res) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, message: `Something went wrong: ${error.message}` }, { status: 500 });
  },
  onNoMatch(req, res) {
    return NextResponse.json({ success: false, message: `Method ${req.method} not allowed.` }, { status: 405 });
  },
});

router.use(upload.array('images', 4) as any);

router.post(async (req, res) => {
  const formData = await req.formData();
  const body: any = Object.fromEntries(formData);
  const files = req.files;

  // Manually construct the object for validation
  const dataToValidate = {
    ...body,
    images: files,
  };

  const validatedFields = schoolSchema.safeParse(dataToValidate);

  if (!validatedFields.success) {
    return NextResponse.json({
        success: false,
        message: 'Form validation failed. Please check the fields.',
        errors: validatedFields.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { images, ...schoolData } = validatedFields.data;
  const imagePaths = req.files.map(file => `/schoolImages/${file.filename}`);

  const client = await clientPromise;
  const db = client.db('SchoolData');
  const schoolsCollection = db.collection('schools');

  await schoolsCollection.insertOne({
    ...schoolData,
    images: imagePaths,
    created_at: new Date(),
  });
  
  revalidatePath('/schools');
  
  return NextResponse.json({
    success: true,
    message: 'School added successfully!',
  }, { status: 201 });
});

export async function POST(request: NextApiRequestWithFiles, context: any) {
  return router.run(request, context);
}

export const config = {
  api: {
    bodyParser: false,
  },
};
