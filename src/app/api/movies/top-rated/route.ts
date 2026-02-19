import { NextRequest, NextResponse } from 'next/server';
import { fetchTopRatedMovies } from '@/lib/tmdb';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');

    const movies = await fetchTopRatedMovies(page);
    
    return NextResponse.json(movies);
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch top rated movies' },
      { status: 500 }
    );
  }
}
