window.document.getElementById("section1").style.display="flex";            //VISUALIZACIÓN POR DEFECTO PÁGINA PRINCIPAL
window.document.getElementById("section2").style.display="none";
window.document.getElementById("section3").style.display="none";
window.document.getElementById("section4").style.display="none";
window.document.getElementById("b1").style.backgroundColor="#D1B592";
window.document.getElementById("b1").style.color="#94011B";
window.document.getElementById("b2").style.backgroundColor="#94011B";
window.document.getElementById("b2").style.color="#D1B592";
window.document.getElementById("b3").style.backgroundColor="#94011B";
window.document.getElementById("b3").style.color="#D1B592";
window.document.getElementById("b4").style.backgroundColor="#94011B";
window.document.getElementById("b4").style.color="#D1B592";


function bcomic1() {                                                            //VISUALIZACIÓN AL PULSAR BOTÓN 1
    window.document.getElementById("section1").style.display="flex";                
    window.document.getElementById("section2").style.display="none";
    window.document.getElementById("section3").style.display="none";
    window.document.getElementById("section4").style.display="none";
    window.document.getElementById("b1").style.backgroundColor="#D1B592";
    window.document.getElementById("b1").style.color="#94011B";
    window.document.getElementById("b2").style.backgroundColor="#94011B";
    window.document.getElementById("b2").style.color="#D1B592";
    window.document.getElementById("b3").style.backgroundColor="#94011B";
    window.document.getElementById("b3").style.color="#D1B592";
    window.document.getElementById("b4").style.backgroundColor="#94011B";
    window.document.getElementById("b4").style.color="#D1B592";
}

function bcomic2() {                                            //VISUALIZACIÓN AL PULSAR BOTÓN 2
    window.document.getElementById("section1").style.display="none";
    window.document.getElementById("section2").style.display="flex";
    window.document.getElementById("section3").style.display="none";
    window.document.getElementById("section4").style.display="none";
    window.document.getElementById("b2").style.backgroundColor="#D1B592";
    window.document.getElementById("b2").style.color="#94011B";
    window.document.getElementById("b1").style.backgroundColor="#94011B";
    window.document.getElementById("b1").style.color="#D1B592";
    window.document.getElementById("b3").style.backgroundColor="#94011B";
    window.document.getElementById("b3").style.color="#D1B592";
    window.document.getElementById("b4").style.backgroundColor="#94011B";
    window.document.getElementById("b4").style.color="#D1B592";
}

function bcomic3() {                                        //VISUALIZACIÓN AL PULSAR BOTÓN 3
    window.document.getElementById("section1").style.display="none";
    window.document.getElementById("section2").style.display="none";
    window.document.getElementById("section3").style.display="flex";
    window.document.getElementById("section4").style.display="none";
    window.document.getElementById("b2").style.backgroundColor="#94011B";
    window.document.getElementById("b2").style.color="#D1B592";
    window.document.getElementById("b1").style.backgroundColor="#94011B";
    window.document.getElementById("b1").style.color="#D1B592";
    window.document.getElementById("b3").style.backgroundColor="#D1B592";
    window.document.getElementById("b3").style.color="#94011B";
    window.document.getElementById("b4").style.backgroundColor="#94011B";
    window.document.getElementById("b4").style.color="#D1B592";
}
function bcomic4() {                                    //VISUALIZACIÓN AL PULSAR BOTÓN 4
    window.document.getElementById("section1").style.display="none";
    window.document.getElementById("section2").style.display="none";
    window.document.getElementById("section3").style.display="none";
    window.document.getElementById("section4").style.display="flex";
    window.document.getElementById("b2").style.backgroundColor="#94011B";
    window.document.getElementById("b2").style.color="#D1B592";
    window.document.getElementById("b1").style.backgroundColor="#94011B";
    window.document.getElementById("b1").style.color="#D1B592";
    window.document.getElementById("b3").style.backgroundColor="#94011B";
    window.document.getElementById("b3").style.color="#D1B592";
    window.document.getElementById("b4").style.backgroundColor="#D1B592";
    window.document.getElementById("b4").style.color="#94011B";
}



function fechaHoy() {                               //FECHA ACTUALIZADA JS
    var fecha;
    var dia;
    var diames;
    var mes;
    var ano;

    var diaArrive;
    var mesArrive;
    


    fecha=new Date();
    

    dia=fecha.getDay();
    diames=fecha.getDate();
    mes=fecha.getMonth();
    ano=fecha.getFullYear();

    diaArrive=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"]
    mesArrive=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"]
    mes=mesArrive[mes]
    dia=diaArrive[dia]

    fecha=(dia+", "+diames+" de "+mes+" de "+ano)
    window.document.getElementById("fecha").innerHTML=fecha
    
}

function validarFormulario() {                      //CAPA VALIDACIONES
    var envio;
    envio = true;
    var nombre;
    var apellidos;
    var email;
    var edad;
    var reservar;
    var condicionescheck;

    pattern3 = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$/;
    pattern = /^[a-zA-ZáéíóúÁÉÍÓÚ\s]{2,}$/;
    patternedad = /^(1[89]|[2-9][0-9]|100)$/;
    condicionescheck = false

    nombre=window.document.getElementById("nombre").value.trim().toUpperCase();
    apellidos = window.document.getElementById("apellidos").value.trim().toUpperCase();
    email = window.document.getElementById("email").value.trim();
    edad = window.document.getElementById("edad").value.trim();

     if (nombre == "") {
        window.document.getElementById("errornombre").innerHTML = "El campo nombre es obligatorio"
        window.document.getElementById("nombre").style.border = "1px solid red";
        envio = false;
    } else if (!pattern.test(nombre)) {  //!=FALSE
        window.document.getElementById("errornombre").innerHTML = "El campo nombre es incorrecto."
        window.document.getElementById("nombre").style.border = "1px solid red";
        envio = false;
    }


    window.document.getElementById("nombre").value = nombre;


    if (apellidos == "") {
        //alert("Nombre vacío")
        window.document.getElementById("errorapellidos").innerHTML = "El campo apellidos es obligatorio"
        window.document.getElementById("apellidos").style.border = "1px solid red";
        envio = false;
    } else if (!pattern.test(apellidos)) {  //!=FALSE
        //alert("Apellido erróneo")
        window.document.getElementById("errorapellidos").innerHTML = "El campo apellidos es incorrecto."
        window.document.getElementById("apellidos").style.border = "1px solid red";
        envio = false;
    }


    window.document.getElementById("apellidos").value = apellidos;

    
    if (email == "") { //VALIDACIÓN EMAIL
        window.document.getElementById("erroremail").innerHTML = "El campo email es obligatorio"
        window.document.getElementById("email").style.border = "1px solid red";
        envio = false;
    } else if (!pattern3.test(email)) {  //!=FALSE
        //alert("Dni erróneo")
        window.document.getElementById("erroremail").innerHTML = "El campo email es incorrecto."
        window.document.getElementById("email").style.border = "1px solid red";
        envio = false;
    }

    window.document.getElementById("email").value = email;

    if (edad == "") { //VALIDACIÓN EMAIL
        window.document.getElementById("erroredad").innerHTML = "El campo edad es obligatorio"
        window.document.getElementById("edad").style.border = "1px solid red";
        envio = false;
    } else if (!patternedad.test(edad)) {  //!=FALSE
        //alert("Dni erróneo")
        window.document.getElementById("erroredad").innerHTML = "El campo edad es incorrecto, debes ser mayor de edad."
        window.document.getElementById("edad").style.border = "1px solid red";
        envio = false;
    }

    window.document.getElementById("edad").value = edad

    reservar = window.document.getElementsByName("reservar");
    for (var i = 0; i < reservar.length; i++) {
        if (reservar[i].checked) {
            condicionescheck = true;
        }
    }

    if (condicionescheck == false) {
        window.document.getElementById("errorreservar").innerHTML = "Este campo es obligatorio"
            

        for (var i = 0; i < reservar.length; i++) {
            if (!reservar[i].checked) {
                reservar[i].style.outline="2px solid red";
            }
        }

        envio = false;

    }

    ///SIEMPRE AL FINALIZAR
    if (envio == true) {
        //alert("Su formulario se ha enviado correctamente")
        return true
    } else {
        //alert("El formulario tiene campos erróneos")
        return false
    }

}

function restaurarnombre() {                                //CAPAS RESTAURACIONES
    window.document.getElementById("errornombre").innerHTML = "";
    window.document.getElementById("nombre").style.border = "0.1px solid #4F4F4F";
}

function restaurarapellidos() {
    window.document.getElementById("errorapellidos").innerHTML = "";
    window.document.getElementById("apellidos").style.border = "0.1px solid #4F4F4F";
}

function restauraremail() {
    window.document.getElementById("erroremail").innerHTML = "";
    window.document.getElementById("email").style.border = "0.1px solid #4F4F4F";
}

function restauraredad() {
    window.document.getElementById("erroredad").innerHTML = "";
    window.document.getElementById("edad").style.border = "0.1px solid #4F4F4F";
}

function restaurarreservar(){
    reservar = window.document.getElementsByName("reservar");
    window.document.getElementById("errorreservar").innerHTML=""
     for ( i = 0; i < reservar.length; i++){
                reservar[i].style.outline="none";
        }

}