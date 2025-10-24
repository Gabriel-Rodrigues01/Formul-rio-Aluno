/* ========================================================== */
/* --- 1. CLASSE ALUNO --- */
/* ========================================================== */
class Aluno {
    constructor(nome, idade, curso, notaFinal) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.notaFinal = notaFinal;
    }
    isAprovado() { return this.notaFinal >= 7; }
}

/* ========================================================== */
/* --- 2. ESTADO GLOBAL E SELETORES DO DOM --- */
/* ========================================================== */
let listaAlunos = [];
let indiceEdicao = -1; 
const form = document.getElementById('form-aluno');
const tbody = document.getElementById('tabela-corpo');
const btnSalvar = document.getElementById('btn-salvar');
const inputNome = document.getElementById('nome');
const inputIdade = document.getElementById('idade');
const inputCurso = document.getElementById('curso');
const inputNota = document.getElementById('nota');
const inputIndiceEdicao = document.getElementById('indice-edicao');
const divResultado = document.getElementById('relatorios-resultado');
const mascoteContainer = document.getElementById('mascote-container');
const mascoteImg = document.getElementById('mascote-img');

/* ========================================================== */
/* --- 3. FUNÇÕES DE CRUD (Core) --- */
/* ========================================================== */

function renderizarTabela() {
    tbody.innerHTML = ''; 
    for (let i = 0; i < listaAlunos.length; i++) {
        const aluno = listaAlunos[i];
        const tr = document.createElement('tr');
        if (!aluno.isAprovado()) { tr.classList.add('aluno-reprovado'); }
        tr.innerHTML = `<td>${aluno.nome}</td><td>${aluno.idade}</td><td>${aluno.curso}</td><td>${aluno.notaFinal}</td>`;
        const tdAcoes = document.createElement('td');
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar'; btnEditar.className = 'btn-editar';
        btnEditar.addEventListener('click', () => prepararEdicao(i));
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir'; btnExcluir.className = 'btn-excluir';
        btnExcluir.addEventListener('click', () => excluirAluno(i));
        tdAcoes.appendChild(btnEditar); tdAcoes.appendChild(btnExcluir);
        tr.appendChild(tdAcoes); tbody.appendChild(tr);
    }
}

function salvar(evento) {
    evento.preventDefault(); 
    const nome = inputNome.value;
    const idade = parseInt(inputIdade.value); 
    const curso = inputCurso.value;
    const nota = parseFloat(inputNota.value);
    if (isNaN(idade) || isNaN(nota)) {
        alert("Por favor, preencha a idade e a nota corretamente."); return;
    }
    const aluno = new Aluno(nome, idade, curso, nota);
    indiceEdicao = parseInt(inputIndiceEdicao.value || -1);
    if (indiceEdicao === -1) {
        listaAlunos.push(aluno); alert('Aluno cadastrado com sucesso!');
    } else {
        listaAlunos[indiceEdicao] = aluno; alert('Aluno atualizado com sucesso!');
        indiceEdicao = -1; inputIndiceEdicao.value = ""; btnSalvar.textContent = 'Salvar';
    }
    form.reset(); renderizarTabela(); atualizarMascote('neutro');
}

function prepararEdicao(indice) {
    const aluno = listaAlunos[indice];
    inputNome.value = aluno.nome; inputIdade.value = aluno.idade;
    inputCurso.value = aluno.curso; inputNota.value = aluno.notaFinal;
    inputIndiceEdicao.value = indice; btnSalvar.textContent = 'Atualizar';
}

function excluirAluno(indice) {
    const confirmou = confirm('Tem certeza que deseja excluir este aluno?');
    if (confirmou) {
        listaAlunos.splice(indice, 1); renderizarTabela();
        alert('Aluno excluído.'); atualizarMascote('neutro');
    }
}

/* ========================================================== */
/* --- 4. FUNÇÕES DE RELATÓRIO --- */
/* ========================================================== */

function listarAprovados() {
    const aprovados = listaAlunos.filter(aluno => aluno.isAprovado());
    if (aprovados.length === 0) {
        divResultado.innerHTML = 'Nenhum aluno aprovado.'; atualizarMascote('triste');
    } else {
        const listaHtml = aprovados.map(aluno => `<li>${aluno.nome} (Nota: ${aluno.notaFinal})</li>`).join('');
        divResultado.innerHTML = `<strong>Alunos Aprovados:</strong> <ul>${listaHtml}</ul>`;
        atualizarMascote('feliz');
    }
}

function calcularMediaNotas() {
    if (listaAlunos.length === 0) {
        divResultado.innerHTML = 'Nenhum aluno cadastrado.'; atualizarMascote('neutro'); return;
    }
    const somaTotal = listaAlunos.reduce((total, aluno) => total + aluno.notaFinal, 0);
    const media = somaTotal / listaAlunos.length;
    divResultado.innerHTML = `A média das notas finais é: <strong>${media.toFixed(2)}</strong>`;
    if (media >= 7) { atualizarMascote('feliz'); }
    else if (media >= 5) { atualizarMascote('neutro'); }
    else { atualizarMascote('triste'); }
}

function calcularMediaIdades() {
    if (listaAlunos.length === 0) { divResultado.innerHTML = 'Nenhum aluno cadastrado.'; }
    else {
        const somaTotal = listaAlunos.reduce((total, aluno) => total + aluno.idade, 0);
        const media = somaTotal / listaAlunos.length;
        divResultado.innerHTML = `A média de idade é: <strong>${media.toFixed(1)}</strong> anos.`;
    }
    atualizarMascote('neutro');
}

function ordenarPorNome() {
    if (listaAlunos.length === 0) { divResultado.innerHTML = 'Nenhum aluno cadastrado.'; }
    else {
        const listaOrdenada = [...listaAlunos].sort((a, b) => a.nome.localeCompare(b.nome));
        const listaHtml = listaOrdenada.map(aluno => `<li>${aluno.nome}</li>`).join('');
        divResultado.innerHTML = `<strong>Alunos (Ordem Alfabética):</strong> <ul>${listaHtml}</ul>`;
    }
    atualizarMascote('neutro');
}

function contarAlunosPorCurso() {
    if (listaAlunos.length === 0) { divResultado.innerHTML = 'Nenhum aluno cadastrado.'; }
    else {
        const contagem = listaAlunos.reduce((acc, aluno) => {
            const curso = aluno.curso; acc[curso] = (acc[curso] || 0) + 1; return acc;
        }, {}); 
        let listaHtml = '';
        for (const curso in contagem) { listaHtml += `<li><strong>${curso}:</strong> ${contagem[curso]} aluno(s)</li>`; }
        divResultado.innerHTML = `<strong>Alunos por Curso:</strong> <ul>${listaHtml}</ul>`;
    }
    atualizarMascote('neutro');
}

/* ========================================================== */
/* --- 5. LÓGICA DO MASCOTE (DEV DANDA) --- */
/* ========================================================== */

// --- CORREÇÃO AQUI: Mudado de .jpg para .png (para bater com sua pasta) ---
const CAMINHO_IMAGENS = {
    triste: 'mascote-triste.png', 
    neutro: 'mascote-neutro.png', 
    feliz:  'mascote-feliz.png'
};
let estadoAtualMascote = '';

function atualizarMascote(novoEstado = 'neutro') {
    if (!mascoteImg) return; // Checagem de segurança
    if (novoEstado === estadoAtualMascote) return;
    
    const novoCaminho = CAMINHO_IMAGENS[novoEstado];
    if (!novoCaminho) return; 

    estadoAtualMascote = novoEstado;
    // 'anime' é uma variável global do CDN
    anime({
        targets: mascoteImg, opacity: 0, duration: 300, easing: 'easeInQuad',
        complete: () => {
            mascoteImg.src = novoCaminho;
            anime({ targets: mascoteImg, opacity: 1, duration: 300, easing: 'easeOutQuad' });
        }
    });
}

function animarMascoteEntrada() {
    if (!mascoteImg || !mascoteContainer) return; // Checagem de segurança
    mascoteImg.src = CAMINHO_IMAGENS.neutro;
    estadoAtualMascote = 'neutro';
    mascoteContainer.classList.add('visible');
}

/* ========================================================== */
/* --- 6. ANIMAÇÃO DE FUNDO (tsParticles) --- */
/* ========================================================== */

function iniciarParticulas() {
    // 'tsParticles' é uma variável global do CDN
    tsParticles.load("tsparticles", {
        // --- CORREÇÃO AQUI: Adicionado backgroundMode ---
        backgroundMode: true, // Para a interação do mouse funcionar
        
        fpsLimit: 60,
        particles: {
            number: {
                value: 60, 
                density: { enable: true, value_area: 800 }
            },
            color: { value: "#ffffff" },
            shape: { type: "circle" },
            opacity: {
                value: 0.3, random: true,
                anim: { enable: true, speed: 0.5, opacity_min: 0.1, sync: false }
            },
            size: { value: 5, random: true, },
            move: {
                enable: true, speed: 1.5, direction: "none", out_mode: "out",
            }
        },
        interactivity: {
            detect_on: "window", 
            events: {
                onhover: {
                    enable: true,
                    mode: "repel" // "repelia as bolinhas"
                },
                onclick: { enable: false },
                resize: true
            },
            modes: {
                repel: {
                    distance: 100, // Distância que o mouse empurra
                    duration: 0.4  
                }
            }
        },
        retina_detect: true
    });
}

/* ========================================================== */
/* --- 7. INICIALIZAÇÃO (Gatilhos / Event Listeners) --- */
/* ========================================================== */

// Espera o HTML carregar antes de rodar os scripts (BOA PRÁTICA)
document.addEventListener('DOMContentLoaded', () => {
    // Conecta os botões
    form.addEventListener('submit', salvar);
    document.getElementById('btn-aprovados').addEventListener('click', listarAprovados);
    document.getElementById('btn-media-notas').addEventListener('click', calcularMediaNotas);
    document.getElementById('btn-media-idades').addEventListener('click', calcularMediaIdades);
    document.getElementById('btn-ordem-alfabetica').addEventListener('click', ordenarPorNome);
    document.getElementById('btn-alunos-curso').addEventListener('click', contarAlunosPorCurso);

    // Inicia os serviços visuais
    renderizarTabela();
    animarMascoteEntrada();
    iniciarParticulas();
});