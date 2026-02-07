// PRODUCTOS DE LA CAFETERÍA
const productos = [
    {
        id: 1,
        nombre: 'Espresso Doble',
        descripcion: 'Intenso café italiano preparado con granos seleccionados de origen único. Perfecto para los amantes del café puro.',
        precio: 2.50,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 2,
        nombre: 'Cappuccino Premium',
        descripcion: 'Espresso con leche vaporizada y espuma sedosa. Arte latte incluido en cada taza.',
        precio: 3.50,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 3,
        nombre: 'Latte Macchiato',
        descripcion: 'Suave combinación de espresso con abundante leche vaporizada. Ideal para cualquier momento del día.',
        precio: 3.80,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 4,
        nombre: 'Flat White',
        descripcion: 'Café de especialidad con microespuma aterciopelada. Equilibrio perfecto entre café y leche.',
        precio: 3.60,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 5,
        nombre: 'Cold Brew',
        descripcion: 'Café frío de extracción en frío durante 24 horas. Suave, dulce y refrescante.',
        precio: 4.20,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 6,
        nombre: 'Affogato',
        descripcion: 'Espresso caliente servido sobre helado de vainilla artesanal. Un postre perfecto.',
        precio: 4.50,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 7,
        nombre: 'Croissant Mantequilla',
        descripcion: 'Croissant francés recién horneado con mantequilla premium. Crujiente por fuera, tierno por dentro.',
        precio: 2.20,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 8,
        nombre: 'Tarta de Queso',
        descripcion: 'Cheesecake cremoso con base de galleta y frutos rojos naturales. Nuestra especialidad de la casa.',
        precio: 4.80,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 9,
        nombre: 'Brownie Chocolate',
        descripcion: 'Brownie de chocolate belga con nueces pecanas. Intenso sabor y textura perfecta.',
        precio: 3.90,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    },
    {
        id: 10,
        nombre: 'Sandwich Club',
        descripcion: 'Sandwich gourmet con pan artesanal, pollo, aguacate, bacon y vegetales frescos.',
        precio: 6.50,
        imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
    }
];

// CARRITO
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// INICIALIZAR AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', () => {
    cargarProductos();
    actualizarCarrito();
    configurarMenuMobile();
    configurarFormulario();
    configurarScrollReveal();
});

// CARGAR PRODUCTOS EN EL GRID
function cargarProductos() {
    const productosGrid = document.getElementById('productosGrid');
    productosGrid.innerHTML = '';

    productos.forEach(producto => {
        const productoCard = document.createElement('div');
        productoCard.className = 'producto-card';
        productoCard.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-imagen">
            <div class="producto-info">
                <h3 class="producto-nombre">${producto.nombre}</h3>
                <p class="producto-descripcion">${producto.descripcion}</p>
                <div class="producto-footer">
                    <span class="producto-precio">€${producto.precio.toFixed(2)}</span>
                    <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">
                        Agregar
                    </button>
                </div>
            </div>
        `;
        productosGrid.appendChild(productoCard);
    });
}

// AGREGAR PRODUCTO AL CARRITO
function agregarAlCarrito(idProducto) {
    const producto = productos.find(p => p.id === idProducto);
    const itemExistente = carrito.find(item => item.id === idProducto);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    guardarCarrito();
    actualizarCarrito();
    mostrarNotificacion('Producto agregado al carrito');
}

// ACTUALIZAR VISUALIZACIÓN DEL CARRITO
function actualizarCarrito() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const subtotalElement = document.getElementById('subtotal');
    const ivaElement = document.getElementById('iva');
    const totalElement = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Actualizar contador
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    cartCount.textContent = totalItems;

    // Calcular totales
    const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const iva = subtotal * 0.21;
    const total = subtotal + iva;

    subtotalElement.textContent = `€${subtotal.toFixed(2)}`;
    ivaElement.textContent = `€${iva.toFixed(2)}`;
    totalElement.textContent = `€${total.toFixed(2)}`;

    // Renderizar items del carrito
    if (carrito.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Tu carrito está vacío</div>';
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        cartItems.innerHTML = carrito.map(item => `
            <div class="cart-item">
                <img src="${item.imagen}" alt="${item.nombre}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-nombre">${item.nombre}</div>
                    <div class="cart-item-precio">€${item.precio.toFixed(2)}</div>
                    <div class="cart-item-controles">
                        <button class="btn-cantidad" onclick="actualizarCantidad(${item.id}, -1)">-</button>
                        <span class="cantidad-valor">${item.cantidad}</span>
                        <button class="btn-cantidad" onclick="actualizarCantidad(${item.id}, 1)">+</button>
                        <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})" title="Eliminar">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// ACTUALIZAR CANTIDAD DE PRODUCTO
function actualizarCantidad(idProducto, cambio) {
    const item = carrito.find(item => item.id === idProducto);
    
    if (item) {
        item.cantidad += cambio;
        
        if (item.cantidad <= 0) {
            eliminarDelCarrito(idProducto);
        } else {
            guardarCarrito();
            actualizarCarrito();
        }
    }
}

// ELIMINAR PRODUCTO DEL CARRITO
function eliminarDelCarrito(idProducto) {
    carrito = carrito.filter(item => item.id !== idProducto);
    guardarCarrito();
    actualizarCarrito();
    mostrarNotificacion('Producto eliminado del carrito');
}

// GUARDAR CARRITO EN LOCALSTORAGE
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// TOGGLE MODAL CARRITO
function toggleCart() {
    const modalCart = document.getElementById('modalCart');
    modalCart.classList.toggle('active');
}

// ABRIR CARRITO AL HACER CLIC EN EL ICONO
document.getElementById('cartIcon').addEventListener('click', toggleCart);

// CERRAR CARRITO AL HACER CLIC FUERA
document.getElementById('modalCart').addEventListener('click', (e) => {
    if (e.target.id === 'modalCart') {
        toggleCart();
    }
});

// FINALIZAR PEDIDO
function checkout() {
    if (carrito.length === 0) {
        alert('El carrito está vacío');
        return;
    }

    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0) * 1.21;
    
    // Crear mensaje para WhatsApp
    let mensaje = '🛒 *Nuevo Pedido Dreams Coffee*%0A%0A';
    carrito.forEach(item => {
        mensaje += `▪ ${item.nombre} x${item.cantidad} - €${(item.precio * item.cantidad).toFixed(2)}%0A`;
    });
    mensaje += `%0A*Total (IVA incluido):* €${total.toFixed(2)}%0A%0A_Gracias por tu pedido_`;

    // Abrir WhatsApp
    const numeroWhatsApp = '34600000000'; // Cambiar por el número real
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensaje}`, '_blank');

    // Limpiar carrito
    carrito = [];
    guardarCarrito();
    actualizarCarrito();
    toggleCart();
    mostrarNotificacion('Pedido enviado correctamente');
}

// CONFIGURAR MENÚ MOBILE
function configurarMenuMobile() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// SCROLL SUAVE
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// CONFIGURAR FORMULARIO DE CONTACTO
function configurarFormulario() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simular envío
        formMessage.textContent = '¡Mensaje enviado correctamente! Te responderemos pronto.';
        formMessage.className = 'form-message success';

        // Limpiar formulario
        form.reset();

        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
}

// NOTIFICACIONES
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #5B3A29;
        color: white;
        padding: 1.2rem 2rem;
        border-radius: 12px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideInUp 0.4s ease;
        font-weight: 600;
    `;
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);

    setTimeout(() => {
        notificacion.style.animation = 'fadeOut 0.4s ease';
        setTimeout(() => {
            document.body.removeChild(notificacion);
        }, 400);
    }, 2500);
}

// SCROLL REVEAL (ANIMACIONES AL HACER SCROLL)
function configurarScrollReveal() {
    const reveals = document.querySelectorAll('.producto-card, .testimonio-card, .galeria-item, .valor');
    
    const revealOnScroll = () => {
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('reveal', 'active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Ejecutar al cargar
}

// AÑADIR CLASE STICKY A LA NAVEGACIÓN AL HACER SCROLL
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        nav.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.1)';
    }
});

// ANIMACIONES CSS ADICIONALES
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);