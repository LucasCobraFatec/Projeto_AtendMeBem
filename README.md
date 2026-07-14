# 📞 AtendMeBem

O **AtendMeBem** é um ecossistema moderno de atendimento ao cliente, construído com uma arquitetura robusta de microsserviços, foco em alta performance, segurança e escalabilidade, preparado para rodar na nuvem.

---

## 🚀 Tecnologias Utilizadas

### 🧠 Back-end (Service-Oriented)
*   **Runtime:** Node.js 🟢
*   **Linguagem:** TypeScript 💙
*   **Framework:** Express 🚂
*   **ORM:** Prisma ORM ◮
*   **Banco de Dados:** PostgreSQL 🐘

### ☁️ Infraestrutura, Cloud & DevOps
*   **Provedor de Nuvem:** Microsoft Azure ☁️ (Hospedagem, Banco de Dados e Serviços)
*   **Integração e Entrega Contínua:** Pipelines de CI/CD ⚙️ (Automação de testes e deploy)
*   **Containerização:** Docker 🐋 & Docker Compose 🐙

### 💻 Front-end (Futuro)
*   **Framework:** React ⚛️
*   **Build Tool:** Vite ⚡

---

## 📂 Estrutura do Projeto

```text
atendmebem/
├── backend/
│   └── auth-service/          # Microsserviço de Autenticação
│       ├── src/
│       │   └── server.ts      # Ponto de entrada do servidor
│       ├── package.json
│       └── tsconfig.json
├── docker-compose.yml         # Orquestração do Banco de Dados Local
└── README.md
🔄 Pipeline & Deploy (CI/CD)
O projeto está estruturado para utilizar pipelines automatizados para garantir a qualidade do código e a entrega contínua na nuvem:

Integração Contínua (CI): Executa testes automatizados, validação de lint e builds a cada novo Pull Request.

Entrega Contínua (CD): Realiza o deploy automático dos microsserviços em containers diretamente nos serviços da Microsoft Azure assim que o código é mesclado na branch principal.

🛠️ Como Executar o Projeto Localmente
1️⃣ Pré-requisitos
Antes de começar, você precisará ter instalado em sua máquina:

Git

Node.js

Docker Desktop

2️⃣ Clonar e Configurar
Bash
# Clonar o repositório
git clone [https://github.com/seu-usuario/atendmebem.git](https://github.com/seu-usuario/atendmebem.git)

# Entrar na pasta do projeto
cd atendmebem
3️⃣ Subir o Banco de Dados (Docker)
Bash
# Iniciar o container do PostgreSQL em segundo plano
docker compose up -d
4️⃣ Executar o Back-end (Auth Service)
Bash
# Entrar na pasta do serviço de autenticação
cd backend/auth-service

# Instalar as dependências
npm install

# Iniciar o servidor em modo de desenvolvimento
npx tsx src/server.ts
O servidor estará ativo localmente em http://localhost:3000 🚀