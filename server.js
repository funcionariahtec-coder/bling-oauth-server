const express = require('express');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurações
const CLIENT_ID = '4333c53767b96f0988df9288d81e3fdf5e11646d';
const CLIENT_SECRET = '39278018d2eea33697133209713f0244e58e4519b7525dce04f5670a82f7';
const REDIRECT_URI = process.env.REDIRECT_URI || `http://localhost:${PORT}/callback`;
const OAUTH_TOKEN_URL = 'https://www.bling.com.br/Api/v3/oauth/token';
const OAUTH_AUTHORIZE_URL = 'https://www.bling.com.br/Api/v3/oauth/authorize';

// Rota principal
app.get('/', (req, res) => {
  const authUrl = `${OAUTH_AUTHORIZE_URL}?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&state=random_state_value`;
  
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Bling OAuth - Indaseg</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container {
          background: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          text-align: center;
          max-width: 500px;
        }
        h1 {
          color: #333;
          margin-bottom: 20px;
        }
        p {
          color: #666;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        .button {
          display: inline-block;
          padding: 12px 30px;
          background: #667eea;
          color: white;
          text-decoration: none;
          border-radius: 5px;
          font-weight: bold;
          transition: background 0.3s;
        }
        .button:hover {
          background: #764ba2;
        }
        .info {
          background: #f0f0f0;
          padding: 15px;
          border-radius: 5px;
          margin-top: 20px;
          font-size: 12px;
          color: #666;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🔐 Autorização Bling</h1>
        <p>Clique no botão abaixo para autorizar o acesso à sua conta Bling e gerar o token de acesso.</p>
        <a href="${authUrl}" class="button">Autorizar com Bling</a>
        <div class="info">
          <strong>Projeto:</strong> Indaseg Uniformes<br>
          <strong>Ação:</strong> Importação de Produtos<br>
          <strong>Escopos:</strong> Produtos, Notas Fiscais, Clientes
        </div>
      </div>
    </body>
    </html>
  `);
});

// Rota de callback
app.get('/callback', async (req, res) => {
  const { code, state, error } = req.query;

  if (error) {
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Erro de Autorização</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          }
          .container {
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            text-align: center;
          }
          h1 { color: #f5576c; }
          p { color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>❌ Erro na Autorização</h1>
          <p>Erro: ${error}</p>
          <p><a href="/">Voltar</a></p>
        </div>
      </body>
      </html>
    `);
  }

  if (!code) {
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Erro</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          }
          .container {
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            text-align: center;
          }
          h1 { color: #f5576c; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>❌ Código não recebido</h1>
          <p><a href="/">Voltar</a></p>
        </div>
      </body>
      </html>
    `);
  }

  try {
    // Trocar código por token
    const response = await axios.post(OAUTH_TOKEN_URL, 
      `grant_type=authorization_code&code=${code}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}`,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': 'Basic ' + Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64')
        }
      }
    );

    const { access_token, token_type, expires_in } = response.data;

    // Salvar token em arquivo
    const tokenData = {
      access_token,
      token_type,
      expires_in,
      generated_at: new Date().toISOString(),
      client_id: CLIENT_ID
    };

    // Salvar em arquivo JSON
    fs.writeFileSync(path.join(__dirname, 'token.json'), JSON.stringify(tokenData, null, 2));
    
    // Salvar em arquivo TXT
    fs.writeFileSync(path.join(__dirname, 'token.txt'), 
      `Access Token: ${access_token}\nToken Type: ${token_type}\nExpires In: ${expires_in} segundos\nGenerated At: ${new Date().toISOString()}`
    );

    // Exibir sucesso
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>✅ Sucesso!</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
          }
          .container {
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            text-align: center;
            max-width: 600px;
          }
          h1 { color: #27ae60; margin-bottom: 20px; }
          .token-box {
            background: #f0f0f0;
            padding: 20px;
            border-radius: 5px;
            margin: 20px 0;
            word-break: break-all;
            text-align: left;
            font-family: monospace;
            font-size: 12px;
          }
          .label {
            font-weight: bold;
            color: #333;
            margin-top: 10px;
          }
          .info {
            background: #e8f5e9;
            padding: 15px;
            border-radius: 5px;
            margin-top: 20px;
            color: #27ae60;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>✅ Token Gerado com Sucesso!</h1>
          
          <div class="label">Token Type:</div>
          <div class="token-box">${token_type}</div>
          
          <div class="label">Expira em:</div>
          <div class="token-box">${expires_in} segundos</div>
          
          <div class="label">Access Token (primeiros 50 caracteres):</div>
          <div class="token-box">${access_token.substring(0, 50)}...</div>
          
          <div class="info">
            <strong>✅ Token salvo em:</strong><br>
            - token.json<br>
            - token.txt<br><br>
            <strong>Próximo passo:</strong> Usar este token para importar produtos!
          </div>
        </div>
      </body>
      </html>
    `);

  } catch (error) {
    console.error('Erro ao trocar código por token:', error.response?.data || error.message);
    
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>❌ Erro</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          }
          .container {
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            text-align: center;
          }
          h1 { color: #f5576c; }
          .error-box {
            background: #ffebee;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
            color: #c62828;
            text-align: left;
            font-family: monospace;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>❌ Erro ao Gerar Token</h1>
          <div class="error-box">
            ${error.response?.data?.error?.description || error.message}
          </div>
          <p><a href="/">Voltar</a></p>
        </div>
      </body>
      </html>
    `);
  }
});

// Rota para obter o token salvo
app.get('/token', (req, res) => {
  try {
    const tokenPath = path.join(__dirname, 'token.json');
    if (fs.existsSync(tokenPath)) {
      const token = fs.readFileSync(tokenPath, 'utf8');
      res.json(JSON.parse(token));
    } else {
      res.status(404).json({ error: 'Token não encontrado' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📍 URL de autorização: http://localhost:${PORT}`);
  console.log(`\n✅ Abra esta URL no navegador para autorizar!\n`);
});
