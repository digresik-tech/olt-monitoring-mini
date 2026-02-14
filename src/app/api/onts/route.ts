import { NextResponse } from 'next/server'

// Types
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
  macAddress: string
  softwareVersion: string
}

// Generate random power fluctuation
const fluctuatePower = (base: number, range: number): number => {
  return parseFloat((base + (Math.random() - 0.5) * range).toFixed(1))
}

// ONT database
const ontDatabase: ONTDevice[] = [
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
    lineProfile: 'LINE_100M',
    macAddress: 'AA:BB:CC:DD:EE:01',
    softwareVersion: 'V1.2.3'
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
    lineProfile: 'LINE_50M',
    macAddress: 'AA:BB:CC:DD:EE:02',
    softwareVersion: 'V2.1.0'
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
    lineProfile: 'LINE_100M',
    macAddress: 'AA:BB:CC:DD:EE:03',
    softwareVersion: 'V1.2.3'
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
    lineProfile: 'LINE_200M',
    macAddress: 'AA:BB:CC:DD:EE:04',
    softwareVersion: 'V2.1.0'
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
    lineProfile: 'LINE_50M',
    macAddress: 'AA:BB:CC:DD:EE:05',
    softwareVersion: 'V1.2.3'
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
    lineProfile: 'LINE_100M',
    macAddress: 'AA:BB:CC:DD:EE:06',
    softwareVersion: 'V2.1.0'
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
    lineProfile: 'LINE_200M',
    macAddress: 'AA:BB:CC:DD:EE:07',
    softwareVersion: 'V1.2.3'
  },
  {
    id: 'ont-008',
    name: 'ONT-DEPOK-025',
    serial: 'ZTEG1K2L3M4',
    oltId: 'olt-005',
    oltName: 'OLT-ZTE-C300-02',
    ponPort: 'GPON 0/1/0',
    status: 'online',
    rxPower: -20.1,
    txPower: -3.5,
    distance: 3.5,
    uptime: '20 hari, 6 jam',
    lastSeen: 'Baru saja',
    serviceProfile: '100M_Fiber',
    lineProfile: 'LINE_100M',
    macAddress: 'AA:BB:CC:DD:EE:08',
    softwareVersion: 'V2.1.0'
  },
  {
    id: 'ont-009',
    name: 'ONT-TANGERANG-007',
    serial: 'HSGQ99AABBCC',
    oltId: 'olt-001',
    oltName: 'OLT-HSGQ-01',
    ponPort: 'GPON 0/5/1',
    status: 'online',
    rxPower: -22.4,
    txPower: -4.2,
    distance: 4.8,
    uptime: '15 hari, 3 jam',
    lastSeen: 'Baru saja',
    serviceProfile: '50M_Standard',
    lineProfile: 'LINE_50M',
    macAddress: 'AA:BB:CC:DD:EE:09',
    softwareVersion: 'V1.2.3'
  },
  {
    id: 'ont-010',
    name: 'ONT-BOGOR-012',
    serial: 'ZTEGDDEEFF00',
    oltId: 'olt-002',
    oltName: 'OLT-ZTE-C300-01',
    ponPort: 'GPON 0/3/0',
    status: 'online',
    rxPower: -19.0,
    txPower: -3.4,
    distance: 2.9,
    uptime: '25 hari, 10 jam',
    lastSeen: 'Baru saja',
    serviceProfile: '200M_Premium',
    lineProfile: 'LINE_200M',
    macAddress: 'AA:BB:CC:DD:EE:10',
    softwareVersion: 'V2.1.0'
  }
]

// GET /api/onts - Get all ONTs
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const oltId = searchParams.get('oltId')
  const status = searchParams.get('status')
  const search = searchParams.get('search')

  let filteredONTs = ontDatabase.map(ont => {
    // Update power readings for online ONTs
    if (ont.status === 'online') {
      return {
        ...ont,
        rxPower: fluctuatePower(ont.rxPower, 1),
        txPower: fluctuatePower(ont.txPower, 0.5),
        lastSeen: 'Baru saja'
      }
    }
    return ont
  })

  if (oltId) {
    filteredONTs = filteredONTs.filter(ont => ont.oltId === oltId)
  }

  if (status && status !== 'all') {
    filteredONTs = filteredONTs.filter(ont => ont.status === status)
  }

  if (search) {
    const searchLower = search.toLowerCase()
    filteredONTs = filteredONTs.filter(ont => 
      ont.name.toLowerCase().includes(searchLower) ||
      ont.serial.toLowerCase().includes(searchLower)
    )
  }

  return NextResponse.json({
    success: true,
    data: filteredONTs,
    total: filteredONTs.length,
    timestamp: new Date().toISOString()
  })
}

// POST /api/onts - Provision new ONT
export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const newONT: ONTDevice = {
      id: `ont-${Date.now()}`,
      name: body.name,
      serial: body.serial,
      oltId: body.oltId,
      oltName: body.oltName || 'Unknown OLT',
      ponPort: body.ponPort,
      status: 'offline',
      rxPower: 0,
      txPower: 0,
      distance: 0,
      uptime: '0',
      lastSeen: 'Never',
      serviceProfile: body.serviceProfile,
      lineProfile: body.lineProfile || body.serviceProfile,
      macAddress: body.macAddress || '00:00:00:00:00:00',
      softwareVersion: 'V1.0.0'
    }

    ontDatabase.push(newONT)

    return NextResponse.json({
      success: true,
      data: newONT,
      message: 'ONT provisioned successfully'
    })
  } catch {
    return NextResponse.json({
      success: false,
      error: 'Invalid request body'
    }, { status: 400 })
  }
}

// DELETE /api/onts - Delete ONT
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({
        success: false,
        error: 'ONT ID is required'
      }, { status: 400 })
    }

    const index = ontDatabase.findIndex(ont => ont.id === id)
    if (index === -1) {
      return NextResponse.json({
        success: false,
        error: 'ONT not found'
      }, { status: 404 })
    }

    ontDatabase.splice(index, 1)

    return NextResponse.json({
      success: true,
      message: 'ONT deleted successfully'
    })
  } catch {
    return NextResponse.json({
      success: false,
      error: 'Invalid request'
    }, { status: 400 })
  }
}
