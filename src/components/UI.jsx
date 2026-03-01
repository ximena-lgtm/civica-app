import { useApp, fmt } from '../context.jsx'

const s = {
  phone: {
    width: 390, height: 844, background: 'var(--bg)',
    borderRadius: 44, overflow: 'hidden', position: 'relative',
    boxShadow: '0 30px 80px rgba(0,0,0,.6), inset 0 0 0 1px rgba(255,255,255,.12)',
    display: 'flex', flexDirection: 'column', flexShrink: 0,
  },
  statusBar: {
    background: 'var(--gd)', height: 50, display: 'flex',
    alignItems: 'flex-end', justifyContent: 'space-between',
    padding: '0 28px 8px', flexShrink: 0,
  },
}

export function Phone({ children }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <div style={s.phone}>
        <div style={s.statusBar}>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>
            {new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
          </span>
          <span style={{ fontSize: 13, color: '#fff', display: 'flex', gap: 5, alignItems: 'center' }}>
            📶 🛜 <b>100</b>
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}

export function SubHeader({ title, back, backLabel }) {
  const { navigate } = useApp()
  return (
    <div style={{ background: 'var(--gd)', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
      <button onClick={() => navigate(back)} style={{
        color: '#fff', fontSize: 22, cursor: 'pointer',
        background: 'rgba(255,255,255,.15)', border: 'none',
        borderRadius: '50%', width: 36, height: 36,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Nunito', flexShrink: 0,
      }}>‹</button>
      <span style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>{title}</span>
    </div>
  )
}

export function Body({ children, style }) {
  return (
    <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch', ...style }}>
      {children}
    </div>
  )
}

export function Pad({ children, style }) {
  return <div style={{ padding: 16, ...style }}>{children}</div>
}

export function Card({ children, style }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--r)', marginBottom: 14,
      padding: 18, boxShadow: 'var(--sh)', ...style,
    }}>
      {children}
    </div>
  )
}

export function CardTitle({ children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
      {children}
    </div>
  )
}

export function Btn({ children, onClick, variant = 'primary', style }) {
  const bg = { primary: 'var(--gd)', outline: 'var(--gp)', ghost: 'transparent' }
  const color = { primary: '#fff', outline: 'var(--gd)', ghost: 'var(--gd)' }
  const border = variant === 'ghost' ? '2px solid var(--gd)' : 'none'
  return (
    <button onClick={onClick} style={{
      background: bg[variant], color: color[variant], border,
      borderRadius: 'var(--r)', padding: '14px 16px', fontSize: 15,
      fontWeight: 800, fontFamily: 'Nunito', width: '100%',
      cursor: 'pointer', marginBottom: 10, display: 'block',
      transition: 'opacity .15s', ...style,
    }}
      onMouseDown={e => e.currentTarget.style.opacity = '0.8'}
      onMouseUp={e => e.currentTarget.style.opacity = '1'}
      onTouchStart={e => e.currentTarget.style.opacity = '0.8'}
      onTouchEnd={e => e.currentTarget.style.opacity = '1'}
    >
      {children}
    </button>
  )
}

export function AmtInput({ id, value, onChange }) {
  return (
    <input
      id={id} value={value} onChange={onChange}
      style={{
        background: 'var(--bg)', border: '1.5px solid var(--soft)',
        borderRadius: 'var(--rs)', padding: '14px 16px',
        fontSize: 26, fontWeight: 900, fontFamily: 'Nunito',
        color: 'var(--text)', width: '100%', outline: 'none',
        textAlign: 'center', letterSpacing: '-1px', marginBottom: 14,
      }}
      onFocus={e => e.target.style.borderColor = 'var(--gm)'}
      onBlur={e => e.target.style.borderColor = 'var(--soft)'}
    />
  )
}

export function TextInput({ value, onChange, placeholder, style }) {
  return (
    <input
      value={value} onChange={onChange} placeholder={placeholder}
      style={{
        background: 'var(--bg)', border: '1.5px solid var(--soft)',
        borderRadius: 'var(--rs)', padding: '13px 15px',
        fontSize: 14, fontWeight: 600, fontFamily: 'Nunito',
        color: 'var(--text)', width: '100%', outline: 'none',
        marginBottom: 14, ...style,
      }}
      onFocus={e => e.target.style.borderColor = 'var(--gm)'}
      onBlur={e => e.target.style.borderColor = 'var(--soft)'}
    />
  )
}

export function InputLabel({ children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
      {children}
    </div>
  )
}

export function AmtButtons({ onSelect }) {
  const amounts = [10000, 20000, 50000, 100000]
  return (
    <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 6 }}>
      {amounts.map(a => (
        <button key={a} onClick={() => onSelect(a)} style={{
          background: 'var(--gp)', color: 'var(--gd)', border: 'none',
          borderRadius: 8, padding: '8px 12px', fontSize: 12,
          fontWeight: 800, fontFamily: 'Nunito', cursor: 'pointer',
        }}>{fmt(a)}</button>
      ))}
    </div>
  )
}

export function Badge({ children, variant = 'breb' }) {
  const styles = {
    breb:  { background: 'var(--blup)', border: '1.5px solid #90CAF9', color: 'var(--blu)' },
    warn:  { background: 'var(--ambp)', border: '1.5px solid #FDE68A', color: '#92400E' },
    ok:    { background: 'var(--gp)',   border: '1.5px solid var(--ga)', color: 'var(--gd)' },
    red:   { background: 'var(--redp)', border: '1.5px solid #FFCDD2', color: 'var(--red)' },
  }
  return (
    <div style={{ borderRadius: 8, padding: '9px 13px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, fontWeight: 700, marginBottom: 14, ...styles[variant] }}>
      {children}
    </div>
  )
}

export function LedgerPill({ label = 'Procesando intent…' }) {
  return (
    <div style={{ background: '#1A1F1A', color: '#00E5A0', borderRadius: 8, padding: '8px 13px', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00E5A0', display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
      MINKA LEDGER — {label}
    </div>
  )
}

export function DetailRow({ label, value, valueStyle }) {
  return (
    <div style={{ width: '100%', background: 'var(--bg)', borderRadius: 'var(--rs)', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
      <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>{label}</span>
      <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text)', textAlign: 'right', maxWidth: '60%', ...valueStyle }}>{value}</span>
    </div>
  )
}

export function OptionRow({ icon, iconBg, title, sub, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: '#fff', borderRadius: 'var(--rs)', padding: '14px 15px',
      marginBottom: 10, display: 'flex', alignItems: 'center', gap: 13,
      boxShadow: 'var(--sh)', cursor: 'pointer', border: '2px solid transparent',
      transition: 'border-color .15s',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gm)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
    >
      <div style={{ width: 44, height: 44, borderRadius: 12, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--text)' }}>{title}</div>
        <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>{sub}</div>
      </div>
      <span style={{ fontSize: 20, color: 'var(--mid)' }}>›</span>
    </div>
  )
}

export function SuccessScreen({ icon, title, amount, amountColor = 'var(--text)', subtitle, children, onHome }) {
  const { navigate } = useApp()
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '24px 20px', textAlign: 'center', overflowY: 'auto', animation: 'fadeSlideUp .35s ease' }}>
      <div style={{ width: 86, height: 86, borderRadius: '50%', background: 'var(--gp)', border: '3px solid var(--gm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, marginBottom: 20, animation: 'popIn .4s cubic-bezier(.34,1.56,.64,1)', flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ fontSize: 21, fontWeight: 900, color: 'var(--gd)', marginBottom: 5 }}>{title}</div>
      <div style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-1px', marginBottom: 4, color: amountColor }}>{amount}</div>
      <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, marginBottom: 18, lineHeight: 1.5 }}>{subtitle}</div>
      {children}
      <Btn onClick={() => navigate(onHome || 'home')} style={{ marginTop: 12, width: '100%', marginBottom: 0 }}>
        Ir al inicio
      </Btn>
    </div>
  )
}

export function MonoKey({ children }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(children).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div onClick={copy} style={{
      background: 'var(--bg)', border: '1.5px dashed var(--mid)',
      borderRadius: 8, padding: '11px 15px',
      fontSize: 14, fontWeight: 800, color: 'var(--text)',
      letterSpacing: '.1em', textAlign: 'center', fontFamily: 'monospace',
      marginBottom: 12, cursor: 'pointer', position: 'relative',
      transition: 'background .15s',
    }}>
      {children}
      <span style={{ fontSize: 10, display: 'block', color: 'var(--muted)', fontFamily: 'Nunito', fontWeight: 600, marginTop: 3, letterSpacing: 0 }}>
        {copied ? '✓ Copiado' : 'Toca para copiar'}
      </span>
    </div>
  )
}

// Need to import useState for MonoKey
import { useState } from 'react'

export function BottomNav({ active }) {
  const { navigate } = useApp()
  const items = [
    { id: 'home',   icon: '🏠', label: 'Inicio' },
    { id: 's-viajar', icon: '⬛', label: 'Pagar con QR' },
    { id: 'pagos',  icon: '⊞', label: 'Más servicios' },
  ]
  return (
    <div style={{ background: '#fff', display: 'flex', justifyContent: 'space-around', padding: '10px 0 18px', borderTop: '1px solid var(--soft)', flexShrink: 0 }}>
      {items.map(it => (
        <div key={it.id} onClick={() => navigate(it.id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer', padding: '4px 14px' }}>
          <span style={{ fontSize: 22 }}>{it.icon}</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: active === it.id ? 'var(--gd)' : 'var(--muted)' }}>{it.label}</span>
        </div>
      ))}
    </div>
  )
}
