🚀 Gerenciador de Alunos - DevTech Academy

Este projeto é um sistema de gerenciamento de alunos para a "DevTech Academy". Desenvolvido como um exercício de front-end, ele vai além de um simples CRUD (Criar, Ler, Atualizar, Excluir), incorporando relatórios dinâmicos, um fundo animado interativo e um mascote reativo que responde aos dados do usuário.

A aplicação é 100% client-side, rodando inteiramente no navegador sem a necessidade de um backend.

✨ Demonstração

Adicione aqui um GIF ou uma captura de tela do seu projeto em ação!
(Exemplo de como adicionar uma imagem que já está no seu repositório)
![Demo do Projeto](screenshot.png)

🎯 Funcionalidades Principais

Este projeto implementa uma vasta gama de funcionalidades, desde o básico de um CRUD até uma interface de usuário dinâmica e reativa.

1. Gerenciamento de Alunos (CRUD)

•	Cadastrar: Adicionar novos alunos através de um formulário com nome, idade, curso e nota final.
•	Listar: Exibir todos os alunos cadastrados em uma tabela.
•	Editar: Carregar os dados de um aluno de volta ao formulário para atualização.
•	Excluir: Remover um aluno da lista.

2. Relatórios Dinâmicos

O sistema gera 5 relatórios em tempo real com base nos dados da listaAlunos:
•	Listar Aprovados: Filtra (.filter()) alunos com nota final $\ge$ 7.
•	Média de Notas: Calcula (.reduce()) a média de notas de toda a turma.
•	Média de Idades: Calcula (.reduce()) a média de idade de toda a turma.
•	Ordem Alfabética: Ordena (.sort()) os alunos pelo nome.
•	Alunos por Curso: Conta (.reduce()) quantos alunos existem em cada curso.

3. Interface e Animações

•	Fundo Animado: Um gradiente animado em tons escuros (azul/roxo) que muda suavemente, criado com CSS @keyframes.
•	Partículas Interativas: Usando tsParticles, o fundo possui partículas translúcidas que são repelidas pelo cursor do mouse, criando uma interação fluida.
•	Mascote Reativo (Dev Danda): O mascote "Dev Danda" reage aos dados. Ele fica feliz se a média da turma é alta, triste se é baixa, e neutro em outras operações.
•	Transições Suaves: As mudanças de expressão do mascote utilizam anime.js para animações de fade-in/fade-out, e a interface usa transições de CSS.

🛠️ Tecnologias Utilizadas

•	HTML5: Estruturação semântica do conteúdo.
•	CSS3: Design responsivo (Flexbox), animações de gradiente (@keyframes) e estilização moderna.
•	JavaScript (ES6+): Linguagem principal para toda a lógica da aplicação, incluindo:

o	Manipulação de DOM
o	Eventos (addEventListener)
o	Classes (para o Aluno)
o	Métodos de Array (map, filter, reduce, sort)
•	tsParticles: Biblioteca para a criação do fundo de partículas interativas.
•	anime.js: Biblioteca para as animações de fade do mascote.

⚙️ Como Executar
Este projeto é 100% estático e não requer instalação de dependências ou um servidor.

1.	Clone este repositório:
   
git clone https://github.com/seu-usuario/seu-repositorio.git

2.  Navegue até a pasta do projeto.

3.  Certifique-se de que os 3 arquivos de imagem do mascote estão na mesma pasta:

. mascote-feliz.png

. mascote-neutro.png

. mascote-triste.png

4.  Abra o arquivo index.html no seu navegador de preferência.

📄 Requisitos do Estudo de Caso (Briefing Original)

Este projeto foi construído para atender aos seguintes requisitos de um estudo de caso:
Estudo de Caso Geral: Gerenciamento de Alunos em uma Escola de Programação A escola “DevTech Academy” precisa de um sistema simples para cadastrar, listar, editar e excluir alunos. Também deseja gerar relatórios com base nos dados cadastrados.

Exercício 1: CRUD (Formulário, Tabela, botões de Editar/Excluir, array de objetos)

Exercício 2: Uso de Classe (Classe Aluno com construtor e método isAprovado())

Exercício 3: Eventos (addEventListener, funções anônimas, arrow functions, alert())

Exercício 4: Relatórios (filter, map, reduce, sort para listar aprovados, calcular médias, ordenar e contar)

Status: Todos os requisitos funcionais foram atendidos e superados.

👨‍💻 Autor
Desenvolvido por Gabriel Rodrigues.
