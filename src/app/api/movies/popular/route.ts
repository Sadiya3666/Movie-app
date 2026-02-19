import { NextRequest, NextResponse } from 'next/server';
import { fetchPopularMovies } from '@/lib/tmdb';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');

    const movies = await fetchPopularMovies(page);
    
    return NextResponse.json(movies);
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch popular movies' },
      { status: 500 }
    );
  }
}
