console.log("Script funcionando");

emailjs.init({
    publicKey: "KM3XfM7ebzYv--wSj"
});

console.log("EmailJS iniciado correctamente");
// Vibración
function vibrar() {

    if ("vibrate" in navigator) {

        navigator.vibrate([150, 80, 150]);

    }
}
// Ir a fecha.html
function irFecha(respuesta) {

    console.log("Respuesta seleccionada:", respuesta);
    localStorage.setItem("respuesta", respuesta);

    vibrar();
    confetti({
        particleCount: 180,
        spread: 100,
        origin: { y: 0.6 }
    });

    setTimeout(function () {
        window.location.href = "fecha.html";
    }, 1200);

}
// Botón No
const botonNo = document.getElementById("no");
console.log("Boton No:", botonNo);

if (botonNo) {

    botonNo.addEventListener("click", function () {

        alert("Si presionaste este, es porque tu instinto de otaku no te falló 😂");

    });

    botonNo.addEventListener("mouseover", moverBoton);
    botonNo.addEventListener("touchstart", moverBoton);

}

function moverBoton() {

    let x = Math.random() * (window.innerWidth - 120);
    let y = Math.random() * (window.innerHeight - 50);

    botonNo.style.position = "fixed";
    botonNo.style.left = x + "px";
    botonNo.style.top = y + "px";

}
// Página fecha.html
const botonAgendar = document.getElementById("agendar");

if (botonAgendar) {


    botonAgendar.addEventListener("click", function(e) {


        e.preventDefault();


        const fecha = document.getElementById("fecha").value;


        if (fecha == "") {

            alert("Selecciona una fecha primero 🌮");

            return;

        }


        vibrar();

        if (typeof confetti === "function") {


            confetti({

                particleCount: 300,

                spread: 150,

                startVelocity: 50,

                origin: { y: 0.6 }

            });


        }

        localStorage.setItem("fecha", fecha);

        const respuesta = localStorage.getItem("respuesta");
        const hora = new Date(fecha).toLocaleTimeString("es-MX", {

            hour: "2-digit",

            minute: "2-digit"

        });

        emailjs.send(

            "service_w1e8qut",
            "template_ltkruav",

            {

                respuesta: respuesta,

                fecha: fecha,

                hora: hora

            }

        )
        .then(function(response){
            console.log("ÉXITO");
            console.log(response);
        })

        .catch(function(error){
            console.log("ERROR");
            console.log(error);
        });

        setTimeout(function(){
            window.location.href = "confirmacion.html";
        },1200);

    });

}

// Página confirmación
const finalizar = document.getElementById("finalizar");

if(finalizar){
    finalizar.addEventListener("click", function(){
        localStorage.clear();
        window.location.href = "index.html";
    });
}