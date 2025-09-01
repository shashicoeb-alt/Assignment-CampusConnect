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
