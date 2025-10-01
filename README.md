# 🏁 Kartodrom Albania - Admin Dashboard

Professional race control and business management system for Kartodrom Albania.

## 🚀 Features

### Race Control
- **Live Session Management**: Start, monitor, and control practice/qualifying/race sessions
- **Transponder Management**: Visual grid for managing 30 transponders with battery status
- **Live Timing**: Real-time lap times, positions, and gaps with 100ms updates
- **Emergency Stop**: Immediate session halt capability for safety

### Business Analytics
- **Revenue Dashboard**: Real-time revenue tracking and analytics
- **Customer Management**: Track bookings, customers, and session history
- **Leaderboards**: Daily, weekly, monthly, and all-time records
- **Reporting**: Comprehensive business reports and data export

### System Integration
- **LapSnapper v5.20**: Full integration with professional timing system
- **Auto-Discovery**: Automatic detection when IP changes (scans 192.168.1.100-110)
- **TV Display**: Live timing feed for customer viewing
- **Database**: Cloud-based data persistence with Supabase

## 📋 System Requirements

- **Transponders**: 30 units configured
- **LapSnapper**: v5.20 with PIN 1234
- **Network**: Local network access (192.168.1.x)
- **Display**: TV screens for live timing display
- **Node.js**: v18+ 
- **Browser**: Chrome/Edge/Firefox (latest)

## 🛠️ Installation

```bash
# Clone repository
git clone [repository-url]
cd kartodrom-admin

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local

# Start development server (port 3001)
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:

```env
# Database
DATABASE_URL=your_supabase_url
DATABASE_KEY=your_supabase_anon_key

# LapSnapper
LAPSNAPPER_PIN=1234
LAPSNAPPER_IP_RANGE=192.168.1.100-110
LAPSNAPPER_PORT=9001

# Session Defaults
DEFAULT_SESSION_DURATION=10
MAX_SESSION_DURATION=30

# Admin Auth
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password
```

### LapSnapper Connection
The system auto-discovers LapSnapper on the network:
- Scans IP range: 192.168.1.100-110
- WebSocket port: 9001
- Default PIN: 1234
- Wire format: Little-endian 2-byte messageID + 4-byte length + JSON

## 🎮 Usage Guide

### Starting a Race Session

1. **Navigate to Race Control**
   - Click "Race Control" in sidebar or use dashboard quick action

2. **Select Transponders**
   - Click on available transponders in the visual grid
   - Green = Good battery (>70%)
   - Yellow = Low battery (30-70%)
   - Red = Critical battery (<30%)
   - Orange pulse = Currently in use

3. **Configure Session**
   - **Practice**: Free driving session for warm-up
   - **Qualifying**: Time trial for best lap times
   - **Race**: Competitive racing with positions
   - Set duration: 5, 10, 15, 20, 25, or 30 minutes
   - Optional lap limit (0 = unlimited)
   - Enable/disable yellow flags
   - Auto-finish on time option

4. **Monitor Session**
   - Live timing updates every 100ms
   - Position changes with visual indicators
   - Gap to leader and intervals
   - Best lap highlighting (purple)
   - Personal best highlighting (green)

5. **Emergency Procedures**
   - **EMERGENCY STOP**: Red button stops all karts immediately
   - **Session Stop**: Orange button for normal session end
   - **Yellow Flag**: Slow down signal to all drivers

### Dashboard Overview

- **Today's Revenue**: Real-time income tracking
- **Active Customers**: Current and total for the day
- **Best Lap**: Track record monitoring
- **Transponder Status**: Available/in-use count
- **Live Session Card**: Quick view of current race
- **Quick Actions**: One-click common tasks

### Analytics & Reports

1. **Revenue Analytics**
   - Hourly, daily, weekly, monthly views
   - Peak hours identification
   - Average transaction values
   - Growth trends

2. **Customer Analytics**
   - New vs returning customers
   - Session frequency
   - Average lap times
   - Improvement tracking

3. **Leaderboards**
   - Daily champions
   - Weekly rankings
   - Monthly competitions
   - All-time records
   - Filter by age groups

## 🏗️ Architecture

```
kartodrom-admin/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Dashboard
│   ├── race-control/      # Race management
│   ├── timing/            # Live timing display
│   ├── customers/         # Customer management
│   ├── bookings/          # Booking system
│   ├── analytics/         # Business analytics
│   └── settings/          # System configuration
├── components/
│   ├── ui/                # Reusable UI components
│   ├── race/              # Race-specific components
│   ├── charts/            # Data visualization
│   ├── cards/             # Dashboard cards
│   └── layout/            # Layout components
├── lib/
│   ├── lapsnapper/        # LapSnapper integration
│   │   ├── client.ts      # WebSocket client
│   │   ├── discovery.ts   # Auto-discovery
│   │   └── transponder-manager.ts
│   └── utils.ts           # Utility functions
└── public/                # Static assets
```

## 🔒 Security

### Access Control
- Admin-only access (separate from customer site)
- Local network only - no public internet access
- Session-based authentication
- Audit logs for all actions

### Network Security
- Run on separate port (3001) from customer site (3000)
- Firewall rules to block external access
- VPN for remote management
- HTTPS with self-signed certificate for local network

### Data Protection
- Encrypted database connections
- No credit card data stored
- GDPR-compliant customer data handling
- Regular automated backups

## 📊 Key Performance Indicators

- **Capacity**: 30 simultaneous drivers
- **Session Length**: Up to 30 minutes
- **Update Rate**: 100ms for live timing
- **Data Retention**: 90 days active, archive thereafter
- **Backup Frequency**: Every 6 hours
- **Uptime Target**: 99.9%

## 🚨 Troubleshooting

### LapSnapper Connection Issues
```bash
# Check network connectivity
ping 192.168.1.103

# Verify WebSocket connection
wscat -c ws://192.168.1.103:9001

# Check firewall
netsh advfirewall firewall show rule name=all | findstr 9001
```

### Common Issues & Solutions

| Issue | Possible Cause | Solution |
|-------|---------------|----------|
| Can't connect to LapSnapper | IP changed on network restart | System auto-discovers, wait 30s |
| Transponder not responding | Low battery or damaged | Check battery, physical inspection |
| Timing delays | Network congestion | Check network traffic, restart router |
| Session won't start | No transponders selected | Select at least 1 transponder |
| Data not saving | Database connection lost | Check internet, verify credentials |

### Performance Optimization
- Clear browser cache regularly
- Use Chrome/Edge for best performance
- Close unnecessary browser tabs
- Monitor server resources
- Regular database maintenance

## 📞 Support

### Quick Checks
1. System Status (bottom of sidebar)
2. Connection indicator (header)
3. Dashboard metrics
4. Error logs in console

### Contact
- Technical issues: Check system logs
- LapSnapper support: Refer to v5.20 documentation
- Database issues: Supabase dashboard
- Emergency: System administrator

## 🏁 Quick Command Reference

### Development
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production
npm run lint         # Run linter
npm run format       # Format code
```

### System Ports
- **Customer Website**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3001
- **LapSnapper WebSocket**: ws://[IP]:9001

### Session Quick Start
1. Select transponders → 2. Choose session type → 3. Start → 4. Monitor

### Status Indicators
- 🟢 **Green pulse**: System online
- 🟡 **Yellow**: Warning/low battery
- 🟠 **Orange pulse**: Active/in-use
- 🔴 **Red**: Error/offline
- 🟣 **Purple**: Record/fastest

---

**Version**: 1.0.0  
**Built for**: Kartodrom Albania  
**Technology**: Next.js 14, TypeScript, Tailwind CSS  
**Integration**: LapSnapper v5.20 Professional Timing System