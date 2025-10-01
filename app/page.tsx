'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity,
  Clock,
  Trophy,
  AlertTriangle,
  CheckCircle,
  Timer,
  Zap
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { RevenueChart } from '@/components/charts/revenue-chart';
import { LiveSessionCard } from '@/components/cards/live-session-card';
import { QuickActions } from '@/components/cards/quick-actions';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    todayRevenue: 2450,
    todayCustomers: 47,
    activeTransponders: 4,
    averageLapTime: 42.3,
    bestLapToday: 38.7,
    totalRacesToday: 23
  });

  const [liveSession, setLiveSession] = useState({
    active: true,
    type: 'Practice',
    duration: '12:34',
    drivers: 4,
    leader: 'Enea Bastianini',
    bestLap: '38.456'
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        todayRevenue: prev.todayRevenue + Math.floor(Math.random() * 50),
        activeTransponders: Math.floor(Math.random() * 10)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-400 mt-1">
            Welcome back! Here's what's happening at the track today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">System Status:</span>
          <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full">
            <div className="status-online" />
            <span className="text-green-500 text-sm font-medium">All Systems Online</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today's Revenue */}
        <Card className="bg-gray-800 border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Today's Revenue</p>
              <p className="text-3xl font-bold mt-1">€{stats.todayRevenue}</p>
              <p className="text-green-500 text-sm mt-2 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +23% from yesterday
              </p>
            </div>
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-500" />
            </div>
          </div>
        </Card>

        {/* Today's Customers */}
        <Card className="bg-gray-800 border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Today's Customers</p>
              <p className="text-3xl font-bold mt-1">{stats.todayCustomers}</p>
              <p className="text-blue-500 text-sm mt-2 flex items-center gap-1">
                <Users className="w-4 h-4" />
                {stats.activeTransponders} racing now
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </Card>

        {/* Best Lap Today */}
        <Card className="bg-gray-800 border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Best Lap Today</p>
              <p className="text-3xl font-bold mt-1">{stats.bestLapToday}s</p>
              <p className="text-purple-500 text-sm mt-2 flex items-center gap-1">
                <Trophy className="w-4 h-4" />
                Track record: 37.2s
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-purple-500" />
            </div>
          </div>
        </Card>

        {/* Active Transponders */}
        <Card className="bg-gray-800 border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Transponders</p>
              <p className="text-3xl font-bold mt-1">{stats.activeTransponders}/30</p>
              <p className="text-orange-500 text-sm mt-2 flex items-center gap-1">
                <Activity className="w-4 h-4" />
                {30 - stats.activeTransponders} available
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Live Session & Quick Actions */}
        <div className="space-y-6">
          {/* Live Session */}
          <LiveSessionCard session={liveSession} />
          
          {/* Quick Actions */}
          <QuickActions />
        </div>

        {/* Middle Column - Revenue Chart */}
        <div className="lg:col-span-2 space-y-6">
          <RevenueChart />
          
          {/* Recent Activity */}
          <Card className="bg-gray-800 border-gray-700 p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <ActivityItem 
                icon={<CheckCircle className="w-4 h-4 text-green-500" />}
                title="Practice session completed"
                time="5 minutes ago"
                description="4 drivers, best lap: 39.234s"
              />
              <ActivityItem 
                icon={<Users className="w-4 h-4 text-blue-500" />}
                title="New booking received"
                time="12 minutes ago"
                description="Group of 6 for 3:00 PM"
              />
              <ActivityItem 
                icon={<Trophy className="w-4 h-4 text-purple-500" />}
                title="New daily record!"
                time="1 hour ago"
                description="John Doe - 38.456s"
              />
              <ActivityItem 
                icon={<AlertTriangle className="w-4 h-4 text-yellow-500" />}
                title="Transponder #12 low battery"
                time="2 hours ago"
                description="Needs charging after next session"
              />
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Section - System Status */}
      <div className="grid md:grid-cols-4 gap-4">
        <SystemStatusCard 
          title="LapSnapper"
          status="connected"
          value="192.168.1.103:9001"
          icon={<Activity className="w-5 h-5" />}
        />
        <SystemStatusCard 
          title="Database"
          status="connected"
          value="Supabase Cloud"
          icon={<CheckCircle className="w-5 h-5" />}
        />
        <SystemStatusCard 
          title="Timing Display"
          status="connected"
          value="TV Screen #1"
          icon={<Timer className="w-5 h-5" />}
        />
        <SystemStatusCard 
          title="Network"
          status="connected"
          value="Local Network"
          icon={<Activity className="w-5 h-5" />}
        />
      </div>
    </div>
  );
}

// Activity Item Component
function ActivityItem({ 
  icon, 
  title, 
  time, 
  description 
}: { 
  icon: React.ReactNode;
  title: string;
  time: string;
  description: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-1">{icon}</div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <p className="text-white font-medium">{title}</p>
          <span className="text-xs text-gray-500">{time}</span>
        </div>
        <p className="text-sm text-gray-400 mt-1">{description}</p>
      </div>
    </div>
  );
}

// System Status Card Component
function SystemStatusCard({ 
  title, 
  status, 
  value, 
  icon 
}: { 
  title: string;
  status: 'connected' | 'disconnected' | 'warning';
  value: string;
  icon: React.ReactNode;
}) {
  const statusColors = {
    connected: 'text-green-500 bg-green-500/10 border-green-500/30',
    disconnected: 'text-red-500 bg-red-500/10 border-red-500/30',
    warning: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30'
  };

  return (
    <Card className={`bg-gray-800 border-gray-700 p-4 ${statusColors[status]}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-sm">{title}</span>
        {icon}
      </div>
      <p className="text-white font-medium text-sm">{value}</p>
      <div className="flex items-center gap-2 mt-2">
        <div className={`status-${status === 'connected' ? 'online' : status === 'disconnected' ? 'offline' : 'warning'}`} />
        <span className="text-xs capitalize">{status}</span>
      </div>
    </Card>
  );
}