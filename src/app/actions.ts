'use server';

import { z } from 'zod';
import fs from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';
import pool from '@/lib/db';
import type { School } from '@/lib/types';
import { schoolSchema, type SchoolFormState } from '@/lib/schemas';
import type { RowDataPacket } from 'mysql2';

export async function addSchool(
  prevState: SchoolFormState,
  formData: FormData
): Promise<SchoolFormState> {
  const validatedFields = schoolSchema.safeParse({
    name: formData.get('name'),
    address: formData.get('address'),
    city: formData.get('city'),
    state: formData.get('state'),
    contact: formData.get('contact'),
    email_id: formData.get('email_id'),
    image: formData.get('image'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Form validation failed. Please check the fields.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { image, ...schoolData } = validatedFields.data;
  let imagePath: string | null = null;

  try {
    // Handle image upload
    const imageFile = image as File;
    const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
    await fs.mkdir(uploadDir, { recursive: true });

    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const fileExtension = path.extname(imageFile.name);
    const uniqueFilename = `${uniqueSuffix}${fileExtension}`;
    const filePath = path.join(uploadDir, uniqueFilename);
    
    const fileBuffer = Buffer.from(await imageFile.arrayBuffer());
    await fs.writeFile(filePath, fileBuffer);
    
    imagePath = `/schoolImages/${uniqueFilename}`;

    // Insert into database
    const connection = await pool.getConnection();
    const sql = `
      INSERT INTO schools (name, address, city, state, contact, email_id, image)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    await connection.execute(sql, [
      schoolData.name,
      schoolData.address,
      schoolData.city,
      schoolData.state,
      schoolData.contact,
      schoolData.email_id,
      imagePath,
    ]);
    connection.release();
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
    const connection = await pool.getConnection();
    const [rows] = await connection.execute<RowDataPacket[]>('SELECT * FROM schools ORDER BY created_at DESC');
    connection.release();
    return rows as School[];
  } catch (error) {
    console.error('Failed to fetch schools:', error);
    return [];
  }
}

export async function getSchoolById(id: number): Promise<School | null> {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute<RowDataPacket[]>('SELECT * FROM schools WHERE id = ?', [id]);
    connection.release();
    if (rows.length > 0) {
      return rows[0] as School;
    }
    return null;
  } catch (error) {
    console.error(`Failed to fetch school with id ${id}:`, error);
    return null;
  }
}
