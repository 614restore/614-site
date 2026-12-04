// The link-preview image for the Off the Page pages (Open Graph / Twitter card): 1200 × 630.
// Built once at build time from files in public/. A shared Daily Challenge result uses ../card instead.
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

const LIME = '#d6fa29'
const PINK = '#ff5fd2'

async function dataUrl(file: string, type: string): Promise<string> {
  const data = await readFile(join(process.cwd(), 'public', file))
  return `data:${type};base64,${data.toString('base64')}`
}

export async function GET() {
  const [logo, listen, interview] = await Promise.all([
    dataUrl('images/offthepage-logo.png', 'image/png'),
    dataUrl('images/offthepage/listen-01.jpg', 'image/jpeg'),
    dataUrl('images/offthepage/interview-01.jpg', 'image/jpeg'),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '0 70px', color: 'white',
          backgroundImage: 'linear-gradient(135deg, #1b1030, #3a1660 55%, #5c1352)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, maxWidth: 640 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={120} height={120} style={{ borderRadius: 26 }} alt="" />
          <div style={{ fontSize: 76, fontWeight: 700, marginTop: 28, lineHeight: 1 }}>Off the Page</div>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 700, marginTop: 18 }}>
            Hear it. Study it.<span style={{ color: PINK, marginLeft: 12 }}>Land the job.</span>
          </div>
          <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.8)', marginTop: 22, lineHeight: 1.35 }}>
            Read aloud, lecture notes, flashcards, practice tests and interview coaching in one app.
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: LIME, marginTop: 26 }}>iPhone &amp; iPad · App Store · No subscription</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={listen} width={230} height={500} style={{ borderRadius: 24 }} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={interview} width={230} height={500} style={{ borderRadius: 24, marginLeft: 20, marginTop: 40 }} alt="" />
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
