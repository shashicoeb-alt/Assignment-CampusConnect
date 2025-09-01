import { NextResponse } from 'next/server';
import { getSchools } from '@/app/actions';

export async function GET() {
  try {
    const schools = await getSchools();
    return NextResponse.json(schools);
  } catch (error) {
    console.error('API Error fetching schools:', error);
    return NextResponse.json(
      { message: 'Failed to fetch schools' },
      { status: 500 }
    );
  }
}
