import { NextResponse } from 'next/server'

// Types
interface TrafficDataPoint {
  time: string
  download: number
  upload: number
  timestamp: number
}

// Generate traffic data for the last N hours
function generateTrafficData(hours: number = 24): TrafficDataPoint[] {
  const data: TrafficDataPoint[] = []
  const now = Date.now()
  
  // Base patterns for realistic traffic simulation
  const hourlyPattern = [
    0.3, 0.25, 0.2, 0.15, 0.15, 0.2,  // 00:00 - 05:00 (low night traffic)
    0.35, 0.5, 0.7, 0.8, 0.75, 0.7,   // 06:00 - 11:00 (morning peak)
    0.65, 0.6, 0.55, 0.6, 0.7, 0.85,  // 12:00 - 17:00 (afternoon)
    0.95, 1.0, 0.95, 0.85, 0.65, 0.45 // 18:00 - 23:00 (evening peak)
  ]

  for (let i = hours - 1; i >= 0; i--) {
    const timestamp = now - (i * 60 * 60 * 1000)
    const date = new Date(timestamp)
    const hour = date.getHours()
    
    // Apply hourly pattern with some randomness
    const pattern = hourlyPattern[hour]
    const randomFactor = 0.8 + Math.random() * 0.4 // 80% - 120%
    
    const baseDownload = 500 // Base download in Mbps
    const baseUpload = 250   // Base upload in Mbps
    
    const download = Math.round(baseDownload * pattern * randomFactor + Math.random() * 100)
    const upload = Math.round(baseUpload * pattern * randomFactor + Math.random() * 50)

    data.push({
      time: date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      download,
      upload,
      timestamp
    })
  }

  return data
}

// GET /api/traffic - Get traffic data
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const hours = parseInt(searchParams.get('hours') || '24', 10)
  const oltId = searchParams.get('oltId')

  // In a real implementation, this would query actual traffic data from the OLT
  // For now, we simulate realistic traffic patterns
  const trafficData = generateTrafficData(hours)

  // Calculate statistics
  const totalDownload = trafficData.reduce((sum, d) => sum + d.download, 0)
  const totalUpload = trafficData.reduce((sum, d) => sum + d.upload, 0)
  const avgDownload = Math.round(totalDownload / trafficData.length)
  const avgUpload = Math.round(totalUpload / trafficData.length)
  const peakDownload = Math.max(...trafficData.map(d => d.download))
  const peakUpload = Math.max(...trafficData.map(d => d.upload))

  return NextResponse.json({
    success: true,
    data: trafficData,
    statistics: {
      totalDownload,
      totalUpload,
      averageDownload: avgDownload,
      averageUpload: avgUpload,
      peakDownload,
      peakUpload,
      period: `${hours} hours`
    },
    oltId: oltId || 'all',
    timestamp: new Date().toISOString()
  })
}
