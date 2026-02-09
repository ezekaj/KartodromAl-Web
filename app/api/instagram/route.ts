import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

interface InstagramPost {
  id: string;
  caption: string;
  media_url: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  permalink: string;
  timestamp: string;
  like_count?: number;
  comments_count?: number;
  thumbnail_url?: string;
}

// Mock data for development - replace with actual Instagram API integration
const mockInstagramPosts: InstagramPost[] = [
  {
    id: '1',
    caption: 'Amazing race today at Kartodrom Albania! 🏁 The track was on fire with incredible performances. Who\'s ready for the next race? #KartodromAlbania #GoKarting #Racing #Tirana',
    media_url: '/images/track-aerial.jpg',
    media_type: 'IMAGE',
    permalink: 'https://instagram.com/kartodromalb',
    timestamp: '2024-01-15T14:30:00Z',
    like_count: 245,
    comments_count: 18,
  },
  {
    id: '2',
    caption: 'New personal best lap time! 🚀 Our professional drivers are always pushing the limits. Come experience the thrill yourself! #PersonalBest #Speed #Adrenaline',
    media_url: '/images/gallery/track-aerial.jpg',
    media_type: 'IMAGE',
    permalink: 'https://instagram.com/kartodromalb',
    timestamp: '2024-01-14T16:45:00Z',
    like_count: 189,
    comments_count: 12,
  },
  {
    id: '3',
    caption: 'Behind the scenes: Track preparation and safety checks 🔧 Safety is our top priority at Kartodrom Albania. Every kart is meticulously maintained for your safety.',
    media_url: '/images/track-aerial.jpg',
    media_type: 'IMAGE',
    permalink: 'https://instagram.com/kartodromalb',
    timestamp: '2024-01-13T10:20:00Z',
    like_count: 156,
    comments_count: 8,
  },
  {
    id: '4',
    caption: 'Epic racing session captured! 📹 Watch our racers battle it out on the track. Book your slot today! #EpicRace #VideoOfTheDay',
    media_url: '/images/gallery/track-aerial.jpg',
    media_type: 'IMAGE',
    permalink: 'https://instagram.com/kartodromalb',
    timestamp: '2024-01-12T18:00:00Z',
    like_count: 312,
    comments_count: 24,
    thumbnail_url: '/images/track-aerial.jpg',
  },
  {
    id: '5',
    caption: 'Group racing at its finest! 👥 Perfect for corporate events, birthday parties, or just friends having fun. Multiple photo highlights from today\'s session.',
    media_url: '/images/gallery/caption.jpg',
    media_type: 'CAROUSEL_ALBUM',
    permalink: 'https://instagram.com/kartodromalb',
    timestamp: '2024-01-11T15:30:00Z',
    like_count: 203,
    comments_count: 15,
  },
  {
    id: '6',
    caption: 'Sunset racing session 🌅 There\'s something magical about racing as the sun sets. Join us for our evening sessions!',
    media_url: '/images/caption.jpg',
    media_type: 'IMAGE',
    permalink: 'https://instagram.com/kartodromalb',
    timestamp: '2024-01-10T19:45:00Z',
    like_count: 278,
    comments_count: 21,
  },
];

async function fetchInstagramPosts(): Promise<InstagramPost[]> {
  // In production, this would integrate with Instagram Basic Display API
  // const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  // const userId = process.env.INSTAGRAM_USER_ID;
  
  // if (!accessToken || !userId) {
  //   throw new Error('Instagram API credentials not configured');
  // }

  // const response = await fetch(
  //   `https://graph.instagram.com/${userId}/media?fields=id,caption,media_url,media_type,permalink,timestamp,thumbnail_url&access_token=${accessToken}`,
  //   { next: { revalidate: 300 } } // Cache for 5 minutes
  // );

  // if (!response.ok) {
  //   throw new Error('Failed to fetch Instagram posts');
  // }

  // const data = await response.json();
  // return data.data;

  // For now, return mock data
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
  return mockInstagramPosts;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '6', 10);

    const posts = await fetchInstagramPosts();
    const limitedPosts = posts.slice(0, limit);

    return NextResponse.json({
      success: true,
      posts: limitedPosts,
      total: posts.length,
    });
  } catch (error) {
    console.error('Instagram API Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch Instagram posts',
        posts: [],
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}