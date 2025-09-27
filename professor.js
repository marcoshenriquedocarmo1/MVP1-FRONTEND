// Carrega academias no <select>
async function carregarAcademias() {
  try {
    const response = await fetch(`${API_URL}/academias`);
    const data = await response.json();
    const select = document.getElementById('academiaSelect');
    select.innerHTML = '<option value="">Selecione uma academia</option>';

    data.academias.forEach(academia => {
      const option = document.createElement('option');
      option.value = academia.id;
      option.textContent = academia.nome;
      select.appendChild(option);
    });
  } catch (error) {
    console.error("Erro ao carregar academias:", error);
  }
}

// Lista todos os professores
async function listarProfessores() {
  try {
    const response = await fetch(`${API_URL}/professores`);
    const data = await response.json();
    const tabela = document.getElementById('corpoTabelaProfessores');
    tabela.innerHTML = '';

    data.professores.forEach(professor => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${professor.nome}</td>
        <td>${professor.academia_nome}</td>
        <td>${professor.ativo ? 'Sim' : 'Não'}</td>
        <td>
          <img src="https://cdn-icons-png.flaticon.com/512/126/126468.png" width="15" height="15" style="cursor:pointer"
               onclick="deletarProfessor('${professor.nome}')">
        </td>
      `;
      tabela.appendChild(row);
    });
  } catch (error) {
    console.error("Erro ao listar professores:", error);
  }
}

document.getElementById('formProfessor').addEventListener('submit', function(event) {
  event.preventDefault();

  // Captura os valores dos campos
  const nome = document.getElementById('nomeProfessor').value.trim();
  const academiaId = document.getElementById('academiaSelect').value;
  const ativo = document.getElementById('ativoProfessor').checked;

  // Validação básica
  if (!nome || !academiaId) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return;
  }

  // Cria o FormData
  const formData = new FormData();
  formData.append('nome', nome);
  formData.append('academia_id', academiaId);
  formData.append('ativo', ativo ? 'true' : 'false');

  // Envia para o backend
  fetch(`${API_URL}/professor`, {
    method: 'POST',
    body: formData
  })
  .then(async response => {
    const data = await response.json();
    if (response.ok) {
      alert("Professor cadastrado com sucesso!");
      document.getElementById('formProfessor').reset();
      document.getElementById('nomeProfessor').focus();
      listarProfessores();
      window.location.reload()
    } else {
      alert("Erro ao adicionar professor: " + (data.message || "Erro desconhecido."));
    }
  })
  .catch(error => {
    console.error("Erro ao adicionar professor:", error);
    alert("Erro inesperado ao cadastrar professor.");
  });
});


// Deleta professor por nome
async function deletarProfessor(nome) {
  const confirmacao = confirm(`Deseja realmente excluir o professor "${nome}"?`);
  if (!confirmacao) return;

  try {
    const response = await fetch(`${API_URL}/professor?nome=${encodeURIComponent(nome)}`, {
      method: 'DELETE'
    });

    const data = await response.json();
    if (response.ok) {
      listarProfessores();
      window.location.reload()
    } else {
      alert("Erro ao excluir professor: " + data.message);
    }
  } catch (error) {
    console.error("Erro ao excluir professor:", error);
  }
}

// Captura do formulário
document.getElementById('formProfessor').addEventListener('submit', function(event) {
  event.preventDefault();
  const nome = document.getElementById('nomeProfessor').value;
  const academiaId = document.getElementById('academiaSelect').value;
  const ativo = document.getElementById('ativoProfessor').checked;
  //adicionarProfessor(nome, academiaId, ativo);
});


