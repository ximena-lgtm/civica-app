import { useApp } from '../context.jsx'
import { SubHeader, Body, Pad, Card, Btn } from '../components/UI.jsx'

export function OtherScreen() {
  const { navigate } = useApp()
  return (
    <>
      <SubHeader title="Próximamente" back="home" />
      <Body>
        <Pad>
          <Card style={{ textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏗️</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', marginBottom: 8 }}>Disponible próximamente</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>Este método estará disponible en la versión de producción.</div>
          </Card>
          <Btn variant="outline" onClick={() => navigate('home')}>Volver al inicio</Btn>
        </Pad>
      </Body>
    </>
  )
}

export function PagosScreen() {
  const { navigate } = useApp()
  const items = [
    { icon: '☕', bg: 'var(--ambp)', name: 'Coffee Shop', sub: 'Estación Poblado', to: 'cobrar-monto' },
    { icon: '🏪', bg: 'var(--gp)',   name: 'Tienda Itagüí', sub: 'Estación Itagüí', to: 'other' },
    { icon: '🥤', bg: 'var(--blup)', name: 'Kiosko Central', sub: 'Estación Bello', to: 'other' },
  ]
  return (
    <>
      <SubHeader title="Hacer pagos" back="home" />
      <Body>
        <Pad>
          {items.map((it, i) => (
            <div key={i} onClick={() => navigate(it.to)} style={{
              background: '#fff', borderRadius: 'var(--rs)', padding: '13px 15px',
              display: 'flex', alignItems: 'center', gap: 12,
              boxShadow: 'var(--sh)', cursor: 'pointer', marginBottom: 8,
            }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: it.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{it.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{it.name}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>{it.sub}</div>
              </div>
              <span style={{ fontSize: 18, color: 'var(--mid)' }}>›</span>
            </div>
          ))}
        </Pad>
      </Body>
    </>
  )
}
