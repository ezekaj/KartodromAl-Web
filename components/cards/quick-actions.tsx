'use client';

import { 
  Play, 
  Users, 
  FileText, 
  Download, 
  Settings, 
  AlertTriangle,
  Trophy,
  Calendar,
  ChevronRight 
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export function QuickActions() {
  const actions = [
    {
      icon: Play,
      label: 'Start Session',
      href: '/race-control',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10 hover:bg-green-500/20'
    },
    {
      icon: Users,
      label: 'New Booking',
      href: '/bookings/new',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10 hover:bg-blue-500/20'
    },
    {
      icon: Trophy,
      label: 'View Leaderboard',
      href: '/leaderboards',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10 hover:bg-purple-500/20'
    },
    {
      icon: FileText,
      label: 'Daily Report',
      href: '/reports/daily',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10 hover:bg-orange-500/20'
    },
    {
      icon: Download,
      label: 'Export Data',
      href: '/export',
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10 hover:bg-cyan-500/20'
    },
    {
      icon: AlertTriangle,
      label: 'Transponder Status',
      href: '/transponders',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10 hover:bg-yellow-500/20'
    },
    {
      icon: Calendar,
      label: 'Schedule',
      href: '/bookings',
      color: 'text-pink-500',
      bgColor: 'bg-pink-500/10 hover:bg-pink-500/20'
    },
    {
      icon: Settings,
      label: 'Settings',
      href: '/settings',
      color: 'text-gray-500',
      bgColor: 'bg-gray-500/10 hover:bg-gray-500/20'
    }
  ];

  return (
    <Card className="bg-gray-800 border-gray-700 p-6">
      <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Link
              key={index}
              href={action.href}
              className={`${action.bgColor} rounded-lg p-3 transition-all group cursor-pointer`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${action.color}`} />
                  <span className="text-sm font-medium">{action.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Upcoming Events */}
      <div className="mt-6 pt-6 border-t border-gray-700">
        <h4 className="text-sm font-semibold mb-3 text-gray-400">Upcoming Events</h4>
        <div className="space-y-2">
          <EventItem 
            time="14:00"
            title="Group Booking"
            description="8 drivers - Birthday party"
            status="upcoming"
          />
          <EventItem 
            time="16:30"
            title="Corporate Event"
            description="15 drivers - Team building"
            status="upcoming"
          />
          <EventItem 
            time="19:00"
            title="Racing League"
            description="Weekly championship race"
            status="special"
          />
        </div>
      </div>
    </Card>
  );
}

function EventItem({ 
  time, 
  title, 
  description, 
  status 
}: { 
  time: string;
  title: string;
  description: string;
  status: 'upcoming' | 'special';
}) {
  return (
    <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
      <div className="text-sm font-mono font-bold text-gray-400 mt-0.5">
        {time}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white">{title}</p>
        <p className="text-xs text-gray-500 truncate">{description}</p>
      </div>
      {status === 'special' && (
        <Trophy className="w-4 h-4 text-yellow-500 flex-shrink-0" />
      )}
    </div>
  );
}