# meu_app_front

Este pequeno projeto faz parte do material didático da disciplina **Desenvolvimento Full Stack Básico**.

O objetivo aqui é ilustrar o conteúdo apresentado ao longo das três aulas da disciplina, com foco na construção de uma interface web integrada à API desenvolvida em Flask.

---

## Como executar

O projeto frontend é composto por arquivos HTML, CSS e JavaScript. Não é necessário instalar bibliotecas ou executar servidores locais para utilizá-lo.

Após clonar o repositório, basta abrir o arquivo principal no navegador:

```bash
$ cd meu_app_front/
$ open index.html
```
Ou clique duas vezes no arquivo index.html para abrir diretamente no navegador.

## Requisitos

Para que o frontend funcione corretamente, é necessário que a API backend esteja em execução na porta padrão:
```bash
http://localhost:5000
```
Certifique-se de que o backend esteja rodando antes de interagir com os formulários e listagens.

## Estrutura do projeto

index.html — Página inicial com formulários e listagens de academias, professores e alunos

assets/ — Pasta com imagens, ícones e estilos

style.css — Arquivo de estilos personalizados

academia.js — Script JavaScript que integra o frontend com a API com as funções de academias

professor.js — Script JavaScript que integra o frontend com a API com as funções de professor

aluno.js — Script JavaScript que integra o frontend com a API com as funções de aluno

## Funcionalidades

Cadastro e listagem de Academias

Cadastro e listagem de Professores, com vínculo à academia

Cadastro e listagem de Alunos, com vínculo à academia e professor (opcional)

Exclusão de registros via ícones interativos

Carousel de imagens com estilo de banner