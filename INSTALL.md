# Manual de Instalação - NOC TITAN (Debian 13)

Este guia cobre a instalação do ambiente de produção para o sistema NOC TITAN em um servidor Debian 13 "Trixie" (ou Debian 12 Stable).

**Arquitetura:**
- **Frontend:** React (SPA) servido via Nginx.
- **Banco de Dados:** PostgreSQL 15/16 (Nativo).
- **Deploy:** Upload via FTP dos arquivos compilados.

---

## 1. Preparação do Servidor (Debian)

Acesse seu servidor via SSH como `root` ou usuário com `sudo`.

```bash
# 1. Atualizar o sistema
apt update && apt upgrade -y

# 2. Instalar utilitários básicos
apt install curl git unzip ufw -y

# 3. Configurar Firewall básico (UFW)
ufw allow 22/tcp   # SSH
ufw allow 80/tcp   # HTTP
ufw allow 443/tcp  # HTTPS
ufw allow 5432/tcp # PostgreSQL (Opcional, se for acessar remotamente)
ufw enable
```

---

## 2. Instalação do Nginx (Web Server)

O Nginx servirá os arquivos estáticos do frontend.

```bash
# 1. Instalar Nginx
apt install nginx -y

# 2. Iniciar e habilitar no boot
systemctl start nginx
systemctl enable nginx
```

---

## 3. Instalação do PostgreSQL (Banco de Dados)

Embora o frontend atual use dados "mock" (simulados), instalaremos o Postgres para preparar a arquitetura para a API futura.

```bash
# 1. Instalar PostgreSQL
apt install postgresql postgresql-contrib -y

# 2. Iniciar e habilitar
systemctl start postgresql
systemctl enable postgresql

# 3. Configurar senha do usuário 'postgres' e criar banco 'noctitan'
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'SuaSenhaSeguraAqui';"
sudo -u postgres psql -c "CREATE DATABASE noctitan;"
sudo -u postgres psql -c "CREATE USER titan_admin WITH ENCRYPTED PASSWORD 'SenhaTitanAdmin';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE noctitan TO titan_admin;"
```

---

## 4. Instalação do Node.js (Apenas para Build Local - Opcional no Servidor)

*Nota: Se você vai compilar no seu computador e subir via FTP, pule esta etapa no servidor. Se quiser compilar no servidor, siga abaixo.*

```bash
# Instalar Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Verificar instalação
node -v
npm -v
```

---

## 5. Estrutura de Diretórios e Configuração Nginx

### 5.1 Criar diretório para o site
```bash
mkdir -p /var/www/noctitan/html
# Ajustar permissões para permitir upload via seu usuário (ex: admin)
# Substitua 'seu_usuario_ftp' pelo seu usuário real
chown -R seu_usuario_ftp:seu_usuario_ftp /var/www/noctitan
chmod -R 755 /var/www/noctitan
```

### 5.2 Configurar o Server Block do Nginx
Copie o conteúdo do arquivo `nginx.conf.example` deste projeto para o Nginx:

```bash
nano /etc/nginx/sites-available/noctitan
```

Cole o conteúdo (ajuste `server_name` para seu IP ou domínio). Salve (Ctrl+O, Enter) e saia (Ctrl+X).

### 5.3 Ativar o site
```bash
ln -s /etc/nginx/sites-available/noctitan /etc/nginx/sites-enabled/
rm /etc/nginx/sites-enabled/default # Remove o padrão se não usado
nginx -t # Testar configuração
systemctl restart nginx
```

---

## 6. Processo de Build e Deploy (Seu Computador -> Servidor)

Este processo é feito na sua **máquina local** antes de enviar para o servidor.

### 6.1 Instalar dependências e Compilar
Na pasta do projeto NOC TITAN no seu computador:

```bash
# 1. Instalar pacotes
npm install

# 2. Gerar versão de produção
npm run build
```

Isso criará uma pasta chamada `dist`. Esta pasta contém todos os arquivos otimizados (HTML, CSS, JS) prontos para produção.

### 6.2 Upload via FTP (FileZilla ou WinSCP)

1. Conecte no seu servidor via SFTP/FTP.
2. Navegue até `/var/www/noctitan/html`.
3. **Delete** qualquer arquivo existente lá.
4. **Copie** todo o **conteúdo** de dentro da pasta `dist` local para dentro da pasta `html` no servidor.

*Estrutura final no servidor deve ficar assim:*
```
/var/www/noctitan/html/
├── assets/
│   ├── index-Dx8s9s.js
│   └── index-B23s9s.css
├── index.html
└── vite.svg
```

### 6.3 Teste Final
Acesse `http://SEU_IP_OU_DOMINIO` no navegador. O sistema NOC TITAN deve carregar.

---

## 7. Notas para Produção

1. **Dados Reais:** Atualmente o sistema roda com dados simulados (`services/mockNetworkService.ts`). Para conectar ao PostgreSQL, você precisará desenvolver/instalar uma API Backend (Node.js/Python) e apontar o frontend para ela.
2. **SSL (HTTPS):** Altamente recomendado instalar o Certbot para HTTPS gratuito:
   ```bash
   apt install certbot python3-certbot-nginx
   certbot --nginx -d seu.dominio.com.br
   ```
