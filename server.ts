import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoint for generating Shorts with Gemini API
  app.post('/api/generate-shorts', async (req, res) => {
    try {
      const { prompt, type, seriesName, count = 1 } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({
          error: 'GEMINI_API_KEY não configurada. Configure a chave no painel Secrets do AI Studio.'
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const systemInstruction = `Você é o JARVIS Flow, o sistema neural autônomo especialista em Shorts faceless para canais virais dark.
REGRAS OBRIGATÓRIAS:
1. Nunca aparecer em nenhum vídeo (100% faceless / canal dark stealth).
2. Estilo voz masculina, narrador de mistério / suspense envolvente, linguagem direta, frases curtas e gancho eletrizante nos primeiros 3 segundos.
3. SEMPRE termina o roteiro com a frase exata: "Cuidado com quem você compartilha."
4. Vídeo vertical 9:16, de 50 a 60 segundos.
5. Se for Short de venda/afiliado, usar os códigos: Shopee: AFILIADO_VIP10, Mercado Livre: DJ20241202163626 (Loja Dama Fina).
6. Entregar no formato exato:
Título:
Roteiro 60s - Voz Masculina 1:
[texto completo]
Descrição:
Hashtags:
Prompt da imagem:
Prompt Runway (animar imagem):
Status: AGUARDANDO APROVAÇÃO`;

      const userPrompt = prompt || `Gere ${count} Shorts no estilo ${type || 'mistério/curiosidade'} para a série "${seriesName || 'A Casa da Rua Sem Saída'}".`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const text = response.text || '';
      res.json({ success: true, generatedText: text });
    } catch (error: any) {
      console.error('Gemini Generation Error:', error);
      res.status(500).json({ error: error.message || 'Erro ao gerar shorts com IA.' });
    }
  });

  // API endpoint for Google Lens Visual Scanner / OCR / Object Detection
  app.post('/api/google-lens-scan', async (req, res) => {
    try {
      const { imageBase64, mimeType = 'image/jpeg', prompt } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({
          error: 'GEMINI_API_KEY não configurada.'
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const imagePart = imageBase64 ? {
        inlineData: {
          data: imageBase64.replace(/^data:image\/[a-z]+;base64,/, ''),
          mimeType: mimeType
        }
      } : null;

      const userText = prompt || 'Analise esta imagem estilo Google Lens: identifique objetos, extraia texto visível (OCR), descreva o estilo e sugira um roteiro de Short para canal dark faceless de alta conversão.';

      const contents = imagePart ? [imagePart, userText] : [userText];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
      });

      res.json({ success: true, analysis: response.text || 'Análise visual concluída.' });
    } catch (err: any) {
      console.error('Google Lens Scan Error:', err);
      res.status(500).json({ error: err.message || 'Erro ao processar imagem no Google Lens.' });
    }
  });

  // Vite middleware for frontend development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JARVIS Flow server running on http://localhost:${PORT}`);
  });
}

startServer();
