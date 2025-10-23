# API de Analíticas

Una API de Express.js con arquitectura limpia para recopilar y analizar datos de analíticas de sitios web.

## Inicio Rápido

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp env.example .env
```

3. Configurar base de datos PostgreSQL:
```bash
# Ejecutar scripts de base de datos en orden
psql -U postgres -f database/01_create_database.sql
psql -U postgres -d analytics_db -f database/02_create_analytics_events_table.sql
psql -U postgres -d analytics_db -f database/03_create_views_and_functions.sql
psql -U postgres -d analytics_db -f database/04_create_sample_data.sql
```

4. Iniciar la API:
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## Endpoints de la API

- `GET /` - Información de la API
- `GET /api/analytics/health` - Verificación de salud
- `POST /api/analytics/events` - Crear evento de analíticas
- `GET /api/analytics/metrics` - Obtener métricas de analíticas

## Variables de Entorno

- `NODE_ENV` - Entorno (development/production)
- `PORT` - Puerto del servidor (por defecto: 3000)
- `DB_HOST` - Host de la base de datos
- `DB_PORT` - Puerto de la base de datos
- `DB_NAME` - Nombre de la base de datos
- `DB_USER` - Usuario de la base de datos
- `DB_PASSWORD` - Contraseña de la base de datos
