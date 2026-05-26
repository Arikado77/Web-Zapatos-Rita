# 👠 Tiendas.com/zapatos-fiesta-baratos

**UI-81N — Sitio Web con Validación SEO: FrontEnd & BackEnd**

| Dato | Detalle |
|------|---------|
| **Alumno** | Carlos Eduardo Arikado Márquez |
| **Docente** | Blanca Chavarría |
| **Materia** | Desarrollo Web Profesional |
| **URL semántica** | `Tiendas.com/zapatos-fiesta-baratos` |

---

## 📁 Estructura del proyecto

```
zapatos-fiesta-baratos/
│
├── index.html          ← Página principal (SEO On-Page completo)
├── css/
│   └── styles.css      ← Estilos (variables CSS, responsive, animaciones)
├── js/
│   └── validacion.js   ← Validación FrontEnd + simulación BackEnd
├── img/
│   ├── foto-tienda-zapatos.png          ← Nombre con palabras clave ✅
│   ├── zapatos-tacon-comodo-fiesta.jpg  ← Nombre con palabras clave ✅
│   └── calzado-elegante-economico.webp  ← Nombre con palabras clave ✅
└── README.md
```

---

## ✅ Elementos SEO On-Page implementados

| Elemento | Implementación |
|----------|---------------|
| **URL semántica** | `/zapatos-fiesta-baratos` |
| **`<title>`** | Zapatos de Fiesta Baratos \| Tiendas Online de Calzado Elegante |
| **`<meta description>`** | 155 caracteres con palabras clave y CTA |
| **`<h1>`** | Título único con combinación de palabras clave |
| **`<h2>` × 3** | Los tres títulos secundarios del enunciado |
| **Contenido** | 800+ palabras con variantes semánticas |
| **Imágenes** | Nombres de archivo y atributo `alt` con palabras clave |
| **Variantes** | calzado festivo, zapatos de salón, sandalias de gala... |

---

## 🔐 Validación FrontEnd

Implementada en `js/validacion.js`:

- HTML5: `required`, `minlength`, `maxlength`, `pattern`, `type`
- JavaScript: validación en tiempo real (`input`, `blur`)
- Feedback visual: clases `valid`/`invalid`, mensajes de error
- Formulario de búsqueda y formulario de contacto

## 🖥️ Validación BackEnd (simulada)

También en `validacion.js` (función `simulateBackend*`):

- Re-validación de longitudes y formatos
- Sanitización con `textContent` (equivalente a `htmlspecialchars`)
- Regex de caracteres permitidos
- Respuesta JSON simulada con latencia de red

> En producción, las funciones `simulateBackend*` se reemplazarían  
> por llamadas `fetch()` a un endpoint PHP/Node.js real.

---

## 🚀 Cómo usar

1. Clona el repositorio
2. Abre `index.html` en tu navegador (no requiere servidor)
3. Para ver la validación BackEnd, revisa la consola del navegador (F12)

```bash
git clone https://github.com/tu-usuario/zapatos-fiesta-baratos.git
cd zapatos-fiesta-baratos
# Abre index.html en tu navegador
```

---

## 📚 Palabras clave utilizadas

**Principal:** zapatos de fiesta baratos  
**Variantes:** calzado festivo económico · tiendas de zapatos baratos ·
zapatos de tacón cómodos · calzado elegante · sandalias de gala ·
zapatos de salón · calzado de ocasión especial · zapatos de noche

---

*Proyecto académico — Desarrollo Web Profesional 2026*
