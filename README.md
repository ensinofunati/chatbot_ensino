# Bot simples para WhatsApp (Twilio Sandbox) — PROENSP/FUnATI

Este projeto cria um chatbot simples para WhatsApp usando o **Twilio WhatsApp Sandbox** e hospeda no **Render (Free)**.

## O que ele faz
- Responde `menu` e mostra opções:
  1) Matrículas
  2) Certificados
  3) Suporte de T.I
  4) Atendimento ao vivo
- Também entende palavras-chave (matrícula, certificado, erro, senha, etc.)

## Rodar localmente (opcional)
1. Instale Node.js (LTS).
2. No terminal:
   - `npm install`
   - `cp .env.example .env`
   - `npm start`
3. Webhook local: `http://localhost:3000/whatsapp`

> Para testar localmente, você pode usar ngrok para expor uma URL pública temporária.

## Hospedar grátis no Render
1. Suba este projeto para um repositório no GitHub.
2. No Render: New > Web Service
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: **Free**
3. URL final: `https://seu-servico.onrender.com`
4. Endpoint do webhook: `https://seu-servico.onrender.com/whatsapp`

## Configurar no Twilio WhatsApp Sandbox
No Console do Twilio (Sandbox settings), em **When a message comes in**, cole:
- `https://seu-servico.onrender.com/whatsapp`

## Mensagens para testar
- `menu`
- `1` (matrículas)
- `2` (certificados)
- `3` (suporte TI)
- `4` (ao vivo)
