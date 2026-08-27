import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0c1728',
          borderRadius: 7,
          color: '#f7fbff',
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: -1,
          fontFamily: 'Helvetica, Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: 5, height: 5, borderRadius: 999, background: '#b8ef38', marginRight: 3 }} />
          MT
        </div>
      </div>
    ),
    { ...size },
  );
}
