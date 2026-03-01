import { useEffect, useRef, useState } from 'react'
import { useApp, fmt, fmtDate } from '../context.jsx'
import { SubHeader, Body, Pad, Card, CardTitle, Btn, Badge, LedgerPill, DetailRow } from '../components/UI.jsx'
import { QROverlay } from '../components/QR.jsx'

const FARE = 3500

export function ViajarScreen() {
  const { balance, debit, history, navigate } = useApp()
  const [debited, setDebited] = useState(false)
  const didDebit = useRef(false)

  // Debit once when screen mounts
  useEffect(() => {
    if (!didDebit.current && balance >= FARE) {
      didDebit.current = true
      debit(FARE, { label: 'Tarifa Metro — Estación Poblado', icon: '🚇', channel: 'Interno' })
      setDebited(true)
    }
  }, [])

  const tx = history[0]
  const qrValue = `civica://transit?station=poblado&ts=${Date.now()}&wallet=alice-001`

  return (
    <>
      <SubHeader title="Viajar con QR" back="home" />
      <Body>
        <Pad>
          <Badge variant="ok">🚇 Saldo disponible: {fmt(balance)}</Badge>

          <Card style={{ textAlign: 'center' }}>
            <CardTitle style={{ textAlign: 'left' }}>Tu código de viaje</CardTitle>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
              <QROverlay value={qrValue} size={192} />
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--redp)', border: '1.5px solid #FFCDD2', borderRadius: 8, padding: '8px 18px', marginBottom: 14 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: 'var(--red)' }}>−{fmt(FARE)}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--red)' }}>debitados de tu saldo</span>
            </div>

            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', lineHeight: 1.7 }}>
              Se han debitado {fmt(FARE)} del saldo de tu billetera Cívica. Acerca el código QR al lector de la estación donde quieres iniciar el viaje.
            </div>
          </Card>

          <LedgerPill label="Intent COMPLETED · wallet:estacion-poblado" />

          <div style={{ marginBottom: 14 }}>
            <DetailRow label="Tarifa cobrada" value={`−${fmt(FARE)}`} valueStyle={{ color: 'var(--red)' }} />
            <DetailRow label="Nuevo saldo" value={fmt(balance)} />
            <DetailRow label="Estación" value="Poblado — Línea A" />
            <DetailRow label="Recaudo en" value="wallet:estacion-poblado" />
            {tx && <DetailRow label="Hora" value={fmtDate(tx.ts)} />}
          </div>

          <Btn variant="outline" onClick={() => navigate('home')}>Volver al inicio</Btn>
        </Pad>
      </Body>
    </>
  )
}
