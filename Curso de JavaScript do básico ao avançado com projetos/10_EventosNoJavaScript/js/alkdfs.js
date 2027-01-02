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
// Segunda-feira_D'noite,21/12/2026
// Objeto do Evento
const myTitle = document.querySelector("#my-title")
myTitle.addEventListener("clik", (event) =>{
  console.log(event)  
  console.log(event.srcElement);
    console.log(event.offsetX)
  console.log(event.pointerType);
  console.log(event.target)


})
// Terça-feira_d'noite, 22/12/2026
// 4 propagação
const containerBtn = document.querySelector("#btn-container")
const btnInsideContainer = document.querySelector("#div-btn")
containerBtn.addEventListener("click", () =>{
  console.log("Evento 1")
})
btnInsideContainer.addEventListener("click", () =>{
  console.log("Evento 1")
})
//Quarta-feira_D'noite, 23/12/2026
// Ações defaut
// Sexta-feira_D'noite, 01/01/2027
const a = document.querySelector("a")
a.addEventListener("click", (e) =>{
  e.preventDefault();
  console.log("Pagina não alterou ")
} )
// Eventos de tela 
document.addEventListener("keyup", (e) =>{
  console.log(`Soltou a tecla ${e.key}`)
});
document.addEventListener("keydown", (e) =>{
  console.log(`Abertou a tecla ${e.key}`)
});
// Eventos de mouse
const mouseEvents = document.querySelector("#mouse");
mouseEvents.addEventListener("mousedown", () =>{
  console.log("pressionou botão")
});
mouseEvents.addEventListener("mouseup", () =>{
  console.log("soltou o  botão")
});
