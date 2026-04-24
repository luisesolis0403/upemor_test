# UPEMOR - Universidad de Prueba

Un sitio web moderno y responsivo para una institución educativa ficticia, desarrollado con **React 19** y **Tailwind CSS 4**.

## Descripción del Proyecto

UPEMOR es una aplicación web de una página única (SPA) que presenta una universidad ficticia con un diseño corporativo elegante. El sitio incluye información sobre programas académicos, vida estudiantil, proceso de admisiones y opciones de contacto.

## Características Principales

- **5 Páginas Navegables:**
  - **Inicio (Home):** Landing page con hero section, estadísticas y llamadas a la acción
  - **Programas Académicos:** Catálogo de programas de grado y posgrado
  - **Vida Estudiantil:** Actividades, clubes y servicios para estudiantes
  - **Admisiones:** Información sobre proceso de solicitud y requisitos
  - **Contacto:** Formulario de contacto y información de departamentos

- **Diseño Responsivo:** Adaptado para dispositivos móviles, tablets y desktops
- **Navegación Intuitiva:** Header sticky con menú responsive y footer completo
- **Paleta Corporativa:** Azul marino y dorado para transmitir profesionalismo y excelencia
- **Componentes Reutilizables:** Construcción modular con componentes de shadcn/ui
- **Imágenes de Alta Calidad:** Fotografías profesionales para secciones principales

## Stack Tecnológico

- **Frontend Framework:** React 19
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **Routing:** Wouter (cliente)
- **Build Tool:** Vite
- **Lenguaje:** TypeScript
- **Iconos:** Lucide React

## Instalación y Configuración

### Requisitos Previos
- Node.js 18+ 
- npm o pnpm

### Pasos de Instalación

1. **Clonar el repositorio:**
```bash
gh repo clone luisesolis0403/upemor_test
cd upemor_test
```

2. **Instalar dependencias:**
```bash
pnpm install
```

3. **Iniciar el servidor de desarrollo:**
```bash
pnpm run dev
```

El sitio estará disponible en `http://localhost:3000`

## Estructura del Proyecto

```
upemor_test/
├── client/
│   ├── public/              # Archivos estáticos (favicon, manifest)
│   ├── src/
│   │   ├── components/      # Componentes reutilizables
│   │   │   ├── Header.tsx   # Navegación principal
│   │   │   ├── Footer.tsx   # Pie de página
│   │   │   └── ...
│   │   ├── pages/           # Páginas principales
│   │   │   ├── Home.tsx
│   │   │   ├── Academics.tsx
│   │   │   ├── StudentLife.tsx
│   │   │   ├── Admissions.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── NotFound.tsx
│   │   ├── contexts/        # Contextos de React
│   │   ├── lib/             # Utilidades y helpers
│   │   ├── App.tsx          # Componente principal con rutas
│   │   ├── main.tsx         # Punto de entrada
│   │   └── index.css        # Estilos globales y tema
│   └── index.html           # HTML principal
├── server/                  # Código del servidor (placeholder)
├── package.json
└── README.md
```

## Paleta de Colores

| Color | Código | Uso |
|-------|--------|-----|
| Azul Marino | `#1e3a5f` | Color primario, autoridad académica |
| Dorado | `#d4af37` | Acentos, botones, elementos destacados |
| Blanco | `#ffffff` | Fondo principal, texto en elementos oscuros |
| Gris Claro | `#f8f9fa` | Fondos secundarios, tarjetas |

## Tipografía

- **Títulos:** Poppins (Bold, SemiBold, ExtraBold)
- **Body:** Poppins (Regular, Medium)
- **Destacados:** Playfair Display (SemiBold, Bold)

## Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
pnpm run dev

# Compilar para producción
pnpm run build

# Previsualizar build de producción
pnpm run preview

# Verificar tipos de TypeScript
pnpm run check

# Formatear código
pnpm run format
```

## Características de Diseño

### Componentes Principales

- **Header:** Navegación sticky con logo, menú responsive y botón CTA
- **Footer:** Información de contacto, enlaces rápidos y redes sociales
- **Hero Sections:** Imágenes de fondo con overlay y contenido superpuesto
- **Cards:** Componentes de tarjeta para programas y servicios
- **Forms:** Formulario de contacto con validación básica
- **Badges:** Etiquetas para categorías y estados

### Interacciones

- Transiciones suaves de 200-300ms
- Hover effects en botones y enlaces
- Animaciones de entrada para elementos
- Menú mobile responsive

## Próximas Mejoras

- [ ] Conectar formulario de contacto a servicio de email
- [ ] Agregar galería de imágenes del campus
- [ ] Implementar blog para noticias universitarias
- [ ] Agregar búsqueda de programas académicos
- [ ] Integrar calendario de eventos
- [ ] Agregar testimonios de estudiantes
- [ ] Implementar sistema de chat para consultas

## Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo LICENSE para más detalles.

## Contacto

Para preguntas o sugerencias sobre el proyecto:

- **Email:** info@upemor.edu
- **GitHub:** [luisesolis0403](https://github.com/luisesolis0403)
- **Repositorio:** [upemor_test](https://github.com/luisesolis0403/upemor_test)

## Autor

Desarrollado por **Manus AI** como demostración de un sitio web universitario moderno con React.

---

**Última actualización:** Abril 2026
