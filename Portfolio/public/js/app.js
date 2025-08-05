 const menuIcon = document.getElementById('menuIcon');
        const menu = document.getElementById('menu');

        menuIcon.addEventListener('click', () => {
            menu.classList.toggle('hidden');
            menu.classList.toggle('flex');
            menu.classList.toggle('flex-col'); // Pour affichage en colonne sur mobile
            menu.classList.toggle('gap-4');    // Ajoute un peu d'espacement
        });