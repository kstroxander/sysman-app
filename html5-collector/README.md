# Recolector de Datos de Analíticas HTML5

Una aplicación moderna HTML5/ES6 para recopilar datos de analíticas de sitios web con manipulación DOM jQuery, Bootstrap y soporte para variables de entorno.

## Inicio Rápido

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp env.example .env
# Editar archivo .env con tu configuración
```

3. Iniciar servidor de desarrollo:
```bash
npm run dev
```

4. Construir para producción:
```bash
npm run build
```

## Características

- **ES6 moderno** con transpilación Babel
- **Manipulación DOM jQuery** para compatibilidad entre navegadores
- **Variables de entorno en tiempo de construcción** con soporte webpack
- **Bootstrap 5** con estilos personalizados y fuente Nunito
- **Alternancia de tema oscuro/claro** con persistencia
- **Integración API de geolocalización** con manejo de errores
- **Detección de dispositivos** y análisis de user agent
- **Validación de formularios** y recolección de datos
- **Estados de carga** y notificaciones
- **Funcionalidad de auto-actualización**
- **Diseño responsivo** para todos los dispositivos
- **Arquitectura limpia** con componentes modulares

## Configuración

**Importante:** Las variables de entorno se procesan en **tiempo de construcción**, no en tiempo de ejecución. Se reemplazan con sus valores durante el proceso de construcción de webpack.

Crear un archivo `.env` en la raíz del proyecto:

```env
# Configuración de API
API_URL=http://localhost:3000/api/analytics
API_TIMEOUT=10000

# Configuración de la Aplicación
APP_TITLE=Recolector de Datos de Analíticas
APP_DEBUG=true

# Banderas de Funcionalidad
ENABLE_GEOLOCATION=true
ENABLE_DEVICE_DETECTION=true
ENABLE_AUTO_REFRESH=true
AUTO_REFRESH_INTERVAL=30000

# Configuración de UI
DEFAULT_THEME=light
SHOW_DEBUG_INFO=false
```

**Nota:** Después de cambiar las variables de entorno, necesitas reconstruir el proyecto para que los cambios surtan efecto.

## Arquitectura

- **Servicio de Configuración** - Gestión centralizada de configuración
- **Utilidades DOM** - Utilidades de manipulación DOM basadas en jQuery
- **Recolector de Analíticas** - Clase principal de la aplicación
- **Compatibilidad entre navegadores** - jQuery asegura comportamiento consistente

## Desarrollo

- `npm run dev` - Iniciar servidor de desarrollo con recarga en caliente
- `npm run build` - Construir para producción
- `npm run watch` - Modo de observación para desarrollo
