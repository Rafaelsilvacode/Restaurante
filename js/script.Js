const form = document.getElementById("form");
const aviso = document.getElementById("aviso-reserva");
const statusElemento = document.getElementById("status-funcionamento");

if (form && aviso) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const dia = document.getElementById("dia-reserva").value;
        const horario = document.getElementById("horario-reserva").value;

        const diasPermitidos = ["terca", "quarta", "quinta", "sexta", "sabado", "domingo"];
        const horariosPermitidos = ["18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];

        if (!diasPermitidos.includes(dia)) {
            aviso.textContent = "Atendemos apenas de terça a domingo.";
            aviso.className = "aviso aviso-erro";
            return;
        }

        if (!horariosPermitidos.includes(horario)) {
            aviso.textContent = "As reservas são permitidas apenas entre 18:00 e 23:00.";
            aviso.className = "aviso aviso-erro";
            return;
        }

        aviso.textContent = "Reserva enviada com sucesso! Obrigado, " + nome + ".";
        aviso.className = "aviso aviso-sucesso";
        form.reset();
    });
}


if (statusElemento) {
    const agora = new Date();
    const diaSemana = agora.getDay(); // 0: Dom, 1: Seg, 2: Ter, 3: Qua, 4: Qui, 5: Sex, 6: Sab
    const hora = agora.getHours();

    const abreNoDia = diaSemana >= 2 || diaSemana === 0; // Terça a Domingo
    const dentroDoHorario = hora >= 18 && hora < 23; // 18h às 23h

    if (abreNoDia && dentroDoHorario) {
        statusElemento.textContent = "Aberto agora • Atendimento no salão até às 23h.";
    } else {
        statusElemento.textContent = "Fechado no momento • Funcionamos de terça a domingo, das 18h às 23h.";
    }
}
