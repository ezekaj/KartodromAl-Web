'use client';

import { useState, useEffect } from 'react';
import { 
  Play, 
  Square, 
  AlertTriangle, 
  Users, 
  Clock, 
  Trophy,
  Activity,
  Zap,
  Flag,
  Timer,
  Radio,
  CheckCircle,
  XCircle,
  RefreshCw,
  ChevronRight
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { TransponderGrid } from '@/components/race/transponder-grid';
import { SessionControl } from '@/components/race/session-control';
import { LiveTiming } from '@/components/race/live-timing';

// Mock lap times for demonstration
const mockLapTimes = [
  { position: 1, driver: 'Enea Bastianini', transponder: 7, lastLap: '38.456', bestLap: '38.456', gap: '-', laps: 12 },
  { position: 2, driver: 'Marco Bezzecchi', transponder: 12, lastLap: '38.892', bestLap: '38.723', gap: '+0.267', laps: 12 },
  { position: 3, driver: 'Francesco Bagnaia', transponder: 1, lastLap: '39.123', bestLap: '38.934', gap: '+0.478', laps: 11 },
  { position: 4, driver: 'Jorge Martin', transponder: 89, lastLap: '39.456', bestLap: '39.234', gap: '+0.778', laps: 11 },
];

export default function RaceControlPage() {
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionType, setSessionType] = useState<'practice' | 'qualifying' | 'race'>('practice');
  const [sessionTime, setSessionTime] = useState(0);
  const [selectedTransponders, setSelectedTransponders] = useState<number[]>([]);
  const [lapTimes, setLapTimes] = useState(mockLapTimes);

  // Session timer
  useEffect(() => {
    if (sessionActive) {
      const interval = setInterval(() => {
        setSessionTime(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [sessionActive]);

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startSession = (type: 'practice' | 'qualifying' | 'race') => {
    if (selectedTransponders.length === 0) {
      alert('Please select transponders first!');
      return;
    }
    setSessionType(type);
    setSessionActive(true);
    setSessionTime(0);
  };

  const stopSession = () => {
    if (confirm('Are you sure you want to stop the session?')) {
      setSessionActive(false);
      setSelectedTransponders([]);
    }
  };

  const emergencyStop = () => {
    if (confirm('EMERGENCY STOP - This will immediately halt all karts. Continue?')) {
      setSessionActive(false);
      setSelectedTransponders([]);
      // In production, this would trigger emergency stop protocol
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Race Control</h1>
          <p className="text-gray-400 mt-1">Manage sessions, transponders, and live timing</p>
        </div>
        
        {/* Emergency Stop */}
        <button
          onClick={emergencyStop}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg flex items-center gap-2 transition-colors"
        >
          <AlertTriangle className="w-5 h-5" />
          EMERGENCY STOP
        </button>
      </div>

      {/* Session Status Bar */}
      <Card className={`p-4 ${sessionActive ? 'bg-green-500/10 border-green-500/30' : 'bg-gray-800 border-gray-700'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              {sessionActive ? (
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              ) : (
                <div className="w-3 h-3 bg-gray-500 rounded-full" />
              )}
              <span className="font-semibold text-lg">
                {sessionActive ? `${sessionType.toUpperCase()} SESSION ACTIVE` : 'NO ACTIVE SESSION'}
              </span>
            </div>
            
            {sessionActive && (
              <>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="font-mono text-xl">{formatTime(sessionTime)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span>{selectedTransponders.length} drivers</span>
                </div>
              </>
            )}
          </div>
          
          {sessionActive && (
            <button
              onClick={stopSession}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg flex items-center gap-2"
            >
              <Square className="w-4 h-4" />
              Stop Session
            </button>
          )}
        </div>
      </Card>

      {/* Main Control Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left - Transponder Management */}
        <div className="lg:col-span-1">
          <Card className="bg-gray-800 border-gray-700 p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Radio className="w-5 h-5 text-red-500" />
              Transponder Management
            </h2>
            <TransponderGrid 
              selectedTransponders={selectedTransponders}
              onSelectionChange={setSelectedTransponders}
              disabled={sessionActive}
            />
          </Card>
        </div>

        {/* Middle - Session Control */}
        <div className="lg:col-span-1">
          <Card className="bg-gray-800 border-gray-700 p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Flag className="w-5 h-5 text-red-500" />
              Session Control
            </h2>
            <SessionControl 
              onStartSession={startSession}
              disabled={sessionActive || selectedTransponders.length === 0}
            />
          </Card>

          {/* Quick Stats */}
          <Card className="bg-gray-800 border-gray-700 p-6 mt-6">
            <h3 className="text-lg font-semibold mb-4">Session Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Laps</span>
                <span className="font-semibold">47</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Best Lap</span>
                <span className="font-semibold text-green-500">38.456s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Average Lap</span>
                <span className="font-semibold">41.234s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Incidents</span>
                <span className="font-semibold text-yellow-500">2</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right - Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
          {/* Preset Sessions */}
          <Card className="bg-gray-800 border-gray-700 p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Start</h3>
            <div className="space-y-3">
              <button 
                disabled={sessionActive}
                onClick={() => startSession('practice')}
                className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center justify-between group"
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  <span>10 Min Practice</span>
                </div>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                disabled={sessionActive}
                onClick={() => startSession('qualifying')}
                className="w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center justify-between group"
              >
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  <span>10 Min Qualifying</span>
                </div>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                disabled={sessionActive}
                onClick={() => startSession('race')}
                className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center justify-between group"
              >
                <div className="flex items-center gap-2">
                  <Flag className="w-5 h-5" />
                  <span>15 Min Race</span>
                </div>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </Card>

          {/* System Status */}
          <Card className="bg-gray-800 border-gray-700 p-6">
            <h3 className="text-lg font-semibold mb-4">System Status</h3>
            <div className="space-y-3">
              <StatusItem 
                label="LapSnapper"
                status="connected"
                value="192.168.1.103"
              />
              <StatusItem 
                label="Transponders"
                status="ready"
                value="30 available"
              />
              <StatusItem 
                label="Timing Display"
                status="connected"
                value="TV Active"
              />
              <StatusItem 
                label="Network"
                status="connected"
                value="Stable"
              />
            </div>
          </Card>
        </div>
      </div>

      {/* Live Timing Table */}
      {sessionActive && (
        <Card className="bg-gray-800 border-gray-700 p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Timer className="w-5 h-5 text-red-500" />
            Live Timing
          </h2>
          <LiveTiming lapTimes={lapTimes} />
        </Card>
      )}
    </div>
  );
}

// Status Item Component
function StatusItem({ 
  label, 
  status, 
  value 
}: { 
  label: string;
  status: 'connected' | 'ready' | 'error';
  value: string;
}) {
  const statusIcons = {
    connected: <CheckCircle className="w-4 h-4 text-green-500" />,
    ready: <Activity className="w-4 h-4 text-blue-500" />,
    error: <XCircle className="w-4 h-4 text-red-500" />
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {statusIcons[status]}
        <span className="text-gray-400">{label}</span>
      </div>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}