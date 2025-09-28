document.addEventListener("DOMContentLoaded", function() {
    // --- Desplazamiento Suave para los enlaces de navegación ---
    const links = document.querySelectorAll("nav ul li a");

    for (const link of links) {
        link.addEventListener("click", function(event) {
            // Prevenir el comportamiento por defecto del enlace
            event.preventDefault();

            // Obtener el id del objetivo (ej: #sobre-mi)
            const targetId = this.getAttribute("href");
            const targetElement = document.querySelector(targetId);

            // Calcular la posición del elemento
            const headerOffset = 60; // Altura del header para ajustar la posición
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            // Desplazamiento suave
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        });
    }

    // --- Efecto de máquina de escribir ---
    // (Este efecto se controla principalmente con CSS,
    // pero podrías expandirlo aquí si fuera necesario)
    // Por ejemplo, para cambiar el texto dinámicamente:
    const typewriterElement = document.querySelector('.maquina-escribir');
    const texts = ["Desarrollador de Software", "Estudiante de Programación", "Entusiasta de la Tecnología"];
    let textIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < texts[textIndex].length) {
            typewriterElement.textContent += texts[textIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        } else {
            setTimeout(erase, 2000);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typewriterElement.textContent = texts[textIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50);
        } else {
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(type, 500);
        }
    }
    
    // El efecto de CSS es más simple, este es un extra.
    // Para usar el efecto CSS, comenta o elimina esta sección de JS
    // y descomenta la animación en el CSS si la has quitado.
    
    // Si prefieres la versión de solo CSS, puedes borrar desde aquí...
    typewriterElement.textContent = ""; // Limpiar el texto inicial para el efecto JS
    type();
    // ...hasta aquí.
});