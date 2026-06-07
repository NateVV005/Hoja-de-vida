document.addEventListener("DOMContentLoaded", () => {
    
    // 1. CAPTURA DE ELEMENTOS DEL DOM
    // Buscamos la foto por su ID único asignado en el HTML
    const fotoPerfil = document.getElementById("btnVerificar");
    const modal = document.getElementById("photoModal");
    const modalImg = document.getElementById("modalImg");
    const botonCerrar = document.getElementById("closeModal");

    // 2. ACCIÓN: ABRIR LA FOTO EN GRANDE
    if (fotoPerfil && modal && modalImg) {
        fotoPerfil.addEventListener("click", () => {
            modal.style.display = "flex";  // Cambia el estilo CSS para mostrar el contenedor oculto
            modalImg.src = fotoPerfil.src; // Copia dinámicamente la ruta de la imagen actual
            console.log("DOM: Se amplió la foto de perfil correctamente.");
        });
    }

    // 3. ACCIÓN: CERRAR LA VENTANA EMERGENTE
    if (botonCerrar && modal) {
        // Cerrar al hacer clic en la "X"
        botonCerrar.addEventListener("click", () => {
            modal.style.display = "none";  // Oculta el contenedor cambiando el display
        });

        // Cerrar automáticamente si se hace clic en cualquier espacio oscuro del fondo
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }
});