
        const API_URL = 'http://localhost:5000';

        async function listarAcademias() {
            const response = await fetch(`${API_URL}/academias`);
            const data = await response.json();
            const tabela = document.getElementById('tabelaAcademias');
            tabela.innerHTML = '';

            data.academias.forEach(academia => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${academia.nome}</td>
                    <td>${academia.responsavel}</td>
                    <td>
                        <img src="https://cdn-icons-png.flaticon.com/512/126/126468.png" width="15px" height="15px" style="cursor:pointer"
                             onclick="deletarAcademia('${academia.nome}')">
                    </td>
                `;
                tabela.appendChild(row);
            });
        }

        async function adicionarAcademia(nome, responsavel) {
            const formData = new FormData();
            formData.append('nome', nome);
            formData.append('responsavel', responsavel);

            const url = 'http://127.0.0.1:5000/academia';
            try {
                const response = await fetch(url, {
                method: 'POST',
                body: formData
                });

                const data = await response.json();
                if (response.ok) {
                alert("Academia adicionada com sucesso!");
                listarAcademias(); // Atualiza a tabela
                document.getElementById('formAcademia').reset();
                document.getElementById('nome').focus();
                window.location.reload()
                } else {
                alert("Erro ao adicionar academia: " + data.message);
                }
            } catch (error) {
                alert("Erro de rede:", error);
            }
        }

        async function deletarAcademia(nome) {
            const confirmacao = confirm(`Deseja realmente excluir a academia "${nome}"?`);
            if (!confirmacao) return;

            const url = `http://127.0.0.1:5000/academia?nome=${encodeURIComponent(nome)}`;
            try {
                const response = await fetch(url, {
                method: 'DELETE'
                });

                const data = await response.json();
                if (response.ok) {
                alert("Academia removida com sucesso!");
                listarAcademias(); // Atualiza a tabela
                window.location.reload()
                } else {
                alert("Erro ao excluir academia: " + data.message);
                }
            } catch (error) {
                console.error("Erro de rede:", error);
            }
        }

        document.getElementById('formAcademia').addEventListener('submit', function(event) {
        event.preventDefault();
        const nome = document.getElementById('nome').value;
        const responsavel = document.getElementById('responsavel').value;
        adicionarAcademia(nome, responsavel);
        });
        
