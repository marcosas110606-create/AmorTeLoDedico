// Variables globales
let currentImageIndex = 0;
let images = [];

// Elementos del DOM
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const galleryGrid = document.getElementById('galleryGrid');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeBtn = document.querySelector('.close');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Inicializar la página
document.addEventListener('DOMContentLoaded', function() {
    cargarImagenes();
    configurarEventos();
    crearCorazonesFlotantes();
    calcularDias();
});

// Cargar imágenes de la carpeta
function cargarImagenes() {
    // Esta función intenta cargar imágenes de la carpeta "images"
    // Los navegadores no pueden acceder directamente al sistema de archivos por seguridad
    // Por lo que las imágenes deben agregarse manualmente en el HTML o vía servidor
    
    // Solución: Buscar imágenes en la carpeta images (requiere servidor HTTP)
    fetch('images/')
        .then(response => response.text())
        .then(data => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, 'text/html');
            const links = doc.querySelectorAll('a');
            
            images = Array.from(links)
                .map(link => link.href)
                .filter(href => /\.(jpg|jpeg|png|gif|webp)$/i.test(href))
                .map(href => href.replace(window.location.origin + '/', ''));
            
            mostrarGaleria();
        })
        .catch(() => {
            // Si no funciona fetch (por ejemplo al abrir con file://), intentamos cargar las imágenes ya presentes en el HTML
            console.log('No se pudo listar la carpeta images/; se intentará leer imágenes desde el HTML');
            cargarDesdeHTML();
        });
}

// Cargar imágenes ya insertadas en el HTML (si las pusiste manualmente)
function cargarDesdeHTML() {
    if (!galleryGrid) return mostrarMensajeImagenes();
    const imgs = galleryGrid.querySelectorAll('img');
    images = Array.from(imgs).map(img => img.getAttribute('src'));
    if (images.length) {
        mostrarGaleria();
    } else {
        mostrarMensajeImagenes();
    }
}

// Mostrar galería de imágenes
function mostrarGaleria() {
    if (images.length === 0) {
        mostrarMensajeImagenes();
        return;
    }
    
    galleryGrid.innerHTML = '';
    
    images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `<img src="${image}" alt="Foto ${index + 1}" data-index="${index}">`;
        
        item.addEventListener('click', function() {
            abrirModal(index);
        });
        
        galleryGrid.appendChild(item);
    });
}

// Mostrar mensaje de instrucciones si no hay imágenes
function mostrarMensajeImagenes() {
    galleryGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: rgba(255,255,255,0.9); border-radius: 15px;">
            <h3 style="color: #e91e63; margin-bottom: 15px; font-size: 1.5rem;">📸 Agrega tus fotos especiales</h3>
            <p style="color: #666; font-size: 1.1rem;">
                Para que tu novia vea las fotos:<br><br>
                ✅ Coloca las imágenes en la carpeta <strong>images</strong><br>
                ✅ Soporta formatos: JPG, PNG, GIF, WEBP<br><br>
                <strong>Pasos:</strong><br>
                1. Abre la carpeta <strong>"images"</strong> en tu computadora<br>
                2. Copia las fotos que quieras mostrar allí<br>
                3. Recarga la página (F5 o Ctrl+R)<br><br>
                Las imágenes aparecerán automáticamente en la galería.
            </p>
        </div>
    `;
}

// Configurar eventos
function configurarEventos() {
    // Control de música
    musicToggle.addEventListener('click', function() {
        if (backgroundMusic.paused) {
            backgroundMusic.play();
            musicToggle.textContent = '⏸️ Pausar Música';
            musicToggle.classList.add('playing');
        } else {
            backgroundMusic.pause();
            musicToggle.textContent = '🎵 Reproducir Música';
            musicToggle.classList.remove('playing');
        }
    });

    // Modal
    closeBtn.addEventListener('click', cerrarModal);
    prevBtn.addEventListener('click', imagenAnterior);
    nextBtn.addEventListener('click', imagenSiguiente);
    
    imageModal.addEventListener('click', function(event) {
        if (event.target === imageModal) {
            cerrarModal();
        }
    });

    // Navegación con teclado
    document.addEventListener('keydown', function(event) {
        if (!imageModal.classList.contains('show')) return;
        
        if (event.key === 'ArrowLeft') imagenAnterior();
        if (event.key === 'ArrowRight') imagenSiguiente();
        if (event.key === 'Escape') cerrarModal();
    });
}

// Funciones del modal
function abrirModal(index) {
    if (images.length === 0) return;
    
    currentImageIndex = index;
    mostrarImagenModal();
    imageModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function cerrarModal() {
    imageModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function mostrarImagenModal() {
    const image = images[currentImageIndex];
    modalImage.src = image;
    document.getElementById('modalCaption').textContent = `Foto ${currentImageIndex + 1} de ${images.length}`;
}

function imagenAnterior() {
    if (images.length === 0) return;
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    mostrarImagenModal();
}

function imagenSiguiente() {
    if (images.length === 0) return;
    currentImageIndex = (currentImageIndex + 1) % images.length;
    mostrarImagenModal();
}

// Crear corazones flotantes
function crearCorazonesFlotantes() {
    const floatingHeartsContainer = document.querySelector('.floating-hearts');
    const corazones = ['❤️', '💕', '💗', '💖', '💝'];
    
    setInterval(() => {
        const corazon = document.createElement('div');
        corazon.className = 'heart';
        corazon.textContent = corazones[Math.floor(Math.random() * corazones.length)];
        corazon.style.left = Math.random() * 100 + '%';
        corazon.style.animationDuration = (Math.random() * 5 + 8) + 's';
        
        floatingHeartsContainer.appendChild(corazon);
        
        setTimeout(() => {
            corazon.remove();
        }, 13000);
    }, 2000);
}

// Calcular días exactos juntos
function calcularDias() {
    // Aquí debes cambiar la fecha de inicio de la relación
    // Formato: new Date('YYYY-MM-DD')
    // Por ejemplo: new Date('2022-01-07') si comenzaron el 7 de enero de 2022
    
    const startDate = new Date('2022-01-07'); // ⬅️ CAMBIA ESTA FECHA A LA TUYA
    const today = new Date();
    
    let years = today.getFullYear() - startDate.getFullYear();
    let months = today.getMonth() - startDate.getMonth();
    let days = today.getDate() - startDate.getDate();
    
    // Ajustar días y meses si es necesario
    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }
    
    if (months < 0) {
        years--;
        months += 12;
    }
    
    // Mostrar en la página
    document.getElementById('daysCount').textContent = days;
    
    // Actualizar cada día a medianoche
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const timeUntilMidnight = tomorrow - now;
    
    setTimeout(() => {
        calcularDias(); // Recalcular a la medianoche
    }, timeUntilMidnight);
}

// Autoplay de música (opcional)
// Descomenta la siguiente línea para que la música inicie automáticamente
// window.addEventListener('load', () => {
//     backgroundMusic.play();
//     musicToggle.textContent = '⏸️ Pausar Música';
//     musicToggle.classList.add('playing');
// });
