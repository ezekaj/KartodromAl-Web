'use client';

import { useState } from 'react';
import { TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/card';

type TimeRange = 'today' | 'week' | 'month' | 'year';

export function RevenueChart() {
  const [timeRange, setTimeRange] = useState<TimeRange>('week');

  // Mock revenue data
  const revenueData = {
    today: [
      { time: '9:00', revenue: 120 },
      { time: '10:00', revenue: 340 },
      { time: '11:00', revenue: 580 },
      { time: '12:00', revenue: 420 },
      { time: '13:00', revenue: 680 },
      { time: '14:00', revenue: 890 },
      { time: '15:00', revenue: 1120 },
      { time: '16:00', revenue: 1450 },
      { time: '17:00', revenue: 1780 },
      { time: '18:00', revenue: 2100 },
      { time: '19:00', revenue: 2450 },
    ],
    week: [
      { day: 'Mon', revenue: 1850 },
      { day: 'Tue', revenue: 2200 },
      { day: 'Wed', revenue: 1950 },
      { day: 'Thu', revenue: 2450 },
      { day: 'Fri', revenue: 3100 },
      { day: 'Sat', revenue: 4200 },
      { day: 'Sun', revenue: 3800 },
    ],
    month: [
      { week: 'Week 1', revenue: 12500 },
      { week: 'Week 2', revenue: 14200 },
      { week: 'Week 3', revenue: 13800 },
      { week: 'Week 4', revenue: 15600 },
    ],
    year: [
      { month: 'Jan', revenue: 45000 },
      { month: 'Feb', revenue: 48000 },
      { month: 'Mar', revenue: 52000 },
      { month: 'Apr', revenue: 58000 },
      { month: 'May', revenue: 62000 },
      { month: 'Jun', revenue: 68000 },
    ]
  };

  const currentData = revenueData[timeRange];
  const maxRevenue = Math.max(...currentData.map(d => d.revenue));

  const getTotal = () => {
    return currentData.reduce((sum, d) => sum + d.revenue, 0);
  };

  const getGrowth = () => {
    const percentages = {
      today: '+12%',
      week: '+23%',
      month: '+18%',
      year: '+42%'
    };
    return percentages[timeRange];
  };

  return (
    <Card className="bg-gray-800 border-gray-700 p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold mb-1">Revenue Analytics</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-500" />
              <span className="text-2xl font-bold">€{getTotal().toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1 text-green-500 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>{getGrowth()}</span>
            </div>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex bg-gray-700 rounded-lg p-1">
          {(['today', 'week', 'month', 'year'] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded text-sm capitalize transition-all ${
                timeRange === range 
                  ? 'bg-red-600 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64">
        <div className="absolute inset-0 flex items-end justify-between gap-2">
          {currentData.map((item, index) => {
            const height = (item.revenue / maxRevenue) * 100;
            const label = 'time' in item ? item.time : 
                         'day' in item ? item.day : 
                         'week' in item ? item.week : item.month;
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="relative w-full group">
                  {/* Tooltip */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      €{item.revenue}
                    </div>
                  </div>
                  
                  {/* Bar */}
                  <div 
                    className="w-full bg-gradient-to-t from-red-600 to-red-400 rounded-t hover:from-red-500 hover:to-red-300 transition-all cursor-pointer"
                    style={{ height: `${height}%`, minHeight: '4px' }}
                  />
                </div>
                
                {/* Label */}
                <span className="text-xs text-gray-500 mt-2">{label}</span>
              </div>
            );
          })}
        </div>

        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="border-t border-gray-700/50" />
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-700">
        <div>
          <p className="text-xs text-gray-400">Average Transaction</p>
          <p className="text-lg font-semibold">€52</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Peak Hour</p>
          <p className="text-lg font-semibold">18:00-19:00</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Sessions Today</p>
          <p className="text-lg font-semibold">47</p>
        </div>
      </div>
    </Card>
  );
}