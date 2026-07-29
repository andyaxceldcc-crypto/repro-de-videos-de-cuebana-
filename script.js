// ===== FECHA ACTUAL =====
function mostrarFecha() {
    const ahora = new Date();
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const fecha = ahora.toLocaleDateString('es-ES', opciones);
    document.getElementById('fechaActual').textContent = fecha.charAt(0).toUpperCase() + fecha.slice(1);
}
mostrarFecha();

// ===== CAMBIAR VIDEO =====
function changeVideo(btn) {
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const url = btn.getAttribute('data-url');
    document.getElementById('videoFrame').src = url;
}

// ===== REACCIONES =====
function react(el) {
    const countSpan = el.querySelector('.count');
    let count = parseInt(countSpan.textContent);

    if (el.classList.contains('active')) {
        el.classList.remove('active');
        if (count > 0) countSpan.textContent = count - 1;
    } else {
        el.closest('.reactions').querySelectorAll('.reaction-item').forEach(item => {
            item.classList.remove('active');
        });
        el.classList.add('active');
        countSpan.textContent = count + 1;
    }
}

// ===== COMENTARIOS =====
function addComment() {
    const input = document.getElementById('commentInput');
    const text = input.value.trim();
    if (!text) return;

    const list = document.getElementById('commentList');
    const li = document.createElement('li');
    const avatarLetter = text.charAt(0).toUpperCase();
    const ahora = new Date();
    const hora = ahora.getHours().toString().padStart(2, '0') + ':' +
        ahora.getMinutes().toString().padStart(2, '0');

    li.innerHTML = `
        <div class="avatar">${avatarLetter}</div>
        <div class="body">
            <span class="name">Anónimo</span>
            <span class="time">${hora}</span>
            <div class="text">${text}</div>
        </div>
    `;
    list.prepend(li);
    input.value = '';

    const countSpan = document.querySelector('.comments h3 span');
    const current = parseInt(countSpan.textContent.match(/\d+/)[0]);
    countSpan.textContent = `(${current + 1})`;
}

// ===== ENTER PARA COMENTAR =====
document.getElementById('commentInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addComment();
});

// ===== RECARGAR IFRAME SI FALLA =====
document.getElementById('videoFrame').addEventListener('error', function() {
    console.log('⚠️ Recargando reproductor...');
    setTimeout(() => {
        const src = this.src;
        this.src = '';
        setTimeout(() => {
            this.src = src;
        }, 500);
    }, 3000);
});

// ===== CONSOLA =====
console.log('🎬 AndyAxelTV - La Odisea (2026)');
console.log('📸 Síguenos en Instagram: @andyaxeltv');