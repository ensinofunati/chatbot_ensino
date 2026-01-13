import express from "express";
import dotenv from "dotenv";
import twilio from "twilio";

dotenv.config();

const app = express();

// Twilio envia dados como application/x-www-form-urlencoded por padrão
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Canais oficiais (padrão: dados que você passou)
const CANAIS = {
  whatsapp: process.env.LIVE_WHATSAPP || "https://wa.me/5592982762173",
  telefone: process.env.LIVE_PHONE || "+55 92 98276-2173",
  email: process.env.LIVE_EMAIL || "ensinofunati@gmail.com",
};

function buildReply(bodyRaw = "") {
  const body = (bodyRaw || "").trim();
  const t = body.toLowerCase();

  if (t === "menu" || t === "0" || t.includes("opç") || t.includes("opco") || t.includes("ajuda")) {
    return (
      "PROENSP/FUnATI — Atendimento automático\n\n" +
      "1) 📌 Matrículas\n" +
      "2) 🎓 Certificados\n" +
      "3) 🖥️ Suporte de T.I (Sistema)\n" +
      "4) 💬 Atendimento ao vivo\n\n" +
      "Responda com 1, 2, 3 ou 4.\n" +
      "Ou digite a sua dúvida."
    );
  }

  if (t === "1" || t.includes("matric") || t.includes("inscri") || t.includes("inscrever")) {
    return (
      "📌 Matrículas (PROENSP/FUnATI)\n\n" +
      "Envie nesta ordem:\n" +
      "• Nome completo\n" +
      "• CPF\n" +
      "• Curso desejado\n" +
      "• Turma/Período (manhã/tarde/noite ou datas)\n\n" +
      "Se preferir falar com um atendente: " + CANAIS.whatsapp
    );
  }

  if (t === "2" || t.includes("certif") || t.includes("declara")) {
    return (
      "🎓 Certificados (PROENSP/FUnATI)\n\n" +
      "Envie nesta ordem:\n" +
      "• Nome completo\n" +
      "• CPF\n" +
      "• Curso\n" +
      "• Período (mês/ano ou data aproximada)\n\n" +
      "E-mail para contato: " + CANAIS.email
    );
  }

  if (t === "3" || t.includes("ti") || t.includes("t.i") || t.includes("sistema") || t.includes("erro") || t.includes("senha") || t.includes("acesso")) {
    return (
      "🖥️ Suporte de T.I (Sistema)\n\n" +
      "Envie:\n" +
      "• Usuário/Setor\n" +
      "• O que aconteceu\n" +
      "• Mensagem de erro (se houver)\n" +
      "• Horário aproximado\n\n" +
      "Se possível, envie print no atendimento ao vivo: " + CANAIS.whatsapp
    );
  }

  if (t === "4" || t.includes("ao vivo") || t.includes("atendente") || t.includes("humano") || t.includes("whatsapp") || t.includes("telefone") || t.includes("ligar")) {
    return (
      "💬 Atendimento ao vivo (PROENSP/FUnATI)\n\n" +
      "WhatsApp: " + CANAIS.whatsapp + "\n" +
      "Telefone: " + CANAIS.telefone + "\n" +
      "E-mail: " + CANAIS.email + "\n\n" +
      "Se quiser, descreva o assunto aqui que eu organizo a mensagem."
    );
  }

  if (/(^|\s)(oi|ol[aá]|bom dia|boa tarde|boa noite)(\s|$)/.test(t)) {
    return "Olá! 👋 Digite *menu* para ver as opções (Matrículas, Certificados, Suporte de T.I, Atendimento ao vivo).";
  }

  return "Não entendi totalmente. Digite *menu* para ver as opções (1 a 4).";
}

// Webhook do Twilio (WhatsApp Sandbox): configure para apontar para /whatsapp
app.post("/whatsapp", (req, res) => {
  const body = req.body.Body;
  const reply = buildReply(body);

  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(reply);

  res.type("text/xml").send(twiml.toString());
});

// Healthcheck
app.get("/", (_req, res) => res.status(200).send("OK - WhatsApp bot PROENSP/FUnATI"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
