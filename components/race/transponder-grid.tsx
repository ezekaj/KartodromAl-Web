'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Check, X, Battery, AlertTriangle } from 'lucide-react';

interface TransponderGridProps {
  selectedTransponders: number[];
  onSelectionChange: (selected: number[]) => void;
  disabled?: boolean;
}

interface TransponderStatus {
  id: number;
  battery: number; // 0-100
  inUse: boolean;
  lastUsed?: string;
  driver?: string;
}

// Mock transponder data - in production would come from LapSnapper
const mockTransponders: TransponderStatus[] = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  battery: Math.floor(Math.random() * 40) + 60,
  inUse: Math.random() > 0.8,
  lastUsed: Math.random() > 0.5 ? '10 min ago' : undefined,
  driver: Math.random() > 0.8 ? `Driver ${i + 1}` : undefined
}));

export function TransponderGrid({ selectedTransponders, onSelectionChange, disabled }: TransponderGridProps) {
  const [transponders] = useState<TransponderStatus[]>(mockTransponders);

  const toggleTransponder = (id: number) => {
    if (disabled) return;
    
    const transponder = transponders.find(t => t.id === id);
    if (transponder?.inUse) return; // Can't select if in use
    
    if (selectedTransponders.includes(id)) {
      onSelectionChange(selectedTransponders.filter(t => t !== id));
    } else {
      onSelectionChange([...selectedTransponders, id]);
    }
  };

  const selectAll = () => {
    if (disabled) return;
    const available = transponders.filter(t => !t.inUse).map(t => t.id);
    onSelectionChange(available);
  };

  const clearSelection = () => {
    if (disabled) return;
    onSelectionChange([]);
  };

  const getBatteryColor = (level: number) => {
    if (level > 70) return 'text-green-500';
    if (level > 30) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="space-y-4">
      {/* Quick Actions */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-400">
          {selectedTransponders.length} selected / {transponders.filter(t => !t.inUse).length} available
        </div>
        <div className="flex gap-2">
          <button
            onClick={selectAll}
            disabled={disabled}
            className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            Select All
          </button>
          <button
            onClick={clearSelection}
            disabled={disabled || selectedTransponders.length === 0}
            className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Transponder Grid */}
      <div className="grid grid-cols-6 gap-2">
        {transponders.map((transponder) => {
          const isSelected = selectedTransponders.includes(transponder.id);
          const canSelect = !transponder.inUse && !disabled;
          
          return (
            <button
              key={transponder.id}
              onClick={() => toggleTransponder(transponder.id)}
              disabled={!canSelect}
              className={cn(
                "relative p-3 rounded-lg border-2 transition-all",
                isSelected && "bg-red-600/20 border-red-500",
                !isSelected && canSelect && "bg-gray-800 border-gray-700 hover:border-gray-600",
                transponder.inUse && "bg-gray-900 border-gray-800 opacity-50 cursor-not-allowed",
                disabled && !transponder.inUse && "opacity-50 cursor-not-allowed"
              )}
            >
              {/* Transponder Number */}
              <div className="text-lg font-bold">{transponder.id}</div>
              
              {/* Status Icons */}
              <div className="absolute top-1 right-1 flex gap-1">
                {transponder.inUse && (
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                )}
                {transponder.battery < 30 && (
                  <AlertTriangle className="w-3 h-3 text-red-500" />
                )}
              </div>
              
              {/* Battery Level */}
              <div className="mt-1 flex items-center gap-1">
                <Battery className={cn("w-3 h-3", getBatteryColor(transponder.battery))} />
                <span className={cn("text-xs", getBatteryColor(transponder.battery))}>
                  {transponder.battery}%
                </span>
              </div>
              
              {/* Selection Indicator */}
              {isSelected && (
                <div className="absolute -top-1 -right-1">
                  <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                </div>
              )}
              
              {/* In Use Label */}
              {transponder.inUse && transponder.driver && (
                <div className="absolute -bottom-1 left-0 right-0 text-[9px] text-gray-500 truncate px-1">
                  {transponder.driver}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-orange-500 rounded-full" />
          <span>In Use</span>
        </div>
        <div className="flex items-center gap-1">
          <Battery className="w-3 h-3 text-red-500" />
          <span>Low Battery</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-red-600/20 border border-red-500 rounded" />
          <span>Selected</span>
        </div>
      </div>
    </div>
  );
}