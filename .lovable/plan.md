# Sitio web de Cálamo Cafetería de Especialidad

Página única en español, 100% frontend, sin servidor ni base de datos, con todas las secciones solicitadas.

## Secciones
1. **Navbar fija**: "Cálamo" a la izquierda; Inicio, Nosotros, Menú, Reseñas, Ubicación, Pedidos con scroll suave; menú hamburguesa en móvil que abre/cierra y se cierra al elegir un enlace.
2. **Hero**: imagen `/images/hero-cafe.jpg` (se genera una foto inicial de café en `public/images/`), título, subtítulo sobre Arcos de Guadalupe, botones "Hacer Pedido Pick-Up" y "Ver Menú".
3. **Nosotros / Ambiente**: texto breve + 6 tarjetas con íconos (Wi-Fi, laptop, pet-friendly, vegetariano/orgánico, tarjeta, mesa/llevar/domicilio).
4. **Menú Destacado**: 4 categorías con tarjetas (ícono, descripción, precio MXN sugerido): Café, Tés, Desayunos y Brunch, Repostería.
5. **Reseñas**: 3 testimonios con 5 estrellas (café/lattes, ambiente, personal amable).
6. **Ubicación y Horarios**: dirección, horarios, teléfono `tel:3310464240`, botón a Google Maps en pestaña nueva.
7. **Formulario Pick-Up**: nombre, teléfono/correo, producto (select agrupado), hora (`type="time"`, validada dentro del horario), notas. `preventDefault`, mensajes de error por campo, tarjeta de confirmación con folio aleatorio (ej. CAL-4821) y resumen; limpia el formulario; botones "Cerrar" y "Hacer otro pedido".
8. **Footer** espresso con datos del negocio y bloque académico con `/escudo-cucei.png` (fondo #FFFFFF, padding 8px, radio 10px, altura 65px) y los textos exactos.

## Estilo
Crema #FAF6F0 / beige #F2E8DC, espresso #2C1E18, marrón #4A3428, terracota #C66B4B con hover. Playfair Display + Plus Jakarta Sans. Sombras suaves, bordes redondeados, sin desbordamiento horizontal a 440px ni en 1280–1440px.

## Detalles técnicos
- El proyecto actual es React + Vite (TanStack Start). Se construye todo como una sola ruta `/` con componentes React, sin funciones de servidor ni Lovable Cloud.
- Nota de despliegue: la plantilla usa renderizado en servidor por defecto; para Vercel estático se activará el prerender a HTML estático, de modo que `vite build` genere archivos estáticos. Si prefieres, puede desplegarse también con "Publicar" de Lovable.
- `/escudo-cucei.png` no existe aún: se dejará la referencia exacta en `public/`; necesitarás subir el escudo real (se coloca un marcador provisional para no romper la imagen).
- Validación con zod; títulos y descripción SEO en español.
