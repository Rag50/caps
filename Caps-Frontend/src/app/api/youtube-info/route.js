import { NextResponse } from 'next/server';

/**
 * API Route to securely fetch YouTube video information
 * This keeps the YouTube API key on the server side
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const videoId = searchParams.get('videoId');
    
    if (!videoId) {
      return NextResponse.json(
        { error: 'Video ID is required' },
        { status: 400 }
      );
    }

    // Get API key from server-side environment variable (not exposed to client)
    const apiKey = process.env.YOUTUBE_API;
    
    if (!apiKey) {
      console.error('YouTube API key not configured in environment variables');
      return NextResponse.json(
        { error: 'YouTube API not configured' },
        { status: 500 }
      );
    }

    // Fetch video information from YouTube Data API v3
    const youtubeResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?id=${videoId}&part=contentDetails,snippet,statistics&key=${apiKey}`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!youtubeResponse.ok) {
      const errorData = await youtubeResponse.json().catch(() => ({}));
      console.error('YouTube API Error:', errorData);
      
      if (youtubeResponse.status === 403) {
        return NextResponse.json(
          { error: 'YouTube API quota exceeded. Please try again later.' },
          { status: 403 }
        );
      } else if (youtubeResponse.status === 400) {
        return NextResponse.json(
          { error: 'Invalid video ID' },
          { status: 400 }
        );
      } else {
        return NextResponse.json(
          { error: 'Failed to fetch video information' },
          { status: youtubeResponse.status }
        );
      }
    }

    const data = await youtubeResponse.json();
    
    if (!data.items || data.items.length === 0) {
      return NextResponse.json(
        { error: 'Video not found or is private/unavailable' },
        { status: 404 }
      );
    }

    const video = data.items[0];
    
    // Parse ISO 8601 duration (e.g., PT1H2M10S, PT15M33S, PT45S)
    const parseISO8601Duration = (duration) => {
      if (!duration) return 0;
      
      const hoursMatch = duration.match(/(\d+)H/);
      const minutesMatch = duration.match(/(\d+)M/);
      const secondsMatch = duration.match(/(\d+)S/);
      
      const hours = hoursMatch ? parseInt(hoursMatch[1]) : 0;
      const minutes = minutesMatch ? parseInt(minutesMatch[1]) : 0;
      const seconds = secondsMatch ? parseInt(secondsMatch[1]) : 0;
      
      return hours * 3600 + minutes * 60 + seconds;
    };

    const durationInSeconds = parseISO8601Duration(video.contentDetails.duration);
    
    // Return sanitized video information
    return NextResponse.json({
      success: true,
      videoInfo: {
        duration: durationInSeconds,
        title: video.snippet.title,
        channelTitle: video.snippet.channelTitle,
        thumbnails: video.snippet.thumbnails,
        viewCount: video.statistics?.viewCount,
        publishedAt: video.snippet.publishedAt,
      }
    });

  } catch (error) {
    console.error('Error in YouTube info API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
