'use client';

import { useState } from 'react';
import { Play, Trophy, Zap, Flag, Clock, Users, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SessionControlProps {
  onStartSession: (type: 'practice' | 'qualifying' | 'race') => void;
  disabled?: boolean;
}

export function SessionControl({ onStartSession, disabled }: SessionControlProps) {
  const [sessionSettings, setSessionSettings] = useState({
    duration: 10, // minutes
    lapLimit: 0, // 0 = unlimited
    delayedStart: 0, // seconds
    yellowFlags: true,
    autoFinish: true
  });

  const sessionTypes = [
    {
      type: 'practice' as const,
      label: 'Practice',
      icon: Zap,
      color: 'bg-blue-600 hover:bg-blue-700',
      description: 'Free practice session'
    },
    {
      type: 'qualifying' as const,
      label: 'Qualifying',
      icon: Trophy,
      color: 'bg-purple-600 hover:bg-purple-700',
      description: 'Time trial qualifying'
    },
    {
      type: 'race' as const,
      label: 'Race',
      icon: Flag,
      color: 'bg-green-600 hover:bg-green-700',
      description: 'Competitive race'
    }
  ];

  const durations = [5, 10, 15, 20, 25, 30];

  return (
    <div className="space-y-4">
      {/* Session Types */}
      <div className="space-y-3">
        {sessionTypes.map(({ type, label, icon: Icon, color, description }) => (
          <button
            key={type}
            onClick={() => onStartSession(type)}
            disabled={disabled}
            className={cn(
              "w-full px-4 py-3 rounded-lg text-white font-medium transition-all flex items-center justify-between group",
              color,
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5" />
              <div className="text-left">
                <div>{label}</div>
                <div className="text-xs opacity-80 font-normal">{description}</div>
              </div>
            </div>
            <Play className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 pt-4">
        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <Settings className="w-4 h-4" />
          Session Settings
        </h4>
      </div>

      {/* Duration Setting */}
      <div className="space-y-2">
        <label className="text-sm text-gray-400 flex items-center gap-2">
          <Clock className="w-3 h-3" />
          Duration (minutes)
        </label>
        <div className="grid grid-cols-6 gap-2">
          {durations.map((duration) => (
            <button
              key={duration}
              onClick={() => setSessionSettings(prev => ({ ...prev, duration }))}
              className={cn(
                "py-2 rounded-lg text-sm font-medium transition-all",
                sessionSettings.duration === duration
                  ? "bg-red-600 text-white"
                  : "bg-gray-700 hover:bg-gray-600 text-gray-300"
              )}
            >
              {duration}
            </button>
          ))}
        </div>
      </div>

      {/* Lap Limit Setting */}
      <div className="space-y-2">
        <label className="text-sm text-gray-400">Lap Limit</label>
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            value={sessionSettings.lapLimit}
            onChange={(e) => setSessionSettings(prev => ({ 
              ...prev, 
              lapLimit: parseInt(e.target.value) || 0 
            }))}
            className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm focus:outline-none focus:border-red-500"
            placeholder="0 = unlimited"
          />
          <button
            onClick={() => setSessionSettings(prev => ({ ...prev, lapLimit: 0 }))}
            className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
          >
            Unlimited
          </button>
        </div>
      </div>

      {/* Additional Options */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={sessionSettings.yellowFlags}
            onChange={(e) => setSessionSettings(prev => ({ 
              ...prev, 
              yellowFlags: e.target.checked 
            }))}
            className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-red-600 focus:ring-red-500"
          />
          <span className="text-sm">Enable yellow flags</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={sessionSettings.autoFinish}
            onChange={(e) => setSessionSettings(prev => ({ 
              ...prev, 
              autoFinish: e.target.checked 
            }))}
            className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-red-600 focus:ring-red-500"
          />
          <span className="text-sm">Auto-finish on time</span>
        </label>
      </div>

      {/* Session Info */}
      <div className="p-3 bg-gray-700/50 rounded-lg text-xs text-gray-400">
        <div className="flex items-center gap-2 mb-1">
          <Users className="w-3 h-3" />
          <span>Select transponders before starting</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3" />
          <span>Session: {sessionSettings.duration} min, {sessionSettings.lapLimit || '∞'} laps</span>
        </div>
      </div>
    </div>
  );
}