# Guia de Operação - NOC TITAN

## 1. Instalação Automática
No servidor Debian (limpo), faça upload do arquivo `install_titan.sh`, dê permissão e execute:

```bash
chmod +x install_titan.sh
sudo ./install_titan.sh
```

Isso deixará o servidor pronto com Nginx, Node, Postgres e ExaBGP.

## 2. Deploy via FTP
Você pediu para usar FTP. Use FileZilla ou WinSCP:

### Frontend
1. No seu PC local: `npm run build`
2. Conecte no FTP.
3. Copie o conteúdo da pasta `dist/` local para `/var/www/noctitan/frontend` no servidor.

### Backend (API & Lógica)
1. Copie seus arquivos de servidor (index.js, package.json, etc) para `/var/www/noctitan/backend`.
2. No servidor, reinicie o processo: `pm2 restart titan-api`.

## 3. Configurando BGP Real (Fechamento de Sessão)
O sistema usa **ExaBGP** para falar com roteadores Huawei/Cisco.

1. Edite o arquivo `/etc/exabgp/exabgp.conf`.
2. Altere o `neighbor` para o IP do seu roteador (ex: Huawei NE8000).
3. Altere o `local-as` para o seu ASN e `peer-as` para o ASN do roteador.
4. Teste a conexão: `exabgp /etc/exabgp/exabgp.conf`.
5. Se funcionar, configure como serviço (systemd) para iniciar sozinho.

## 4. Onde os dados chegam?
O script `bgp_listener.py` (criado pelo instalador) pega tudo que o ExaBGP recebe e envia via HTTP POST para `http://localhost:3001/api/bgp/update`.
Você deve programar a lógica de reação dentro do seu Backend Node.js nesse endpoint.
