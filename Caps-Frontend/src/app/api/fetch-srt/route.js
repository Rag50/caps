import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { srtUrl } = await request.json();
    
    if (!srtUrl) {
      return NextResponse.json(
        { error: 'SRT URL is required' },
        { status: 400 }
      );
    }

    // Fetch the SRT file from the S3 bucket
    const response = await fetch(srtUrl);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const srtContent = await response.text();
    
    // Return the SRT content with proper CORS headers
    return NextResponse.json(
      { content: srtContent },
      {
        status: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching SRT file:', error);
    return NextResponse.json(
      { error: 'Failed to fetch SRT file' },
      { 
        status: 500,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      }
    );
  }
}

export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
} 