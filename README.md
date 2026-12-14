Andre Barber
Aplicação de barbearia composta por uma API em Node.js/Express, um frontend em Angular e um banco MySQL. O projeto inclui páginas públicas de apresentação, formulários demonstrativos e endpoints CRUD para usuários, barbeiros, serviços, agendamentos e lançamentos.
Tecnologias
- Frontend: Angular 22, TypeScript, Angular Router e formulários template-driven.
- Backend: Node.js, Express 5, MySQL 2, CORS e dotenv.
- Autenticação e senhas: dependências jsonwebtoken, bcrypt e bcryptjs; o cadastro da API usa bcrypt para gerar o hash da senha.
- Testes do frontend: Vitest, configurado pelo Angular CLI.
Estrutura
.
├── backend/
│   └── src/
│       ├── config/          # Conexão com MySQL
│       ├── controllers/     # Lógica dos endpoints
│       ├── database/        # Esquema SQL
│       ├── routes/          # Rotas da API
│       └── server.js        # Inicialização do Express
├── frontend/
│   ├── public/
│   └── src/
│       └── app/
│           ├── pages/       # Páginas da aplicação
│           ├── app.routes.ts
│           └── app.config.ts
└── package.json             # Scripts e dependências do backend
Requisitos
- Node.js e npm.
- MySQL.
- Um banco configurado com as tabelas definidas em backend/src/database/schema.sql.
Configuração e execução
Banco de dados
O arquivo backend/src/database/schema.sql cria o banco barbearia_db e as tabelas usuarios, barbeiros, servicos, agendamentos e lancamentos.

Atenção: o script também contém comandos DROP TABLE. Executá-lo recria as tabelas e apaga os dados existentes nelas.
Backend
Crie backend/.env com as credenciais do MySQL:
PORT=3000
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=barbearia_db
Na raiz do projeto:
npm install
npm run dev
O servidor usa a porta 3000 por padrão. npm start inicia o servidor sem o Nodemon.
Frontend
Em outro terminal:
cd frontend
npm install
npm start
O Angular CLI serve a aplicação em http://localhost:4200/. Para gerar uma build de produção:
npm run build
Páginas do frontend
Rota	Página
/home	Apresentação da barbearia e links para as demais páginas
/servicos	Serviços apresentados com preços e durações definidos no template
/agendamento	Formulário com dados do cliente, serviço, profissional, data e horário
/login	Formulário de login
/cadastro	Formulário de cadastro
/meus-agendamentos	Lista demonstrativa de agendamentos e ação para removê-los da tela


A rota inicial (/) redireciona para /home.

Estado atual da integração: os formulários de agendamento, login e cadastro validam dados no navegador e mostram mensagens demonstrativas. Não enviam os dados à API. “Meus agendamentos” usa uma lista fixa em memória; cancelar remove o item apenas da tela. A página de serviços também apresenta conteúdo fixo no template.
API
A API responde em http://localhost:3000. A raiz (GET /) retorna uma mensagem de funcionamento, e GET /api/teste-banco verifica a conexão com o MySQL.

Os recursos abaixo compartilham operações CRUD:
Recurso	Base da rota
Usuários	/api/usuarios
Barbeiros	/api/barbeiros
Serviços	/api/servicos
Agendamentos	/api/agendamentos
Lançamentos	/api/lancamentos


Para cada recurso, existem:
- GET / — lista registros;
- GET /:id — consulta um registro;
- POST / — cria um registro;
- PUT /:id — atualiza um registro;
- DELETE /:id — exclui um registro.
O cadastro de usuários recebe nome, email, senha e telefone; tipo é opcional e assume cliente por padrão. A senha precisa ter pelo menos oito caracteres e é armazenada como hash. As respostas de listagem e consulta de usuários não incluem o hash da senha.

Os campos aceitos nos outros recursos são:
- Barbeiros: nome, telefone, ativo.
- Serviços: nome, descricao, preco, duracao_minutos, ativo.
- Agendamentos: usuario_id, barbeiro_id, servico_id, data_agendamento, hora_agendamento, valor_servico, duracao_minutos, status.
- Lançamentos: tipo, descricao, valor, data_lancamento, agendamento_id.
A API usa respostas JSON e habilita CORS. O backend e o frontend ainda não estão conectados entre si no fluxo da interface.
Banco de dados
- usuarios guarda dados de clientes e administradores.
- barbeiros guarda profissionais e seu estado ativo.
- servicos guarda descrição, preço, duração e estado do serviço.
- agendamentos relaciona usuário, barbeiro e serviço, além de data, hora, valor, duração e status.
- lancamentos registra entradas e saídas financeiras, com vínculo opcional a um agendamento.
O esquema define uma restrição única para impedir que um mesmo barbeiro tenha dois agendamentos não cancelados no mesmo dia e horário.
Testes
Na pasta frontend:
npm test
Existem testes básicos de criação de componentes. O teste de App também verifica um título “Hello, frontend”, enquanto o template atual do componente raiz contém apenas o router-outlet; esse teste pode precisar ser atualizado para corresponder à aplicação.

feito por Kayo Mario(Backend) e Felipe Leal(Frontend).
