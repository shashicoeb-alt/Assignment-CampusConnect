'use server';

import { z } from 'zod';
import fs from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';
import clientPromise from '@/lib/db';
import type { School } from '@/lib/types';
import { schoolSchema, type SchoolFormState } from '@/lib/schemas';
import { Collection, ObjectId } from 'mongodb';

async function getSchoolsCollection(): Promise<Collection<Omit<School, 'id'>>> {
  const client = await clientPromise;
  const db = client.db('SchoolData'); 
  return db.collection<Omit<School, 'id'>>('schools');
}

export async function addSchool(
  prevState: SchoolFormState,
  formData: FormData
): Promise<SchoolFormState> {
  const imageFiles = formData.getAll('images') as File[];
  
  const validatedFields = schoolSchema.safeParse({
    name: formData.get('name'),
    address: formData.get('address'),
    city: formData.get('city'),
    state: formData.get('state'),
    contact: formData.get('contact'),
    email_id: formData.get('email_id'),
    images: imageFiles,
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Form validation failed. Please check the fields.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { images, ...schoolData } = validatedFields.data;
  const imagePaths: string[] = [];

  try {
    const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
    await fs.mkdir(uploadDir, { recursive: true });

    for (const imageFile of images) {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const fileExtension = path.extname(imageFile.name);
      const uniqueFilename = `${uniqueSuffix}${fileExtension}`;
      const filePath = path.join(uploadDir, uniqueFilename);
      
      const fileBuffer = Buffer.from(await imageFile.arrayBuffer());
      await fs.writeFile(filePath, fileBuffer);
      
      imagePaths.push(`/schoolImages/${uniqueFilename}`);
    }

    const schoolsCollection = await getSchoolsCollection();
    await schoolsCollection.insertOne({
      ...schoolData,
      images: imagePaths,
      created_at: new Date(),
    });

  } catch (error) {
    console.error('Database or File System Error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Could not save the school.',
    };
  }

  revalidatePath('/schools');
  return {
    success: true,
    message: 'School added successfully!',
  };
}

export async function getSchools(): Promise<School[]> {
  try {
    const schoolsCollection = await getSchoolsCollection();
    const schoolsCursor = schoolsCollection.find({}).sort({ created_at: -1 });
    const schoolsData = await schoolsCursor.toArray();
    
    return schoolsData.map(school => ({
      ...school,
      id: school._id.toString(),
    }));
  } catch (error) {
    console.error('Failed to fetch schools:', error);
    return [];
  }
}

export async function getSchoolById(id: string): Promise<School | null> {
  if (!ObjectId.isValid(id)) {
    return null;
  }
  try {
    const schoolsCollection = await getSchoolsCollection();
    const school = await schoolsCollection.findOne({ _id: new ObjectId(id) });
    
    if (school) {
      return {
        ...school,
        id: school._id.toString(),
      };
    }
    return null;
  } catch (error) {
    console.error(`Failed to fetch school with id ${id}:`, error);
    return null;
  }
}
