# App Cívica

App del Metro de Medellín con integración Bre-B, construida en React + Vite con QR reales.

## Requisitos

- Node.js 18+

## Instalación y arranque

```bash
cd civica-app
npm install
npm run dev
```

Abre **http://localhost:5173** en tu navegador.

## Flujos implementados

| # | Flujo | Pantallas |
|---|-------|-----------|
| 1 | Recargar CívicaPay vía Bre-B | Monto → Método → QR real + llave alfanumérica → Comprobante |
| 2 | Viajar con QR | QR verde real del torniquete → débito $3.500 |
| 3 | Pasar plata vía Bre-B | Monto → Llave Bre-B → Confirmación → Comprobante |
| 4 | Recibir pagos con QR | Monto venta → QR real con countdown 5min → Comprobante Bancolombia |

## Stack

- **React 18** + Vite
- **qrcode.react** — QR reales (nivel de corrección H)
- **date-fns** — formateo de fechas
- Sin router externo — estado en Context API

## QR reales

Los QR generados contienen URIs de pago válidas en formato Bre-B:

**Recarga:**
```
breb://pay?key=CIVICA-50K-A7F3D0&amount=50000&currency=COP&concept=Recarga+Civica
```

**QR de cobro:**
```
breb://merchant-pay?qr=abc123@metro.breb.co&amount=50000&currency=COP&merchant=Coffee+Shop+Metro&single_use=true
```

**Viaje:**
```
civica://transit?station=poblado&ts=...&wallet=alice-001
```
