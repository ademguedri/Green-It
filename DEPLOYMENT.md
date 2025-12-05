# EcoTrack - Deployment Guide

## Quick Start

The `dist/` folder contains your production-ready website. Simply upload its contents to any web hosting service.

## Deployment to O2Switch

### Method 1: FTP Upload

1. Build the project (if not already done):
   ```bash
   npm run build
   ```

2. Connect to your O2Switch hosting via FTP:
   - Host: `ftp.yourdomain.com`
   - Username: Your O2Switch username
   - Password: Your O2Switch password
   - Port: 21

3. Navigate to your public directory:
   - Usually `public_html/` or `www/`

4. Upload all files from the `dist/` folder:
   ```
   dist/css/eco.css → public_html/css/eco.css
   dist/js/calculator.js → public_html/js/calculator.js
   dist/*.html → public_html/*.html
   ```

5. Your site will be live at `https://yourdomain.com`

### Method 2: File Manager (cPanel)

1. Log in to your O2Switch cPanel
2. Open "File Manager"
3. Navigate to `public_html/`
4. Click "Upload"
5. Upload all files from the `dist/` folder
6. Maintain the folder structure (css/, js/)

## Deployment to Other Hosting Services

### Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build and deploy:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

### Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   npm run build
   vercel --prod
   ```

   Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`

### GitHub Pages

1. Build the project:
   ```bash
   npm run build
   ```

2. Push to GitHub:
   ```bash
   git add .
   git commit -m "Deploy EcoTrack"
   git push origin main
   ```

3. In GitHub repository settings:
   - Go to Settings → Pages
   - Source: Deploy from branch
   - Branch: main
   - Folder: /dist
   - Save

### Apache Server Configuration (Optional)

Create `.htaccess` in the dist folder for better performance:

```apache
# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript application/javascript
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/html "access plus 1 hour"
</IfModule>

# Enable keep-alive
<IfModule mod_headers.c>
  Header set Connection keep-alive
</IfModule>
```

### Nginx Configuration (Optional)

If using Nginx, add to your server block:

```nginx
# Gzip compression
gzip on;
gzip_types text/plain text/css application/javascript text/html;
gzip_min_length 1000;

# Cache static assets
location ~* \.(css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location ~* \.(html)$ {
    expires 1h;
    add_header Cache-Control "public";
}
```

## Post-Deployment Checklist

After deployment, verify:

- [ ] All 4 pages load correctly
  - [ ] Home page
  - [ ] Calculator page
  - [ ] Tips page
  - [ ] About page

- [ ] CSS is loading (pages are styled)
- [ ] JavaScript works (calculator functions)
- [ ] Navigation links work
- [ ] Mobile responsive design works
- [ ] No console errors
- [ ] Fast load times

## Performance Testing

Test your deployed site with these tools:

1. **Google PageSpeed Insights**
   - https://pagespeed.web.dev/
   - Target: 90+ score

2. **Website Carbon Calculator**
   - https://www.websitecarbon.com/
   - Check your carbon footprint

3. **GTmetrix**
   - https://gtmetrix.com/
   - Verify load times and optimizations

4. **Lighthouse (Chrome DevTools)**
   - Open DevTools (F12)
   - Go to Lighthouse tab
   - Run audit
   - Target: All green scores

## Troubleshooting

### CSS/JS not loading

Check file paths in HTML. They should be relative:
- `css/eco.css` (not `/css/eco.css`)
- `js/calculator.js` (not `/js/calculator.js`)

### 404 errors

Ensure folder structure is maintained:
```
public_html/
├── css/
│   └── eco.css
├── js/
│   └── calculator.js
├── index.html
├── calculator.html
├── tips.html
└── about.html
```

### Slow loading

Enable compression and caching (see Apache/Nginx config above)

### Mixed content warnings

Ensure your hosting uses HTTPS. Most modern hosts provide free SSL certificates.

## Domain Configuration

If using a custom domain:

1. Point your domain to your hosting provider
2. Update DNS records (A record or CNAME)
3. Enable SSL/HTTPS
4. Wait for DNS propagation (up to 48 hours)

## Maintenance

Your site requires minimal maintenance:

- No databases to update
- No plugins to maintain
- No security vulnerabilities from dependencies
- Just pure HTML, CSS, and JavaScript

To update content:
1. Edit files in `src/` folder
2. Run `npm run build`
3. Upload new `dist/` files to server

## Environmental Impact Monitoring

Track your site's carbon footprint:

1. Use Website Carbon Calculator monthly
2. Monitor page load times
3. Check file sizes regularly
4. Ensure no unnecessary assets are added

## Support

For hosting-specific issues:
- O2Switch: Contact their support team
- Netlify/Vercel: Check their documentation
- GitHub Pages: See GitHub Pages docs

---

**Your site is ready to serve with minimal environmental impact!**
