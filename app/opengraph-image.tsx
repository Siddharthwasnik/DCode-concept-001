import { ImageResponse } from 'next/og';

export const alt =
  "D'Code Gurukul — Ancient Discipline Meets Modern Engineering";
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
          backgroundColor: '#000000',
          color: '#FFFFFF',
          padding: '44px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Outer thin 1px white frame */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid #FFFFFF',
            padding: '52px',
          }}
        >
          {/* Top bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '9999px',
                  backgroundColor: '#00C97D',
                }}
              />
              <span
                style={{
                  fontSize: '20px',
                  letterSpacing: '0.18em',
                  color: '#D4D4D4',
                  textTransform: 'uppercase',
                }}
              >
                Cohort V · Engineering Residency
              </span>
            </div>
            <span
              style={{
                fontSize: '18px',
                letterSpacing: '0.14em',
                color: '#D4D4D4',
                textTransform: 'uppercase',
              }}
            >
              Discipline · Inquiry · Craft
            </span>
          </div>

          {/* Center wordmark and large accent subtitle */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <div
              style={{
                fontSize: '96px',
                fontWeight: 700,
                lineHeight: 0.94,
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                color: '#FFFFFF',
              }}
            >
              D&apos;CODE GURUKUL
            </div>
            <div
              style={{
                fontSize: '32px',
                fontWeight: 600,
                lineHeight: 1.2,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: '#CC3366',
              }}
            >
              Ancient Discipline Meets Modern Engineering
            </div>
          </div>

          {/* Bottom track strip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid #FFFFFF',
              paddingTop: '24px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                fontSize: '22px',
                color: '#FFFFFF',
              }}
            >
              <span>Web Development</span>
              <span style={{ color: '#00C97D' }}>/</span>
              <span>Data Science</span>
              <span style={{ color: '#00C97D' }}>/</span>
              <span>AI &amp; Machine Learning</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px 20px',
                border: '1px solid #00C97D',
                color: '#FFFFFF',
                fontSize: '18px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Join Gurukul
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
