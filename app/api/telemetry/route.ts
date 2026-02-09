import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

interface TelemetryData {
  driverId: string;
  driverName: string;
  sessionId: string;
  currentSpeed: number;
  maxSpeed: number;
  avgSpeed: number;
  lapTime: number;
  position: number;
  bestLap: number;
  totalLaps: number;
  sector1: number;
  sector2: number;
  sector3: number;
  timestamp: number;
  isActive: boolean;
  kartNumber: number;
  batteryLevel?: number;
  fuelLevel?: number;
  tirePressure?: {
    frontLeft: number;
    frontRight: number;
    rearLeft: number;
    rearRight: number;
  };
  gForce?: {
    lateral: number;
    longitudinal: number;
  };
}

interface SessionInfo {
  sessionId: string;
  sessionName: string;
  trackName: string;
  startTime: number;
  duration: number; // in minutes
  totalDrivers: number;
  status: 'waiting' | 'active' | 'finished' | 'paused';
  weatherCondition: 'sunny' | 'cloudy' | 'rainy';
  trackTemp: number; // in Celsius
  ambientTemp: number; // in Celsius
}

// Mock session info
const currentSession: SessionInfo = {
  sessionId: 'sess_2024_001',
  sessionName: 'Evening Practice Session',
  trackName: 'Kartodrom Albania Main Circuit',
  startTime: Date.now() - 10 * 60 * 1000, // Started 10 minutes ago
  duration: 20,
  totalDrivers: 3,
  status: 'active',
  weatherCondition: 'sunny',
  trackTemp: 28,
  ambientTemp: 25,
};

// Mock telemetry data with more realistic racing simulation
const mockTelemetryData: TelemetryData[] = [
  {
    driverId: '1',
    driverName: 'Andi M.',
    sessionId: 'sess_2024_001',
    currentSpeed: 65.3,
    maxSpeed: 78.2,
    avgSpeed: 62.4,
    lapTime: 56.342,
    position: 1,
    bestLap: 54.892,
    totalLaps: 12,
    sector1: 18.234,
    sector2: 19.456,
    sector3: 18.652,
    timestamp: Date.now(),
    isActive: true,
    kartNumber: 7,
    batteryLevel: 85,
    fuelLevel: 92,
    tirePressure: {
      frontLeft: 12.5,
      frontRight: 12.3,
      rearLeft: 11.8,
      rearRight: 11.9,
    },
    gForce: {
      lateral: 0.8,
      longitudinal: 0.6,
    },
  },
  {
    driverId: '2',
    driverName: 'Sara K.',
    sessionId: 'sess_2024_001',
    currentSpeed: 61.8,
    maxSpeed: 75.4,
    avgSpeed: 59.2,
    lapTime: 57.891,
    position: 2,
    bestLap: 55.234,
    totalLaps: 11,
    sector1: 18.891,
    sector2: 19.234,
    sector3: 19.766,
    timestamp: Date.now(),
    isActive: true,
    kartNumber: 3,
    batteryLevel: 78,
    fuelLevel: 88,
    tirePressure: {
      frontLeft: 12.2,
      frontRight: 12.4,
      rearLeft: 11.7,
      rearRight: 12.0,
    },
    gForce: {
      lateral: 0.7,
      longitudinal: 0.5,
    },
  },
  {
    driverId: '3',
    driverName: 'Marko S.',
    sessionId: 'sess_2024_001',
    currentSpeed: 58.2,
    maxSpeed: 72.1,
    avgSpeed: 56.8,
    lapTime: 59.123,
    position: 3,
    bestLap: 56.789,
    totalLaps: 10,
    sector1: 19.456,
    sector2: 20.123,
    sector3: 19.544,
    timestamp: Date.now(),
    isActive: true,
    kartNumber: 12,
    batteryLevel: 72,
    fuelLevel: 82,
    tirePressure: {
      frontLeft: 12.1,
      frontRight: 12.0,
      rearLeft: 11.9,
      rearRight: 11.8,
    },
    gForce: {
      lateral: 0.6,
      longitudinal: 0.4,
    },
  },
];

function simulateRealtimeData(): TelemetryData[] {
  return mockTelemetryData.map(driver => ({
    ...driver,
    currentSpeed: Math.max(20, Math.min(80, driver.currentSpeed + (Math.random() - 0.5) * 8)),
    lapTime: Math.max(45, driver.lapTime + (Math.random() - 0.5) * 3),
    batteryLevel: Math.max(0, Math.min(100, driver.batteryLevel! - Math.random() * 0.5)),
    fuelLevel: Math.max(0, Math.min(100, driver.fuelLevel! - Math.random() * 0.3)),
    gForce: {
      lateral: Math.max(-2, Math.min(2, (Math.random() - 0.5) * 2)),
      longitudinal: Math.max(-2, Math.min(2, (Math.random() - 0.5) * 1.5)),
    },
    timestamp: Date.now(),
  }));
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get('sessionId');
    const driverId = searchParams.get('driverId');
    const realtime = searchParams.get('realtime') === 'true';

    // If requesting session info only
    if (!sessionId && !driverId) {
      return NextResponse.json({
        success: true,
        session: currentSession,
        drivers: mockTelemetryData.length,
      });
    }

    let telemetryData = realtime ? simulateRealtimeData() : mockTelemetryData;

    // Filter by session if specified
    if (sessionId) {
      telemetryData = telemetryData.filter(data => data.sessionId === sessionId);
    }

    // Filter by driver if specified
    if (driverId) {
      telemetryData = telemetryData.filter(data => data.driverId === driverId);
    }

    // Sort by position
    telemetryData.sort((a, b) => a.position - b.position);

    return NextResponse.json({
      success: true,
      session: currentSession,
      telemetry: telemetryData,
      total: telemetryData.length,
      lastUpdated: Date.now(),
    });
  } catch (error) {
    console.error('Telemetry API Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch telemetry data',
        telemetry: [],
      },
      { status: 500 }
    );
  }
}

// For handling WebSocket-like real-time updates via Server-Sent Events
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, sessionId, driverId } = body;

    switch (action) {
      case 'start_session':
        currentSession.status = 'active';
        currentSession.startTime = Date.now();
        break;
      
      case 'pause_session':
        currentSession.status = 'paused';
        break;
      
      case 'end_session':
        currentSession.status = 'finished';
        break;
      
      case 'reset_lap_times':
        // Reset all lap times
        mockTelemetryData.forEach(driver => {
          driver.totalLaps = 0;
          driver.bestLap = Infinity;
          driver.lapTime = 0;
        });
        break;
      
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      message: `Action ${action} completed successfully`,
      session: currentSession,
    });
  } catch (error) {
    console.error('Telemetry POST Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to process request',
      },
      { status: 500 }
    );
  }
}