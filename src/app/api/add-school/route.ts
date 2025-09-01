import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import clientPromise from '@/lib/db';
import { schoolSchema, type SchoolFormState } from '@/lib/schemas';
import { Collection } from 'mongodb';
import { NextConnect } from 'next-connect';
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

const handler = new NextConnect<NextApiRequestWithFiles, NextResponse>({
  onError(error, req, res) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, message: `Something went wrong: ${error.message}` }, { status: 500 });
  },
  onNoMatch(req, res) {
    return NextResponse.json({ success: false, message: `Method ${req.method} not allowed.` }, { status: 405 });
  },
});

handler.use(upload.array('images', 4) as any);

handler.post(async (req, res) => {
  const formData = await req.formData();
  const body: any = Object.fromEntries(formData);
  const files = req.files;

  const validatedFields = schoolSchema.safeParse({
    ...body,
    images: files,
  });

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

export async function POST(request: NextApiRequestWithFiles, response: NextResponse) {
  return handler.run(request, response);
}

export const config = {
  api: {
    bodyParser: false,
  },
};
