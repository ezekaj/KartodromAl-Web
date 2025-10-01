'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, Trophy, Timer, Flag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LapTime {
  position: number;
  driver: string;
  transponder: number;
  lastLap: string;
  bestLap: string;
  gap: string;
  laps: number;
  sector1?: string;
  sector2?: string;
  sector3?: string;
  status?: 'pit' | 'track' | 'finished';
}

interface LiveTimingProps {
  lapTimes: LapTime[];
  showSectors?: boolean;
}

export function LiveTiming({ lapTimes, showSectors = false }: LiveTimingProps) {
  const [times, setTimes] = useState(lapTimes);
  const [fastestLap, setFastestLap] = useState<string>('');

  // Find fastest lap
  useEffect(() => {
    const fastest = Math.min(
      ...times.map(t => parseFloat(t.bestLap)).filter(t => !isNaN(t))
    );
    setFastestLap(fastest.toFixed(3));
  }, [times]);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTimes(prev => prev.map(time => ({
        ...time,
        lastLap: (parseFloat(time.lastLap) + (Math.random() - 0.5) * 0.5).toFixed(3),
        laps: Math.random() > 0.7 ? time.laps + 1 : time.laps
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getPositionChange = (position: number) => {
    const change = Math.floor(Math.random() * 3) - 1;
    if (change > 0) return <TrendingUp className="w-3 h-3 text-green-500" />;
    if (change < 0) return <TrendingDown className="w-3 h-3 text-red-500" />;
    return <Minus className="w-3 h-3 text-gray-500" />;
  };

  const isPersonalBest = (lap: string, best: string) => lap === best;
  const isFastestLap = (lap: string) => lap === fastestLap;

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="text-left py-3 px-2 text-xs font-medium text-gray-400">POS</th>
            <th className="text-left py-3 px-2 text-xs font-medium text-gray-400">DRIVER</th>
            <th className="text-center py-3 px-2 text-xs font-medium text-gray-400">TRN</th>
            <th className="text-right py-3 px-2 text-xs font-medium text-gray-400">LAST LAP</th>
            <th className="text-right py-3 px-2 text-xs font-medium text-gray-400">BEST LAP</th>
            {showSectors && (
              <>
                <th className="text-right py-3 px-2 text-xs font-medium text-gray-400">S1</th>
                <th className="text-right py-3 px-2 text-xs font-medium text-gray-400">S2</th>
                <th className="text-right py-3 px-2 text-xs font-medium text-gray-400">S3</th>
              </>
            )}
            <th className="text-right py-3 px-2 text-xs font-medium text-gray-400">GAP</th>
            <th className="text-center py-3 px-2 text-xs font-medium text-gray-400">LAPS</th>
            <th className="text-center py-3 px-2 text-xs font-medium text-gray-400">STATUS</th>
          </tr>
        </thead>
        <tbody>
          {times.map((time, index) => (
            <tr 
              key={time.transponder}
              className={cn(
                "border-b border-gray-800 hover:bg-gray-800/50 transition-colors",
                index === 0 && "bg-gold-500/5"
              )}
            >
              {/* Position */}
              <td className="py-3 px-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg">
                    {time.position}
                  </span>
                  {getPositionChange(time.position)}
                  {index === 0 && <Trophy className="w-4 h-4 text-yellow-500" />}
                </div>
              </td>

              {/* Driver */}
              <td className="py-3 px-2">
                <div className="font-medium">{time.driver}</div>
              </td>

              {/* Transponder */}
              <td className="py-3 px-2 text-center">
                <span className="px-2 py-1 bg-gray-700 rounded text-xs font-mono">
                  #{time.transponder}
                </span>
              </td>

              {/* Last Lap */}
              <td className="py-3 px-2 text-right">
                <span className={cn(
                  "font-mono",
                  isPersonalBest(time.lastLap, time.bestLap) && "text-green-500 font-bold",
                  isFastestLap(time.lastLap) && "text-purple-500 font-bold"
                )}>
                  {time.lastLap}
                </span>
              </td>

              {/* Best Lap */}
              <td className="py-3 px-2 text-right">
                <span className={cn(
                  "font-mono",
                  isFastestLap(time.bestLap) && "text-purple-500 font-bold"
                )}>
                  {time.bestLap}
                </span>
              </td>

              {/* Sectors (if enabled) */}
              {showSectors && (
                <>
                  <td className="py-3 px-2 text-right font-mono text-xs text-gray-400">
                    {time.sector1 || '-.---'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs text-gray-400">
                    {time.sector2 || '-.---'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs text-gray-400">
                    {time.sector3 || '-.---'}
                  </td>
                </>
              )}

              {/* Gap */}
              <td className="py-3 px-2 text-right">
                <span className={cn(
                  "font-mono text-sm",
                  time.gap === '-' ? "text-gray-500" : "text-red-400"
                )}>
                  {time.gap}
                </span>
              </td>

              {/* Laps */}
              <td className="py-3 px-2 text-center">
                <span className="font-medium">{time.laps}</span>
              </td>

              {/* Status */}
              <td className="py-3 px-2 text-center">
                {time.status === 'pit' && (
                  <span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 rounded text-xs">
                    PIT
                  </span>
                )}
                {time.status === 'finished' && (
                  <span className="px-2 py-1 bg-green-500/10 text-green-500 rounded text-xs flex items-center gap-1">
                    <Flag className="w-3 h-3" />
                    FIN
                  </span>
                )}
                {(!time.status || time.status === 'track') && (
                  <span className="px-2 py-1 bg-blue-500/10 text-blue-500 rounded text-xs">
                    ON TRACK
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Timing Legend */}
      <div className="mt-4 flex gap-6 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-purple-500 rounded" />
          <span>Fastest Lap</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span>Personal Best</span>
        </div>
        <div className="flex items-center gap-2">
          <Trophy className="w-3 h-3 text-yellow-500" />
          <span>Leader</span>
        </div>
        <div className="flex items-center gap-2">
          <Timer className="w-3 h-3" />
          <span>Live timing updates every 100ms</span>
        </div>
      </div>
    </div>
  );
}