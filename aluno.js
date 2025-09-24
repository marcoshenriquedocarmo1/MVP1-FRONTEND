let professoresMap = {}; // id → academia_id
let academiasMap = {}; // id → nome

// Preenche o select de professores
function carregarProfessores() {
  fetch(`${API_URL}/professores`)
    .then(response => response.json())
    .then(data => {
      const select = document.getElementById('professorSelect');
      select.innerHTML = '<option value="">Selecione um professor</option>';
      professoresMap = {}; // reset

      data.professores.forEach(prof => {
        const option = document.createElement('option');
        option.value = prof.id;
        option.textContent = prof.nome;
        select.appendChild(option);

        professoresMap[prof.id] = prof.academia_id; // salva vínculo
      });
    })
    .catch(error => console.error("Erro ao carregar professores:", error));
}

// Preenche o select de academias
function carregarAcademias_() {
  fetch(`${API_URL}/academias`)
    .then(response => response.json())
    .then(data => {
      const select = document.getElementById('academiaAlunoSelect');
      select.innerHTML = '<option value="">Selecione uma academia</option>';
      academiasMap = {};

      data.academias.forEach(academia => {
        const option = document.createElement('option');
        option.value = academia.id;
        option.textContent = academia.nome;
        select.appendChild(option);

        academiasMap[academia.id] = academia.nome;
      });
    })
    .catch(error => console.error("Erro ao carregar academias:", error));
}

document.getElementById('professorSelect').addEventListener('change', function () {
  const professorId = this.value;
  const academiaSelect = document.getElementById('academiaAlunoSelect');

  if (professorId) {
    const academiaId = professoresMap[professorId];
    academiaSelect.value = academiaId || '';
    academiaSelect.disabled = true; // bloqueia edição
    academiaSelect.classList.add('bg-light'); // aparência de campo desabilitado
  } else {
    academiaSelect.value = '';
    academiaSelect.disabled = false; // libera edição
    academiaSelect.classList.remove('bg-light');
  }
});


// Cadastra um novo aluno
document.getElementById('formAluno').addEventListener('submit', function(event) {
  event.preventDefault();

  const nome = document.getElementById('nomeAluno').value.trim();
  const professorId = document.getElementById('professorSelect').value;
  const academiaId = document.getElementById('academiaAlunoSelect').value;
  const ativo = document.getElementById('ativoAluno').checked;

  if (!nome || !academiaId) {
    alert("Preencha todos os campos obrigatórios.");
    return;
  }

  const formData = new FormData();
  formData.append('nome', nome);
  if (professorId) {
    formData.append('professor_id', professorId);
  }
  formData.append('academia_id', academiaId);
  formData.append('ativo', ativo ? 'true' : 'false');

  fetch(`${API_URL}/aluno`, {
    method: 'POST',
    body: formData
  })
    .then(async response => {
      const data = await response.json();
      const selectAcademia = document.getElementById('academiaAlunoSelect');
      if (response.ok) {
        alert("Aluno cadastrado com sucesso!");
        document.getElementById('formAluno').reset();
        document.getElementById('nomeAluno').focus();
        listarAlunos();
        selectAcademia.disabled = false; // libera edição
        window.location.reload()
      } else {
        alert("Erro ao cadastrar aluno: " + (data.message || "Erro desconhecido."));
      }
    })
    .catch(error => {
      console.error("Erro ao cadastrar aluno:", error);
      alert("Erro inesperado ao cadastrar aluno.");
    });
});

// Lista os alunos
function listarAlunos() {
  fetch(`${API_URL}/alunos`)
    .then(response => response.json())
    .then(data => {
      const corpoTabela = document.getElementById('corpoTabelaAlunos');
      corpoTabela.innerHTML = '';

      data.alunos.forEach(aluno => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${aluno.nome}</td>
          <td>${aluno.professor_nome}</td>
          <td>${aluno.academia_nome}</td>
          <td>${aluno.data_inscricao}</td>
          <td>${aluno.ativo ? 'Sim' : 'Não'}</td>
          <td>
            <img src="https://cdn-icons-png.flaticon.com/512/126/126468.png" width="15" height="15" style="cursor:pointer"
                onclick="deletarAluno('${aluno.nome}')">
          </td>
        `;
        corpoTabela.appendChild(row);
      });

    })
    .catch(error => console.error("Erro ao listar alunos:", error));
}


function deletarAluno(nome) {
  if (!confirm(`Tem certeza que deseja excluir o aluno "${decodeURIComponent(nome)}"?`)) return;

  fetch(`${API_URL}/aluno?nome=${nome}`, {
    method: 'DELETE'
  })
    .then(async response => {
      const data = await response.json();
      if (response.ok) {
        alert("Aluno removido com sucesso!");
        listarAlunos();
        window.location.reload()
      } else {
        alert("Erro ao remover aluno: " + (data.message || "Erro desconhecido."));
      }
    })
    .catch(error => {
      console.error("Erro ao remover aluno:", error);
      alert("Erro inesperado ao remover aluno.");
    });
}

