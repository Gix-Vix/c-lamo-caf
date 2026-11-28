# Cálamo Café

Crea una aplicación web moderna, elegante y 100% responsiva para "Cálamo Cafetería de Especialidad", una cafetería real ubicada en Zapopan, Jalisco. Todo el contenido de la interfaz debe estar en español.

### RESTRICCIONES TÉCNICAS Y ARQUITECTURA (MUY IMPORTANTE)

- Construye una aplicación **100% frontend estática** usando únicamente **HTML5, CSS3 y JavaScript puro** (o **React + Vite** únicamente en el frontend).

- **NO** crees servidor backend (sin Express, sin Node API) ni conectes ninguna base de datos. El proyecto debe quedar completamente listo para compilarse y desplegarse directamente en **Vercel** sin configuraciones de servidor.

- Configura el diseño de forma totalmente responsiva, cuidando especialmente su visualización en pantalla de laptop (1280px–1440px) y en dispositivos móviles modernos (ancho de 440px como iPhone 17 Pro Max), sin desbordamientos horizontales.

### IDENTIDAD VISUAL Y ESTILO

- Paleta de colores cálida de cafetería de especialidad:

  - Fondo principal: crema suave (#FAF6F0) y beige claro (#F2E8DC).

  - Textos y acentos oscuros: café espresso profundo (#2C1E18) y marrón tostado (#4A3428).

  - Color de acento y botones: terracota suave (#C66B4B) con efecto hover elegante.

- Tipografía moderna y editorial (por ejemplo, combina una fuente serif elegante de Google Fonts como *Playfair Display* para encabezados con una sans-serif limpia como *Plus Jakarta Sans* o *Inter* para textos).

- Usa sombras sutiles, bordes redondeados, buen espaciado y transiciones suaves (scroll suave entre secciones).

### INFORMACIÓN REAL DEL NEGOCIO A INTEGRAR

- **Nombre:** Cálamo Cafetería de Especialidad

- **Descripción:** Cafetería de especialidad con ambiente cálido, tranquilo y moderno, ideal para trabajar en laptop, disfrutar café artesanal, té y repostería, o pasar a desayunar y almorzar. Es pet-friendly y cuenta con Wi-Fi gratuito.

- **Dirección:** Av. Rafael Sanzio 711-B, Arcos de Guadalupe, 45037 Zapopan, Jalisco.

- **Horarios:**

  - Lunes a viernes: 7:30 a 20:30 hrs

  - Sábados: 8:00 a 14:00 hrs

  - Domingos: Cerrado

- **Teléfono:** 33 1046 4240

- **Modalidades de servicio:** Consumo en el lugar, para llevar (takeout) y envío a domicilio.

### SECCIONES OBLIGATORIAS DE LA PÁGINA

1. **Barra de navegación fija (Navbar):**

   - Logo o nombre "Cálamo" a la izquierda.

   - Enlaces con navegación suave a: Inicio, Nosotros, Menú, Reseñas, Ubicación y Pedidos.

   - En vista móvil debe colapsar en un **menú hamburguesa funcional** que se abra y cierre correctamente con JavaScript.

2. **Sección Principal (Hero):**

   - Diseño llamativo con una imagen destacada referenciada desde la carpeta pública exactamente como `/images/hero-cafe.jpg` (crea la carpeta `public/images/` y coloca una imagen inicial o placeholder en esa ruta para que pueda reemplazar el archivo fácilmente sin romper el código).

   - Título principal: "Cálamo Cafetería de Especialidad".

   - Subtítulo atractivo sobre café artesanal, ambiente tranquilo y desayunos en Arcos de Guadalupe.

   - Botón principal de llamado a la acción ("Hacer Pedido Pick-Up") que lleve suavemente a la sección del formulario, y un botón secundario hacia el menú.

3. **Sección "Nosotros / Ambiente":**

   - Breve presentación de la experiencia en Cálamo.

   - Cuadrícula visual con íconos y tarjetas destacando sus amenidades reales:

     - Wi-Fi gratuito

     - Espacio ideal para trabajar en laptop

     - Pet-friendly (aceptan mascotas)

     - Opciones vegetarianas y orgánicas

     - Pago con tarjeta de débito y crédito

     - Consumo en mesa, para llevar y envío a domicilio

4. **Sección "Menú Destacado":**

   - Organizada en tarjetas visuales limpias con fotografía o ícono, descripción y precio sugerido en MXN, cubriendo las 4 categorías principales:

     - **Café de Especialidad:** Espresso, Latte artesanal, Flat White y Métodos de extracción (V60 / Chemex).

     - **Tés Artesanales:** Selección de tés de hoja suelta, Chai latte especiado y Matcha ceremonial.

     - **Desayunos y Brunch:** Chilaquiles, Avocado Toast, sándwiches artesanales y opciones vegetarianas y orgánicas.

     - **Repostería y Panadería:** Pan dulce artesanal horneado al día, galletas y postres de la casa.

5. **Sección de Reseñas de Clientes:**

   - 3 tarjetas de testimonios con calificación de estrellas que reflejen fielmente lo que destacan sus clientes:

     - Excelente sabor en el café y en los lattes.

     - Ambiente cálido, acogedor y tranquilo para trabajar o platicar.

     - Personal sumamente amable y siempre dispuesto a recomendar la mejor bebida según tus gustos.

6. **Sección de Ubicación y Horarios:**

   - Muestra de forma clara y estructurada:

     - Dirección exacta: Av. Rafael Sanzio 711-B, Arcos de Guadalupe, 45037 Zapopan, Jalisco.

     - Horarios detallados (Lunes a viernes 7:30–20:30, Sábados 8:00–14:00, Domingos cerrado).

     - Teléfono clickeable (`tel:3310464240`): 33 1046 4240.

     - Botón "Cómo llegar en Google Maps" que abra la dirección en una nueva pestaña.

7. **Formulario 100% Funcional de "Pedido para Recoger (Pick-Up) o Contacto":**

   - Debe incluir los siguientes campos:

     - **Nombre completo** (obligatorio)

     - **Teléfono o correo electrónico** (obligatorio)

     - **Producto o bebida de interés** (lista desplegable `<select>` con opciones reales de café, tés, desayunos, brunch y repostería, obligatorio)

     - **Hora aproximada de recolección** (campo de hora `<input type="time">` o selector dentro del horario de atención, obligatorio)

     - **Notas adicionales** (área de texto opcional, ej. leche vegetal, sin azúcar, alergias)

   - **Comportamiento obligatorio en JavaScript:**

     - Capturar el evento `submit` usando `event.preventDefault()` para evitar que la página se recargue.

     - Validar que todos los campos obligatorios estén completos (mostrando mensajes de error claros si falta alguno).

     - Al enviar correctamente, mostrar dinámicamente en pantalla una **tarjeta visual de confirmación estilizada** con un número de folio generado aleatoriamente y el **resumen completo de los datos enviados** (nombre, contacto, producto, hora y notas).

     - Limpiar automáticamente todos los campos del formulario después del envío exitoso y permitir cerrar la tarjeta de confirmación o hacer otro pedido.

8. **Pie de Página Institucional (Footer):**

   - Debe tener un diseño limpio en tono café espresso oscuro, con un bloque dedicado a los datos académicos y el logotipo institucional exactamente así:

     - Imagen del logotipo referenciada exactamente en `/escudo-cucei.png` (asegúrate de darle estilos CSS con fondo blanco/claro `#FFFFFF`, `padding: 8px`, `border-radius: 10px` y altura aproximada de `65px` para que el escudo sea completamente legible sobre el fondo oscuro).

     - Textos exactos visibles en el footer:

       - **Alumno:** Plascencia Gutierrez Irving Yosef

       - **Materia:** Desarrollo de Aplicaciones Web en la Nube y Móviles

       - **Profesor:** Zeus Emanuel Gutiérrez Cobián

       - **Calendario:** 2026B

       - **Institución:** CUCEI - Universidad de Guadalajara

Asegúrate de que no haya errores en la consola, que todos los enlaces e interacciones funcionen desde el primer momento y que la estructura de archivos sea limpia y fácil de subir a GitHub y desplegar en Vercel.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2c244348-b99a-44f1-820b-ece979b17e5a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
