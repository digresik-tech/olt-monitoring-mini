import { NextResponse } from 'next/server'

// Types
interface AlertItem {
  id: string
  type: 'critical' | 'warning' | 'info'
  message: string
  source: string
  sourceType: 'OLT' | 'ONT' | 'System' | 'Network'
  timestamp: string
  acknowledged: boolean
  acknowledgedBy?: string
  acknowledgedAt?: string
  details?: string
}

// Alert database
const alertDatabase: AlertItem[] = [
  {
    id: 'alert-001',
    type: 'critical',
    message: 'OLT-HSGQ-02 tidak merespons - Koneksi terputus',
    source: 'OLT-HSGQ-02',
    sourceType: 'OLT',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    acknowledged: false,
    details: 'Device tidak merespons ping dan SNMP request selama 5 menit terakhir. Periksa koneksi jaringan dan power supply.'
  },
  {
    id: 'alert-002',
    type: 'warning',
    message: 'OLT-ZTE-C320-01 CPU usage di atas 75%',
    source: 'OLT-ZTE-C320-01',
    sourceType: 'OLT',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    acknowledged: false,
    details: 'CPU usage saat ini 78%. Pertimbangkan untuk load balancing atau upgrade kapasitas.'
  },
  {
    id: 'alert-003',
    type: 'critical',
    message: 'ONT-BANDUNG-008 mengalami LOS (Loss of Signal)',
    source: 'ONT-BANDUNG-008',
    sourceType: 'ONT',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    acknowledged: false,
    details: 'Optical signal lost. Periksa koneksi fiber optik dari OLT ke ONT. Kemungkinan putusnya kabel atau konektor kotor.'
  },
  {
    id: 'alert-004',
    type: 'warning',
    message: 'OLT-ZTE-C320-01 Temperatur tinggi: 65°C',
    source: 'OLT-ZTE-C320-01',
    sourceType: 'OLT',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    acknowledged: true,
    acknowledgedBy: 'admin',
    acknowledgedAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    details: 'Temperatur melebihi threshold 60°C. Periksa sistem pendingin dan sirkulasi udara di ruang server.'
  },
  {
    id: 'alert-005',
    type: 'info',
    message: 'Backup konfigurasi OLT-HSGQ-01 berhasil',
    source: 'System',
    sourceType: 'System',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    acknowledged: true,
    acknowledgedBy: 'system',
    acknowledgedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    details: 'Backup otomatis konfigurasi berhasil disimpan ke /backup/OLT-HSGQ-01/'
  },
  {
    id: 'alert-006',
    type: 'warning',
    message: 'ONT-YOGYAKARTA-003 dalam kondisi Dying Gasp',
    source: 'ONT-YOGYAKARTA-003',
    sourceType: 'ONT',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    acknowledged: false,
    details: 'ONT mengirim sinyal dying gasp yang mengindikasikan power failure. Periksa catu daya ONT.'
  },
  {
    id: 'alert-007',
    type: 'info',
    message: 'Firmware update tersedia untuk OLT-ZTE-C300-02',
    source: 'OLT-ZTE-C300-02',
    sourceType: 'OLT',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    acknowledged: false,
    details: 'Versi firmware baru V3.2.1 tersedia dengan perbaikan security dan performa.'
  },
  {
    id: 'alert-008',
    type: 'warning',
    message: 'PON Port GPON 0/3/2 di OLT-HSGQ-01 memiliki 5 ONT offline',
    source: 'OLT-HSGQ-01',
    sourceType: 'OLT',
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    acknowledged: false,
    details: 'Terdapat 5 ONT yang tidak aktif pada PON port ini. Kemungkinan ada gangguan pada splitter atau kabel distribusi.'
  }
]

// GET /api/alerts - Get all alerts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type')
  const acknowledged = searchParams.get('acknowledged')
  const sourceType = searchParams.get('sourceType')

  let filteredAlerts = [...alertDatabase]

  if (type && type !== 'all') {
    filteredAlerts = filteredAlerts.filter(alert => alert.type === type)
  }

  if (acknowledged !== null && acknowledged !== 'all') {
    const isAcknowledged = acknowledged === 'true'
    filteredAlerts = filteredAlerts.filter(alert => alert.acknowledged === isAcknowledged)
  }

  if (sourceType && sourceType !== 'all') {
    filteredAlerts = filteredAlerts.filter(alert => alert.sourceType === sourceType)
  }

  // Sort by timestamp (newest first)
  filteredAlerts.sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )

  const stats = {
    total: alertDatabase.length,
    critical: alertDatabase.filter(a => a.type === 'critical').length,
    warning: alertDatabase.filter(a => a.type === 'warning').length,
    info: alertDatabase.filter(a => a.type === 'info').length,
    unacknowledged: alertDatabase.filter(a => !a.acknowledged).length
  }

  return NextResponse.json({
    success: true,
    data: filteredAlerts,
    statistics: stats,
    timestamp: new Date().toISOString()
  })
}

// POST /api/alerts - Acknowledge alert
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { id, acknowledgedBy } = body

    const alert = alertDatabase.find(a => a.id === id)
    if (!alert) {
      return NextResponse.json({
        success: false,
        error: 'Alert not found'
      }, { status: 404 })
    }

    alert.acknowledged = true
    alert.acknowledgedBy = acknowledgedBy || 'admin'
    alert.acknowledgedAt = new Date().toISOString()

    return NextResponse.json({
      success: true,
      data: alert,
      message: 'Alert acknowledged successfully'
    })
  } catch {
    return NextResponse.json({
      success: false,
      error: 'Invalid request body'
    }, { status: 400 })
  }
}

// DELETE /api/alerts - Delete resolved alerts
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (id) {
      const index = alertDatabase.findIndex(a => a.id === id)
      if (index === -1) {
        return NextResponse.json({
          success: false,
          error: 'Alert not found'
        }, { status: 404 })
      }
      alertDatabase.splice(index, 1)
      return NextResponse.json({
        success: true,
        message: 'Alert deleted successfully'
      })
    }

    // Delete all acknowledged alerts
    const acknowledgedCount = alertDatabase.filter(a => a.acknowledged).length
    const remainingAlerts = alertDatabase.filter(a => !a.acknowledged)
    alertDatabase.length = 0
    alertDatabase.push(...remainingAlerts)

    return NextResponse.json({
      success: true,
      message: `${acknowledgedCount} acknowledged alerts deleted`
    })
  } catch {
    return NextResponse.json({
      success: false,
      error: 'Invalid request'
    }, { status: 400 })
  }
}
