
window.onload = function () {

    // INPUTS
    const rosas = document.getElementById("rosas");
    const girasoles = document.getElementById("girasoles");
    const tulipanes = document.getElementById("tulipanes");
    const extras = document.getElementById("extras");

    // PRECIOS
    const precioRosa = 35;
    const precioGirasol = 45;
    const precioTulipan = 40;

    // FUNCION
    function actualizarCotizacion() {

        // CANTIDADES
        let cantidadRosas = parseInt(rosas.value) || 0;
        let cantidadGirasoles = parseInt(girasoles.value) || 0;
        let cantidadTulipanes = parseInt(tulipanes.value) || 0;

        // TOTALES
        let totalRosas = cantidadRosas * precioRosa;
        let totalGirasoles = cantidadGirasoles * precioGirasol;
        let totalTulipanes = cantidadTulipanes * precioTulipan;

        let totalFinal =
            totalRosas +
            totalGirasoles +
            totalTulipanes;

        // ROSAS
        document.getElementById("cantidadRosas").innerHTML =
            cantidadRosas + " flores";

        document.getElementById("precioRosas").innerHTML =
            "$" + totalRosas;

        // GIRASOLES
        document.getElementById("cantidadGirasoles").innerHTML =
            cantidadGirasoles + " flores";

        document.getElementById("precioGirasoles").innerHTML =
            "$" + totalGirasoles;

        // TULIPANES
        document.getElementById("cantidadTulipanes").innerHTML =
            cantidadTulipanes + " flores";

        document.getElementById("precioTulipanes").innerHTML =
            "$" + totalTulipanes;

        // EXTRAS
        if (extras.value == "") {

            document.getElementById("textoExtra").innerHTML =
                "Sin agregar";

        } else {

            document.getElementById("textoExtra").innerHTML =
                extras.value;
        }

        // TOTAL
        document.getElementById("totalFinal").innerHTML =
            "$" + totalFinal;
    }

    // EVENTOS
    rosas.addEventListener("input", actualizarCotizacion);

    girasoles.addEventListener("input", actualizarCotizacion);

    tulipanes.addEventListener("input", actualizarCotizacion);

    extras.addEventListener("input", actualizarCotizacion);

    // INICIAR
    actualizarCotizacion();
};


// =====================================
// WHATSAPP
// =====================================

function enviarWhatsApp() {

    let rosas = document.getElementById("rosas").value;

    let girasoles = document.getElementById("girasoles").value;

    let tulipanes = document.getElementById("tulipanes").value;

    let extras = document.getElementById("extras").value;

    let mensaje = "Hola, quiero cotizar un ramo:%0A%0A";

    mensaje += "🌹 Rosas: " + rosas + "%0A";

    mensaje += "🌻 Girasoles: " + girasoles + "%0A";

    mensaje += "🌷 Tulipanes: " + tulipanes + "%0A";

    if (extras != "") {

        mensaje += "%0A✨ Idea personalizada:%0A";

        mensaje += extras;
    }

    // CAMBIAR NUMERO
    let telefono = "525610255778";

    let url =
        "https://wa.me/" +
        telefono +
        "?text=" +
        mensaje;

    window.open(url, "_blank");
}