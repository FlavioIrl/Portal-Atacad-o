
function toggleFAB() {
    const menu = document.getElementById('fabMenu');
    menu.classList.toggle('show');
}

// ====================== DROPDOWN ======================
function toggleDropdown() {
    document.querySelector('.dropdown-setores').classList.toggle('show');
}

// Fecha o menu se clicar fora (exceto pesquisa)
window.addEventListener('click', function (e) {
    const insideToggle = !!e.target.closest('.dropdown-setores');
    const insidePesquisa = !!e.target.closest('#resultadosPesquisa') || !!e.target.closest('#barraPesquisa');
    if (!insideToggle && !insidePesquisa) {
        document.querySelectorAll('.dropdown-setores.show').forEach(d => d.classList.remove('show'));
    }
});

// ====================== PESQUISA ======================
function coletarItensPesquisa() {
    const set = new Set();
    document.querySelectorAll('[data-busca], .linkIcone, .item-icon, .item-icon p, .linkIcone p')
        .forEach(el => set.add(el.closest('.linkIcone, .item-icon') || el));
    return Array.from(set);
}

function rotuloDoItem(el) {
    const viaData = el.getAttribute('data-busca');
    return (viaData && viaData.trim()) || (el.textContent || '').replace(/\s+/g, ' ').trim();
}

function ativarSecaoDoItem(el) {
    const secao = el.closest('section');
    const idSecao = secao?.id;
    if (!idSecao) return;
    const nav = Array.from(document.querySelectorAll('[onclick]')).find(n => {
        const a = n.getAttribute('onclick') || '';
        return a.includes(`mudarConteudo('${idSecao}'`) || a.includes(`mudarConteudo("${idSecao}"`);
    });
    nav?.click();
}

function buscarLinks(event) {
    // Evita recriar resultados ao navegar com as setas ou Enter
    if (event && ["ArrowDown", "ArrowUp", "Enter"].includes(event.key)) return;

    const input = document.getElementById('barraPesquisa');
    const termo = (input?.value || '').trim().toLowerCase();
    const resultadosDiv = document.getElementById('resultadosPesquisa');
    if (!resultadosDiv) return;

    resultadosDiv.innerHTML = "";
    if (termo.length < 2) return;

    const itens = coletarItensPesquisa();
    const resultados = [];
    const rotulosEncontrados = new Set();

    itens.forEach(alvo => {
        const rotulo = rotuloDoItem(alvo);
        if (rotulo && rotulo.toLowerCase().includes(termo) && !rotulosEncontrados.has(rotulo.toLowerCase())) {
            resultados.push({ rotulo, alvo });
            rotulosEncontrados.add(rotulo.toLowerCase());
        }
    });

    resultados.forEach(({ rotulo, alvo }) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'list-group-item list-group-item-action';
        item.textContent = rotulo;
        item.addEventListener('click', (ev) => {
            ev.stopPropagation();
            document.querySelectorAll('.list-group-item').forEach(btn => btn.classList.remove('active-pesquisa'));
            item.classList.add('active-pesquisa');

            const todosIguais = Array.from(document.querySelectorAll('.linkIcone, .item-icon'))
                .filter(link => rotuloDoItem(link).toLowerCase() === rotulo.toLowerCase());

            todosIguais.forEach(link => {
                link.classList.add('active');
                setTimeout(() => link.classList.remove('active'), 3000);
            });

            ativarSecaoDoItem(alvo);
            todosIguais[0]?.scrollIntoView({ behavior: 'smooth', block: 'center' });

            input.value = '';
            resultadosDiv.innerHTML = '';
        });
        resultadosDiv.appendChild(item);
    });
}

window.buscarLinks = buscarLinks;

// ====================== SIDEBAR ======================
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const iconePesquisa = document.getElementById("iconePesquisa");
const barraPesquisa = document.getElementById("barraPesquisa");

// Começa recolhido (fechado)
sidebar.classList.add("is-collapsed");
document.body.classList.add("sidebar-collapsed");
iconePesquisa.style.display = "block";

// Botão hamburguer → recolhe/expande
sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("is-collapsed");
    document.body.classList.toggle("sidebar-collapsed");
});

// Clique no 🔍 → expande se estiver fechado
iconePesquisa.addEventListener("click", () => {
    if (sidebar.classList.contains("is-collapsed")) {
        sidebar.classList.remove("is-collapsed");
        document.body.classList.remove("sidebar-collapsed");
        setTimeout(() => barraPesquisa.focus(), 300);
    }
});

// Observa mudanças e alterna ícone de pesquisa
new MutationObserver(() => {
    iconePesquisa.style.display = sidebar.classList.contains("is-collapsed") ? "block" : "none";
}).observe(sidebar, { attributes: true, attributeFilter: ["class"] });

// ====================== NAVEGAÇÃO POR TECLADO ======================
const inputPesquisa = document.getElementById('barraPesquisa');
const resultadosPesquisa = document.getElementById('resultadosPesquisa');
let indiceAtivo = -1;

inputPesquisa.addEventListener('keydown', function (e) {
    const itens = resultadosPesquisa.querySelectorAll('.list-group-item');
    if (!itens.length) return;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        indiceAtivo = (indiceAtivo + 1) % itens.length;
        atualizarSelecao(itens);
    }
    else if (e.key === 'ArrowUp') {
        e.preventDefault();
        indiceAtivo = (indiceAtivo - 1 + itens.length) % itens.length;
        atualizarSelecao(itens);
    }
    else if (e.key === 'Enter') {
        e.preventDefault();
        let alvo;
        if (indiceAtivo >= 0) {
            alvo = itens[indiceAtivo];
        } else {
            alvo = itens[0]; // se nada estiver selecionado, pega o primeiro
        }
        alvo?.click();
        indiceAtivo = -1;
    }
});

function atualizarSelecao(itens) {
    itens.forEach(i => i.classList.remove('active-pesquisa'));
    if (indiceAtivo >= 0 && indiceAtivo < itens.length) {
        itens[indiceAtivo].classList.add('active-pesquisa');
        itens[indiceAtivo].scrollIntoView({ block: 'nearest' });
    }
}

// Quando o usuário digitar algo novo, reseta a seleção
inputPesquisa.addEventListener('input', () => {
    indiceAtivo = -1;
});

// ====================== MARCAR LINK ATIVO NA SIDEBAR ======================
function mudarConteudo(secao) {
    // Esconde todas as seções
    document.querySelectorAll('section').forEach(s => s.style.display = 'none');

    // Mostra apenas a seção escolhida
    const ativa = document.getElementById(secao);
    if (ativa) ativa.style.display = 'block';

    // ====================== DESTACAR LINK ATIVO NA SIDEBAR ======================
    document.querySelectorAll('.sidebar-item').forEach(link => {
        link.classList.remove('active');
    });

    const linkAtivo = Array.from(document.querySelectorAll('.sidebar-item'))
        .find(link => link.getAttribute('onclick')?.includes(`mudarConteudo('${secao}')`));

    if (linkAtivo) {
        linkAtivo.classList.add('active');
    }
}

