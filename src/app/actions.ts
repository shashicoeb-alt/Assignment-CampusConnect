'use server';

import { z } from 'zod';
import fs from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';
import clientPromise from '@/lib/db';
import type { School } from '@/lib/types';
import { schoolSchema, type SchoolFormState } from '@/lib/schemas';
import { Collection, ObjectId } from 'mongodb';

async function getSchoolsCollection(): Promise<Collection<Omit<School, 'id' | 'created_at'>>> {
  const client = await clientPromise;
  const db = client.db('SchoolData');
  return db.collection<Omit<School, 'id' | 'created_at'>>('schools');
}

export async function addSchool(prevState: SchoolFormState, formData: FormData): Promise<SchoolFormState> {
  const rawFormData = {
    name: formData.get('name'),
    address: formData.get('address'),
    city: formData.get('city'),
    state: formData.get('state'),
    contact: formData.get('contact'),
    email_id: formData.get('email_id'),
    images: formData.getAll('images'),
  };

  const validated = schoolSchema.safeParse(rawFormData);

  if (!validated.success) {
    return {
      success: false,
      message: 'Form validation failed. Please check the fields.',
      errors: validated.error.flatten().fieldErrors,
    };
  }

  const { images, ...schoolData } = validated.data;
  const imagePaths: string[] = [];

  try {
    const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
    await fs.mkdir(uploadDir, { recursive: true });

    for (const image of images) {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const ext = path.extname(image.name);
      const filename = `${uniqueSuffix}${ext}`;
      const imagePath = path.join(uploadDir, filename);
      
      const buffer = Buffer.from(await image.arrayBuffer());
      await fs.writeFile(imagePath, buffer);
      
      imagePaths.push(`/schoolImages/${filename}`);
    }

    const schoolsCollection = await getSchoolsCollection();
    await schoolsCollection.insertOne({
      ...schoolData,
      images: imagePaths,
      created_at: new Date(),
    });

    revalidatePath('/schools');
    return { success: true, message: 'School added successfully!' };

  } catch (error) {
    console.error('Failed to add school:', error);
    // Clean up uploaded files in case of an error
    for (const imagePath of imagePaths) {
      await fs.unlink(path.join(process.cwd(), 'public', imagePath)).catch(console.error);
    }
    return { success: false, message: 'An unexpected error occurred on the server.' };
  }
}


export async function getSchools(): Promise<School[]> {
  try {
    const schoolsCollection = await getSchoolsCollection();
    const schoolsCursor = schoolsCollection.find({}).sort({ created_at: -1 });
    const schoolsData = await schoolsCursor.toArray();

    return schoolsData.map((school) => ({
      ...school,
      id: school._id.toString(),
      created_at: school.created_at.toISOString(),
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
        created_at: school.created_at.toISOString(),
      };
    }
    return null;
  } catch (error) {
    console.error(`Failed to fetch school with id ${id}:`, error);
    return null;
  }
}
