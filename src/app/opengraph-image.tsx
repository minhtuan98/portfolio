import { ImageResponse } from 'next/og';

export const alt = 'Michael Trần — Product Manager & AI Product';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          background: 'radial-gradient(circle at 18% 12%, #14351a 0%, #05070d 45%, #05070d 100%)',
          fontFamily: 'Helvetica, Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #b8ef38, #4fd8ff)',
              color: '#0a1206',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            MT
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              border: '1px solid rgba(184,239,56,0.35)',
              background: 'rgba(184,239,56,0.12)',
              color: '#d4ff5f',
              padding: '8px 14px',
              borderRadius: 8,
              fontSize: 18,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            AI Product Lens
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 600, color: '#f4f7fc', letterSpacing: -2, lineHeight: 1.05 }}>
            Product thinking for an AI-native world.
          </div>
          <div style={{ fontSize: 28, color: 'rgba(230,239,255,0.75)', maxWidth: 900 }}>
            Michael Trần — Product Manager. 6+ years across B2B SaaS, risk &amp; compliance, logistics and fintech.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
