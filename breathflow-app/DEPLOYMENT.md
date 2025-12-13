# 🚀 Deployment Guide - BreathFlow Playlist Creator

## Quick Deploy Options

Your app is production-ready and can be deployed to any static hosting service!

## Option 1: Vercel (Recommended - Easiest)

### One-Click Deploy

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite → Click "Deploy"

### Build Settings (Auto-detected)
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

**Done! Your app is live in ~2 minutes.**

---

## Option 2: Netlify

### Deploy via Drag & Drop

1. Build locally:
   ```bash
   cd breathflow-app
   npm run build
   ```

2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist/` folder onto Netlify Drop

### Deploy via Git

1. Push to GitHub
2. Connect repository on Netlify
3. Build settings:
   - **Base directory**: `breathflow-app`
   - **Build command**: `npm run build`
   - **Publish directory**: `breathflow-app/dist`

---

## Option 3: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

2. Add to `package.json`:
   ```json
   {
     "homepage": "https://yourusername.github.io/breathflow-app",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

4. Enable GitHub Pages in repository settings

---

## Option 4: Cloudflare Pages

1. Push to GitHub
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Connect repository
4. Build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

---

## Option 5: AWS Amplify

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Choose "Host web app"
3. Connect GitHub repository
4. Build settings (auto-detected):
   - **Build command**: `npm run build`
   - **Output directory**: `dist`

---

## Option 6: Self-Hosted (VPS/Server)

### Using Nginx

1. Build the app:
   ```bash
   npm run build
   ```

2. Copy `dist/` to your server:
   ```bash
   scp -r dist/* user@server:/var/www/breathflow
   ```

3. Nginx config:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/breathflow;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. Restart Nginx:
   ```bash
   sudo systemctl restart nginx
   ```

---

## Environment Considerations

### Base Path
If deploying to a subdirectory, update `vite.config.js`:

```js
export default {
  base: '/subdirectory/',
  // ... rest of config
}
```

### HTTPS
Most hosting providers automatically provide SSL/HTTPS certificates.

For self-hosted, use Let's Encrypt:
```bash
certbot --nginx -d yourdomain.com
```

---

## Pre-Deployment Checklist

- ✅ Run `npm run build` successfully
- ✅ Run `npm run lint` with no errors
- ✅ Test the production build locally with `npm run preview`
- ✅ Verify all features work
- ✅ Check responsive design on mobile
- ✅ Test export/import functionality

---

## Post-Deployment

### Custom Domain

Most platforms support custom domains:

1. Add DNS records:
   - **A record** or **CNAME** pointing to hosting provider
2. Configure in hosting dashboard
3. Wait for DNS propagation (up to 24 hours)

### Analytics (Optional)

Add Google Analytics, Plausible, or similar to `index.html`:

```html
<!-- In public/index.html or after build -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

### SEO (Optional)

Update `index.html` meta tags:

```html
<meta name="description" content="Create organized YouTube playlists for breathwork and meditation sessions">
<meta property="og:title" content="BreathFlow Playlist Creator">
<meta property="og:description" content="Create mindful playlists">
```

---

## Monitoring

### Check Build Logs
All platforms provide build logs to debug issues.

### Common Issues

**Issue**: Blank page after deploy
- **Fix**: Check browser console for errors
- **Fix**: Verify `base` path in `vite.config.js`

**Issue**: 404 on refresh
- **Fix**: Configure hosting for SPA (single-page app)
- **Fix**: Redirect all routes to `index.html`

**Issue**: Build fails
- **Fix**: Check Node version (use v18+)
- **Fix**: Clear cache and rebuild

---

## Cost Estimate

| Platform | Free Tier | Paid Plans |
|----------|-----------|------------|
| Vercel | Unlimited (personal) | From $20/mo |
| Netlify | 100GB bandwidth | From $19/mo |
| Cloudflare | Unlimited | From $20/mo |
| GitHub Pages | Free | Free |

**Recommendation**: Start with Vercel or Netlify free tier.

---

## Performance Optimization

Already optimized! But you can:

1. **Enable compression** (most hosts do automatically)
2. **Use CDN** (most hosts include)
3. **Add caching headers** (configured by default)

Current build size is only ~81KB gzipped - already excellent!

---

## Need Help?

- Check hosting provider documentation
- Review `dist/` folder after build
- Test locally with `npm run preview` first

**Your app is ready to go live!** 🎉
