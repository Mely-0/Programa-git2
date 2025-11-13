# E-Commerce Website - Documentación

## 🎯 Descripción del Proyecto

Este es un sitio web de e-commerce totalmente funcional con las siguientes características:

- **Catálogo de productos** con múltiples categorías
- **Carrito de compras** persistente (localStorage)
- **Sistema de pago** con validación de formularios
- **Diseño responsive** compatible con móviles, tablets y desktop
- **Modo oscuro** (dark mode)
- **Notificaciones** en tiempo real

## 📁 Estructura de Archivos

```
GA6-220501096-AA3-EV02/
│
├── inicio.html              # Página principal con productos destacados
├── productos.html           # Catálogo completo de productos
├── detalle.producto.html    # Página de detalle de producto
├── carrito.html            # Carrito de compras
├── pasarela-pago.html      # Página de checkout y pago
├── app.js                  # Funcionalidad JavaScript principal
└── README.md               # Este archivo
```

## ✨ Funcionalidades Implementadas

### 1. **Gestión del Carrito de Compras**
- ✅ Agregar productos al carrito
- ✅ Actualizar cantidades
- ✅ Eliminar productos del carrito
- ✅ Persistencia usando localStorage
- ✅ Contador de items en el header
- ✅ Cálculo automático de subtotal, envío e impuestos

### 2. **Página de Inicio (inicio.html)**
- Banner principal con llamado a la acción
- Productos destacados
- Categorías de productos
- Características del servicio (envío gratis, devoluciones, etc.)
- Newsletter

### 3. **Catálogo de Productos (productos.html)**
- Grid de productos con imágenes
- Filtros por categoría, precio y marca
- Ordenamiento de productos
- Paginación
- Botones de "Agregar al carrito" en cada producto
- Botones de favoritos

### 4. **Detalle de Producto (detalle.producto.html)**
- Galería de imágenes del producto
- Selector de color y talla
- Control de cantidad
- Descripción detallada
- Reseñas de clientes
- Agregar al carrito con cantidad personalizada

### 5. **Carrito de Compras (carrito.html)**
- Lista de productos agregados
- Controles de cantidad (+/-)
- Botón para eliminar productos
- Resumen del pedido
- Campo para código promocional
- Botones de "Continuar comprando" y "Proceder al pago"
- **Renderizado dinámico** desde localStorage

### 6. **Página de Pago (pasarela-pago.html)**
- Formulario de información de envío
- Validación de campos obligatorios
- Resumen del pedido
- Cálculo de totales
- Procesamiento de pago simulado
- Aplicación de códigos promocionales

### 7. **Funcionalidades Adicionales**
- **Notificaciones**: Mensajes visuales al agregar productos
- **Navegación fluida**: Links entre todas las páginas
- **Búsqueda**: Campo de búsqueda funcional
- **Responsive**: Adaptable a todos los tamaños de pantalla
- **Dark Mode**: Soporte para tema oscuro

## 🚀 Cómo Usar el Sitio

### Para Usuarios:

1. **Explorar Productos**
   - Abre `inicio.html` en tu navegador
   - Navega por los productos destacados
   - Haz clic en "Shop Now" o navega a la página de productos

2. **Agregar al Carrito**
   - En cualquier página de productos, haz clic en "Add to Cart"
   - Verás una notificación confirmando que se agregó
   - El contador del carrito se actualiza automáticamente

3. **Ver el Carrito**
   - Haz clic en el icono del carrito en el header
   - Ajusta las cantidades con los botones +/-
   - Elimina productos con el icono de basura

4. **Finalizar Compra**
   - Haz clic en "Proceed to Checkout" desde el carrito
   - Completa el formulario de envío
   - Revisa el resumen del pedido
   - Haz clic en "Continue to Payment"

### Para Desarrolladores:

1. **Abrir el Proyecto**
   ```bash
   # Simplemente abre cualquier archivo HTML en tu navegador
   # No requiere servidor web, pero funciona mejor con uno
   ```

2. **Usar un Servidor Local (Recomendado)**
   ```bash
   # Opción 1: Python
   python -m http.server 8000

   # Opción 2: Node.js (npx)
   npx http-server

   # Opción 3: VS Code - Live Server extension
   # Instala la extensión y haz clic derecho > "Open with Live Server"
   ```

3. **Acceder al sitio**
   ```
   http://localhost:8000/inicio.html
   ```

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3 / Tailwind CSS**: Estilos y diseño responsive
- **JavaScript (ES6+)**: Funcionalidad interactiva
- **LocalStorage**: Persistencia de datos del carrito
- **Google Fonts**: Tipografía Inter
- **Material Symbols**: Iconografía

## 💾 Gestión de Datos

### LocalStorage Keys:
- `shoppingCart`: Array de productos en el carrito
- `shippingInfo`: Información de envío del usuario
- `darkMode`: Preferencia de tema (claro/oscuro)

### Estructura de un Producto:
```javascript
{
  id: 1,
  name: "Nombre del Producto",
  price: 99.99,
  image: "url_de_la_imagen",
  quantity: 1,
  category: "categoria"
}
```

## 📊 Características Técnicas

### Clase ShoppingCart (app.js)

**Métodos principales:**
- `addItem(product, quantity)`: Agrega un producto al carrito
- `removeItem(productId)`: Elimina un producto del carrito
- `updateQuantity(productId, quantity)`: Actualiza la cantidad
- `getTotal()`: Calcula el total del carrito
- `getShipping()`: Calcula el costo de envío
- `getTaxes()`: Calcula los impuestos (8%)
- `getFinalTotal()`: Total final con envío e impuestos
- `clear()`: Vacía el carrito

### Funciones de Inicialización

- `initializeProductListing()`: Configura la página de productos
- `initializeProductDetail()`: Configura la página de detalle
- `initializeCartPage()`: Renderiza el carrito
- `initializeCheckoutPage()`: Configura el checkout

## 🎨 Personalización

### Cambiar Colores:
Edita las configuraciones de Tailwind en cada archivo HTML:
```javascript
colors: {
  "primary": "#135bec",        // Color principal
  "accent": "#FF7F50",         // Color de acento
  "background-light": "#f6f6f8", // Fondo claro
  "background-dark": "#101622"   // Fondo oscuro
}
```

### Agregar Productos:
Edita el array `products` en `app.js`:
```javascript
const products = [
    { 
      id: 11, 
      name: "Nuevo Producto", 
      price: 99.99, 
      image: "url", 
      category: "categoria" 
    },
    // ... más productos
];
```

### Cambiar Tasa de Impuestos:
En `app.js`, método `getTaxes()`:
```javascript
getTaxes() {
    return this.getSubtotal() * 0.08; // Cambia 0.08 a tu tasa
}
```

## 🧪 Pruebas

### Código Promocional de Prueba:
- Código: `DESCUENTO10`
- Descuento: 10%

### Flujo de Prueba Completo:
1. Agregar 2-3 productos al carrito
2. Ir al carrito y ajustar cantidades
3. Aplicar código promocional
4. Proceder al checkout
5. Completar formulario con datos de prueba
6. Confirmar orden

## 📱 Compatibilidad

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Móviles (iOS Safari, Chrome Mobile)

## 🐛 Resolución de Problemas

### El carrito no guarda los productos:
- Verifica que localStorage esté habilitado en tu navegador
- Abre la consola del navegador (F12) para ver errores

### Las imágenes no cargan:
- Verifica tu conexión a internet
- Las imágenes están alojadas en Google (requiere conexión)

### Los estilos no se ven correctamente:
- Verifica que Tailwind CSS se cargue desde el CDN
- Comprueba tu conexión a internet

## 📝 Notas Adicionales

- **Seguridad**: Este es un proyecto de demostración. En producción, NO almacenes información sensible en localStorage.
- **Pagos**: El procesamiento de pagos está simulado. Para producción, integra una pasarela de pago real (Stripe, PayPal, etc.)
- **Base de Datos**: Los productos están hardcodeados. Para producción, conecta a una API o base de datos real.

## 🤝 Contribuciones

Este proyecto es parte de un ejercicio académico. Las sugerencias y mejoras son bienvenidas.

## 📄 Licencia

Este proyecto es de uso educativo.

---

**Desarrollado con ❤️ para el curso GA6-220501096-AA3-EV02**

**Última actualización**: Noviembre 2025
#   P r o g r a m a - g i t 2  
 #   P r o g r a m a - g i t 2  
 