# Desafío Técnico: Abaqus (React)

App web con dos pantallas:

- Portafolio: valor total, performance YTD, saldo de efectivo y lista de posiciones.
- Búsqueda de activos: buscar por nombre/símbolo y ver info básica.

## Requisitos previos

- Node.js 18+ y npm.
- Token de acceso para la API de Abaqus.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abre el navegador en la URL que Vite muestra. Ingresa tu token cuando la app lo pida; se guarda en `localStorage` y se envía en `Authorization: Bearer <token>`.

## Endpoints usados

- GET `/portfolios/value/?currency=USD`
- GET `/portfolios/performance/ytd/?currency=USD`
- GET `/accounts/cash-balance/`
- GET `/portfolios/returns/ytd/?currency=USD` (disponible en servicios)
- GET `/portfolios/positions/?currency=USD`
- GET `/assets/search/?query={texto}`
- GET `/assets/{ticker}/market-data/?currency=USD`

## Estructura relevante

- Cliente API: [src/api/apiClient.js](src/api/apiClient.js)
- Servicios Portafolio: [src/services/portfolioService.js](src/services/portfolioService.js)
- Servicios Activos: [src/services/assetsService.js](src/services/assetsService.js)
- Pantalla Portafolio: [src/pages/Portfolio.jsx](src/pages/Portfolio.jsx)
- Pantalla Búsqueda: [src/pages/Search.jsx](src/pages/Search.jsx)

## Manejo de errores

Se normalizan errores de red/autenticación en los servicios; la UI muestra mensajes simples en caso de token inválido o falta de conexión.
