import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
export const dynamic = 'force-static'
export async function GET() {
  const car = await readFile('public/studio.webp')
  const src =
    'data:image/png;base64,' +
    (await (await import('sharp')).default(car).resize(1200, 630).png().toBuffer()).toString(
      'base64',
    )
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundImage: 'url(' + src + ')',
        color: 'white',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: 70,
          height: '100%',
          background: 'linear-gradient(90deg,#090909,transparent)',
        }}
      >
        <div style={{ fontSize: 48 }}>Winograd</div>
        <div style={{ fontSize: 78, width: 680, marginTop: 140, lineHeight: 1.06 }}>
          15 qualified quote requests in 30 days.
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  )
}
