// Funcionalidad de ordenamiento y filtros para la tabla de plataformas digitales

class TablaInteractiva {
    constructor() {
        this.currentSort = { column: '', direction: 'asc' };
        this.initializeEventListeners();
        this.initializeFilters();
    }

    initializeEventListeners() {
        // Event listeners para ordenamiento
        document.querySelectorAll('.sortable').forEach(header => {
            header.addEventListener('click', (e) => {
                const column = header.dataset.column;
                this.handleSort(column);
            });
        });

        // Event listeners para filtros
        document.getElementById('filtro_nombre').addEventListener('input', 
            this.debounce(() => this.applyFilters(), 300)
        );
        
        document.getElementById('filtro_pais').addEventListener('change', 
            () => this.applyFilters()
        );

        // Botón limpiar filtros
        document.getElementById('limpiar_filtros').addEventListener('click', 
            () => this.clearFilters()
        );

        // Botón exportar
        document.getElementById('exportar_datos').addEventListener('click', 
            () => this.exportToCSV()
        );

        // Efectos visuales para filas
        this.addRowHoverEffects();
    }

    initializeFilters() {
        // Obtener parámetros de la URL
        const urlParams = new URLSearchParams(window.location.search);
        const filtroNombre = urlParams.get('filtro_nombre') || '';
        const filtroPais = urlParams.get('filtro_pais') || '';
        const ordenarPor = urlParams.get('ordenar_por') || '';
        const direccion = urlParams.get('direccion') || 'asc';

        // Aplicar valores a los campos
        if (filtroNombre) {
            document.getElementById('filtro_nombre').value = filtroNombre;
        }
        if (filtroPais) {
            document.getElementById('filtro_pais').value = filtroPais;
        }

        // Guardar estado de ordenamiento
        this.currentSort = { column: ordenarPor, direction: direccion };
    }

    handleSort(column) {
        // Determinar dirección del ordenamiento
        let direction = 'asc';
        if (this.currentSort.column === column && this.currentSort.direction === 'asc') {
            direction = 'desc';
        }

        this.currentSort = { column, direction };
        this.applyFilters();
    }

    applyFilters() {
        const filtroNombre = document.getElementById('filtro_nombre').value;
        const filtroPais = document.getElementById('filtro_pais').value;
        
        // Construir URL con parámetros
        const params = new URLSearchParams();
        
        if (filtroNombre) params.append('filtro_nombre', filtroNombre);
        if (filtroPais) params.append('filtro_pais', filtroPais);
        if (this.currentSort.column) params.append('ordenar_por', this.currentSort.column);
        if (this.currentSort.direction) params.append('direccion', this.currentSort.direction);

        // Navegar a la nueva URL
        const newUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
        window.location.href = newUrl;
    }

    clearFilters() {
        document.getElementById('filtro_nombre').value = '';
        document.getElementById('filtro_pais').value = '';
        this.currentSort = { column: '', direction: 'asc' };
        
        // Limpiar URL
        window.location.href = window.location.pathname;
    }

    exportToCSV() {
        // Obtener datos actuales de la tabla
        const table = document.getElementById('tabla_plataformas');
        const rows = Array.from(table.querySelectorAll('tbody tr'));
        
        // Crear contenido CSV
        const csvContent = [
            ['Nombre', 'Usuarios', 'Año de Fundación', 'País'], // Headers
            ...rows.map(row => {
                const cells = Array.from(row.querySelectorAll('td'));
                return cells.map(cell => {
                    // Limpiar texto de iconos y obtener solo el texto
                    const text = cell.textContent.trim();
                    // Escapar comillas para CSV
                    return `"${text.replace(/"/g, '""')}"`;
                });
            })
        ].map(row => row.join(',')).join('\n');

        // Crear y descargar archivo
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', 'plataformas_digitales.csv');
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    addRowHoverEffects() {
        const rows = document.querySelectorAll('#tabla_plataformas tbody tr');
        
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.01)';
                this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
            });
            
            row.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = 'none';
            });
        });
    }

    // Función debounce para optimizar búsqueda
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Funcionalidades adicionales
class EfectosVisuales {
    constructor() {
        this.addLoadingEffect();
        this.addSmoothScrolling();
        this.addTooltips();
    }

    addLoadingEffect() {
        // Mostrar efecto de carga al cambiar filtros
        const originalApplyFilters = TablaInteractiva.prototype.applyFilters;
        TablaInteractiva.prototype.applyFilters = function() {
            this.showLoading();
            setTimeout(() => {
                originalApplyFilters.call(this);
            }, 100);
        };
    }

    addSmoothScrolling() {
        // Scroll suave al hacer clic en elementos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    }

    addTooltips() {
        // Agregar tooltips informativos
        const tooltips = [
            { selector: '.sortable', text: 'Haz clic para ordenar' },
            { selector: '#filtro_nombre', text: 'Busca por nombre de plataforma' },
            { selector: '#filtro_pais', text: 'Filtra por país de origen' }
        ];

        tooltips.forEach(({ selector, text }) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                element.setAttribute('title', text);
            });
        });
    }

    showLoading() {
        // Crear overlay de carga
        const overlay = document.createElement('div');
        overlay.id = 'loading-overlay';
        overlay.innerHTML = `
            <div class="loading-spinner">
                <i class="fas fa-spinner fa-spin"></i>
                <p>Cargando datos...</p>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Remover después de un tiempo
        setTimeout(() => {
            if (document.getElementById('loading-overlay')) {
                document.body.removeChild(overlay);
            }
        }, 1000);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    new TablaInteractiva();
    new EfectosVisuales();
    
    // Animación de entrada para las filas de la tabla
    const rows = document.querySelectorAll('#tabla_plataformas tbody tr');
    rows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            row.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            row.style.opacity = '1';
            row.style.transform = 'translateY(0)';
        }, index * 50);
    });
});

// Funcionalidad de búsqueda en tiempo real (alternativa con AJAX)
class BusquedaEnTiempoReal {
    constructor() {
        this.lastSearch = '';
        this.searchTimeout = null;
    }

    async searchRealTime(query) {
        try {
            const response = await fetch(`/api/datos?filtro_nombre=${encodeURIComponent(query)}`);
            const data = await response.json();
            this.updateTable(data);
        } catch (error) {
            console.error('Error en búsqueda:', error);
        }
    }

    updateTable(data) {
        const tbody = document.querySelector('#tabla_plataformas tbody');
        const counter = document.getElementById('contador_resultados');
        
        // Actualizar contador
        counter.textContent = `${data.length} plataformas encontradas`;
        
        // Limpiar tabla
        tbody.innerHTML = '';
        
        // Agregar nuevas filas
        data.forEach((plataforma, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="nombre-plataforma">
                    <div class="platform-info">
                        <span class="platform-name">${plataforma.nombre}</span>
                    </div>
                </td>
                <td class="usuarios">
                    <span class="user-count">${plataforma.usuarios}</span>
                </td>
                <td class="fundado">
                    <span class="year">${plataforma.fundado}</span>
                </td>
                <td class="pais">
                    <span class="country">
                        <i class="fas fa-globe"></i> ${plataforma.pais}
                    </span>
                </td>
            `;
            
            // Animación de entrada
            row.style.opacity = '0';
            row.style.transform = 'translateY(20px)';
            tbody.appendChild(row);
            
            setTimeout(() => {
                row.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }
}
