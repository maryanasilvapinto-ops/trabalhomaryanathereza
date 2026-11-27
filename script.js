
const botoes= document.querySelectorAll("button");
botos.forEach(function(botom){
let curtiu= false;
botao.addEventListener("click, botaoClicado");
function botaoClicado(){
let texto=botao.querySelector("span");
if (curtiu===false){
    texto.textContent++;
    curtiu=true;
    }else{
        texto.textContent--;
    curtiu=false;
    }
    }
});
 const btnTemaEscuro=document.querySelector(".btn-rtema-escuro");
btnTemaEscuro.addEventListener("click", mudaTema);

function mudaTema(){
    const corpoPagina=document.body;
    if(corpoPagina.classList.contains("tema-escuro");
    corpoPagina.classList.remove("tema-escuro");

}else{
    corpoPagina.classList.add("tema=escuro");
}


console.log(
)
 
