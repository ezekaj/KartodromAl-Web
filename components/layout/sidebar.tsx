'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Activity, 
  Users, 
  Trophy, 
  BarChart3, 
  Settings,
  Calendar,
  FileText,
  Wifi,
  Timer,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';

const menuItems = [
  {
    title: 'Main',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
      { icon: Activity, label: 'Race Control', href: '/race-control', badge: 'LIVE' },
      { icon: Timer, label: 'Live Timing', href: '/timing' },
      { icon: Trophy, label: 'Leaderboards', href: '/leaderboards' },
    ]
  },
  {
    title: 'Management',
    items: [
      { icon: Users, label: 'Customers', href: '/customers' },
      { icon: Calendar, label: 'Bookings', href: '/bookings' },
      { icon: BarChart3, label: 'Analytics', href: '/analytics' },
      { icon: FileText, label: 'Reports', href: '/reports' },
    ]
  },
  {
    title: 'System',
    items: [
      { icon: Wifi, label: 'Connections', href: '/connections' },
      { icon: AlertTriangle, label: 'Transponders', href: '/transponders' },
      { icon: Settings, label: 'Settings', href: '/settings' },
    ]
  }
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`${collapsed ? 'w-20' : 'w-64'} bg-gray-950 border-r border-gray-800 transition-all duration-300`}>
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">KARTODROM</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 hover:bg-gray-800 rounded-lg transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-6">
        {menuItems.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                      isActive 
                        ? 'bg-red-600/10 text-red-500 border-l-2 border-red-500' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <span className="px-2 py-0.5 bg-red-600 text-white text-xs rounded-full animate-pulse">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Status */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-2'}`}>
          <div className="status-online" />
          {!collapsed && (
            <div>
              <p className="text-xs text-gray-500">System Status</p>
              <p className="text-xs text-green-500 font-medium">All Systems Online</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}