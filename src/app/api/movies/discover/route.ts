import { NextRequest, NextResponse } from 'next/server';
import { discoverMovies } from '@/lib/tmdb';

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const genre = searchParams.get('genre');
        const minRating = searchParams.get('minRating');
        const year = searchParams.get('year');
        const sortBy = searchParams.get('sortBy');
        const page = parseInt(searchParams.get('page') || '1');

        const movies = await discoverMovies({
            genre: genre ? parseInt(genre) : undefined,
            minRating: minRating ? parseFloat(minRating) : undefined,
            year: year ? parseInt(year) : undefined,
            sortBy: sortBy || 'popularity',
            page
        });

        return NextResponse.json(movies);
    } catch (error) {
        console.error('Error discovering movies:', error);
        return NextResponse.json(
            { error: 'Failed to discover movies' },
            { status: 500 }
        );
    }
}
