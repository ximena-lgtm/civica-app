import { useState, useEffect, useRef } from 'react'
import { useApp, fmt, fmtDate, genBreBKey, parseAmount } from '../context.jsx'
import {
  SubHeader, Body, Pad, Card, CardTitle, Btn,
  AmtInput, AmtButtons, Badge, LedgerPill,
  MonoKey, DetailRow, SuccessScreen, OptionRow,
} from '../components/UI.jsx'
import { QRDisplay } from '../components/QR.jsx'

// ── Step 1: Choose amount ────────────────────────────
export function RcMontoScreen() {
  const { navigate } = useApp()
  const [amount, setAmount] = useState(50000)

  const display = fmt(amount)
  const handleInput = (e) => {
    const n = parseAmount(e.target.value)
    setAmount(n)
  }

  return (
    <>
      <SubHeader title="Recargar CívicaPay" back="home" />
      <Body>
        <Pad>
          <Card>
            <CardTitle>¿Cuánto quieres recargar?</CardTitle>
            <AmtInput value={display} onChange={handleInput} />
            <AmtButtons onSelect={setAmount} />
          </Card>

          <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 }}>
            ¿Cómo quieres pagar?
          </div>

          <OptionRow icon="🔗" iconBg="var(--blup)" title="Bre-B" sub="Desde cualquier banco · sin comisión"
            onClick={() => navigate(`rc-breb?amt=${amount}`)} />
          <OptionRow icon="🏦" iconBg="var(--gp)" title="PSE" sub="Débito automático desde tu banco"
            onClick={() => navigate('other')} />
          <OptionRow icon="💳" iconBg="var(--redp)" title="Tarjeta de crédito" sub="Visa · Mastercard · Amex"
            onClick={() => navigate('other')} />
        </Pad>
      </Body>
    </>
  )
}

// ── Step 2: Bre-B QR ─────────────────────────────────
export function RcBrebScreen() {
  const { navigate, credit } = useApp()
  const amtParam = parseInt(new URLSearchParams(window.location.hash.split('?')[1] || '').get('amt')) || 50000
  const [amount] = useState(amtParam)

  const brebKey = useRef(genBreBKey(amount))
  // Real QR value: a BreB-style payment URI
  const qrValue = `breb://pay?key=${brebKey.current}&amount=${amount}&currency=COP&concept=Recarga+Civica&merchant=Metro+de+Medellin`

  const [secs, setSecs] = useState(900)
  const expired = secs <= 0

  useEffect(() => {
    const t = setInterval(() => setSecs(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [])

  const timerLabel = expired
    ? '⛔ Código expirado'
    : `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`

  const simulate = () => {
    credit(amount, {
      label: 'Recarga Bre-B',
      icon: '💸',
      bank: 'Davivienda',
      channel: 'Bre-B',
    })
    navigate('rc-ok')
  }

  return (
    <>
      <SubHeader title="Pagar con Bre-B" back="rc-monto" />
      <Body>
        <Pad>
          <Badge variant="breb">🔗 Red nacional Bre-B · sin comisión</Badge>

          <Card style={{ textAlign: 'center' }}>
            <CardTitle style={{ textAlign: 'left' }}>Escanea el código o copia la llave</CardTitle>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <QRDisplay value={qrValue} size={188} />
            </div>

            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 6 }}>
              O INGRESA ESTA LLAVE ALFANUMÉRICA
            </div>
            <MonoKey>{brebKey.current}</MonoKey>

            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text)', lineHeight: 1.6, marginBottom: 8 }}>
              Escanea este código con la app de tu banco o ingresa el código en la zona{' '}
              <strong>Bre-B → Envío con llaves</strong>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              <div style={{ fontSize: 15, fontWeight: 900, color: 'var(--gd)' }}>{fmt(amount)}</div>
              <div style={{
                fontSize: 12, fontWeight: 800,
                color: expired ? 'var(--red)' : 'var(--amb)',
                background: expired ? 'var(--redp)' : 'var(--ambp)',
                borderRadius: 6, padding: '3px 10px',
              }}>
                ⏱ {timerLabel}
              </div>
            </div>
          </Card>

          <LedgerPill label="Esperando confirmación de pago…" />

          <Btn onClick={simulate} style={{ marginBottom: 10 }}>
            Simular pago recibido ✓
          </Btn>
          <Btn variant="ghost" onClick={() => navigate('rc-monto')}>Cancelar</Btn>
        </Pad>
      </Body>
    </>
  )
}

// ── Step 3: Success ──────────────────────────────────
export function RcOkScreen() {
  const { balance, history } = useApp()
  const last = history[0] || {}
  const amount = last.amount || 0

  return (
    <>
      <SubHeader title="Recarga exitosa" back="home" />
      <SuccessScreen
        icon="✅" title="¡Recarga recibida!"
        amount={`+${fmt(amount)}`} amountColor="var(--gm)"
        subtitle={`Bre-B · Davivienda\n${last.ts ? fmtDate(last.ts) : ''}`}
        onHome="home"
      >
        <DetailRow label="Estado" value="✓ COMPLETED" valueStyle={{ color: 'var(--gm)' }} />
        <DetailRow label="Canal" value="Bre-B" />
        <DetailRow label="Banco origen" value="Davivienda" />
        <DetailRow label="Alias acreditado" value="3001234567@metro.breb.co" />
        <DetailRow label="Nuevo saldo" value={fmt(balance)} valueStyle={{ color: 'var(--gm)', fontWeight: 900 }} />
        <DetailRow label="No. transacción" value={last.id || '—'} />
        <DetailRow label="Fecha y hora" value={last.ts ? fmtDate(last.ts) : '—'} />
      </SuccessScreen>
    </>
  )
}
