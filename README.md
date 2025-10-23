# Sistema de Analíticas

Un sistema integral de analíticas con arquitectura limpia, que consta de tres componentes principales:

1. **analytics-api/** - Backend Express.js para recopilar datos de analíticas
2. **html5-collector/** - Frontend HTML5/ES6 para recolección de datos
3. **angular-dashboard/** - Dashboard Angular 20 para visualización

## Inicio Rápido

### 1. API de Analíticas

```bash
cd analytics-api
npm install
cp env.example .env
# Configurar tu base de datos PostgreSQL en .env
npm start
```

### 2. Recolector HTML5

```bash
cd html5-collector
npm install
npm run dev
```

### 3. Dashboard Angular

```bash
cd angular-dashboard
npm install
ng serve
```

## Configuración de Base de Datos

Ejecutar los scripts de PostgreSQL en orden:

```bash
psql -U postgres -f analytics-api/database/01_create_database.sql
psql -U postgres -d analytics_db -f analytics-api/database/02_create_analytics_events_table.sql
psql -U postgres -d analytics_db -f analytics-api/database/03_create_views_and_functions.sql
psql -U postgres -d analytics_db -f analytics-api/database/04_create_sample_data.sql
```

## Prueba con Docker Compose

Para probar el sistema completo usando Docker Compose:

### 1. Preparar el Entorno

Ubicarse en el directorio principal del proyecto:

```bash
cd /ruta/al/proyecto/sysman-app
```

### 2. Construir las Imágenes

Construir todas las imágenes sin cache:

```bash
docker compose build --no-cache
```

### 3. Ejecutar el Sistema

Levantar todos los servicios en modo detached:

```bash
docker compose up -d
```

### 4. Acceder a los Servicios

Una vez que todos los contenedores estén ejecutándose, podrás acceder a:

- **API de Analíticas**: http://localhost:8080
- **Dashboard Angular**: http://localhost:4200  
- **Recolector HTML5**: http://localhost:3000

### 5. Verificar el Estado

Para verificar que todos los servicios estén funcionando:

```bash
docker compose ps
```

### 6. Detener el Sistema

Para detener todos los servicios:

```bash
docker compose down
```

### 7. Limpiar Recursos (Opcional)

Para eliminar volúmenes y redes creadas:

```bash
docker compose down -v
```

## Arquitectura

- **Arquitectura Limpia** - Separación de responsabilidades con capas de dominio, aplicación e infraestructura
- **Principios SOLID** - Responsabilidad única, abierto/cerrado, sustitución de Liskov, segregación de interfaces, inversión de dependencias
- **Tecnologías Modernas** - Express.js, Angular 20, PostgreSQL, Bootstrap 5
- **Soporte de Tema Oscuro** - Tematización consistente en todos los componentes
- **Diseño Responsivo** - Enfoque mobile-first con Bootstrap

## Características

- Recolección de datos de analíticas en tiempo real
- Visualización geográfica con mapas
- Gráficos y gráficas interactivas
- Analíticas de dispositivos, SO y navegadores
- Seguimiento de métricas de rendimiento
- Soporte de tema oscuro/claro
- Código limpio y mantenible
