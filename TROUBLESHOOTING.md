# Navigation Issues Troubleshooting Guide

## Navigation Links Not Working - Solutions

### Problem Solved
The navigation links have been updated to use `./` prefix (e.g., `./index.html` instead of `index.html`). This should resolve most hosting-related navigation issues.

**What was changed:**
- All navigation links now use `./filename.html` format
- This ensures the links work correctly regardless of hosting configuration

**What you need to do:**
1. Re-upload the entire `dist/` folder to your hosting service
2. **IMPORTANT**: Make sure to maintain the folder structure:
   ```
   dist/
   ├── css/
   │   └── eco.css
   ├── js/
   │   └── calculator.js
   ├── index.html
   ├── calculator.html
   ├── tips.html
   └── about.html
   ```

### Still Having Issues? Check These:

#### 1. File Upload Verification
Make sure ALL files are uploaded:
- ✅ index.html
- ✅ calculator.html
- ✅ tips.html
- ✅ about.html
- ✅ css/eco.css
- ✅ js/calculator.js

**Test command** (if you have FTP access):
```bash
ls -R
```

#### 2. File Permissions
Ensure files have correct permissions (644 for files, 755 for directories):
```bash
chmod 644 *.html
chmod 644 css/*.css
chmod 644 js/*.js
chmod 755 css
chmod 755 js
```

#### 3. Check Browser Console
Open your browser's Developer Tools (F12) and check:
- **Console tab**: Look for any JavaScript errors
- **Network tab**: Check if files are loading (status 200 = OK)

If you see 404 errors, the file paths are wrong.

#### 4. Clear Browser Cache
Sometimes old files are cached:
- **Chrome/Edge**: Ctrl+Shift+Delete → Clear cache
- **Firefox**: Ctrl+Shift+Delete → Clear cache
- **Safari**: Cmd+Option+E
- Or use **Incognito/Private mode** to test

#### 5. Hosting-Specific Issues

**O2Switch / cPanel:**
- Upload to `public_html/` directory
- Make sure `.htaccess` doesn't have rewrite rules interfering

**Netlify/Vercel:**
- These should work automatically
- Check build settings if using continuous deployment

**GitHub Pages:**
- Files must be in repository root or `/docs` folder
- Enable GitHub Pages in repository settings

#### 6. Test Locally First
Before re-uploading, test the site locally:
```bash
# Option 1: Using Python
cd dist
python -m http.server 8000

# Option 2: Using Node.js
npm install -g http-server
cd dist
http-server -p 8000

# Option 3: Using PHP
cd dist
php -S localhost:8000
```

Then visit `http://localhost:8000` and test the navigation.

#### 7. Index File Configuration
Some servers need to be told that `index.html` is the default file.

**For Apache (.htaccess):**
```apache
DirectoryIndex index.html
```

**For Nginx:**
```nginx
index index.html;
```

#### 8. URL Structure
What does your URL look like?

- ✅ Good: `https://yourdomain.com/`
- ✅ Good: `https://yourdomain.com/index.html`
- ⚠️ Check: `https://yourdomain.com/subdirectory/` (may need path adjustments)

### Alternative: Use Root-Relative Paths
If `./` paths still don't work, you can try root-relative paths:

Change from:
```html
<a href="./index.html">Home</a>
```

To:
```html
<a href="/index.html">Home</a>
```

**Note:** Only do this if your site is at the domain root, not in a subdirectory.

### Testing Checklist

After re-deploying:
- [ ] Open homepage in browser
- [ ] Click each navigation link
- [ ] Verify CSS loads (page looks styled)
- [ ] Test calculator page (forms work)
- [ ] Test on mobile device
- [ ] Check browser console for errors

### Contact Points

If navigation still doesn't work after trying these solutions:

1. **Check hosting documentation** for your specific service
2. **Contact hosting support** with these details:
   - Your domain name
   - Where files are located on server
   - Error messages from browser console
3. **Verify HTML structure** - open the HTML file and confirm links are present

### Quick Debug Snippet

Add this to any page temporarily to debug navigation:
```html
<script>
  // Add after </body> tag
  console.log('Current page:', window.location.href);
  console.log('Page loaded successfully');

  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function(e) {
      console.log('Link clicked:', this.href);
    });
  });
</script>
```

This will log navigation attempts in the browser console.

---

**The fix has been applied. Simply re-upload your `dist/` folder and navigation should work!**
