'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { toast } from '@/hooks/use-toast'
import {
  Activity,
  Router,
  Wifi,
  Settings,
  Users,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Plus,
  Search,
  MoreVertical,
  ChevronDown,
  Zap,
  Network,
  Gauge,
  TrendingUp,
  TrendingDown,
  Bell,
  Menu,
  X,
  Cable,
  HardDrive,
  Cpu,
  Signal,
  Eye,
  Edit,
  Trash2
} from 'lucide-react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

// Types
interface OLTDevice {
  id: string
  name: string
  vendor: 'HSGQ' | 'ZTE'
  model: string
  ip: string
  status: 'online' | 'offline' | 'warning'
  uptime: string
  cpu: number
  memory: number
  temperature: number
  ponPorts: number
  activeOnts: number
  totalOnts: number
  trafficIn: number
  trafficOut: number
}

interface ONTDevice {
  id: string
  name: string
  serial: string
  oltId: string
  oltName: string
  ponPort: string
  status: 'online' | 'offline' | 'los' | 'dying-gasp'
  rxPower: number
  txPower: number
  distance: number
  uptime: string
  lastSeen: string
  serviceProfile: string
  lineProfile: string
}

interface TrafficData {
  time: string
  download: number
  upload: number
}

interface AlertItem {
  id: string
  type: 'critical' | 'warning' | 'info'
  message: string
  source: string
  timestamp: string
  acknowledged: boolean
}

// Mock data generators
const generateTrafficData = (): TrafficData[] => {
  const data: TrafficData[] = []
  for (let i = 23; i >= 0; i--) {
    const hour = new Date()
    hour.setHours(hour.getHours() - i)
    data.push({
      time: hour.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      download: Math.floor(Math.random() * 800) + 200,
      upload: Math.floor(Math.random() * 400) + 100
    })
  }
  return data
}

const generateOLTDevices = (): OLTDevice[] => [
  {
    id: 'olt-001',
    name: 'OLT-HSGQ-01',
    vendor: 'HSGQ',
    model: 'HSGQ-5800',
    ip: '192.168.1.10',
    status: 'online',
    uptime: '45 hari, 12 jam',
    cpu: 45,
    memory: 62,
    temperature: 48,
    ponPorts: 16,
    activeOnts: 487,
    totalOnts: 512,
    trafficIn: 2.4,
    trafficOut: 1.8
  },
  {
    id: 'olt-002',
    name: 'OLT-ZTE-C300-01',
    vendor: 'ZTE',
    model: 'C300',
    ip: '192.168.1.20',
    status: 'online',
    uptime: '30 hari, 8 jam',
    cpu: 38,
    memory: 55,
    temperature: 52,
    ponPorts: 8,
    activeOnts: 256,
    totalOnts: 280,
    trafficIn: 1.8,
    trafficOut: 1.2
  },
  {
    id: 'olt-003',
    name: 'OLT-ZTE-C320-01',
    vendor: 'ZTE',
    model: 'C320',
    ip: '192.168.1.30',
    status: 'warning',
    uptime: '15 hari, 4 jam',
    cpu: 78,
    memory: 85,
    temperature: 65,
    ponPorts: 16,
    activeOnts: 380,
    totalOnts: 400,
    trafficIn: 3.2,
    trafficOut: 2.5
  },
  {
    id: 'olt-004',
    name: 'OLT-HSGQ-02',
    vendor: 'HSGQ',
    model: 'HSGQ-5800X',
    ip: '192.168.1.11',
    status: 'offline',
    uptime: '-',
    cpu: 0,
    memory: 0,
    temperature: 0,
    ponPorts: 16,
    activeOnts: 0,
    totalOnts: 128,
    trafficIn: 0,
    trafficOut: 0
  },
  {
    id: 'olt-005',
    name: 'OLT-ZTE-C300-02',
    vendor: 'ZTE',
    model: 'C300',
    ip: '192.168.1.21',
    status: 'online',
    uptime: '60 hari, 2 jam',
    cpu: 32,
    memory: 48,
    temperature: 45,
    ponPorts: 8,
    activeOnts: 198,
    totalOnts: 200,
    trafficIn: 1.5,
    trafficOut: 0.9
  }
]

const generateONTDevices = (): ONTDevice[] => [
  {
    id: 'ont-001',
    name: 'ONT-JAKARTA-001',
    serial: 'HSGQ12345678',
    oltId: 'olt-001',
    oltName: 'OLT-HSGQ-01',
    ponPort: 'GPON 0/1/0',
    status: 'online',
    rxPower: -18.5,
    txPower: -3.2,
    distance: 2.5,
    uptime: '12 hari, 5 jam',
    lastSeen: 'Baru saja',
    serviceProfile: '100M_Fiber',
    lineProfile: 'LINE_100M'
  },
  {
    id: 'ont-002',
    name: 'ONT-SURABAYA-015',
    serial: 'ZTEG9A1B2C3',
    oltId: 'olt-002',
    oltName: 'OLT-ZTE-C300-01',
    ponPort: 'GPON 0/2/1',
    status: 'online',
    rxPower: -21.3,
    txPower: -4.1,
    distance: 4.2,
    uptime: '5 hari, 18 jam',
    lastSeen: 'Baru saja',
    serviceProfile: '50M_Standard',
    lineProfile: 'LINE_50M'
  },
  {
    id: 'ont-003',
    name: 'ONT-BANDUNG-008',
    serial: 'HSGQ87654321',
    oltId: 'olt-001',
    oltName: 'OLT-HSGQ-01',
    ponPort: 'GPON 0/3/2',
    status: 'los',
    rxPower: -40.0,
    txPower: 0,
    distance: 0,
    uptime: '0',
    lastSeen: '2 jam lalu',
    serviceProfile: '100M_Fiber',
    lineProfile: 'LINE_100M'
  },
  {
    id: 'ont-004',
    name: 'ONT-SEMARANG-022',
    serial: 'ZTEGD4E5F6',
    oltId: 'olt-003',
    oltName: 'OLT-ZTE-C320-01',
    ponPort: 'GPON 0/1/3',
    status: 'online',
    rxPower: -19.8,
    txPower: -3.8,
    distance: 3.1,
    uptime: '30 hari, 2 jam',
    lastSeen: 'Baru saja',
    serviceProfile: '200M_Premium',
    lineProfile: 'LINE_200M'
  },
  {
    id: 'ont-005',
    name: 'ONT-YOGYAKARTA-003',
    serial: 'HSGQ11223344',
    oltId: 'olt-001',
    oltName: 'OLT-HSGQ-01',
    ponPort: 'GPON 0/4/0',
    status: 'dying-gasp',
    rxPower: -25.0,
    txPower: -5.0,
    distance: 5.8,
    uptime: '0',
    lastSeen: '5 menit lalu',
    serviceProfile: '50M_Standard',
    lineProfile: 'LINE_50M'
  },
  {
    id: 'ont-006',
    name: 'ONT-MALANG-011',
    serial: 'ZTEG7H8I9J0',
    oltId: 'olt-002',
    oltName: 'OLT-ZTE-C300-01',
    ponPort: 'GPON 0/5/1',
    status: 'offline',
    rxPower: -35.0,
    txPower: 0,
    distance: 0,
    uptime: '0',
    lastSeen: '1 hari lalu',
    serviceProfile: '100M_Fiber',
    lineProfile: 'LINE_100M'
  },
  {
    id: 'ont-007',
    name: 'ONT-BEKASI-019',
    serial: 'HSGQ55667788',
    oltId: 'olt-003',
    oltName: 'OLT-ZTE-C320-01',
    ponPort: 'GPON 0/2/2',
    status: 'online',
    rxPower: -17.2,
    txPower: -2.9,
    distance: 1.8,
    uptime: '8 hari, 14 jam',
    lastSeen: 'Baru saja',
    serviceProfile: '200M_Premium',
    lineProfile: 'LINE_200M'
  }
]

const generateAlerts = (): AlertItem[] => [
  {
    id: 'alert-001',
    type: 'critical',
    message: 'OLT-HSGQ-02 tidak merespons - Koneksi terputus',
    source: 'OLT-HSGQ-02',
    timestamp: '5 menit lalu',
    acknowledged: false
  },
  {
    id: 'alert-002',
    type: 'warning',
    message: 'OLT-ZTE-C320-01 CPU usage di atas 75%',
    source: 'OLT-ZTE-C320-01',
    timestamp: '15 menit lalu',
    acknowledged: false
  },
  {
    id: 'alert-003',
    type: 'critical',
    message: 'ONT-BANDUNG-008 mengalami LOS (Loss of Signal)',
    source: 'ONT-BANDUNG-008',
    timestamp: '2 jam lalu',
    acknowledged: false
  },
  {
    id: 'alert-004',
    type: 'warning',
    message: 'OLT-ZTE-C320-01 Temperatur tinggi: 65°C',
    source: 'OLT-ZTE-C320-01',
    timestamp: '30 menit lalu',
    acknowledged: true
  },
  {
    id: 'alert-005',
    type: 'info',
    message: 'Backup konfigurasi OLT-HSGQ-01 berhasil',
    source: 'System',
    timestamp: '1 jam lalu',
    acknowledged: true
  }
]

// Component: Sidebar
function Sidebar({ activeTab, setActiveTab, isCollapsed, setIsCollapsed }: {
  activeTab: string
  setActiveTab: (tab: string) => void
  isCollapsed: boolean
  setIsCollapsed: (collapsed: boolean) => void
}) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'olts', label: 'OLT Devices', icon: Router },
    { id: 'onts', label: 'ONT/ONU', icon: Wifi },
    { id: 'provisioning', label: 'Provisioning', icon: Plus },
    { id: 'monitoring', label: 'Monitoring', icon: Gauge },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  return (
    <aside className={`fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border z-50 transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Network className="h-8 w-8 text-primary" />
              <div>
                <h1 className="font-bold text-sidebar-foreground text-lg">OLT Monitor</h1>
                <p className="text-xs text-muted-foreground">Network Management</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-sidebar-foreground hover:bg-sidebar-accent"
          >
            {isCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 space-y-1">
          {menuItems.map((item) => (
            <Button
              key={item.id}
              variant={activeTab === item.id ? 'default' : 'ghost'}
              className={`w-full justify-start gap-3 ${activeTab === item.id ? 'bg-primary text-primary-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent'}`}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon className="h-5 w-5" />
              {!isCollapsed && <span>{item.label}</span>}
            </Button>
          ))}
        </nav>

        {/* Footer */}
        {!isCollapsed && (
          <div className="p-4 border-t border-sidebar-border">
            <div className="text-xs text-muted-foreground">
              <p>OLT Monitoring System</p>
              <p>v2.0.0 - Dark Theme</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}

// Component: Header
function Header({ alerts }: { alerts: AlertItem[] }) {
  const unacknowledgedAlerts = alerts.filter(a => !a.acknowledged)

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold text-foreground">OLT Monitoring Dashboard</h2>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
          <Activity className="h-3 w-3 mr-1" />
          Live
        </Badge>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            {unacknowledgedAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                {unacknowledgedAlerts.length}
              </span>
            )}
          </Button>
        </div>
        <div className="h-8 w-px bg-border" />
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <Users className="h-4 w-4 text-primary-foreground" />
          </div>
          <div className="text-sm">
            <p className="font-medium">Admin</p>
            <p className="text-xs text-muted-foreground">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  )
}

// Component: OLT Status Card
function OLTStatusCard({ olt, onClick }: { olt: OLTDevice; onClick: () => void }) {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-red-500',
    warning: 'bg-yellow-500'
  }

  const vendorColors = {
    HSGQ: 'text-green-400',
    ZTE: 'text-blue-400'
  }

  const gradientClass = olt.vendor === 'HSGQ' ? 'card-gradient-green' : 'card-gradient-blue'

  return (
    <Card className={`${gradientClass} border-border cursor-pointer hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5`} onClick={onClick}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Router className={`h-5 w-5 ${vendorColors[olt.vendor]}`} />
            <CardTitle className="text-lg">{olt.name}</CardTitle>
          </div>
          <div className={`h-3 w-3 rounded-full ${statusColors[olt.status]} ${olt.status === 'online' ? 'status-online' : olt.status === 'offline' ? 'status-offline' : ''}`} />
        </div>
        <CardDescription className="flex items-center gap-2">
          <span className={vendorColors[olt.vendor]}>{olt.vendor}</span>
          <span className="text-muted-foreground">•</span>
          <span>{olt.model}</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">IP Address</span>
            <span className="font-mono">{olt.ip}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Uptime</span>
            <span>{olt.uptime}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">CPU</span>
                <span className={olt.cpu > 75 ? 'text-yellow-500' : ''}>{olt.cpu}%</span>
              </div>
              <Progress value={olt.cpu} className={`h-1.5 ${olt.cpu > 75 ? '[&>div]:bg-yellow-500' : ''}`} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Memory</span>
                <span className={olt.memory > 80 ? 'text-yellow-500' : ''}>{olt.memory}%</span>
              </div>
              <Progress value={olt.memory} className={`h-1.5 ${olt.memory > 80 ? '[&>div]:bg-yellow-500' : ''}`} />
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">ONT Status</span>
            <span>
              <span className="text-green-400">{olt.activeOnts}</span>
              <span className="text-muted-foreground"> / {olt.totalOnts}</span>
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Traffic</span>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-3 w-3 text-green-400" />
              <span className="text-green-400">{olt.trafficIn} Gbps</span>
              <TrendingDown className="h-3 w-3 text-blue-400" />
              <span className="text-blue-400">{olt.trafficOut} Gbps</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Component: Stats Overview
function StatsOverview({ olts }: { olts: OLTDevice[] }) {
  const totalOnts = olts.reduce((sum, olt) => sum + olt.totalOnts, 0)
  const activeOnts = olts.reduce((sum, olt) => sum + olt.activeOnts, 0)
  const onlineOlts = olts.filter(olt => olt.status === 'online').length
  const totalTraffic = olts.reduce((sum, olt) => sum + olt.trafficIn + olt.trafficOut, 0)

  const stats = [
    {
      title: 'Total OLT',
      value: olts.length,
      subValue: `${onlineOlts} Online`,
      icon: Router,
      color: 'text-green-400',
      gradient: 'card-gradient-green'
    },
    {
      title: 'Active ONT/ONU',
      value: activeOnts,
      subValue: `dari ${totalOnts} total`,
      icon: Wifi,
      color: 'text-blue-400',
      gradient: 'card-gradient-blue'
    },
    {
      title: 'Total Traffic',
      value: `${totalTraffic.toFixed(1)} Gbps`,
      subValue: 'In + Out',
      icon: Activity,
      color: 'text-purple-400',
      gradient: 'card-gradient-purple'
    },
    {
      title: 'Alerts',
      value: 3,
      subValue: 'Kritis & Warning',
      icon: AlertTriangle,
      color: 'text-orange-400',
      gradient: 'card-gradient-orange'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className={`${stat.gradient} border-border`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.subValue}</p>
              </div>
              <div className={`p-3 rounded-lg bg-background/20`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

// Component: Traffic Chart
function TrafficChart({ data }: { data: TrafficData[] }) {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          Traffic Overview
        </CardTitle>
        <CardDescription>Traffic bandwidth dalam 24 jam terakhir (Mbps)</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorDownload" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.7 0.15 145)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.7 0.15 145)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorUpload" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.65 0.18 200)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.65 0.18 200)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 260)" />
            <XAxis dataKey="time" stroke="oklch(0.6 0.02 260)" fontSize={12} />
            <YAxis stroke="oklch(0.6 0.02 260)" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.16 0.02 260)',
                border: '1px solid oklch(0.25 0.02 260)',
                borderRadius: '8px'
              }}
              labelStyle={{ color: 'oklch(0.95 0.01 260)' }}
            />
            <Area
              type="monotone"
              dataKey="download"
              stroke="oklch(0.7 0.15 145)"
              fill="url(#colorDownload)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="upload"
              stroke="oklch(0.65 0.18 200)"
              fill="url(#colorUpload)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span className="text-sm text-muted-foreground">Download</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-blue-500" />
            <span className="text-sm text-muted-foreground">Upload</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Component: OLT Distribution Pie Chart
function OLTDistributionChart({ olts }: { olts: OLTDevice[] }) {
  const hsgqCount = olts.filter(olt => olt.vendor === 'HSGQ').length
  const zteCount = olts.filter(olt => olt.vendor === 'ZTE').length

  const data = [
    { name: 'HSGQ', value: hsgqCount, color: 'oklch(0.7 0.15 145)' },
    { name: 'ZTE', value: zteCount, color: 'oklch(0.65 0.18 200)' }
  ]

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChart className="h-5 w-5 text-primary" />
          Vendor Distribution
        </CardTitle>
        <CardDescription>Distribusi perangkat OLT berdasarkan vendor</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.16 0.02 260)',
                border: '1px solid oklch(0.25 0.02 260)',
                borderRadius: '8px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-4">
          {data.map((entry, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-sm text-muted-foreground">{entry.name}: {entry.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Component: ONT Status Chart
function ONTStatusChart({ onts }: { onts: ONTDevice[] }) {
  const statusCounts = {
    online: onts.filter(o => o.status === 'online').length,
    offline: onts.filter(o => o.status === 'offline').length,
    los: onts.filter(o => o.status === 'los').length,
    'dying-gasp': onts.filter(o => o.status === 'dying-gasp').length
  }

  const data = [
    { name: 'Online', value: statusCounts.online, color: 'oklch(0.7 0.15 145)' },
    { name: 'Offline', value: statusCounts.offline, color: 'oklch(0.65 0.2 25)' },
    { name: 'LOS', value: statusCounts.los, color: 'oklch(0.75 0.15 55)' },
    { name: 'Dying Gasp', value: statusCounts['dying-gasp'], color: 'oklch(0.7 0.15 310)' }
  ]

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Signal className="h-5 w-5 text-primary" />
          ONT Status
        </CardTitle>
        <CardDescription>Status ONT/ONU saat ini</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data.filter(d => d.value > 0)}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 260)" />
            <XAxis dataKey="name" stroke="oklch(0.6 0.02 260)" fontSize={12} />
            <YAxis stroke="oklch(0.6 0.02 260)" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.16 0.02 260)',
                border: '1px solid oklch(0.25 0.02 260)',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

// Component: Alerts Panel
function AlertsPanel({ alerts, onAcknowledge }: { alerts: AlertItem[]; onAcknowledge: (id: string) => void }) {
  const alertColors = {
    critical: 'border-l-red-500 bg-red-500/10',
    warning: 'border-l-yellow-500 bg-yellow-500/10',
    info: 'border-l-blue-500 bg-blue-500/10'
  }

  const alertIcons = {
    critical: XCircle,
    warning: AlertTriangle,
    info: CheckCircle2
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          Recent Alerts
        </CardTitle>
        <CardDescription>Alerts dan notifikasi sistem</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-3">
            {alerts.map((alert) => {
              const Icon = alertIcons[alert.type]
              return (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border-l-4 ${alertColors[alert.type]} ${alert.acknowledged ? 'opacity-50' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2">
                      <Icon className={`h-5 w-5 mt-0.5 ${alert.type === 'critical' ? 'text-red-500' : alert.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'}`} />
                      <div>
                        <p className="text-sm font-medium">{alert.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {alert.source} • {alert.timestamp}
                        </p>
                      </div>
                    </div>
                    {!alert.acknowledged && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onAcknowledge(alert.id)}
                        className="text-xs"
                      >
                        Acknowledge
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

// Component: OLT Detail Modal
function OLTDetailModal({ olt, open, onClose }: { olt: OLTDevice | null; open: boolean; onClose: () => void }) {
  if (!olt) return null

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-red-500',
    warning: 'bg-yellow-500'
  }

  const statusLabels = {
    online: 'Online',
    offline: 'Offline',
    warning: 'Warning'
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Router className="h-6 w-6 text-primary" />
            {olt.name}
            <Badge className={`${statusColors[olt.status]} text-white`}>
              {statusLabels[olt.status]}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            {olt.vendor} {olt.model} - {olt.ip}
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-4">
          <div className="space-y-4">
            <div>
              <Label className="text-muted-foreground">Vendor</Label>
              <p className="font-medium">{olt.vendor}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Model</Label>
              <p className="font-medium">{olt.model}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">IP Address</Label>
              <p className="font-mono">{olt.ip}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Uptime</Label>
              <p className="font-medium">{olt.uptime}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="text-muted-foreground">PON Ports</Label>
              <p className="font-medium">{olt.ponPorts} ports</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Temperature</Label>
              <p className={`font-medium ${olt.temperature > 60 ? 'text-yellow-500' : ''}`}>
                {olt.temperature}°C {olt.temperature > 60 && '⚠️'}
              </p>
            </div>
            <div>
              <Label className="text-muted-foreground">ONT Active</Label>
              <p className="font-medium">
                <span className="text-green-400">{olt.activeOnts}</span> / {olt.totalOnts}
              </p>
            </div>
            <div>
              <Label className="text-muted-foreground">Traffic</Label>
              <p className="font-medium">
                ↓ {olt.trafficIn} Gbps / ↑ {olt.trafficOut} Gbps
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <Label className="text-muted-foreground">System Resources</Label>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>CPU Usage</span>
                <span className={olt.cpu > 75 ? 'text-yellow-500' : ''}>{olt.cpu}%</span>
              </div>
              <Progress value={olt.cpu} className={`h-2 ${olt.cpu > 75 ? '[&>div]:bg-yellow-500' : ''}`} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Memory Usage</span>
                <span className={olt.memory > 80 ? 'text-yellow-500' : ''}>{olt.memory}%</span>
              </div>
              <Progress value={olt.memory} className={`h-2 ${olt.memory > 80 ? '[&>div]:bg-yellow-500' : ''}`} />
            </div>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button>
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Component: ONT Table
function ONTTable({ onts, olts }: { onts: ONTDevice[]; olts: OLTDevice[] }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedOLT, setSelectedOLT] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')

  const filteredONTs = onts.filter(ont => {
    const matchesSearch = ont.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ont.serial.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesOLT = selectedOLT === 'all' || ont.oltId === selectedOLT
    const matchesStatus = selectedStatus === 'all' || ont.status === selectedStatus
    return matchesSearch && matchesOLT && matchesStatus
  })

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-red-500',
    los: 'bg-yellow-500',
    'dying-gasp': 'bg-purple-500'
  }

  const statusLabels = {
    online: 'Online',
    offline: 'Offline',
    los: 'LOS',
    'dying-gasp': 'Dying Gasp'
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="h-5 w-5 text-primary" />
              ONT/ONU Management
            </CardTitle>
            <CardDescription>Kelola semua perangkat ONT/ONU</CardDescription>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add ONT
          </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search ONT by name or serial..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedOLT} onValueChange={setSelectedOLT}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select OLT" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All OLTs</SelectItem>
              {olts.map(olt => (
                <SelectItem key={olt.id} value={olt.id}>{olt.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
              <SelectItem value="los">LOS</SelectItem>
              <SelectItem value="dying-gasp">Dying Gasp</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Serial</TableHead>
                <TableHead>OLT</TableHead>
                <TableHead>PON Port</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>RX Power</TableHead>
                <TableHead>Distance</TableHead>
                <TableHead>Profile</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredONTs.map((ont) => (
                <TableRow key={ont.id}>
                  <TableCell className="font-medium">{ont.name}</TableCell>
                  <TableCell className="font-mono text-xs">{ont.serial}</TableCell>
                  <TableCell>{ont.oltName}</TableCell>
                  <TableCell>{ont.ponPort}</TableCell>
                  <TableCell>
                    <Badge className={`${statusColors[ont.status]} text-white`}>
                      {statusLabels[ont.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={ont.rxPower < -28 ? 'text-red-400' : ont.rxPower < -25 ? 'text-yellow-400' : 'text-green-400'}>
                      {ont.rxPower.toFixed(1)} dBm
                    </span>
                  </TableCell>
                  <TableCell>{ont.distance} km</TableCell>
                  <TableCell className="text-xs">{ont.serviceProfile}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Reboot
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

// Component: OLT List
function OLTList({ olts, onSelectOLT }: { olts: OLTDevice[]; onSelectOLT: (olt: OLTDevice) => void }) {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-red-500',
    warning: 'bg-yellow-500'
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Router className="h-5 w-5 text-primary" />
              OLT Devices
            </CardTitle>
            <CardDescription>Daftar semua perangkat OLT</CardDescription>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add OLT
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {olts.map((olt) => (
            <div
              key={olt.id}
              className="p-4 rounded-lg border border-border hover:border-primary/50 cursor-pointer transition-all bg-card"
              onClick={() => onSelectOLT(olt)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-lg ${olt.vendor === 'HSGQ' ? 'bg-green-500/20' : 'bg-blue-500/20'} flex items-center justify-center`}>
                    <Router className={`h-5 w-5 ${olt.vendor === 'HSGQ' ? 'text-green-400' : 'text-blue-400'}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{olt.name}</h4>
                      <div className={`h-2 w-2 rounded-full ${statusColors[olt.status]} ${olt.status === 'online' ? 'status-online' : olt.status === 'offline' ? 'status-offline' : ''}`} />
                    </div>
                    <p className="text-sm text-muted-foreground">{olt.vendor} {olt.model} • {olt.ip}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="text-muted-foreground">ONT</p>
                    <p className="font-medium">
                      <span className="text-green-400">{olt.activeOnts}</span>
                      <span className="text-muted-foreground">/{olt.totalOnts}</span>
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">CPU</p>
                    <p className={`font-medium ${olt.cpu > 75 ? 'text-yellow-500' : ''}`}>{olt.cpu}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Mem</p>
                    <p className={`font-medium ${olt.memory > 80 ? 'text-yellow-500' : ''}`}>{olt.memory}%</p>
                  </div>
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Component: Provisioning Panel
function ProvisioningPanel({ olts }: { olts: OLTDevice[] }) {
  const [selectedOLT, setSelectedOLT] = useState<string>('')
  const [ontSerial, setOntSerial] = useState('')
  const [ontName, setOntName] = useState('')
  const [ponPort, setPonPort] = useState('')
  const [serviceProfile, setServiceProfile] = useState('')

  const profiles = [
    { id: '50M_Standard', name: '50M Standard', speed: '50 Mbps' },
    { id: '100M_Fiber', name: '100M Fiber', speed: '100 Mbps' },
    { id: '200M_Premium', name: '200M Premium', speed: '200 Mbps' },
    { id: '500M_Business', name: '500M Business', speed: '500 Mbps' },
    { id: '1G_Enterprise', name: '1G Enterprise', speed: '1 Gbps' }
  ]

  const handleProvision = () => {
    if (!selectedOLT || !ontSerial || !ontName || !ponPort || !serviceProfile) {
      toast({
        title: 'Error',
        description: 'Please fill all required fields',
        variant: 'destructive'
      })
      return
    }

    toast({
      title: 'Provisioning Started',
      description: `Provisioning ONT ${ontName} on ${olts.find(o => o.id === selectedOLT)?.name}`,
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Provisioning Form */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-primary" />
            ONT Provisioning
          </CardTitle>
          <CardDescription>Provisi ONT/ONU baru ke OLT</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Select OLT</Label>
            <Select value={selectedOLT} onValueChange={setSelectedOLT}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih OLT target" />
              </SelectTrigger>
              <SelectContent>
                {olts.filter(o => o.status !== 'offline').map(olt => (
                  <SelectItem key={olt.id} value={olt.id}>
                    {olt.name} ({olt.vendor} {olt.model})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>ONT Serial Number</Label>
            <Input
              placeholder="Contoh: HSGQ12345678 atau ZTEG9A1B2C3"
              value={ontSerial}
              onChange={(e) => setOntSerial(e.target.value.toUpperCase())}
            />
          </div>

          <div className="space-y-2">
            <Label>ONT Name</Label>
            <Input
              placeholder="Contoh: ONT-JAKARTA-001"
              value={ontName}
              onChange={(e) => setOntName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>PON Port</Label>
            <Select value={ponPort} onValueChange={setPonPort}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih PON Port" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 16 }, (_, i) => (
                  <SelectItem key={i} value={`GPON 0/${Math.floor(i / 4)}/${i % 4}`}>
                    GPON 0/{Math.floor(i / 4)}/{i % 4}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Service Profile</Label>
            <Select value={serviceProfile} onValueChange={setServiceProfile}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih Service Profile" />
              </SelectTrigger>
              <SelectContent>
                {profiles.map(profile => (
                  <SelectItem key={profile.id} value={profile.id}>
                    {profile.name} ({profile.speed})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="pt-4 flex gap-2">
            <Button variant="outline" className="flex-1">
              <RefreshCw className="h-4 w-4 mr-2" />
              Auto Detect
            </Button>
            <Button className="flex-1" onClick={handleProvision}>
              <Zap className="h-4 w-4 mr-2" />
              Provision
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Provisioning */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="h-5 w-5 text-primary" />
            Bulk Provisioning
          </CardTitle>
          <CardDescription>Provisi multiple ONT sekaligus</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert className="border-primary/20 bg-primary/5">
            <Info className="h-4 w-4 text-primary" />
            <AlertTitle>Info</AlertTitle>
            <AlertDescription>
              Upload CSV file dengan format: serial,name,pon_port,profile
            </AlertDescription>
          </Alert>

          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <HardDrive className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm text-muted-foreground mb-2">
              Drag & drop CSV file here, or click to browse
            </p>
            <Button variant="outline">
              Browse Files
            </Button>
          </div>

          <div className="space-y-2">
            <Label>Template Download</Label>
            <Button variant="link" className="p-0 h-auto">
              Download CSV Template
            </Button>
          </div>

          <div className="pt-4">
            <Button className="w-full" variant="outline">
              <Cpu className="h-4 w-4 mr-2" />
              Start Bulk Provisioning
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Simple Info icon component
function Info({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
}

// Component: System Settings
function SystemSettings() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            General Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Auto Refresh</Label>
              <p className="text-sm text-muted-foreground">Refresh data otomatis setiap 30 detik</p>
            </div>
            <Button variant="outline" size="sm">Enabled</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Dark Mode</Label>
              <p className="text-sm text-muted-foreground">Tampilan tema gelap</p>
            </div>
            <Button variant="outline" size="sm">Active</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Sound Alerts</Label>
              <p className="text-sm text-muted-foreground">Bunyikan notifikasi alert kritis</p>
            </div>
            <Button variant="outline" size="sm">Enabled</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            Notification Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Email Notifications</Label>
            <Input placeholder="admin@example.com" />
          </div>
          <div className="space-y-2">
            <Label>Webhook URL</Label>
            <Input placeholder="https://webhook.example.com/alerts" />
          </div>
          <Button className="w-full">Save Settings</Button>
        </CardContent>
      </Card>

      <Card className="border-border lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cable className="h-5 w-5 text-primary" />
            SNMP Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>SNMP Version</Label>
              <Select defaultValue="v2c">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="v2c">SNMP v2c</SelectItem>
                  <SelectItem value="v3">SNMP v3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Community String</Label>
              <Input type="password" defaultValue="public" />
            </div>
            <div className="space-y-2">
              <Label>SNMP Port</Label>
              <Input defaultValue="161" />
            </div>
          </div>
          <div className="mt-4">
            <Button variant="outline">Test Connection</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Main Dashboard Component
export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [olts, setOlts] = useState<OLTDevice[]>(() => generateOLTDevices())
  const [onts, setOnts] = useState<ONTDevice[]>(() => generateONTDevices())
  const [trafficData, setTrafficData] = useState<TrafficData[]>(() => generateTrafficData())
  const [alerts, setAlerts] = useState<AlertItem[]>(() => generateAlerts())
  const [selectedOLT, setSelectedOLT] = useState<OLTDevice | null>(null)
  const [oltModalOpen, setOLTModalOpen] = useState(false)

  const handleAcknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(alert =>
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ))
    toast({
      title: 'Alert Acknowledged',
      description: 'Alert has been acknowledged successfully',
    })
  }

  const handleSelectOLT = (olt: OLTDevice) => {
    setSelectedOLT(olt)
    setOLTModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={setSidebarCollapsed}
      />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
        <Header alerts={alerts} />

        <main className="p-6">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <StatsOverview olts={olts} />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <TrafficChart data={trafficData} />
                </div>
                <div className="space-y-6">
                  <OLTDistributionChart olts={olts} />
                  <ONTStatusChart onts={onts} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {olts.map(olt => (
                      <OLTStatusCard key={olt.id} olt={olt} onClick={() => handleSelectOLT(olt)} />
                    ))}
                  </div>
                </div>
                <AlertsPanel alerts={alerts} onAcknowledge={handleAcknowledgeAlert} />
              </div>
            </div>
          )}

          {/* OLTs Tab */}
          {activeTab === 'olts' && (
            <OLTList olts={olts} onSelectOLT={handleSelectOLT} />
          )}

          {/* ONTs Tab */}
          {activeTab === 'onts' && (
            <ONTTable onts={onts} olts={olts} />
          )}

          {/* Provisioning Tab */}
          {activeTab === 'provisioning' && (
            <ProvisioningPanel olts={olts} />
          )}

          {/* Monitoring Tab */}
          {activeTab === 'monitoring' && (
            <div className="space-y-6">
              <StatsOverview olts={olts} />
              <TrafficChart data={trafficData} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <OLTDistributionChart olts={olts} />
                <ONTStatusChart onts={onts} />
              </div>
            </div>
          )}

          {/* Alerts Tab */}
          {activeTab === 'alerts' && (
            <AlertsPanel alerts={alerts} onAcknowledge={handleAcknowledgeAlert} />
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <SystemSettings />
          )}
        </main>

        {/* Footer */}
        <footer className="mt-auto border-t border-border bg-card p-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <p>OLT Monitoring System © 2024 - HSGQ & ZTE Support</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Activity className="h-4 w-4 text-green-400" />
                System Status: Normal
              </span>
              <span suppressHydrationWarning>Last Update: {new Date().toLocaleTimeString('id-ID')}</span>
            </div>
          </div>
        </footer>
      </div>

      {/* OLT Detail Modal */}
      <OLTDetailModal
        olt={selectedOLT}
        open={oltModalOpen}
        onClose={() => setOLTModalOpen(false)}
      />
    </div>
  )
}
