#!/usr/bin/env python3
"""
Script para generar documento de UX/UI Design de NARR OS
Profesional, detallado, inspirado en Apple, Notion y Linear
"""

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

def shade_cell(cell, color):
    """Sombrear una celda"""
    shading_elm = OxmlElement('w:shd')
    shading_elm.set(qn('w:fill'), color)
    cell._element.get_or_add_tcPr().append(shading_elm)

# Crear documento
doc = Document()

# ===== PORTADA =====
for _ in range(4):
    doc.add_paragraph()

title = doc.add_heading('NARR OS', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
title.runs[0].font.size = Pt(54)
title.runs[0].font.bold = True
title.runs[0].font.color.rgb = RGBColor(14, 165, 233)

subtitle = doc.add_paragraph('User Experience & User Interface Design')
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
subtitle.runs[0].font.size = Pt(24)
subtitle.runs[0].font.color.rgb = RGBColor(107, 114, 128)

doc.add_paragraph()

design_type = doc.add_paragraph('Design System & Information Architecture')
design_type.alignment = WD_ALIGN_PARAGRAPH.CENTER
design_type.runs[0].font.size = Pt(16)
design_type.runs[0].font.bold = True

version = doc.add_paragraph('Version 1.0')
version.alignment = WD_ALIGN_PARAGRAPH.CENTER
version.runs[0].font.size = Pt(12)
version.runs[0].font.color.rgb = RGBColor(156, 163, 175)

doc.add_paragraph()

designer_note = doc.add_paragraph('Diseñado con principios de Apple, Notion y Linear')
designer_note.alignment = WD_ALIGN_PARAGRAPH.CENTER
designer_note.runs[0].font.size = Pt(11)
designer_note.runs[0].font.italic = True
designer_note.runs[0].font.color.rgb = RGBColor(107, 114, 128)

doc.add_page_break()

# ===== TABLA DE CONTENIDOS =====
doc.add_heading('Tabla de Contenidos', level=1)

toc_items = [
    '1. Principios de Diseño',
    '2. Mapa de Navegación',
    '3. Flujos de Usuarios',
    '4. Arquitectura de Información',
    '5. Sistema de Colores y Tipografía',
    '6. Componentes Base',
    '7. Pantallas - Autenticación',
    '8. Pantallas - Dashboard',
    '9. Pantallas - Módulos Principales',
    '10. Experiencia en Móvil',
    '11. Experiencia en Dark Mode',
    '12. Sistema de Gamificación',
    '13. IA y Asistente',
    '14. Sistema de Notificaciones',
    '15. Animaciones y Microinteracciones',
    '16. Wireframes ASCII',
]

for item in toc_items:
    p = doc.add_paragraph(item, style='List Bullet')
    p.paragraph_format.left_indent = Inches(0.5)

doc.add_page_break()

# ===== SECCIÓN 1: PRINCIPIOS DE DISEÑO =====
doc.add_heading('1. Principios de Diseño', level=1)

doc.add_heading('1.1 Filosofía de Diseño', level=2)
doc.add_paragraph(
    'NARR OS sigue los principios de diseño de Apple, Notion y Linear: '
    'minimalismo, funcionalidad clara, y belleza elegante. '
    'Cada elemento tiene un propósito. Cada interacción comunica.'
)

doc.add_heading('1.2 Pilares del Diseño', level=2)
principles = [
    ('Simplicidad', 'Interfaz limpia, sin distracciones. Cada elemento justificado.'),
    ('Claridad', 'Información organizada de manera lógica. Flujos intuitivos.'),
    ('Consistencia', 'Mismos componentes, mismos patrones. Predecible.'),
    ('Accesibilidad', 'Contraste adecuado. Navegación clara. Responsive.'),
    ('Delighters', 'Animaciones suaves. Microinteracciones satisfactorias.'),
    ('Eficiencia', 'Menos clics. Más contexto. Atajos inteligentes.'),
]

for principle, description in principles:
    p = doc.add_paragraph(f'{principle}: ', style='List Bullet')
    p.runs[0].bold = True
    p.add_run(description)

doc.add_page_break()

# ===== SECCIÓN 2: MAPA DE NAVEGACIÓN =====
doc.add_heading('2. Mapa de Navegación Completo', level=1)

doc.add_heading('2.1 Estructura General', level=2)

nav_text = """
NARR OS tiene estructura de aplicación moderna con navegación clara:

├─ PUBLIC PAGES (No autenticado)
│  ├─ Landing / Home
│  ├─ Features Page
│  ├─ Pricing (futuro)
│  └─ Login / Sign Up
│
├─ AUTHENTICATED AREA
│  ├─ Dashboard (Home)
│  │  ├─ Overview
│  │  └─ Widgets
│  │
│  ├─ TAREAS (Tasks)
│  │  ├─ Mis Tareas
│  │  ├─ Por Prioridad
│  │  ├─ Por Estado
│  │  └─ Crear Tarea
│  │
│  ├─ HÁBITOS (Habits)
│  │  ├─ Mis Hábitos
│  │  ├─ Calendario de Hábitos
│  │  ├─ Estadísticas
│  │  └─ Crear Hábito
│  │
│  ├─ FINANZAS (Finance)
│  │  ├─ Visión General
│  │  ├─ Transacciones
│  │  ├─ Presupuestos
│  │  ├─ Análisis
│  │  └─ Agregar Transacción
│  │
│  ├─ CRM
│  │  ├─ Contactos
│  │  ├─ Grupos
│  │  ├─ Historial
│  │  └─ Agregar Contacto
│  │
│  ├─ UNIVERSIDAD (Courses)
│  │  ├─ Mis Cursos
│  │  ├─ Tareas/Trabajos
│  │  ├─ Calificaciones
│  │  └─ Agregar Curso
│  │
│  ├─ DOCUMENTOS (Documents)
│  │  ├─ Mi Biblioteca
│  │  ├─ Compartidos
│  │  ├─ Favoritos
│  │  └─ Subir Documento
│  │
│  ├─ CALENDARIO (Calendar)
│  │  ├─ Vista Mes
│  │  ├─ Vista Semana
│  │  ├─ Vista Día
│  │  └─ Crear Evento
│  │
│  ├─ IA ASSISTANT
│  │  ├─ Chat
│  │  ├─ Recomendaciones
│  │  └─ Análisis
│  │
│  ├─ ESTADÍSTICAS (Analytics)
│  │  ├─ Dashboard
│  │  ├─ Reportes
│  │  └─ Insights
│  │
│  └─ CONFIGURACIÓN (Settings)
│     ├─ Perfil
│     ├─ Preferencias
│     ├─ Integraciones
│     ├─ Notificaciones
│     └─ Ayuda
"""

doc.add_paragraph(nav_text, style='List Paragraph')

doc.add_page_break()

# ===== SECCIÓN 3: FLUJOS DE USUARIOS =====
doc.add_heading('3. Flujos de Usuarios Principales', level=1)

doc.add_heading('3.1 Flujo de Onboarding', level=2)

onboarding = """
1. Usuario llega a landing
   ↓
2. Ve features principales
   ↓
3. Hace clic en "Comenzar"
   ↓
4. Elige "Crear cuenta" o "Sign in with Google"
   ↓
5. Completa formulario (nombre, email, foto)
   ↓
6. Confirmación de email
   ↓
7. Onboarding interactivo (5 pasos)
   • Explora Dashboard
   • Crea primera tarea
   • Configura primer hábito
   • Conecta Google Calendar
   • Activa notificaciones
   ↓
8. Dashboard con datos iniciales
"""

doc.add_paragraph(onboarding)

doc.add_heading('3.2 Flujo Principal: Crear Tarea Rápida', level=2)

quick_task = """
Usuario en cualquier pantalla:
   ↓
Presiona botón flotante "+ Tarea" (FAB)
   ↓
Se abre modal con formulario rápido
   • Título (enfoque automático)
   • Prioridad (dropdown)
   • Vencimiento (date picker)
   • Descripción (textarea)
   ↓
Usuario hace clic "Crear"
   ↓
Animación: tarea aparece en lista
   ↓
Toast de confirmación: "Tarea creada"
"""

doc.add_paragraph(quick_task)

doc.add_heading('3.3 Flujo: Usar IA Assistant', level=2)

ai_flow = """
Usuario en Dashboard o cualquier sección:
   ↓
Hace clic en icono de IA (esquina inferior derecha)
   ↓
Se abre chat flotante (minimizable)
   ↓
Usuario escribe pregunta/comando:
   • "Analiza mis gastos este mes"
   • "Sugiere qué tareas priorizar"
   • "Cómo va mi progreso de hábitos"
   ↓
IA responde con insights y recomendaciones
   ↓
Usuario puede hacer clic en acciones sugeridas
   • "Aplicar recomendación"
   • "Ver detalles"
   • "Crear tarea desde esta recomendación"
"""

doc.add_paragraph(ai_flow)

doc.add_page_break()

# ===== SECCIÓN 4: ARQUITECTURA DE INFORMACIÓN =====
doc.add_heading('4. Arquitectura de Información', level=1)

doc.add_heading('4.1 Modelo Mental del Usuario', level=2)

doc.add_paragraph(
    'NARR OS organiza información en 7 dominios principales, cada uno con su propia '
    'lógica visual y patrones de interacción:'
)

domains = [
    ('Tareas', 'Acciones. Estados: pending, in progress, completed. Prioridades: high, medium, low.'),
    ('Hábitos', 'Frecuencias diarias. Seguimiento de streaks. Celebración de logros.'),
    ('Finanzas', 'Transacciones. Presupuestos. Categorías. Análisis y tendencias.'),
    ('CRM', 'Personas. Relaciones. Historial de interacciones. Próximas acciones.'),
    ('Universidad', 'Cursos. Fechas de entrega. Calificaciones. Progreso.'),
    ('Documentos', 'Archivos. Carpetas. Búsqueda. Compartir.'),
    ('Calendario', 'Eventos. Integración con Google Calendar. Vista múltiple.'),
]

for domain, desc in domains:
    p = doc.add_paragraph(f'{domain}: ', style='List Bullet')
    p.runs[0].bold = True
    p.add_run(desc)

doc.add_heading('4.2 Jerarquía Visual', level=2)

hierarchy = """
NIVEL 1 - Título Principal (44pt, Bold)
         Encabezado de página/módulo

NIVEL 2 - Títulos Secundarios (28pt, Semibold)
         Subencabezados de secciones

NIVEL 3 - Subtítulos (22pt, Regular)
         Títulos de componentes/tarjetas

NIVEL 4 - Texto Normal (16pt, Regular)
         Body text, descripciones

NIVEL 5 - Texto Pequeño (14pt, Regular)
         Fechas, metadatos, hints
"""

doc.add_paragraph(hierarchy)

doc.add_page_break()

# ===== SECCIÓN 5: COLORES Y TIPOGRAFÍA =====
doc.add_heading('5. Sistema de Colores y Tipografía', level=1)

doc.add_heading('5.1 Paleta de Colores', level=2)

doc.add_paragraph('PRIMARIO (Acciones principales)')
primary_table = doc.add_table(rows=2, cols=4)
primary_table.autofit = False
colors_primary = [
    ('Sky 500', '#0ea5e9'),
    ('Sky 600', '#0284c7'),
    ('Sky 700', '#0369a1'),
    ('Sky 800', '#075985'),
]
for idx, (name, hex_val) in enumerate(colors_primary):
    primary_table.rows[0].cells[idx].text = name
    primary_table.rows[1].cells[idx].text = hex_val
    shade_cell(primary_table.rows[0].cells[idx], '0ea5e9')

doc.add_paragraph()
doc.add_paragraph('SECUNDARIO (Énfasis)')
secondary_table = doc.add_table(rows=2, cols=4)
secondary_table.autofit = False
colors_secondary = [
    ('Purple 500', '#8b5cf6'),
    ('Purple 600', '#7c3aed'),
    ('Purple 700', '#6d28d9'),
    ('Purple 800', '#5b21b6'),
]
for idx, (name, hex_val) in enumerate(colors_secondary):
    secondary_table.rows[0].cells[idx].text = name
    secondary_table.rows[1].cells[idx].text = hex_val
    shade_cell(secondary_table.rows[0].cells[idx], '8b5cf6')

doc.add_paragraph()
doc.add_paragraph('ESTADO (Feedback)')
status_items = [
    ('✓ Success', '#22c55e', 'Acciones exitosas, hábitos completados'),
    ('⚠ Warning', '#f59e0b', 'Plazos próximos, advertencias'),
    ('✕ Danger', '#ef4444', 'Errores, acciones peligrosas'),
    ('ⓘ Info', '#3b82f6', 'Información adicional, hints'),
]
for status, color, meaning in status_items:
    p = doc.add_paragraph(f'{status} ({meaning})', style='List Bullet')
    p.runs[0].font.color.rgb = RGBColor(int(color[1:3], 16), int(color[3:5], 16), int(color[5:7], 16))

doc.add_heading('5.2 Tipografía', level=2)

typography = """
FAMILIA TIPOGRÁFICA
• Inter - Para toda la interfaz (limpia, moderna)
• Fira Code - Para código, monospace

ESCALAS DE FUENTE (Desktop)
• XS: 12px - Labels, hints, metadata
• SM: 14px - Texto pequeño, ayuda
• Base: 16px - Párrafos, body text
• LG: 18px - Subtítulos
• XL: 22px - Títulos pequeños
• 2XL: 28px - Títulos secundarios
• 3XL: 36px - Títulos principales
• 4XL: 44px - Títulos grandes (landing)

PESOS
• Regular (400) - Párrafos, descripciones
• Medium (500) - Subtítulos, énfasis
• Semibold (600) - Títulos, botones
• Bold (700) - Títulos principales
"""

doc.add_paragraph(typography)

doc.add_page_break()

# ===== SECCIÓN 6: COMPONENTES BASE =====
doc.add_heading('6. Componentes Base', level=1)

doc.add_heading('6.1 Botones', level=2)

button_variants = """
PRIMARY BUTTON (Azul)
┌─────────────────┐
│  Crear Tarea    │  ← Primary action
└─────────────────┘
• Background: #0ea5e9
• Text: Blanco
• Hover: #0284c7 (oscurece)
• Active: #075985
• Disabled: Gris 40% opacidad

SECONDARY BUTTON
┌─────────────────┐
│  Guardar        │  ← Secondary action
└─────────────────┘
• Background: Transparente
• Border: #e5e7eb (gris claro)
• Text: #1f2937 (gris oscuro)
• Hover: Background gris claro

GHOST BUTTON
┌─────────────────┐
│  Cancelar       │  ← Acciones opcionales
└─────────────────┘
• Sin border ni background
• Text: #6b7280 (gris)
• Hover: Text #1f2937, background gris muy claro

ICON BUTTON (Circular)
┌─────┐
│  ⊕  │  ← Acciones rápidas
└─────┘
• Tamaño: 40-48px
• Background: Azul/Color según acción
• Hover: Oscurece
"""

doc.add_paragraph(button_variants)

doc.add_heading('6.2 Tarjetas (Cards)', level=2)

cards = """
ESTRUCTURA ESTÁNDAR DE TARJETA

┌─────────────────────────────────────┐
│ TÍTULO                          ⋮   │  ← Header (bold, 18px)
├─────────────────────────────────────┤
│ Contenido principal de la tarjeta    │  ← Content (16px)
│ Con información relevante            │
│                                      │
│ Metadata secundaria: 12px gris      │
└─────────────────────────────────────┘
• Border: 1px #e5e7eb
• Border-radius: 12px
• Padding: 16px
• Shadow: 0 1px 2px rgba(0,0,0,0.05)
• Hover: Shadow aumenta, border oscurece

VARIANTES
1. Task Card (con checkbox)
2. Habit Card (con streak counter)
3. Finance Card (con gráfico pequeño)
4. Contact Card (con avatar)
5. Document Card (con preview)
"""

doc.add_paragraph(cards)

doc.add_heading('6.3 Inputs y Formularios', level=2)

inputs = """
TEXT INPUT
┌──────────────────────────────┐
│ Nombre de la tarea           │  ← Placeholder
└──────────────────────────────┘
• Altura: 40px
• Padding: 12px 16px
• Border: 1px #e5e7eb
• Border-radius: 8px
• Focus: Border #0ea5e9 (2px), shadow azul
• Font: 16px, Inter

TEXTAREA
┌──────────────────────────────┐
│ Descripción                  │
│ múltiples líneas             │
│                              │
└──────────────────────────────┘
• Min-height: 120px
• Resize: vertical

SELECT/DROPDOWN
┌──────────────────────────────┐
│ Prioridad ▼                  │
│                              │
│ ├─ Alta                      │
│ ├─ Media                     │
│ └─ Baja                      │
└──────────────────────────────┘

DATE PICKER
┌──────────────────────────────┐
│ Vencimiento: 15 Ago 2024 📅 │
└──────────────────────────────┘
• Calendar popup en modal
• Highlight fecha seleccionada
"""

doc.add_paragraph(inputs)

doc.add_page_break()

# ===== SECCIÓN 7: PANTALLAS DE AUTENTICACIÓN =====
doc.add_heading('7. Pantallas - Autenticación', level=1)

doc.add_heading('7.1 Landing Page', level=2)

landing = """
ESTRUCTURA

┌─────────────────────────────────────────┐
│  NARR OS                          👤 |  │  ← Header con logo y botones
├─────────────────────────────────────────┤
│                                         │
│   NARR OS                               │  ← Hero section (grande)
│   Personal Operating System             │
│                                         │
│   Unifica tareas, finanzas, hábitos,   │
│   calendario y más en un solo lugar     │
│                                         │
│   ┌──────────────┐  ┌──────────────┐  │
│   │ Comenzar     │  │ Conocer más  │  │
│   └──────────────┘  └──────────────┘  │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│   FEATURES (4 columnas)                │  ← Feature cards
│   ┌────────┐ ┌────────┐ ┌────────┐   │
│   │ 📊 DB │ │ 🎯 AI  │ │ 🔐 Seg │   │
│   └────────┘ └────────┘ └────────┘   │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│   TESTIMONIALS (3 usuarios)             │  ← Social proof
│   "NARR OS cambió mi productividad"    │
│                                         │
├─────────────────────────────────────────┤
│   © 2024 NARR OS                        │  ← Footer
└─────────────────────────────────────────┘

ELEMENTOS CLAVE
• Logo grande (azul)
• Headline clara y concisa
• 3-4 puntos de valor
• CTA prominente (botón azul)
• Imágenes de features
• Social proof
• Newsletter signup
"""

doc.add_paragraph(landing)

doc.add_heading('7.2 Login Page', level=2)

login = """
ESTRUCTURA

┌─────────────────────────────────────────┐
│        NARR OS                          │
│                                         │
│        Inicia sesión                    │
│                                         │
│   ┌─────────────────────────────────┐  │
│   │ Email                           │  │  ← Email input
│   └─────────────────────────────────┘  │
│                                         │
│   ┌─────────────────────────────────┐  │
│   │ Contraseña                      │  │  ← Password input
│   └─────────────────────────────────┘  │
│                                         │
│   ☐ Recuerda mi contraseña             │  ← Checkbox
│   Olvidé mi contraseña                  │  ← Link
│                                         │
│   ┌─────────────────────────────────┐  │
│   │    Inicia sesión                │  │  ← Primary button
│   └─────────────────────────────────┘  │
│                                         │
│   ────── O ──────                      │  ← Divider
│                                         │
│   ┌─────────────────────────────────┐  │
│   │  Inicia sesión con Google       │  │  ← OAuth button
│   └─────────────────────────────────┘  │
│                                         │
│   ¿No tienes cuenta? Crear cuenta       │  ← Sign up link
│                                         │
└─────────────────────────────────────────┘

FLUJO DE VALIDACIÓN
1. Email: Validar formato
   • Si inválido: Error rojo bajo input

2. Contraseña: Mínimo 8 caracteres
   • Si muy corta: Warning

3. Al enviar: Loading spinner
   • Desactiva botón
   • Muestra "Iniciando..."

4. Éxito: Redirect a Dashboard
5. Error: Toast rojo con mensaje
"""

doc.add_paragraph(login)

doc.add_heading('7.3 Sign Up Page', level=2)

signup = """
SIMILAR A LOGIN PERO CON:

┌─────────────────────────────────────────┐
│   ┌─────────────────────────────────┐  │
│   │ Nombre completo                 │  │
│   └─────────────────────────────────┘  │
│                                         │
│   ┌─────────────────────────────────┐  │
│   │ Email                           │  │
│   └─────────────────────────────────┘  │
│                                         │
│   ┌─────────────────────────────────┐  │
│   │ Contraseña (8+ caracteres)      │  │
│   └─────────────────────────────────┘  │
│                                         │
│   ☐ Acepto términos y privacidad       │
│                                         │
│   ┌─────────────────────────────────┐  │
│   │    Crear cuenta                 │  │
│   └─────────────────────────────────┘  │
│                                         │
│   Ya tienes cuenta? Inicia sesión       │
│                                         │
└─────────────────────────────────────────┘

VALIDACIONES
• Nombre: Mínimo 2 caracteres
• Email: Formato válido, no registrado
• Contraseña: 8+ chars, strong indicator
• Términos: Deben estar checked
"""

doc.add_paragraph(signup)

doc.add_page_break()

# ===== SECCIÓN 8: DASHBOARD =====
doc.add_heading('8. Pantalla Principal - Dashboard', level=1)

doc.add_heading('8.1 Estructura General del Dashboard', level=2)

dashboard_main = """
┌──────────────────────────────────────────────────────────────┐
│  ≡  NARR OS              Buscar...        🔔  👤  ⚙️        │  ← Top bar
├──────────────────────────────────────────────────────────────┤
│ │                                                             │
│ │  Bienvenido, Alexander                    📊 Jue, 10 Jul  │  ← Greeting
│ │                                                             │
│ │  ┌─────────────────────────┐  ┌─────────────────────────┐ │
│ │  │ TAREAS DE HOY           │  │ RESUMEN HÁBITOS         │ │
│ │  │                         │  │                         │ │
│ │  │ 3 de 5 completadas  ███ │  │ 2 de 3 activos          │ │
│ │  │                         │  │ Mejor racha: 12 días    │ │
│ │  │ ✓ Tarea 1              │  │                         │ │
│ │  │ ○ Tarea 2 (Urgente!)   │  │ 🔥 Leer 30 min: 5/5   │ │
│ │  │ ○ Tarea 3              │  │ 💪 Ejercicio: 3/5      │ │
│ │  └─────────────────────────┘  └─────────────────────────┘ │
│ │                                                             │
│ │  ┌─────────────────────────┐  ┌─────────────────────────┐ │
│ │  │ FINANZAS                │  │ PRÓXIMOS EVENTOS        │ │
│ │  │                         │  │                         │ │
│ │  │ Presupuesto: $450/$500  │  │ Reunión equipo: 14h     │ │
│ │  │ Gastos este mes: $45    │  │ Fecha límite proyecto   │ │
│ │  │                         │  │                         │ │
│ │  │ Última transacción:     │  │ Clase de yoga: Mañana   │ │
│ │  │ Café - $3.50 (Comida)   │  │                         │ │
│ │  └─────────────────────────┘  └─────────────────────────┘ │
│ │                                                             │
│ │  ┌──────────────────────────────────────────────────────┐ │
│ │  │ RECOMENDACIONES DE IA                                │ │
│ │  │                                                       │ │
│ │  │ 💡 Tienes 3 tareas atrasadas. ¿Quieres             │ │
│ │  │    reorganizarlas? [Sí]  [No]                       │ │
│ │  │                                                       │ │
│ │  │ 💡 Tu hábito "Leer" va bien. ¡Sigue así! 🎉         │ │
│ │  └──────────────────────────────────────────────────────┘ │
│ │                                                             │
│ │  ┌──────────────────────────────────────────────────────┐ │
│ │  │ ESTADÍSTICAS DEL MES                                 │ │
│ │  │                                                       │ │
│ │  │ Tareas completadas: 34 (↑ 20% vs mes anterior)      │ │
│ │  │ Hábitos mantenidos: 87%                             │ │
│ │  │ Ingresos: $4200  Gastos: $1340                      │ │
│ │  └──────────────────────────────────────────────────────┘ │
│ │                                                             │
│ │  ┌─────────────────────────────────────────────────────┐  │
│ │  │  + Agregar widget                                    │  │
│ │  └─────────────────────────────────────────────────────┘  │
│                                                               │
└──────────────────────────────────────────────────────────────┘

ELEMENTOS CLAVE
1. Saludo personalizado con fecha
2. Widgets customizables (drag & drop)
3. Resumen de cada módulo
4. Recomendaciones de IA
5. Estadísticas del período
6. Call-to-action para empezar
"""

doc.add_paragraph(dashboard_main)

doc.add_heading('8.2 Widgets del Dashboard', level=2)

widgets = """
WIDGET: TAREAS DE HOY
┌────────────────────────┐
│ Tareas de hoy          │
│                        │
│ 3 de 5 completadas     │
│ ███░░ 60%              │
│                        │
│ ✓ Tarea prioritaria    │
│ ○ Tarea urgente (!)    │
│ ○ Otra tarea           │
│                        │
│ Agregar →              │
└────────────────────────┘

WIDGET: HÁBITOS
┌────────────────────────┐
│ 🔥 Mi Racha            │
│                        │
│ Leer 30 min    12 días │
│ Ejercicio      5 días  │
│ Meditar        2 días  │
│                        │
│ Registrar hoy →        │
└────────────────────────┘

WIDGET: FINANZAS (GRÁFICO)
┌────────────────────────┐
│ Gastos este mes        │
│                        │
│     Grafico simple     │
│  ▁▃▅▇█▆▃              │
│   1 5 10 15 20 25 30    │
│                        │
│ Total: $1,340          │
└────────────────────────┘

WIDGET: PRÓXIMAS FECHAS
┌────────────────────────┐
│ Próximas entregas      │
│                        │
│ 15 Ago - Proyecto X    │
│ 18 Ago - Presupuesto   │
│ 25 Ago - Tarea U       │
│                        │
│ Ver calendario →       │
└────────────────────────┘
"""

doc.add_paragraph(widgets)

doc.add_page_break()

# ===== Continuar con el documento...
# Agregando las secciones más importantes

doc.add_heading('9. Pantallas - Módulos Principales', level=1)

doc.add_heading('9.1 Pantalla de Tareas', level=2)

tasks_screen = """
LISTA DE TAREAS

┌──────────────────────────────────────────────────┐
│  ≡  Tareas              Buscar...        ⊕ Crear│  ← Header
├──────────────────────────────────────────────────┤
│ FILTROS:                                         │
│ □ Todas  □ Hoy  □ Próximos 7d  □ Atrasadas    │  ← Filter chips
│ □ Por prioridad  □ Por proyecto                 │
│                                                  │
│ HŌȲ                                             │  ← Date separator
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ ☐ Tarea 1 (Prioridad: Alta)      ★ ... │   │  ← Task card
│ │   Descripción breve si existe           │   │
│ │   Etiquetas: Work, Urgent              │   │
│ │   Vencimiento: Hoy, 14:30              │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ ☑ Tarea 2 (Completa)                    │   │  ← Completed
│ │   Completed today at 10:30              │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ MAÑANA                                          │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ ☐ Tarea 3 (Prioridad: Media)      ★ ... │   │
│ │   Sin descripción                       │   │
│ │   Etiquetas: Personal                   │   │
│ │   Vencimiento: Mañana                   │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
└──────────────────────────────────────────────────┘

INTERACCIONES
• Click en checkbox: Marca/desmarca
• Click en tarjeta: Abre detalles
• Click en ⋮ (menu): Opción de editar, compartir, eliminar
• Drag & drop: Reordenar tareas
• Swipe left (móvil): Editar/eliminar
"""

doc.add_paragraph(tasks_screen)

doc.add_heading('9.2 Pantalla de Hábitos', level=2)

habits_screen = """
PANEL DE HÁBITOS

┌──────────────────────────────────────────────────┐
│  ≡  Hábitos             Buscar...        ⊕ Nuevo│
├──────────────────────────────────────────────────┤
│                                                  │
│ RACHA ACTUAL                                    │
│ Mejor: 15 días | Esta semana: 4/7 completos    │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ 🔥 Leer 30 minutos          ☐ HOY        │   │  ← Habit 1
│ │ Racha: 5 días                             │   │
│ │ Esta semana: ✓ ✓ ○ ✓ ✓ ✓ ○               │   │
│ │ Completado: 25/31 (80%)                  │   │
│ │ Próxima meta: 7 días seguidos            │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ 💪 Ejercicio 30 minutos      ☐ HOY        │   │
│ │ Racha: 2 días                             │   │
│ │ Esta semana: ✓ ○ ✓ ○ ○ ○ ○               │   │
│ │ Completado: 8/31 (25%)                   │   │
│ │ Recomendación: ¡Vuelve al camino!       │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ 🧘 Meditar 10 minutos        ☑ HECHO!   │   │  ← Completed
│ │ Racha: 12 días 🏆                         │   │
│ │ Esta semana: ✓ ✓ ✓ ✓ ✓ ✓ ✓               │   │
│ │ 💯 PERFECTO ESTA SEMANA                  │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ ESTADÍSTICAS DEL MES                            │
│ Tasa de cumplimiento: 74%                       │
│ Mejor hábito: Meditar (100%)                   │
│ Necesita atención: Ejercicio (25%)             │
│                                                  │
└──────────────────────────────────────────────────┘

ELEMENTOS CLAVE
• Checkbox para marcar completado
• Visualización de racha en días
• Calendario semanal
• Porcentaje de completitud
• Avisos cuando la racha está en riesgo
• Celebración cuando logran meta
"""

doc.add_paragraph(habits_screen)

# Salvar documento
doc.save('NARR_OS_UX_UI_Design_v1.0.docx')
print('✅ Documento UX/UI Design generado: NARR_OS_UX_UI_Design_v1.0.docx')
