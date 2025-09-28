# 📊 Tabla de Datos Interactiva con Flask

Una aplicación web moderna construida con Flask que muestra una tabla dinámica de plataformas digitales con funcionalidades avanzadas de filtrado, ordenamiento y exportación de datos.

## 🚀 Características

### ✨ Funcionalidades Principales
- **Tabla Dinámica**: Visualización elegante de datos de plataformas digitales
- **Ordenamiento Inteligente**: Ordena por cualquier columna (nombre, usuarios, año, país)
- **Filtros Avanzados**: Búsqueda por nombre y filtro por país
- **Exportación de Datos**: Descarga los datos filtrados en formato CSV
- **Interfaz Responsiva**: Optimizada para dispositivos móviles y escritorio
- **Animaciones Suaves**: Efectos visuales modernos y transiciones

### 🎨 Diseño Moderno
- **Gradientes Atractivos**: Colores modernos y profesionales
- **Iconos Font Awesome**: Interfaz visual rica
- **Estadísticas en Tiempo Real**: Panel con métricas importantes
- **Modo Oscuro**: Soporte automático para preferencias del sistema
- **Efectos Hover**: Interactividad visual mejorada

## 📁 Estructura del Proyecto

```
tabla_datos_app/
├── app.py                 # Aplicación Flask principal
├── templates/
│   └── tabla.html        # Plantilla HTML con Jinja2
├── static/
│   ├── style.css         # Estilos CSS modernos
│   └── script.js         # JavaScript para interactividad
└── README.md             # Documentación
```

## 🛠️ Instalación y Uso

### Requisitos
- Python 3.7+
- Flask
- Navegador web moderno

### Instalación
1. **Clona o descarga el proyecto**
2. **Navega al directorio del proyecto**
   ```bash
   cd tabla_datos_app
   ```

3. **Activa el entorno virtual** (si tienes uno)
   ```bash
   # Windows
   venvtodo\Scripts\activate
   
   # Linux/Mac
   source venvtodo/bin/activate
   ```

4. **Instala las dependencias** (si es necesario)
   ```bash
   pip install flask
   ```

5. **Ejecuta la aplicación**
   ```bash
   python app.py
   ```

6. **Abre tu navegador** y visita:
   ```
   http://127.0.0.1:5000
   ```

## 🎯 Funcionalidades Detalladas

### 📊 Ordenamiento por Columnas
- **Haz clic** en cualquier encabezado de columna para ordenar
- **Primer clic**: Ordenamiento ascendente
- **Segundo clic**: Ordenamiento descendente
- **Indicadores visuales**: Iconos que muestran la dirección del ordenamiento

### 🔍 Filtros de Búsqueda
- **Búsqueda por Nombre**: Escribe cualquier parte del nombre de la plataforma
- **Filtro por País**: Selecciona un país específico del menú desplegable
- **Búsqueda en Tiempo Real**: Los resultados se actualizan automáticamente
- **Combinación de Filtros**: Puedes usar ambos filtros simultáneamente

### 📈 Panel de Estadísticas
- **Total de Plataformas**: Contador dinámico de resultados
- **Países Representados**: Número único de países
- **Plataforma Más Antigua**: Año de la plataforma más antigua

### 💾 Exportación de Datos
- **Botón Exportar CSV**: Descarga los datos filtrados actuales
- **Formato Compatible**: Archivo CSV que se abre en Excel/Google Sheets
- **Datos Filtrados**: Solo exporta los resultados visibles

## 🔧 Personalización

### Agregar Nuevas Plataformas
Edita el array `datos` en `app.py`:

```python
datos = [
    {"nombre": "Tu Plataforma", "usuarios": "100M", "fundado": "2023", "pais": "Tu País"},
    # ... más plataformas
]
```

### Modificar Estilos
- **Colores**: Cambia las variables CSS en `:root` dentro de `style.css`
- **Fuentes**: Modifica `--font-family` para cambiar la tipografía
- **Espaciado**: Ajusta `--border-radius` y otros valores de espaciado

### Agregar Nuevas Funcionalidades
- **Nuevos Filtros**: Extiende la función `aplicar_filtros_y_ordenamiento()`
- **Columnas Adicionales**: Agrega nuevas propiedades al diccionario de datos
- **Validaciones**: Implementa validaciones en el frontend con JavaScript

## 🌐 Rutas de la Aplicación

| Ruta | Descripción | Parámetros |
|------|-------------|------------|
| `/` | Página principal con tabla | - |
| `/tabla` | Tabla con filtros aplicados | `filtro_nombre`, `filtro_pais`, `ordenar_por`, `direccion` |
| `/api/datos` | API JSON de datos filtrados | `filtro_nombre`, `filtro_pais`, `ordenar_por`, `direccion` |

## 📱 Responsive Design

La aplicación está optimizada para:
- **Escritorio**: Experiencia completa con todas las funcionalidades
- **Tablet**: Layout adaptado con filtros apilados
- **Móvil**: Interfaz simplificada y navegación táctil

## 🎨 Temas y Personalización

### Modo Oscuro Automático
La aplicación detecta automáticamente las preferencias del sistema y aplica el modo oscuro cuando corresponde.

### Variables CSS Principales
```css
:root {
    --primary-color: #007BFF;    /* Color principal */
    --secondary-color: #6C757D;  /* Color secundario */
    --success-color: #28A745;    /* Color de éxito */
    --border-radius: 8px;        /* Radio de bordes */
    --transition: all 0.3s ease; /* Transiciones */
}
```

## 🚀 Próximas Mejoras

### Funcionalidades Sugeridas
- [ ] **Paginación**: Para manejar grandes cantidades de datos
- [ ] **Búsqueda Avanzada**: Filtros por rango de años o usuarios
- [ ] **Gráficos**: Visualización de datos con Chart.js
- [ ] **Autenticación**: Sistema de usuarios y permisos
- [ ] **Base de Datos**: Integración con SQLAlchemy
- [ ] **API REST**: Endpoints para integración externa
- [ ] **Cache**: Implementación de Redis para mejor rendimiento

### Optimizaciones Técnicas
- [ ] **Lazy Loading**: Carga progresiva de datos
- [ ] **Service Worker**: Funcionalidad offline
- [ ] **PWA**: Convertir en Progressive Web App
- [ ] **Testing**: Suite de pruebas automatizadas

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Algunas áreas donde puedes ayudar:

1. **Reportar Bugs**: Encuentra y reporta problemas
2. **Nuevas Funcionalidades**: Propón y desarrolla nuevas características
3. **Mejoras de UI/UX**: Optimiza la experiencia del usuario
4. **Documentación**: Mejora la documentación y ejemplos
5. **Testing**: Ayuda con pruebas y calidad del código

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo libremente para proyectos personales o comerciales.

## 📞 Soporte

Si tienes preguntas o necesitas ayuda:

1. **Revisa la documentación** en este README
2. **Busca en los issues** existentes
3. **Crea un nuevo issue** con detalles del problema
4. **Incluye información** sobre tu entorno (Python, OS, navegador)

---

**¡Disfruta explorando las plataformas digitales! 🎉**
