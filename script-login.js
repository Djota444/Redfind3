// Alternar entre Login e Cadastro visualmente
function mostrarForm(tipo) {
    document.getElementById('form-login').style.display = tipo === 'login' ? 'block' : 'none';
    document.getElementById('form-cadastro').style.display = tipo === 'cadastro' ? 'block' : 'none';
    
    document.getElementById('btn-login').className = tipo === 'login' ? 'active' : '';
    document.getElementById('btn-cadastro').className = tipo === 'cadastro' ? 'active' : '';
    document.getElementById('mensagem').innerText = "";
}

// Lógica de Cadastro
document.getElementById('form-cadastro').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('cadEmail').value;
    const senha = document.getElementById('cadSenha').value;

    const response = await fetch('http://localhost:3000/cadastro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
    });

    const data = await response.json();
    if (response.ok) {
        alert("Cadastro realizado! Faça login.");
        mostrarForm('login');
    } else {
        document.getElementById('mensagem').style.color = "red";
        document.getElementById('mensagem').innerText = data.erro;
    }
});

// Lógica de Login
document.getElementById('form-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const senha = document.getElementById('loginSenha').value;

    const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
    });

    const data = await response.json();
    
    if (response.ok) {
        // Salva que o usuário está logado
        localStorage.setItem('usuarioLogado', 'sim');
        
        // Redireciona para a página de busca (mude o nome se precisar)
        window.location.href = 'dashboard.html'; 
    } else {
        document.getElementById('mensagem').style.color = "red";
        document.getElementById('mensagem').innerText = data.erro;
    }
});
