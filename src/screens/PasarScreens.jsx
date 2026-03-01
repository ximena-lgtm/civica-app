import { useState } from 'react'
import { useApp, fmt, fmtDate, parseAmount } from '../context.jsx'
import {
  SubHeader, Body, Pad, Card, CardTitle, Btn,
  AmtInput, AmtButtons, Badge, LedgerPill,
  TextInput, InputLabel, DetailRow, SuccessScreen, OptionRow,
} from '../components/UI.jsx'

// ── Step 1: Amount ────────────────────────────────────
export function PasarMontoScreen() {
  const { navigate } = useApp()
  const [amount, setAmount] = useState(20000)
  const display = fmt(amount)

  return (
    <>
      <SubHeader title="Pasar plata" back="home" />
      <Body>
        <Pad>
          <Card>
            <CardTitle>¿Cuánto quieres enviar?</CardTitle>
            <AmtInput value={display} onChange={e => setAmount(parseAmount(e.target.value))} />
            <AmtButtons onSelect={setAmount} />
          </Card>

          <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 }}>
            ¿Cómo quieres enviar?
          </div>

          <OptionRow icon="🔗" iconBg="var(--blup)" title="Bre-B" sub="Envía a cualquier banco con una llave"
            onClick={() => navigate(`pasar-llave?amt=${amount}`)} />
          <OptionRow icon="🏦" iconBg="var(--gp)" title="Número de cuenta" sub="Transferencia bancaria tradicional"
            onClick={() => navigate('other')} />
        </Pad>
      </Body>
    </>
  )
}

// ── Step 2: Bre-B llave ───────────────────────────────
export function PasarLlaveScreen() {
  const { navigate, debit } = useApp()
  const amtParam = parseInt(new URLSearchParams(window.location.hash.split('?')[1] || '').get('amt')) || 20000
  const [amount] = useState(amtParam)
  const [llave, setLlave] = useState('800123456@bancolombia.breb.co')

  const isValid = llave.trim().length > 5

  const handleContinue = () => {
    debit(amount, {
      label: `Envío Bre-B → ${llave}`,
      icon: '🏦',
      channel: 'Bre-B',
      dest: llave,
    })
    navigate('pasar-ok')
  }

  return (
    <>
      <SubHeader title="Enviar con llave Bre-B" back="pasar-monto" />
      <Body>
        <Pad>
          <Badge variant="breb">🔗 Interoperabilidad Bre-B · cualquier banco</Badge>

          <Card>
            <CardTitle>Destinatario</CardTitle>
            <InputLabel>Teléfono, email o llave Bre-B</InputLabel>
            <TextInput
              value={llave}
              onChange={e => setLlave(e.target.value)}
              placeholder="Ej: 3009876543 o user@banco.breb.co"
            />

            {/* Detected bank */}
            <div style={{ background: 'var(--bg)', borderRadius: 'var(--rs)', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 22 }}>🏦</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--text)' }}>Bancolombia</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Carlos Ruiz · cc. ****4512</div>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: 'var(--gm)', background: 'var(--gp)', padding: '3px 8px', borderRadius: 6 }}>Verificado ✓</span>
            </div>

            <InputLabel>Monto a enviar</InputLabel>
            <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--text)', marginBottom: 4 }}>{fmt(amount)}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginBottom: 0 }}>desde tu billetera Cívica</div>
          </Card>

          <LedgerPill label="bridge-breb listo · 2PC externo" />

          <Btn onClick={handleContinue} style={{ marginBottom: 10 }}>
            Continuar →
          </Btn>
          <Btn variant="ghost" onClick={() => navigate('pasar-monto')}>Cancelar</Btn>
        </Pad>
      </Body>
    </>
  )
}

// ── Step 3: Success ───────────────────────────────────
export function PasarOkScreen() {
  const { balance, history } = useApp()
  const last = history[0] || {}
  const amount = last.amount || 0

  return (
    <>
      <SubHeader title="Transferencia exitosa" back="home" />
      <SuccessScreen
        icon="🏦" title="¡Dinero enviado!"
        amount={`−${fmt(amount)}`} amountColor="var(--red)"
        subtitle={`${last.dest || 'Bancolombia · Carlos Ruiz'}\n${last.ts ? fmtDate(last.ts) : ''}`}
        onHome="home"
      >
        <DetailRow label="Estado" value="✓ COMPLETED" valueStyle={{ color: 'var(--gm)' }} />
        <DetailRow label="Bridge" value="bridge-breb → Bancolombia" />
        <DetailRow label="Rail" value="Bre-B · tiempo real" />
        <DetailRow label="Nuevo saldo" value={fmt(balance)} />
        <DetailRow label="No. transacción" value={last.id || '—'} />
        <DetailRow label="Fecha y hora" value={last.ts ? fmtDate(last.ts) : '—'} />
      </SuccessScreen>
    </>
  )
}
