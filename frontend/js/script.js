/*
=========================================================
    CURRICULUM VITAE PREMIUM
    script.js
=========================================================
*/

document.addEventListener("DOMContentLoaded", () => {

    const btnDownload = document.getElementById("downloadPDF");
    const cv = document.getElementById("cv");

    if (!btnDownload || !cv) {
        console.error("No se encontró el botón o el contenedor del CV.");
        return;
    }

    /*
    =========================================================
        ESPERAR A QUE TODAS LAS IMÁGENES CARGUEN
    =========================================================
    */

    function waitImages(container) {

        const images = container.querySelectorAll("img");

        const promises = [];

        images.forEach(img => {

            if (img.complete) return;

            promises.push(
                new Promise(resolve => {

                    img.onload = resolve;
                    img.onerror = resolve;

                })
            );

        });

        return Promise.all(promises);

    }

    /*
    =========================================================
        OBTENER FECHA
    =========================================================
    */

    function currentDate() {

        const now = new Date();

        return now.toLocaleDateString("es-EC", {

            year: "numeric",
            month: "2-digit",
            day: "2-digit"

        });

    }

    /*
    =========================================================
        NOMBRE DEL ARCHIVO
    =========================================================
    */

    function filename() {

        const name =
            document.querySelector(".header h1")?.textContent.trim()
            || "Curriculum";

        return `${name.replace(/\s+/g, "_")}_${currentDate()}.pdf`;

    }

    /*
    =========================================================
        EFECTO DEL BOTÓN
    =========================================================
    */

    function loading(state = true) {

        if (state) {

            btnDownload.disabled = true;

            btnDownload.innerHTML =
                `<i class="fa-solid fa-spinner fa-spin"></i>
                 Generando PDF...`;

        } else {

            btnDownload.disabled = false;

            btnDownload.innerHTML =
                `<i class="fa-solid fa-file-pdf"></i>
                 Descargar PDF`;

        }

    }

    /*
    =========================================================
        CONFIGURACIÓN HTML2PDF
    =========================================================
    */

    const pdfOptions = {

        margin: 0,

        filename: filename(),

        image: {

            type: "jpeg",
            quality: 1

        },

        html2canvas: {
            scale: 2,
            useCORS: true,
            allowTaint: false,
            logging: false,
            removeContainer: true,
            foreignObjectRendering: false
        },

        jsPDF: {

            unit: "mm",

            format: "a4",

            orientation: "portrait",

            compress: true

        },

        pagebreak: {

            mode: [

                "avoid-all",

                "css",

                "legacy"

            ]

        }

    };

    /*
    =========================================================
        EXPORTAR PDF
    =========================================================
    */

    async function exportPDF() {

        try {

            loading(true);

            await waitImages(cv);

            await new Promise(resolve =>
                setTimeout(resolve, 300)
            );

            pdfOptions.filename = filename();
            
            await html2pdf()

                .set(pdfOptions)

                .from(cv)

                .save();

        }

        catch (error) {

            console.error(error);

            alert(
                "Ocurrió un error al generar el PDF."
            );

        }

        finally {

            loading(false);

        }

    }

    /*
    =========================================================
        EVENTO BOTÓN
    =========================================================
    */

    btnDownload.addEventListener("click", exportPDF);

    /*
    =========================================================
        PREVENIR ARRASTRAR IMAGEN
    =========================================================
    */

    document.querySelectorAll("img").forEach(img => {

        img.setAttribute("draggable", "false");

    });

    /*
    =========================================================
        EFECTO SCROLL
    =========================================================
    */

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.15

    });

    document.querySelectorAll(".section").forEach(section => {

        observer.observe(section);

    });

});