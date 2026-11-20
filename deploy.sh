#!/bin/zsh
cd "/Applications/MAMP/htdocs/Tex & Turnkey"

echo "Building frontend..."
npm run build

echo "Exporting database..."
/Applications/MAMP/Library/bin/mysql80/bin/mysqldump -h 127.0.0.1 -P 3306 -u root -proot tex_and_turnkey > tex_and_turnkey_production.sql

echo "Creating frontend .htaccess..."
cat << 'EOF' > dist/.htaccess
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !^/api/ [NC]
  RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/xml
  AddOutputFilterByType DEFLATE application/javascript text/javascript application/json
  AddOutputFilterByType DEFLATE image/svg+xml font/ttf font/otf application/font-woff2
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType video/mp4 "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\.(webp|jpe?g|png|svg|css|js|woff2|mp4)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "index\.html$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>
</IfModule>
EOF

echo "Creating api .htaccess..."
cat << 'EOF' > api/.htaccess
Options -Indexes
EOF

echo "Zipping deployment package..."
rm -f namecheap_deployment.zip
zip -r namecheap_deployment.zip dist api tex_and_turnkey_production.sql
echo "Deployment package ready."
