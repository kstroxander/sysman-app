# Dashboard de Analíticas Angular

Un dashboard moderno de Angular 20 para visualizar datos de analíticas de sitios web con gráficos interactivos y mapas.

## Inicio Rápido

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar servidor de desarrollo:
```bash
ng serve
```

3. Construir para producción:
```bash
ng build
```

## Características

- **Angular 20** con componentes independientes
- **Gráficos interactivos** con Chart.js y ng2-charts
- **Visualización geográfica** con mapas Leaflet
- **Tarjetas de métricas** con animaciones y gradientes
- **Actualizaciones de datos en tiempo real** con auto-actualización cada 30 segundos
- **Diseño responsivo** con Bootstrap 5
- **Soporte de tema oscuro/claro** con persistencia
- **Arquitectura limpia** con servicios y componentes modulares
- **Interfaz completamente en español**

## Funcionalidades del Dashboard

### Métricas Principales
- **Visitas Totales** - Número total de visitas al sitio
- **Tiempo de Carga Promedio** - Rendimiento del sitio en milisegundos
- **Tasa de Rebote** - Porcentaje de visitas que abandonan rápidamente
- **Sesiones Únicas** - Ubicaciones geográficas únicas

### Visualizaciones
- **Mapa Interactivo** - Distribución geográfica de visitas con marcadores dinámicos
- **Gráfico de Dispositivos** - Distribución por tipo de dispositivo (escritorio, móvil, tablet)
- **Gráfico de Sistemas Operativos** - Análisis por SO (Windows, macOS, Linux, etc.)
- **Gráfico de Navegadores** - Distribución por navegador (Chrome, Firefox, Safari, etc.)
- **Páginas Más Visitadas** - Ranking de páginas populares

### Características Técnicas
- **Auto-actualización** cada 30 segundos
- **Estados de carga** con spinners animados
- **Manejo de errores** con mensajes informativos
- **Tema oscuro/claro** con transiciones suaves
- **Diseño responsivo** para todos los dispositivos

## Desarrollo

- `ng serve` - Iniciar servidor de desarrollo
- `ng build` - Construir para producción
- `ng test` - Ejecutar pruebas unitarias
- `ng e2e` - Ejecutar pruebas end-to-end

## Arquitectura

- **Servicios** - Gestión de datos de analíticas con HttpClient
- **Componentes Modulares** - Tarjetas de métricas, mapas, gráficos
- **Entorno** - Configuración de API y variables de entorno
- **Separación limpia** - Capas de dominio, aplicación y presentación
- **TypeScript** - Tipado fuerte con interfaces definidas