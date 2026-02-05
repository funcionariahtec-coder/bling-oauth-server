# 🔐 Servidor OAuth Bling - Indaseg

Servidor Node.js simples para capturar o código de autorização do Bling e gerar o Access Token automaticamente.

## 📋 O que faz

1. ✅ Exibe uma página de autorização
2. ✅ Redireciona para o Bling para autorização
3. ✅ Captura o código retornado
4. ✅ Troca o código por um Access Token
5. ✅ Salva o token em arquivos (JSON e TXT)
6. ✅ Exibe o token na tela

## 🚀 Como usar no Railway

### Passo 1: Fazer upload para o Railway

1. Crie um repositório Git nesta pasta:
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Conecte ao Railway:
   - Vá para https://railway.app
   - Clique em "New Project"
   - Selecione "GitHub Repository"
   - Ou use "Deploy from GitHub"

3. Selecione este repositório

### Passo 2: Configurar variáveis de ambiente

No Railway, vá para **Settings** → **Environment**:

```
PORT=3000
REDIRECT_URI=https://seu-app.railway.app/callback
```

### Passo 3: Deploy

O Railway vai fazer deploy automaticamente!

### Passo 4: Atualizar Bling

1. Vá para o aplicativo no Bling
2. Mude o "Link de redirecionamento" para:
   ```
   https://seu-app.railway.app/callback
   ```
3. Salve

### Passo 5: Usar

1. Abra: `https://seu-app.railway.app`
2. Clique em "Autorizar com Bling"
3. Autorize
4. ✅ Token gerado!

## 📁 Arquivos gerados

- `token.json` - Token em formato JSON
- `token.txt` - Token em formato texto

## 🔗 Endpoints

- `GET /` - Página de autorização
- `GET /callback` - Callback do OAuth (automático)
- `GET /token` - Retorna o token salvo em JSON

## 📝 Variáveis de Configuração

- `CLIENT_ID` - ID do aplicativo (configurado no código)
- `CLIENT_SECRET` - Secret do aplicativo (configurado no código)
- `PORT` - Porta (padrão: 3000)
- `REDIRECT_URI` - URL de redirecionamento (padrão: http://localhost:PORT/callback)

## 🛠️ Desenvolvimento Local

```bash
npm install
npm start
```

Abra http://localhost:3000

## 📞 Suporte

Para problemas, verifique:
1. Se o `REDIRECT_URI` está correto no Bling
2. Se o `REDIRECT_URI` está correto no Railway
3. Se o `CLIENT_ID` e `CLIENT_SECRET` estão corretos
