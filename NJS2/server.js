import http from 'http';
import fs from 'fs';
import url from 'url';
import path from 'path';
import { fileURLToPath } from 'url';
import { upperCase } from 'upper-case';
import { obtenerClima } from './modules/clima.js';
import { generarMenu } from './modules/menu.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // Logging por consola (Punto 3 de la consigna)
    console.log('--- Nueva Petición ---');
    console.log(`Host: ${req.headers.host}`);
    console.log(`Path: ${pathname}`);
    console.log('----------------------');

    if (pathname.startsWith('/styles/') || pathname.startsWith('/scripts/')) {
        const filePath = path.join(__dirname, pathname);
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end();
                return;
            }
            const ext = path.extname(pathname);
            const contentType = ext === '.css' ? 'text/css' : 'application/javascript';
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        });
        return;
    }

    // Router
    let pageFile = '';
    if (pathname === '/' || pathname === '/index') pageFile = 'index.html';
    else if (pathname === '/clima') pageFile = 'clima.html';
    else if (pathname === '/temperatura') pageFile = 'temperatura.html';
    else if (pathname === '/fenomenos') pageFile = 'fenomenos.html';
    else if (pathname === '/humedad') pageFile = 'humedad.html';
    else if (pathname === '/vientos') pageFile = 'vientos.html';
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404</h1>');
        return;
    }

    // Punto 2: HTTP y FS para servir HTML
    fs.readFile(path.join(__dirname, 'pages', pageFile), 'utf8', (err, content) => {
        if (err) {
            res.writeHead(500);
            res.end('Error interno');
            return;
        }

        let renderedContent = content.replace('{{MENU}}', generarMenu());

        // Punto 1: Integrar módulo propio de clima en todas las páginas
        const clima = obtenerClima();
        renderedContent = renderedContent
            .replace(/{{CLIMA_ESTADO}}/g, upperCase(clima.estado))
            .replace(/{{CLIMA_TEMPERATURA}}/g, clima.temperatura)
            .replace(/{{CLIMA_HUMEDAD}}/g, clima.humedad)
            .replace(/{{CLIMA_VIENTO}}/g, clima.viento);

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(renderedContent);
    });
});

server.listen(PORT, () => {
    console.log(`Tu servidor esta corriendo en http://localhost:${PORT}`);
});
