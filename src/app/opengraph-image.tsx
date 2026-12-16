import { ImageResponse } from 'next/og';

export const alt = 'Fikerte Kiflu — Full-Stack Software Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FAF7F2',
          color: '#1E1B18',
          padding: '64px 72px',
          borderTop: '10px solid #C85A32',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
        }}
      >
        {/* Top Bar: Geometric FK Brand Mark + Status */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <rect x="2" y="2" width="60" height="60" rx="16" fill="#1E1B18" />
              <path d="M14 15H36L32.5 22.5H22V29H30.5L28 36H22V49H14V15Z" fill="#FAF7F2" />
              <path d="M33.5 32L44.5 15H52.5L41.5 32L52.5 49H44.5L33.5 32Z" fill="#C85A32" />
            </svg>
            <span
              style={{
                fontSize: '24px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#1E1B18',
              }}
            >
              FIKERTE.
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#EFE6DB',
              borderRadius: '9999px',
              padding: '10px 22px',
              fontSize: '18px',
              fontWeight: 600,
              color: '#1E1B18',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '9999px',
                backgroundColor: '#C85A32',
              }}
            />
            <span>Addis Ababa · Remote Worldwide</span>
          </div>
        </div>

        {/* Center Editorial Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '78px',
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              color: '#1E1B18',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>Fikerte Kiflu</span>
            <span style={{ color: '#C85A32' }}>Full-Stack Engineer.</span>
          </div>

          <div
            style={{
              fontSize: '26px',
              color: '#4A423B',
              maxWidth: '880px',
              lineHeight: 1.45,
            }}
          >
            Building multi-module enterprise ERP systems, live client web apps, and scalable
            backends with Next.js, TypeScript, NestJS, Go &amp; PostgreSQL.
          </div>
        </div>

        {/* Bottom Stack & Site Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(30, 27, 24, 0.16)',
            paddingTop: '24px',
            fontSize: '20px',
            fontWeight: 600,
            color: '#5C534B',
          }}
        >
          <span>7 Curated Projects · 4 Live Sites</span>
          <span style={{ color: '#1E1B18' }}>Next.js · TypeScript · NestJS · Go · PostgreSQL</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

