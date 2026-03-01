import { QRCodeSVG } from 'qrcode.react'

export function QRDisplay({ value, size = 180 }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: 12,
      display: 'inline-flex',
      boxShadow: '0 4px 20px rgba(0,0,0,.12)',
    }}>
      <QRCodeSVG
        value={value || 'https://metro.gov.co'}
        size={size}
        bgColor="#ffffff"
        fgColor="#1A1F1A"
        level="H"
        includeMargin={false}
        imageSettings={{
          src: '',
          x: undefined,
          y: undefined,
          height: 0,
          width: 0,
          excavate: false,
        }}
      />
    </div>
  )
}

export function QROverlay({ value, size = 190 }) {
  // Green-themed QR for transit/payments
  return (
    <div style={{
      background: 'var(--gd)',
      borderRadius: 16,
      padding: 16,
      display: 'inline-flex',
      position: 'relative',
      boxShadow: '0 6px 24px rgba(43,110,43,.35)',
    }}>
      <QRCodeSVG
        value={value || 'https://metro.gov.co'}
        size={size}
        bgColor="#2B6E2B"
        fgColor="#ffffff"
        level="H"
        includeMargin={false}
      />
    </div>
  )
}
