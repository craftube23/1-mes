# 🎉 Feliz Primer Mes - Para Danna ❤️

Sitio web interactivo autocontenido para celebrar el primer mes de noviazgo con Danna.

## 📁 Preparación de Archivos

Este es un archivo HTML autocontenido. Solo necesitas agregar tus fotos y música en la misma carpeta que `index.html`:

### Fotos (17 fotos)
Las fotos ya están configuradas con los nombres que tienes en la carpeta `fotos/`:
- `photo_1_2026-07-14_22-27-24.jpg` hasta `photo_17_2026-07-14_22-27-24.jpg`

No necesitas renombrar las fotos, el código ya está configurado para usarlas.

**Formatos aceptados:** .jpg, .jpeg, .png

### Música
El archivo `musica.mp3` está en la raíz de la carpeta. La música se reproduce automáticamente al abrir el sitio.

**Sugerencias de canciones:**
- "Te Voy A Querer" - Morat
- "Hermosa" - Jesse & Joy
- "Perfect" - Ed Sheeran
- Una canción que sea especial para ustedes

## 🚀 Cómo Subir a Netlify (Paso a paso)

**IMPORTANTE: Debes subir la carpeta COMPLETA, no solo el archivo index.html**

**Método Sencillo (Drag & Drop):**

1. **Verifica que tengas esta estructura en tu carpeta `1mes`:**
   ```
   1mes/
   ├── index.html
   ├── fotos/
   │   ├── photo_1_2026-07-14_22-27-24.jpg
   │   ├── photo_2_2026-07-14_22-27-24.jpg
   │   └── ... (todas las 17 fotos)
   └── musica.mp3
   ```

2. **Ve a [netlify.com](https://www.netlify.com/)**
   - Crea una cuenta gratuita con tu email o Google

3. **Entra a tu cuenta de Netlify**
   - Verás un área grande que dice "Drag and drop your site output folder here"

4. **ARRASTRA LA CARPETA `1mes` COMPLETA**
   - **CRUCIAL:** Arrastra la carpeta entera `1mes`, no solo el archivo `index.html`
   - La carpeta debe contener: `index.html`, la carpeta `fotos/` y `musica.mp3`
   - Si solo arrastras `index.html`, las fotos NO aparecerán

5. **Espera unos segundos** mientras se sube
   - Verás una barra de progreso
   - Cuando termine, te dará un enlace aleatorio

6. **Verifica que se subió todo:**
   - En Netlify, ve a "Deploys" > "Latest deploy"
   - Haz clic en el deploy y verifica que aparezcan los archivos `fotos/` y `musica.mp3`

7. **Copia el enlace** que Netlify te genera
   - Puedes cambiar el nombre del sitio en "Site settings" > "Change site name"

8. **Envíalo por WhatsApp** a Danna 💌

**Si las fotos no aparecen:**
- Borra el sitio en Netlify
- Vuelve a subirlo asegurándote de arrastrar la CARPETA COMPLETA `1mes`
- Verifica que la carpeta `fotos/` esté dentro de `1mes/` antes de subirla

## 📦 Cómo Subir a GitHub (Opcional)

**Si quieres tener una copia de seguridad en GitHub:**

1. **Crea un repositorio en GitHub**
   - Ve a github.com y crea un nuevo repositorio
   - Nómbralo `1mes` o como prefieras
   - No inicialices con README (ya tienes uno)

2. **Inicializa Git en tu carpeta**
   - Abre una terminal en la carpeta `1mes`
   - Ejecuta:
     ```bash
     git init
     git add .
     git commit -m "Sitio web para Danna - primer mes juntos"
     ```

3. **Conecta con GitHub**
   ```bash
   git remote add origin https://github.com/TU_USUARIO/1mes.git
   git branch -M main
   git push -u origin main
   ```

4. **Conecta GitHub con Netlify (RECOMENDADO)**
   - En Netlify, ve a "Add new site" > "Import from GitHub"
   - Conecta tu cuenta de GitHub (autoriza el acceso)
   - Selecciona el repositorio `1mes`
   - **IMPORTANTE:** En "Build settings", deja todo VACÍO
     - Build command: (dejar vacío)
     - Publish directory: escribe `.` (solo un punto)
   - Haz clic en "Deploy site"
   - Netlify ahora desplegará desde GitHub y NO borrará tus archivos

## ✨ Características del Sitio

- 🎨 **Diseño azul moderno** con efectos neón y estilo urbano/graffiti
- � **Galería Polaroid interactiva** con 17 fotos y mensajes personalizados
- 🎵 **Reproductor de música** estilo cassette (botón flotante)
- 💛💚 **Sticker del Atlético Bucaramanga** 
- 📱 **100% responsive** - perfecto para móvil y computadora
- ✨ **Efectos especiales:** corazones flotantes, humo psicodélico sutil, animaciones
- 👆 **Soporte/swipe** - desliza las fotos en móvil
- ⌨️ **Soporte teclado** - usa flechas izquierda/derecha en PC
- 🎵 **Autoplay de música** (intenta reproducir automáticamente)

## 📝 Mensajes Incluidos (17 frases)

Cada foto tiene su mensaje especial:
1. "Feliz primer mes bb ❤️"
2. "Mi pollita hermosa 🐣"
3. "Gracias por estar en mi vida, mi reina"
4. "Gracias por ser mi compañera en todo"
5. "La mejor novia del mundo y la mejor hincha del Bucaramanga 💛💚"
6. "Mi persona favorita 🌟"
7. "Cada momento contigo es especial"
8. "Te amo más cada día 💙"
9. "Nuestros momentos inolvidables ✨"
10. "Contigo todo es mejor 🌟"
11. "Eres mi sueño hecho realidad 💫"
12. "Amor de mi vida 💕"
13. "Cada día a tu lado es un regalo 🎁"
14. "Mi mejor aventura eres tú 🚀"
15. "Para siempre juntos ♾️"
16. "Eres mi razón para sonreír 😊"
17. "Te amo infinitamente 💙"

## 🎯 Tips para que se vea increíble

- Usa fotos de buena calidad (mínimo 800x600 px)
- Elige fotos horizontales para mejor visualización
- La música debe ser un archivo MP3 ligero (menos de 5MB recomendado)
- Prueba el sitio en tu celular antes de enviarlo

## 💖 Nota

Si las fotos no cargan, el sitio mostrará automáticamente placeholders con el número de la foto. Asegúrate de que los nombres de los archivos sean exactamente como se indica.

---

**¡Feliz aniversario! 🎉❤️**
