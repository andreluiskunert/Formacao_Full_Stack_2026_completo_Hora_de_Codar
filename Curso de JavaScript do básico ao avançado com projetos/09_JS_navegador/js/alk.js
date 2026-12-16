// movendo-sE pelo DOM 
console.log(document.body)
console.log(document.body.childNodes[1]);
console.log(document.body.childNodes[1].childNodes);
// console.log(document.body.childNodes[1].childNodes[1].textContent);
// {{}}
// Quarta-feira_D'noite, 02/12/2026
const listItens = document.getElementsByTagName("li")
console.log(listItens);
// Quinta-feira_D'noite, 03/12/2026
const title = document.getElementById("title")
 const products = document.getElementsByClassName
// Sabado_noite,05/12/2026
// 5_Selecionando os elementos
const productsQuery = document.querySelectorAll(".product")
console.log(productsQuery)
const mainContainer = document.querySelector("#main-container")
console.log(mainContainer)
// Sequnda-feira_D'noite, 07/12/2026
// 6ª insertBefore
const p = document.createElement("p")
console.log(p)
const header = title.parentElement;
header.insertBefore(p, title)
console.log(header)
// 7ª appendchild
// const navLinks = document.querySelector("nav ul")
// const li = document.createElement("li")
// navLinks.appendChild(li)
console.log()
// Quarta-feira_D'noite,06/12/20026
const navLinks = document.querySelector("nav li")
const li = document.createElement("li")
navLinks.appendChild(li)
// quinta-feira_D'Noite, 10/12/2026
const h2 = document.createElement("h2");
h2.textContent = "Meu novo Titulo";
header.replaceChild(h2 , title)
// Sexta-feira_D'noite,11/12/2026-9_createTextNode
const myText = document.createTextNode("Mais um titulo")
console.log(myText)
const h3 = document.createElement("h3")
h3.appendChild(myText)
console.log(h3)
mainContainer.appendChild(h3)
// Domingo_D'noite, 13/12/2026
// 10_ trabalhando com Atributos
const firstLink = navLinks.querySelector("a")
console.log(firstLink)
firstLink.setAttribute("href", "https://www.google.com")
console.log(firstLink.getAttribute("href"))
firstLink.setAttribute("target", "_blank")
// 11_altura e largura
const footer = document.querySelector("footer")
console.log(footer.offsetWidth);
console.log(footer.offsetHeight);
// Segunda-Feira_D'Noite, 14/12/2026
// 12 - posicao do elemento
const product1 = products[0];
console.log(product1.getBoundingClientRect())
// Terça-feira_D'Noite, 15/12/2026
// 13 CSS com JS
mainContainer.style.color ="red";
mainContainer.style.backgroundColor ="#3333";
mainContainer.style.paddingBottom = "15";
// 14_ alterando estiloes de varios elementos
for (const li of listItens) {
    li.style.backgroundColor = "red";
    
}