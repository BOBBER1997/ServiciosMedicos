let citas = [];

$(function(){

    AOS.init();

    $("#especialidad").select2();

    flatpickr("#fecha", {
        minDate:"today",
        dateFormat: "d-m-y",
        enableTime: true
    });

    $("#formCita").submit(function(e){
        e.preventDefault();

        let nombre = $("#nombre").val();
        let apellido = $("#apellido").val();
        let fecha = $("#fecha").val();
        let hora = $("#hora").val();
        let especialidad = $("#especialidad").val();

        if(!nombre || !apellido || !fecha || !hora || !especialidad ){
            Swal.fire("Error", "Todos los campos son obligatorios", "error");
            return;
        }

        let cita = {nombre, fecha, hora, especialidad, apellido};

        citas.push(cita);

        mostrarCitas();

        Swal.fire("Éxito", "Cita registrada", "success");

        this.reset();
        $("#especialidad").val(null).trigger("change");
    });

});


function mostrarCitas(){

    let html = "";

    citas.forEach((cita, index) => {
        html += `
        <tr>
            <td>${cita.nombre}</td>
            <td>${cita.apellido}</td>
            <td>${cita.fecha}</td>
            <td>${cita.hora}</td>
            <td>${cita.especialidad}</td>
            <td><button class="delete-btn" onclick="eliminar(${index})">Eliminar</button></td>
        </tr>
        `;
    });

    $("#tablaCitas tbody").html(html);
}

function eliminar(index){
    citas.splice(index,1);
    mostrarCitas();
}