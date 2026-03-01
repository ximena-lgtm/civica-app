import { useState, useEffect, useRef } from 'react'
import { useApp, fmt, fmtDate, genQrHandle, parseAmount } from '../context.jsx'
import {
  SubHeader, Body, Pad, Card, CardTitle, Btn,
  AmtInput, AmtButtons, Badge, LedgerPill,
  TextInput, MonoKey, DetailRow, SuccessScreen,
} from '../components/UI.jsx'
import { QRDisplay } from '../components/QR.jsx'

// ── Step 1: Amount ────────────────────────────────────
export function CobrarMontoScreen() {
  const { navigate } = useApp()
  const [amount, setAmount] = useState(50000)
  const [desc, setDesc] = useState('Café + sándwich')

  return (
    <>
      <SubHeader title="Recibir pagos con QR" back="home" />
      <Body>
        <Pad>
          <Badge variant="warn">☕ Genera un QR que tu cliente escanea desde su banco</Badge>

          <Card>
            <CardTitle>¿Cuánto es la venta?</CardTitle>
            <AmtInput value={fmt(amount)} onChange={e => setAmount(parseAmount(e.target.value))} />
            <AmtButtons onSelect={setAmount} />
          </Card>

          <Card>
            <CardTitle>Descripción (opcional)</CardTitle>
            <TextInput value={desc} onChange={e => setDesc(e.target.value)} placeholder="Ej: Café + sándwich" style={{ marginBottom: 0 }} />
          </Card>

          <Btn onClick={() => navigate(`cobrar-qr?amt=${amount}&desc=${encodeURIComponent(desc)}`)}>
            Generar QR de cobro →
          </Btn>
        </Pad>
      </Body>
    </>
  )
}

// ── Step 2: QR ───────────────────────────────────────
export function CobrarQrScreen() {
  const { navigate, credit } = useApp()
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '')
  const amount = parseInt(params.get('amt')) || 50000
  const desc = decodeURIComponent(params.get('desc') || 'Venta')

  const handle = useRef(genQrHandle())
  // Real QR value: BreB-style merchant payment URI
  const qrValue = `breb://merchant-pay?qr=${handle.current}&amount=${amount}&currency=COP&merchant=Coffee+Shop+Metro&concept=${encodeURIComponent(desc)}&wallet=coffee-shop-001&single_use=true&expires=${Date.now() + 300000}`

  const [secs, setSecs] = useState(300)
  const expired = secs <= 0

  useEffect(() => {
    const t = setInterval(() => setSecs(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [])

  const timerLabel = expired
    ? '⛔ QR expirado'
    : `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`

  const simulate = () => {
    credit(amount, {
      label: `Pago QR — ${desc}`,
      icon: '☕',
      channel: 'Bre-B',
      bank: 'Bancolombia',
      client: 'Carlos Ruiz',
      qr: handle.current,
    })
    navigate('cobrar-ok')
  }

  return (
    <>
      <SubHeader title="QR de cobro · Bre-B" back="cobrar-monto" />
      <Body>
        <Pad>
          <Card style={{ textAlign: 'center' }}>
            <CardTitle style={{ textAlign: 'left' }}>Muestra este QR a tu cliente</CardTitle>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <QRDisplay value={qrValue} size={200} />
            </div>

            <MonoKey>{handle.current}</MonoKey>

            <div style={{
              display: 'inline-block', fontSize: 12, fontWeight: 800,
              color: expired ? 'var(--red)' : 'var(--amb)',
              background: expired ? 'var(--redp)' : 'var(--ambp)',
              borderRadius: 6, padding: '4px 12px', marginBottom: 12,
            }}>
              ⏱ Expira en {timerLabel}
            </div>

            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', lineHeight: 1.6, marginBottom: 8 }}>
              Indica a tu cliente que escanee este código QR en la app de su banco en la zona <strong>Bre-B</strong>.
            </div>
            <div style={{ fontSize: 17, fontWeight: 900, color: 'var(--gd)' }}>
              {fmt(amount)} COP
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginTop: 3 }}>{desc}</div>
          </Card>

          <LedgerPill label="Esperando escaneo del cliente…" />

          <Btn onClick={simulate} style={{ marginBottom: 10 }}>
            Simular escaneo del cliente ✓
          </Btn>
          <Btn variant="ghost" onClick={() => navigate('cobrar-monto')}>Cancelar cobro</Btn>
        </Pad>
      </Body>
    </>
  )
}

// ── Step 3: Success ───────────────────────────────────
export function CobrarOkScreen() {
  const { history } = useApp()
  const last = history[0] || {}
  const amount = last.amount || 0

  return (
    <>
      <SubHeader title="Pago recibido" back="home" />
      <SuccessScreen
        icon="☕" title="¡Pago recibido!"
        amount={`+${fmt(amount)}`} amountColor="var(--gm)"
        subtitle={`Bancolombia · Carlos Ruiz · vía Bre-B\n${last.ts ? fmtDate(last.ts) : ''}`}
        onHome="home"
      >
        <DetailRow label="Estado" value="✓ COMPLETED" valueStyle={{ color: 'var(--gm)' }} />
        <DetailRow label="Canal" value="Bre-B" />
        <DetailRow label="Banco origen" value="Bancolombia · Carlos Ruiz" />
        <DetailRow label="QR" value="Invalidado ✓ (uso único)" />
        <DetailRow label="Wallet acreditada" value="wallet:coffee-shop-001" />
        <DetailRow label="No. transacción" value={last.id || '—'} />
        <DetailRow label="Fecha y hora" value={last.ts ? fmtDate(last.ts) : '—'} />
      </SuccessScreen>
    </>
  )
}
