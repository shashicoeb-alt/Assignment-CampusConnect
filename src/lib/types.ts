import type { ObjectId } from 'mongodb';

export interface School {
  _id: ObjectId;
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  image: string | null;
  email_id: string;
  created_at: Date;
}
