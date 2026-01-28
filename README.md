# 🛍️ LUVIÉ - Fashion & Luxury E-commerce

Sistema de e-commerce completamente funcional con diseño profesional estilo Amazon/Temu.

## ✨ Características Principales

### 1. **Modal de Productos (Estilo Amazon/Temu)**
- Galería de imágenes con zoom
- Selector de talla y color
- Control de cantidad
- Información de stock en tiempo real
- Calificaciones y reseñas
- Información de envío gratuito
- Devoluciones sin costo
- Precios destacados con descuentos

### 2. **Sistema de Autenticación**
- ✅ Login con email y contraseña
- ✅ Registro de nuevos usuarios
- ✅ Persistencia de sesión (localStorage)
- ✅ Menú desplegable de usuario
- ✅ Logout

### 3. **Carrito de Compras**
- ✅ Añadir/eliminar productos
- ✅ Modificar cantidades
- ✅ Cálculo automático de impuestos (IVA 21%)
- ✅ Total en tiempo real
- ✅ Vista lateral del carrito

### 4. **Sistema de Pago Completo**
- ✅ Modal de pago profesional
- ✅ Métodos de pago: PayPal, Visa, MasterCard
- ✅ Validación de dirección completa
  - Dirección
  - Ciudad
  - Provincia/Estado
  - Código postal
  - País
  - Apartamento (opcional)
- ✅ Resumen de orden
- ✅ Confirmación de compra

### 5. **Características Adicionales**
- ✅ Sistema de favoritos
- ✅ Notificaciones visuales mejoradas
- ✅ Diseño responsive
- ✅ Animaciones suaves
- ✅ Historial de órdenes (localStorage)

## 🎨 Diseño Visual

- **Colores**: Rojo oscuro (#8B0000) + Blanco + Dorado (#FFD700)
- **Tipografía**: Segoe UI, profesional y moderna
- **Layout**: Grid responsive, compatible con todos los dispositivos
- **Animaciones**: Transiciones suaves y efectos hover elegantes

## 📋 Cómo Usar

### Registrarse
1. Haz clic en **"Registrarse"** en la esquina superior derecha
2. Completa: nombre, email, contraseña
3. Confirma tu contraseña
4. ¡Listo! Tu cuenta está creada

### Comprar Productos
1. Navega el catálogo de productos
2. Haz clic en un producto para abrir el modal
3. Selecciona:
   - **Talla** (XS, S, M, L, XL)
   - **Color** (varios disponibles)
   - **Cantidad** (usa los botones +/-)
4. Haz clic en **"Añadir al Carrito"**
5. Continúa comprando o ve al carrito

### Pagar
1. Abre tu carrito (ícono superior derecho)
2. Haz clic en **"Proceder al Pago"**
3. Completa:
   - Datos personales (nombre, email, teléfono)
   - Dirección de envío completa
4. Selecciona método de pago:
   - **PayPal**: Serás redirigido a PayPal
   - **Tarjeta**: Ingresa datos de tu tarjeta
5. Revisa el resumen y confirma
6. ¡Compra completada!

## 🔐 Seguridad

- ✅ Validación de email en formato correcto
- ✅ Campos requeridos marcados
- ✅ Mensajes de error específicos
- ✅ Confirmación visual de acciones
- ✅ Datos guardados en localStorage (local)

## 📁 Estructura de Archivos

```
Nueva carpeta/
├── index.html       (Estructura HTML y estilos CSS)
├── app.js          (Lógica JavaScript)
├── SISTEMA_PAGO.md (Documentación anterior)
└── README.md       (Este archivo)
```

## 🚀 Funciones JavaScript Principales

### Productos
- `openProductModal(productId)` - Abre modal del producto
- `changeMainImage(img)` - Cambia imagen principal
- `selectSize(size, btn)` - Selecciona talla
- `selectColor(color, btn)` - Selecciona color
- `addToCartFromModal()` - Añade al carrito

### Carrito
- `openCart()` - Abre el carrito
- `closeCart()` - Cierra el carrito
- `updateCartUI()` - Actualiza visualización
- `addToCart(productId)` - Añade producto
- `removeFromCart(index)` - Elimina producto

### Pago
- `openPaymentModal()` - Abre modal de pago
- `validatePaymentForms()` - Valida datos
- `processPaymentCard()` - Procesa tarjeta
- `processPaymentPayPal()` - Procesa PayPal
- `completePayment(order)` - Completa la orden

### Autenticación
- `handleLogin(e)` - Procesa login
- `handleRegister(e)` - Procesa registro
- `logout()` - Cierra sesión
- `checkLoggedInUser()` - Verifica usuario activo

## 💾 Datos Persistentes

Los siguientes datos se guardan en localStorage:

```javascript
{
    luvieCurrentUser: { id, name, email, password },
    luvieUsers: [ { id, name, email, password }, ... ],
    luvieOrders: [ { id, date, customer, items, total, ... }, ... ]
}
```

## 📱 Responsive

- ✅ Móvil (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)

## 🎯 Productos Disponibles

1. **Vestido de Noche Elegante** - $189.99 (antes $249.99)
2. **Abrigo de Lana Premium** - $299.99 (antes $399.99)
3. **Blusa de Seda Italiana** - $129.99 (antes $179.99)
4. **Falda Midi de Seda** - $149.99 (antes $199.99)

## ⚙️ Configuración

Para cambiar colores, edita las variables CSS en `index.html`:

```css
:root {
    --primary: #8B0000;      /* Rojo principal */
    --secondary: #000000;    /* Negro */
    --accent: #FFFFFF;       /* Blanco */
    --gold: #FFD700;         /* Dorado */
}
```

## 🐛 Solución de Problemas

### El carrito no se actualiza
- Limpia el cache del navegador
- Abre la consola (F12) y verifica errores

### Problemas al pagar
- Asegúrate de estar logueado
- Completa TODOS los campos requeridos
- Verifica que el email sea válido (formato: usuario@dominio.com)

### Los estilos no se ven correctamente
- Recarga la página (Ctrl+F5)
- Verifica que index.html esté en la misma carpeta

## 📞 Contacto

Para soporte, contacta con nosotros a través del formulario en la sección "Contacto" del sitio.

---

**Versión**: 1.0  
**Última actualización**: 22 de Enero, 2026  
**Estado**: ✅ Completamente Funcional
