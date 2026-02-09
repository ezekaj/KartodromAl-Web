import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

interface LapTime {
  id: string;
  driverId: string;
  driverName: string;
  lapNumber: number;
  lapTime: number; // in seconds
  sector1: number;
  sector2: number;
  sector3: number;
  speed: number;
  timestamp: string;
  sessionId: string;
  trackConditions: 'dry' | 'wet' | 'mixed';
}

interface LapRecord {
  track: string;
  bestLap: number;
  driverName: string;
  date: string;
  category: 'individual' | 'group' | 'corporate';
}

// Mock data for development - replace with actual database integration
const mockLapTimes: LapTime[] = [
  {
    id: '1',
    driverId: '101',
    driverName: 'Andi Mustafa',
    lapNumber: 1,
    lapTime: 54.892,
    sector1: 18.234,
    sector2: 19.456,
    sector3: 17.202,
    speed: 65.3,
    timestamp: new Date().toISOString(),
    sessionId: 'session_001',
    trackConditions: 'dry',
  },
  {
    id: '2',
    driverId: '102',
    driverName: 'Sara Krasniqi',
    lapNumber: 1,
    lapTime: 55.234,
    sector1: 18.891,
    sector2: 19.234,
    sector3: 17.109,
    speed: 61.8,
    timestamp: new Date().toISOString(),
    sessionId: 'session_001',
    trackConditions: 'dry',
  },
  {
    id: '3',
    driverId: '103',
    driverName: 'Marko Spahiu',
    lapNumber: 1,
    lapTime: 56.789,
    sector1: 19.456,
    sector2: 20.123,
    sector3: 17.210,
    speed: 58.2,
    timestamp: new Date().toISOString(),
    sessionId: 'session_001',
    trackConditions: 'dry',
  },
  {
    id: '4',
    driverId: '101',
    driverName: 'Andi Mustafa',
    lapNumber: 2,
    lapTime: 53.123,
    sector1: 17.891,
    sector2: 18.456,
    sector3: 16.776,
    speed: 68.5,
    timestamp: new Date(Date.now() - 60000).toISOString(),
    sessionId: 'session_001',
    trackConditions: 'dry',
  },
];

const trackRecords: LapRecord[] = [
  {
    track: 'main',
    bestLap: 51.234,
    driverName: 'Professional Driver',
    date: '2024-01-10',
    category: 'individual',
  },
  {
    track: 'main',
    bestLap: 52.891,
    driverName: 'Racing Team Alpha',
    date: '2024-01-08',
    category: 'group',
  },
  {
    track: 'main',
    bestLap: 53.456,
    driverName: 'Corporate Challenge Winner',
    date: '2024-01-05',
    category: 'corporate',
  },
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get('session');
    const driverId = searchParams.get('driver');
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    const type = searchParams.get('type') || 'recent'; // 'recent', 'best', 'records'

    let result = {};

    switch (type) {
      case 'records':
        result = {
          success: true,
          records: trackRecords,
          trackInfo: {
            name: 'Kartodrom Albania Main Track',
            length: 1.2, // km
            turns: 14,
            surface: 'asphalt',
          },
        };
        break;

      case 'best':
        // Get best lap times
        const bestLaps = mockLapTimes.reduce((acc, lap) => {
          const existing = acc.find(l => l.driverId === lap.driverId);
          if (!existing || lap.lapTime < existing.lapTime) {
            const index = acc.findIndex(l => l.driverId === lap.driverId);
            if (index >= 0) {
              acc[index] = lap;
            } else {
              acc.push(lap);
            }
          }
          return acc;
        }, [] as LapTime[]);

        bestLaps.sort((a, b) => a.lapTime - b.lapTime);

        result = {
          success: true,
          lapTimes: bestLaps.slice(0, limit),
          type: 'best',
          total: bestLaps.length,
        };
        break;

      case 'recent':
      default:
        let filteredLaps = mockLapTimes;

        if (sessionId) {
          filteredLaps = filteredLaps.filter(lap => lap.sessionId === sessionId);
        }

        if (driverId) {
          filteredLaps = filteredLaps.filter(lap => lap.driverId === driverId);
        }

        // Sort by timestamp (most recent first)
        filteredLaps.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

        result = {
          success: true,
          lapTimes: filteredLaps.slice(0, limit),
          type: 'recent',
          total: filteredLaps.length,
          sessionInfo: sessionId ? {
            sessionId,
            status: 'active',
            startTime: new Date(Date.now() - 900000).toISOString(), // 15 minutes ago
            participants: [...new Set(filteredLaps.map(lap => lap.driverId))].length,
          } : null,
        };
        break;
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Laps API Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch lap times',
        lapTimes: [],
      },
      { status: 500 }
    );
  }
}

// POST endpoint for submitting new lap times (in a real implementation)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // In a real implementation, this would save to database
    // For now, just validate the structure
    const requiredFields = ['driverId', 'driverName', 'lapTime', 'sessionId'];
    const missingFields = requiredFields.filter(field => !(field in body));
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Missing required fields: ${missingFields.join(', ')}`,
        },
        { status: 400 }
      );
    }

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 100));

    return NextResponse.json({
      success: true,
      message: 'Lap time recorded successfully',
      lapId: `lap_${Date.now()}`,
    });
  } catch (error) {
    console.error('Laps POST Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to record lap time',
      },
      { status: 500 }
    );
  }
}