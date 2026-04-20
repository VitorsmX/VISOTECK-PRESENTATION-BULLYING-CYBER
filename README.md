# Apresentacao Interativa: Bullying e Cyberbullying

Aplicacao web em Next.js com App Router, TypeScript e Tailwind CSS criada para funcionar como uma apresentacao interativa em modo palco.

## Rotas

- `/` intro impactante com mensagens simuladas e texto animado
- `/historia` storytelling progressivo
- `/definicao` cards com conceitos-chave
- `/ia` chat com o personagem Lucas, 15 anos
- `/ciencia` visual sobre impacto emocional e cognitivo
- `/acao` plano pratico para alunos, familia e escola
- `/final` encerramento emocional

## Stack

- Next.js 16 + App Router
- TypeScript
- Tailwind CSS 4
- Framer Motion
- OpenAI API

## Como rodar

1. Instale as dependencias:

```bash
npm install
```

2. Crie o arquivo `.env.local` com base em `.env.example`:

```bash
OPENAI_API_KEY=<SUA_CHAVE>
OPENAI_MODEL=gpt-5.4-mini
```

3. Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

4. Abra `http://localhost:3000`.

## Chat com OpenAI

A rota `src/app/api/chat/route.ts` usa a API oficial da OpenAI para responder como:

> "Voce e um adolescente brasileiro de 15 anos vitima de cyberbullying. Responda de forma emocional, realista, curta e humana. Nunca seja exagerado, nunca incentive violencia, nunca seja ofensivo."

As respostas sao curtas e a interface foi pensada para interacao ao vivo durante a palestra.

## Validacao

As checagens executadas localmente neste projeto foram:

```bash
npm run lint
npm run typecheck
npm run build
```
