function atualizarRelogio() {
    var rel = document.getElementById("relogio");
    var agora = new Date();
    var horario = agora.getHours() + ":" + String(agora.getMinutes()).padStart(2, '0') + ":" + String(agora.getSeconds()).padStart(2, '0');
    rel.textContent = horario;
}



setInterval(atualizarRelogio)

rel.textContent = horario;