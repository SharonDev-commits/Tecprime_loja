# 🛒 Tecprime - Mini Sistema de Compras Online

Este projeto foi desenvolvido como parte de um desafio técnico com o objetivo de construir um mini sistema de e-commerce utilizando boas práticas de arquitetura, organização em camadas e integração com banco de dados relacional.

---

## 🧠 Decisão Arquitetural

Inicialmente, minha primeira escolha seria desenvolver o projeto utilizando:

- **Java com Spring Boot**
ou
- **C# com .NET + Entity Framework**

São tecnologias com as quais possuo maior familiaridade e experiência profissional.

No entanto, optei por utilizar **Next.js 16 com Prisma ORM** por considerar uma decisão arquitetural mais interessante para o contexto do teste.

A escolha foi baseada nos seguintes fatores:

- Arquitetura moderna fullstack com App Router
- Organização clara entre API e domínio
- Facilidade de deploy
- Estrutura simplificada para avaliação técnica
- Utilização de ORM moderna e tipada

Além disso, subir todo o projeto em um único repositório Node facilita a análise técnica do avaliador, evitando múltiplos serviços separados.

---

## 🚀 Stack Utilizada

- Next.js 16 (App Router)
- TypeScript
- Prisma ORM
- PostgreSQL
- Zod para validações
- Arquitetura em camadas (route → service → repository)

---

## 📦 Por que utilizar uma ORM?

A utilização do Prisma trouxe alguns benefícios importantes:

- Tipagem automática baseada no schema
- Maior segurança em queries
- Redução de SQL manual
- Melhor legibilidade e manutenção
- Facilidade para versionamento de banco com migrations
- Aumento da produtividade no desenvolvimento

Uma ORM reduz complexidade estrutural e aumenta a previsibilidade da aplicação, especialmente em sistemas com múltiplas entidades e relações.

---

## 🏗️ Arquitetura do Projeto

O projeto foi estruturado seguindo separação de responsabilidades:

- **Route** → Camada de entrada (HTTP)
- **Service** → Regras de negócio
- **Repository** → Acesso ao banco de dados
- **DTOs** → Padronização de dados

Essa organização permite escalabilidade e facilita testes futuros.

---

## ⚠️ Observações

Durante o desenvolvimento enfrentei dois desafios principais:

- Dificuldades na estruturação ideal das pastas no contexto do App Router
- Problemas familiares que impactaram diretamente o tempo disponível para evoluir o projeto

Apesar disso, a base arquitetural foi estruturada de forma sólida e preparada para evolução futura.

---

## ⚙️ Como rodar o projeto

### 1️⃣ Instalar dependências

```bash
npm install
