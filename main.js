// function mudarConteudo(idDaSecao) {
//     document.querySelectorAll('.conteudo-secao').forEach(secao => {
//         secao.classList.remove('active');
//     });

//     const secaoAtiva = document.getElementById(idDaSecao);
//     if (secaoAtiva) {
//         secaoAtiva.classList.add('active');
//     }

//     document.querySelectorAll('.botaoSection').forEach(botao => {
//         botao.classList.remove('active');
//     });

//     const botaoAtivo = document.querySelector(`.botaoSection[onclick*="${idDaSecao}"]`);
//     if (botaoAtivo) {
//         botaoAtivo.classList.add('active');
//     }
// }


// document.addEventListener('DOMContentLoaded', () => {
//     mudarConteudo('inicio');
// });