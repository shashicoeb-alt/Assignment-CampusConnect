import type { ObjectId } from 'mongodb';

export interface School {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  images: string[];
  email_id: string;
  created_at: string;
  _id?: ObjectId; // Make original _id optional as we replace it
}
