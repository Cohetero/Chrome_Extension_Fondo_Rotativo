const fondo = document.getElementById("fondo");

chrome.storage.local.get(["currentIndex"], (data) => {
    const index = data.currentIndex ?? 0;
    fondo.style.backgroundImage = `url('img/fondo${index + 1}.jpg')`;
});

function actualizarReloj() {
    const reloj = document.getElementById("reloj");
    const ahora = new Date();
    const horas = ahora.getHours().toString().padStart(2, '0');
    const minutos = ahora.getMinutes().toString().padStart(2, '0');
    const segundos = ahora.getSeconds().toString().padStart(2, '0');
    reloj.textContent = `${horas}:${minutos}:${segundos}`;
}

setInterval(actualizarReloj, 1000);
actualizarReloj();