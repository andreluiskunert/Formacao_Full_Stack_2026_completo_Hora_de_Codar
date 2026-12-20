// 1 + Eventos
const btn = document.querySelector("#my-button")
btn.addEventListener("click", function(){
    console.log("Clicou aqui")
})
// 2 remover evento
// Sabádo_D'noite,19/212/2026
const secondBtn = document.querySelector("#btn")
function imprimirMensagem(){
    console.log("Teste")
}
secondBtn.addEventListener("click", imprimirMensagem)
// Remover 
const thirdBtn = document.querySelector("#other-btn")
thirdBtn.addEventListener("click", () => {
    console.log("Evento removido")
    secondBtn.removeEventListener("click", imprimirMensagem)
})