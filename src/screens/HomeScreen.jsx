import { useApp, fmt } from '../context.jsx'
import { Body, BottomNav } from '../components/UI.jsx'

export default function HomeScreen() {
  const { navigate, balance, history } = useApp()

  const QAItem = ({ icon, label, to }) => (
    <div onClick={() => navigate(to)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
      <div style={{
        width: 56, height: 56, borderRadius: '50%', background: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 24, boxShadow: 'var(--sh)', transition: 'transform .15s',
      }}
        onMouseDown={e => e.currentTarget.style.transform = 'scale(.92)'}
        onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
      >{icon}</div>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--tsm)', textAlign: 'center', lineHeight: 1.3 }}>{label}</div>
    </div>
  )

  return (
    <>
      {/* Header */}
      <div style={{ background: 'var(--gd)', padding: '12px 20px 20px', flexShrink: 0, position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ fontSize: 22, color: '#fff', cursor: 'pointer' }}>☰</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: '#fff', letterSpacing: '-.5px' }}>
            App | <span style={{ color: '#6DC96D' }}>Cívica</span>
          </span>
          <div style={{ width: 22 }} />
        </div>
        <button onClick={() => navigate('rc-monto')} style={{
          position: 'absolute', top: 14, right: 20,
          background: '#fff', borderRadius: 12, padding: '6px 12px',
          fontSize: 10, fontWeight: 800, color: 'var(--gd)', border: 'none',
          cursor: 'pointer', display: 'flex', flexDirection: 'column',
          alignItems: 'center', lineHeight: 1.4,
        }}>
          <span>💳</span><span>Recargar</span><span style={{ fontSize: 9 }}>CívicaPay</span>
        </button>
      </div>

      <Body>
        {/* Saldo */}
        <div style={{ background: 'var(--gd)', padding: '0 20px 22px' }}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,.65)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            Tu saldo
            <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '2px 10px', fontSize: 10, fontWeight: 700, color: '#fff' }}>CívicaPay</span>
          </div>
          <div style={{ fontSize: 36, fontWeight: 900, color: '#fff', letterSpacing: '-1px', marginBottom: 3 }}>{fmt(balance)}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', fontWeight: 500 }}>3001234567@metro.breb.co · Alice</div>
        </div>

        {/* Wave */}
        <div style={{ height: 26, background: 'var(--gd)', borderRadius: '0 0 0 0', position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 26, background: 'var(--bg)', borderRadius: '26px 26px 0 0' }} />
        </div>

        {/* Quick actions */}
        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '16px 8px 4px' }}>
          <QAItem icon="↗️" label={'Pasar\nPlata'} to="pasar-monto" />
          <QAItem icon="💳" label={'Hacer\nPagos'} to="pagos" />
          <QAItem icon="🔄" label={'Recargar\nCívicaPay'} to="rc-monto" />
          <QAItem icon="💸" label={'Sacar\nplata'} to="pasar-monto" />
        </div>

        {/* QR section */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 14px 12px' }}>
          <div style={{ background: '#fff', borderRadius: 'var(--rs)', padding: '10px 6px', width: 78, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, fontSize: 9, fontWeight: 700, color: 'var(--tsm)', boxShadow: 'var(--sh)', textAlign: 'center', lineHeight: 1.3 }}>
            <span style={{ fontSize: 20 }}>🪪</span>Tu tarjeta Cívica
          </div>
          <div onClick={() => navigate('viajar')} style={{
            width: 106, height: 106, borderRadius: '50%', background: '#fff',
            border: '3px solid var(--gd)', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 3,
            boxShadow: 'var(--shm)', cursor: 'pointer', fontSize: 11,
            fontWeight: 800, color: 'var(--gd)',
          }}>
            <span style={{ fontSize: 32 }}>⬛</span>
            <span>Viajar con QR</span>
          </div>
          <div onClick={() => navigate('cobrar-monto')} style={{ background: '#fff', borderRadius: 'var(--rs)', padding: '10px 6px', width: 78, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, fontSize: 9, fontWeight: 700, color: 'var(--tsm)', boxShadow: 'var(--sh)', textAlign: 'center', lineHeight: 1.3, cursor: 'pointer' }}>
            <span style={{ fontSize: 20 }}>📲</span>Recibir pagos con QR
          </div>
        </div>

        {/* Search */}
        <div style={{ margin: '2px 16px 12px', background: '#fff', borderRadius: 'var(--r)', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: 'var(--sh)' }}>
          <span>🗺️</span>
          <p style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500 }}>¿A dónde vas? Planifica tu viaje</p>
        </div>

        {/* Recent */}
        {history.length > 0 && (
          <>
            <div style={{ padding: '4px 20px 8px', fontSize: 13, fontWeight: 800, color: 'var(--text)' }}>Movimientos recientes</div>
            {history.slice(0, 3).map((tx, i) => (
              <div key={i} style={{ background: '#fff', margin: '0 16px 8px', borderRadius: 'var(--rs)', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--sh)' }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: tx.type === 'credit' ? 'var(--gp)' : 'var(--redp)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                  {tx.icon || (tx.type === 'credit' ? '↙️' : '↗️')}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{tx.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>{new Date(tx.ts).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}</div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 900, color: tx.type === 'credit' ? 'var(--gm)' : 'var(--red)' }}>
                  {tx.type === 'credit' ? '+' : '−'}{fmt(tx.amount)}
                </div>
              </div>
            ))}
          </>
        )}

        {history.length === 0 && (
          <>
            <div style={{ padding: '4px 20px 8px', fontSize: 13, fontWeight: 800, color: 'var(--text)' }}>Trayectos guardados</div>
            {[['Estación Poblado → Bello','Línea A · 45 min'],['Estación Itagüí → Centro','Línea B · 30 min']].map(([t,s],i) => (
              <div key={i} onClick={() => navigate('viajar')} style={{ background: '#fff', margin: '0 16px 8px', borderRadius: 'var(--rs)', padding: '13px 15px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--sh)', cursor: 'pointer' }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--gp)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🚇</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{t}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>{s}</div>
                </div>
                <span style={{ fontSize: 18, color: 'var(--mid)' }}>›</span>
              </div>
            ))}
          </>
        )}
        <div style={{ height: 22 }} />
      </Body>

      <BottomNav active="home" />
    </>
  )
}
