import { NextResponse } from 'next/server'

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
  lastUpdated: string
}

// Generate random fluctuation
const fluctuate = (base: number, range: number): number => {
  return Math.max(0, Math.min(100, base + (Math.random() - 0.5) * range))
}

// OLT data store (simulating real devices)
const oltDatabase: OLTDevice[] = [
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
    trafficOut: 1.8,
    lastUpdated: new Date().toISOString()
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
    trafficOut: 1.2,
    lastUpdated: new Date().toISOString()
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
    trafficOut: 2.5,
    lastUpdated: new Date().toISOString()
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
    trafficOut: 0,
    lastUpdated: new Date().toISOString()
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
    trafficOut: 0.9,
    lastUpdated: new Date().toISOString()
  }
]

// GET /api/olts - Get all OLTs with real-time data
export async function GET() {
  // Simulate real-time data fluctuation
  const updatedOlts = oltDatabase.map(olt => {
    if (olt.status === 'offline') {
      return { ...olt, lastUpdated: new Date().toISOString() }
    }

    return {
      ...olt,
      cpu: Math.round(fluctuate(olt.cpu, 10)),
      memory: Math.round(fluctuate(olt.memory, 5)),
      temperature: Math.round(fluctuate(olt.temperature, 3)),
      trafficIn: parseFloat((olt.trafficIn + (Math.random() - 0.5) * 0.4).toFixed(2)),
      trafficOut: parseFloat((olt.trafficOut + (Math.random() - 0.5) * 0.3).toFixed(2)),
      lastUpdated: new Date().toISOString()
    }
  })

  return NextResponse.json({
    success: true,
    data: updatedOlts,
    timestamp: new Date().toISOString()
  })
}

// POST /api/olts - Add new OLT
export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const newOLT: OLTDevice = {
      id: `olt-${Date.now()}`,
      name: body.name,
      vendor: body.vendor,
      model: body.model,
      ip: body.ip,
      status: 'offline',
      uptime: '-',
      cpu: 0,
      memory: 0,
      temperature: 0,
      ponPorts: body.ponPorts || 8,
      activeOnts: 0,
      totalOnts: 0,
      trafficIn: 0,
      trafficOut: 0,
      lastUpdated: new Date().toISOString()
    }

    oltDatabase.push(newOLT)

    return NextResponse.json({
      success: true,
      data: newOLT,
      message: 'OLT added successfully'
    })
  } catch {
    return NextResponse.json({
      success: false,
      error: 'Invalid request body'
    }, { status: 400 })
  }
}
