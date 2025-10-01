'use client';

import { useState, useEffect } from 'react';
import { Activity, Users, Trophy, Clock, Flag, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

interface LiveSession {
  active: boolean;
  type: string;
  duration: string;
  drivers: number;
  leader: string;
  bestLap: string;
}

interface LiveSessionCardProps {
  session: LiveSession;
}

export function LiveSessionCard({ session }: LiveSessionCardProps) {
  const [pulseAnimation, setPulseAnimation] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseAnimation(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (!session.active) {
    return (
      <Card className="bg-gray-800 border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Live Session</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-gray-500 rounded-full" />
            <span className="text-sm text-gray-500">No Active Session</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-center py-8 text-gray-500">
          <Activity className="w-12 h-12 mb-3 opacity-50" />
          <p className="text-sm">No session in progress</p>
          <Link 
            href="/race-control"
            className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors"
          >
            Start New Session
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-green-500/30 p-6 relative overflow-hidden">
      {/* Animated background */}
      <div className={`absolute inset-0 bg-green-500/5 ${pulseAnimation ? 'animate-pulse' : ''}`} />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Live Session</h3>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-green-500 font-medium">LIVE</span>
          </div>
        </div>

        {/* Session Type Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full mb-4">
          <Flag className="w-4 h-4 text-blue-500" />
          <span className="text-blue-500 font-medium">{session.type}</span>
        </div>

        {/* Session Stats */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-400">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Duration</span>
            </div>
            <span className="font-mono font-bold text-lg">{session.duration}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-400">
              <Users className="w-4 h-4" />
              <span className="text-sm">Drivers</span>
            </div>
            <span className="font-bold">{session.drivers}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-400">
              <Trophy className="w-4 h-4" />
              <span className="text-sm">Leader</span>
            </div>
            <span className="font-medium text-yellow-500">{session.leader}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-400">
              <Activity className="w-4 h-4" />
              <span className="text-sm">Best Lap</span>
            </div>
            <span className="font-mono font-bold text-green-500">{session.bestLap}s</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-6">
          <Link 
            href="/race-control"
            className="flex-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm text-center transition-colors"
          >
            Control Panel
          </Link>
          <Link 
            href="/timing"
            className="flex-1 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm text-center transition-colors"
          >
            Live Timing
          </Link>
        </div>

        {/* Warning for long session */}
        {parseInt(session.duration.split(':')[0]) > 20 && (
          <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5" />
            <div className="text-xs text-yellow-500">
              <p className="font-medium">Extended Session</p>
              <p className="opacity-80">Consider checking transponder batteries</p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}