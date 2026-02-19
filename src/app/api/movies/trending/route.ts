import { NextRequest, NextResponse } from 'next/server';
import { fetchTrendingMovies } from '@/lib/tmdb';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');

    const movies = await fetchTrendingMovies(page);
    
    return NextResponse.json(movies);
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trending movies' },
      { status: 500 }
    );
  }
}
