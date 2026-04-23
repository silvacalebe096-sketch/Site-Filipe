// Inicialização das animações de Scroll
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        once: true, // Animado apenas na primeira vez que aparece
        offset: 150
    });
});

// Feedback de Carrinho
let cartCount = 0;
function updateCart() {
    cartCount++;
    const badge = document.getElementById('cart-badge');
    badge.innerText = cartCount;
    
    // Animação de pulso no ícone do carrinho
    const icon = document.querySelector('.cart-icon');
    icon.style.transform = 'scale(1.3)';
    setTimeout(() => { icon.style.transform = 'scale(1)'; }, 200);
}

// Efeito de Transparência no Header (opcional se quiser solidez total)
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 100) {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
    } else {
        header.style.boxShadow = "none";
    }
});