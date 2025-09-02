function openModal(id) {
    document.getElementById(id).style.display = "block";
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

// cerrar si se hace click fuera
window.onclick = function (event) {
    const modals = document.querySelectorAll(".modal");
    modals.forEach((modal) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
};

function enviarCorreo() {
    const nombre = document.getElementById("nombre").value.trim();
    const asunto = document.getElementById("asunto").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !asunto || !mensaje) {
        alert("Por favor completa todos los campos.");
        return;
    }

    const destinatario = "arriaza.mino@gmail.com";
    const subject = encodeURIComponent(asunto);
    const body = encodeURIComponent(`Hola, soy ${nombre}.\n\n${mensaje}`);

    window.location.href = `mailto:${destinatario}?subject=${subject}&body=${body}`;
}

function enviarWhatsApp() {
    const nombre = document.getElementById("nombre").value.trim();
    const asunto = document.getElementById("asunto").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !asunto || !mensaje) {
        alert("Por favor completa todos los campos.");
        return;
    }

    const telefono = "56963422132"; // tu número sin +
    const texto = `Hola! Soy ${nombre}.\nAsunto: ${asunto}.\n\n${mensaje}`;
    const encoded = encodeURIComponent(texto);
    const url = `https://api.whatsapp.com/send?phone=${telefono}&text=${encoded}`;

    window.open(url, "_blank");
}