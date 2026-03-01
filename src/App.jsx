import { AppProvider, useApp } from './context.jsx'
import { Phone } from './components/UI.jsx'

import HomeScreen from './screens/HomeScreen.jsx'
import { RcMontoScreen, RcBrebScreen, RcOkScreen } from './screens/RechargeScreens.jsx'
import { ViajarScreen } from './screens/ViajarScreen.jsx'
import { PasarMontoScreen, PasarLlaveScreen, PasarOkScreen } from './screens/PasarScreens.jsx'
import { CobrarMontoScreen, CobrarQrScreen, CobrarOkScreen } from './screens/CobrarScreens.jsx'
import { OtherScreen, PagosScreen } from './screens/OtherScreens.jsx'

// Simple hash-based router — no dependencies needed
function getRoute() {
  const hash = window.location.hash.replace('#', '').split('?')[0] || 'home'
  return hash
}

function Router() {
  const { screen } = useApp()

  // sync screen → hash (one-way for QR params)
  const SCREENS = {
    'home':         <HomeScreen />,
    'rc-monto':     <RcMontoScreen />,
    'rc-breb':      <RcBrebScreen />,
    'rc-ok':        <RcOkScreen />,
    'viajar':       <ViajarScreen />,
    'pasar-monto':  <PasarMontoScreen />,
    'pasar-llave':  <PasarLlaveScreen />,
    'pasar-ok':     <PasarOkScreen />,
    'cobrar-monto': <CobrarMontoScreen />,
    'cobrar-qr':    <CobrarQrScreen />,
    'cobrar-ok':    <CobrarOkScreen />,
    'pagos':        <PagosScreen />,
    'other':        <OtherScreen />,
    's-viajar':     <ViajarScreen />,
  }

  return SCREENS[screen] || SCREENS['home']
}

export default function App() {
  return (
    <AppProvider>
      <Phone>
        <Router />
      </Phone>
    </AppProvider>
  )
}
