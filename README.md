# Mercado Demo

Site estático e fictício para treinar e demonstrar o **Automate**. Não tem servidor, não guarda dados fora do navegador (só `localStorage`) e não representa nenhuma empresa real.

Versão publicada: <https://morfis-devs.github.io/automate-demo/>

| Página | O que exercita no Automate |
| --- | --- |
| `index.html` | Login: texto, senha (valor sensível), lista de estados, caixa "lembrar", envio de formulário. Senha: `demo123`. |
| `painel.html` | Menu que abre ao passar o mouse, duplo clique (favoritar), menu de contexto (botão direito), link que abre nova aba. |
| `ajuda.html` | Página aberta em nova aba (trocar e fechar aba). |
| `pedidos.html` | Busca, lista para repetir "para cada pedido" e aprovar, rolagem que carrega mais itens, arrastar para reordenar. |
| `novo.html` | Formulário com número, data, rádio, upload de arquivo e termos. O envio dá sucesso, recusa ou demora (aleatório; fixe com `?resultado=ok|recusado|demorado`) para montar uma decisão. |
| `spa.html` | Navegação sem recarregar (hash e History API) e conteúdo que demora para aparecer ("Esperar"). |

## Rodar localmente

Abra qualquer servidor estático na pasta, por exemplo:

```powershell
npx http-server demo-site -p 8080
```

No app, **Ajuda → Abrir sessão de exemplo** usa esta pasta (empacotada em `resources/demo-site`) por um servidor local em `127.0.0.1` quando não há internet ou quando você escolhe “offline” na paleta (Ctrl K). A sessão de exemplo é gerada por `npm run demo:build`.

## Publicar

`npm run demo:publish` envia o conteúdo desta pasta, num commit único, para a branch `main` do repositório público `morfis-devs/automate-demo`. Esse repositório deve ter o GitHub Pages ativo a partir da branch `main`. Para outro repositório, passe a URL: `npm run demo:publish -- <url>`.
