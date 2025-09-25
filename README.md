# 🚀 Projeto de Automação de Testes E2E para E-commerce com Cypress

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Page Object Model](https://img.shields.io/badge/Pattern-Page_Object_Model-FF6B6B?style=for-the-badge)
![E2E Testing](https://img.shields.io/badge/Testing-End_to_End-27AE60?style=for-the-badge)

![Status da Pipeline](https://github.com/cantalusto/cypress-ecommerce-automation/actions/workflows/main.yml/badge.svg)

##  

Este projeto demonstra a automação avançada de testes *End-to-End* (E2E) para um site de e-commerce fictício ([SauceDemo](https://www.saucedemo.com)). O objetivo é mostrar a aplicação de boas práticas de automação profissional, utilizando o padrão **Page Object Model (POM)**, e a integração contínua (CI/CD) com **GitHub Actions**.

## 🎯 Objetivo do Projeto

Implementar uma suíte completa de testes automatizados para validar fluxos críticos de e-commerce, demonstrando:

- **Padrões de Arquitetura:** Implementação do Page Object Model (POM)
- **Automação Profissional:** Cobertura de cenários end-to-end
- **Integração Contínua:** Pipeline CI/CD com GitHub Actions
- **Relatórios Avançados:** Geração de reports com evidências visuais
- **Boas Práticas:** Código limpo, reutilizável e mantível

## 🧪 Cenários Automatizados

### 🔐 **Fluxo de Autenticação**
- ✅ **Login com Sucesso:** Validação de autenticação de usuário
- 🔒 **Credenciais Válidas:** Verificação de acesso ao sistema
- 📱 **Navegação Pós-Login:** Redirecionamento correto após autenticação

### 🛒 **Gestão de Carrinho**
- ✅ **Adição de Produtos:** Seleção de itens na vitrine e adição ao carrinho
- 📊 **Controle de Quantidade:** Validação de múltiplos produtos
- 🗑️ **Remoção de Itens:** Gestão completa do carrinho

### 💰 **Processo de Checkout**
- ✅ **Fluxo Completo:** Navegação desde o carrinho até a finalização
- 📝 **Formulários de Dados:** Preenchimento de informações do comprador
- ✅ **Validações em Tempo Real:** Verificações em cada etapa do processo
- 🎯 **Confirmação de Pedido:** Tela final de compra realizada

## 🛠️ Stack Tecnológica

* **Framework de Teste:** Cypress 13+
* **Linguagem:** JavaScript ES6+
* **Padrão Arquitetural:** Page Object Model (POM)
* **Relatórios:** Mochawesome Reporter com screenshots
* **CI/CD:** GitHub Actions com execução paralela
* **Ambiente de Teste:** SauceDemo (E-commerce fictício)

## ⚡ Como Executar o Projeto

### 🚀 **Execução Local Rápida**

1. **Clone o Repositório:**
```bash
git clone https://github.com/cantalusto/cypress-ecommerce-automation.git
cd cypress-ecommerce-automation
```

2. **Instalação de Dependências:**
```bash
npm install
```

3. **Modo Interativo (Com Navegador):**
```bash
npx cypress open
```

4. **Modo Headless (Terminal) com Relatórios:**
```bash
npx cypress run
```

### 📊 **Visualização de Relatórios**

Após a execução, acesse os relatórios completos:
```bash
open cypress/reports/html/index.html
```

## 🔄 Pipeline de CI/CD Profissional

### ⚙️ **Configuração do GitHub Actions**
- **Arquivo:** `.github/workflows/main.yml`
- **Gatilhos:** `push` e `pull_request` na branch `main`
- **Ambiente:** Ubuntu latest com cache de dependências

### 📦 **Artefatos Gerados**
- 📊 **Relatórios HTML:** Análise detalhada da execução
- 🎥 **Vídeos dos Testes:** Gravação de todos os cenários
- 📸 **Screenshots de Falhas:** Evidências visuais de problemas
- 📋 **Logs de Execução:** Debug completo do pipeline

### 🔍 **Monitoramento**
Acompanhe todas as execuções na aba **"Actions"** do repositório com:
- Status em tempo real de cada job
- Tempo de execução detalhado
- Download de artefatos para análise

## 🏗️ Estrutura do Projeto

```
cypress-ecommerce-automation/
├── .github/workflows/
│   └── main.yml                 # Pipeline CI/CD
├── cypress/
│   ├── e2e/                    # Testes end-to-end
│   ├── pages/                  # Page Objects (POM)
│   │   ├── login.page.js
│   │   ├── products.page.js
│   │   └── checkout.page.js
│   ├── fixtures/               # Dados de teste
│   ├── support/                # Configurações e comandos
│   └── reports/               # Relatórios gerados
├── cypress.config.js          # Configuração principal
└── package.json              # Dependências e scripts
```

## 👨‍💻 Autor

**Lucas Cantarelli Lustosa**

[![GitHub](https://img.shields.io/badge/GitHub-cantalusto-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/cantalusto)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Lucas_Cantarelli-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucas-cantarelli-lustosa-aab5492ba/)

---