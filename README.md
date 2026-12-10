# Acesso Transparente

Aplicação demonstrativa para registrar acessos **somente após consentimento explícito**.

## Requisitos
- Node.js 18 ou superior
- npm

## Executar
1. Extraia a pasta.
2. Abra um terminal dentro dela.
3. Execute `npm install`.
4. Defina um token administrativo forte:
   - macOS/Linux: `ADMIN_TOKEN='coloque-um-token-forte' npm start`
   - PowerShell: `$env:ADMIN_TOKEN='coloque-um-token-forte'; npm start`
5. Abra `http://localhost:3000`.
6. O painel fica em `http://localhost:3000/admin.html`. Informe o token para ver/apagar registros.

## Observações importantes
- O IP é obtido pelo servidor depois que a pessoa marca a autorização e clica no botão.
- O projeto não faz rastreamento oculto, não acessa GPS, contas, senhas ou arquivos.
- O arquivo `access-logs.json` guarda os registros localmente. Proteja o servidor, use HTTPS ao publicar e defina um prazo curto de retenção.
- Antes de publicar, adapte o aviso de privacidade à finalidade real e às leis aplicáveis. Não publique o painel administrativo sem proteção.
- Em hospedagens atrás de proxy, configure a confiança de proxy apenas para o proxy controlado por você; não habilite `trust proxy` indiscriminadamente.
- Esta é uma base didática, não uma auditoria jurídica ou de segurança.
