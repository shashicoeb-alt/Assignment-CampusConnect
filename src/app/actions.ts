'use server';

import clientPromise from '@/lib/db';
import type { School } from '@/lib/types';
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

    // Manually serialize the data to plain objects
    return schoolsData.map((school) => {
      const { _id, created_at, ...rest } = school;
      return {
        ...rest,
        id: _id.toString(),
        created_at: created_at.toISOString(),
      };
    });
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
      const { _id, created_at, ...rest } = school;
      return {
        ...rest,
        id: _id.toString(),
        created_at: created_at.toISOString(),
      };
    }
    return null;
  } catch (error) {
    console.error(`Failed to fetch school with id ${id}:`, error);
    return null;
  }
}
