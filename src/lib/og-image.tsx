import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** The social card: the site's browser window with one line of text in it. */
export function renderOgImage(title: string, subtitle: string) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        padding: 48,
        background: '#111113',
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 20,
          border: '2px solid #3c3d41',
          background: '#1b1b1f',
          color: '#fafafa',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 14,
            padding: 24,
            borderBottom: '2px solid #3c3d41',
          }}
        >
          {['#FF6058', '#FFBD2E', '#28C840'].map((color) => (
            <div
              key={color}
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                background: color,
              }}
            />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 72px',
          }}
        >
          <div style={{ fontSize: 88 }}>{title}</div>
          <div style={{ fontSize: 36, marginTop: 20, color: '#a1a1aa' }}>
            {subtitle}
          </div>
        </div>
      </div>
    </div>,
    ogSize,
  );
}
