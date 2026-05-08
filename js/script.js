// Yazılım Cafe - Mobil Menü Scripti
// Bu script, mobil görünümde hamburger menünün açılıp kapanmasını sağlar.

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('nav ul');

    // Hamburger ikonuna tıklandığında çalışır
    hamburger.addEventListener('click', () => {
        // 'active' class'ını ekleyip çıkararak menüyü gösterir/gizler
        navMenu.classList.toggle('active');
        
        // İkonu değiştirebiliriz (isteğe bağlı)
        if(navMenu.classList.contains('active')) {
            hamburger.innerHTML = '&times;'; // Kapatma ikonu (X)
        } else {
            hamburger.innerHTML = '&#9776;'; // Hamburger ikonu
        }
    });

    // Menü linklerine tıklandığında menüyü kapat
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.innerHTML = '&#9776;';
        });
    });
});
