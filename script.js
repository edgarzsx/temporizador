let relogio = document.getElementById("horario")

function atualizarRelogio(){
    let dataatual = new Date();
    
    let hora = dataatual.getHours().toString().padStart(2, "0")
    let minuto = dataatual.getMinutes().toString().padStart(2, "0")
    let segundo = dataatual.getSeconds().toString().padStart(2, "0")

    let horario = (hora + ":" + minuto + ":" + segundo)

    relogio.innerText = horario
}

setInterval(atualizarRelogio, 1000)

let cronometro = document.getElementById("cronometro")
let iniciar = document.getElementById("iniciar")
let parar = document.getElementById("parar")
let zerar = document.getElementById("zerar")

parar.style.display = "none"

let ativo = false



// cronometro *******

let horarioCronometro = [0, 0, 0]
function atualizarCronometro(){

    console.log("Atualizando Cronometro")
    
    horarioCronometro[2]++;

    if(horarioCronometro[2] == 60){
        horarioCronometro[2] = 0
        horarioCronometro[1]++;
    }

    if(horarioCronometro[1] == 60){
        horarioCronometro[1] = 0
        horarioCronometro[0]++;
    }



    cronometro.innerText = horarioCronometro[0].toString().padStart(2, "0") + ":" + horarioCronometro[1].toString().padStart(2, "0") + ":" + horarioCronometro[2].toString().padStart(2, "0")
}


let id
iniciar.addEventListener("click", ()=>{
    if(ativo == false){
        console.log("Iniciando Cronometro")
        id = setInterval(atualizarCronometro, 1000)
        ativo = true
        parar.style.display = "inline"
    }
})
parar.addEventListener("click", () => {
    clearInterval(id)
    ativo = false
    parar.style.display = "none"
})
zerar.addEventListener("click", () => {
    horarioCronometro = [0, 0, 0]
    cronometro.innerText = horarioCronometro[0].toString().padStart(2, "0") + ":" + horarioCronometro[1].toString().padStart(2, "0") + ":" + horarioCronometro[2].toString().padStart(2, "0")
})






// temporizador ******

let temporizador = document.getElementById("temporizador")
let horTemp = document.getElementById("horTemp")
let minTemp = document.getElementById("minTemp")
let secTemp = document.getElementById("secTemp")
let buttonTemp = document.getElementById("buttonTemp")
let pararTemp = document.getElementById("pararTemp")


let horarioTemporizador = [0, 2, 30]
function atualizarTemporizador(){
    horarioTemporizador[2]--

if(horarioTemporizador[0] == 0 && horarioTemporizador[1] == 0 && horarioTemporizador[2] == 0){
    alert("Tempo chegou ao fim.")
    clearInterval(idTemp)
    ativoTemp = false
}
if(horarioTemporizador[2] == -1){
    horarioTemporizador[2] = 59
    horarioTemporizador[1]--
}
if(horarioTemporizador[1] == -1){
    horarioTemporizador[1] = 59
    horarioTemporizador[0]--
}
    temporizador.innerText =
    horarioTemporizador[0].toString().padStart(2, "0") +
    ":" + horarioTemporizador[1].toString().padStart(2, "0") +
    ":" + horarioTemporizador[2].toString().padStart(2, "0")
}


let ativoTemp = false
let idTemp

buttonTemp.addEventListener("click", () => {

    if(ativoTemp == false){

        horarioTemporizador = [horTemp.value, minTemp.value, secTemp.value]
        idTemp = setInterval(atualizarTemporizador, 1000)
        ativoTemp = true
    }

})

let parado = false
pararTemp.addEventListener("click", () => {
    if(parado == false){
        clearInterval(idTemp)
        pararTemp.innerText = "Retomar"
        parado = true

    }else{
        idTemp = setInterval(atualizarTemporizador, 1000)
        pararTemp.innerText = "Parar"
        parado = false
    }

})