# yinxinggu.com 部署说明

当前已在服务器上创建 Next.js 博客项目：

- 项目目录：`/root/.openclaw/workspace/blog`
- 本地开发启动：`npm run dev`
- 生产构建：`npm run build`
- 生产启动：`npm run start`

## 1. 先在服务器本机验证

```bash
cd /root/.openclaw/workspace/blog
npm run build
npm run start
```

默认会监听 `3000` 端口。

## 2. 域名绑定到服务器

把 `yinxinggu.com` 和 `www.yinxinggu.com` 的 DNS 记录指向这台服务器公网 IP。

建议配置：

- `A` 记录：`@` → 服务器公网 IP
- `A` 记录：`www` → 服务器公网 IP

## 3. Nginx 反向代理

建议用 Nginx 代理到 Next.js 的 3000 端口。

示例配置：

```nginx
server {
    listen 80;
    server_name yinxinggu.com www.yinxinggu.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 4. HTTPS

等 DNS 生效后，可以用 Certbot 签发证书：

```bash
sudo certbot --nginx -d yinxinggu.com -d www.yinxinggu.com
```

## 5. 建议的长期运行方式

推荐后面加 PM2 或 systemd 保活，例如：

```bash
npm install -g pm2
cd /root/.openclaw/workspace/blog
pm2 start npm --name yinxinggu-blog -- start
pm2 save
```

## 6. 后续可以继续加的内容

- 文章系统（Markdown/MDX）
- 关于页
- 归档页
- 友链页
- 留言/评论
- SEO 与统计
