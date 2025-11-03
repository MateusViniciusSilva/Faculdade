// =====================
// Função para navegação SPA
// =====================
async function navegar(pagina) {
    try {
        const resposta = await fetch(`templates/${pagina}.html`);
        if (!resposta.ok) throw new Error("Erro ao carregar template");
        const conteudo = await resposta.text();
        document.getElementById('conteudo').innerHTML = conteudo;

        // Chama funções específicas após carregar template
        if (pagina === 'cadastro') inicializarFormulario();
        if (pagina === 'projetos') carregarProjetos();
    } catch (erro) {
        document.getElementById('conteudo').innerHTML = `<p>Erro ao carregar a página.</p>`;
        console.error(erro);
    }
}

// Inicializa SPA no carregamento
window.onload = () => navegar('home');


// =====================
// Função para validação de formulário (cadastro)
// =====================
function inicializarFormulario() {
    const form = document.getElementById('formCadastro');
    const msg = document.getElementById('mensagem');

    form.addEventListener('submit', e => {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const cpf = document.getElementById('cpf').value.trim();
        const telefone = document.getElementById('telefone').value.trim();

        // Verificação básica
        if (!nome || !email || !cpf || !telefone) {
            msg.textContent = '⚠️ Todos os campos são obrigatórios.';
            msg.style.color = 'red';
            return;
        }

        if (!email.includes('@')) {
            msg.textContent = '❌ Email inválido.';
            msg.style.color = 'red';
            return;
        }

        // Salva no localStorage
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        usuarios.push({ nome, email, cpf, telefone });
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        msg.textContent = '✅ Cadastro realizado com sucesso!';
        msg.style.color = 'green';
        form.reset();
    });
}


// =====================
// Função para carregar projetos (projetos.html)
// =====================
function carregarProjetos() {
    const lista = document.getElementById('lista-projetos');
    if (!lista) return;

    const projetos = JSON.parse(localStorage.getItem('projetos')) || [
        { nome: 'Campanha de Arrecadação', descricao: 'Arrecadação de alimentos.' },
        { nome: 'Adoção Consciente', descricao: 'Programa de adoção responsável.' }
    ];

    lista.innerHTML = projetos
        .map(p => `<li><strong>${p.nome}</strong>: ${p.descricao}</li>`)
        .join('');
}



// =====================
// aplicarMascaraTelefone
// =====================

function aplicarMascaraTelefone() {
    const telefone = document.getElementById('telefone');
    telefone.addEventListener('input', function(e) {
        let valor = telefone.value.replace(/\D/g, ""); // Remove tudo que não é número

        if (valor.length > 11) valor = valor.slice(0, 11); // Limita a 11 dígitos

        // Formata o número: (DD) NNNNN-NNNN
        if (valor.length > 2 && valor.length <= 6) {
            valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
        } else if (valor.length > 6) {
            valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
        }

        telefone.value = valor;
    });
}