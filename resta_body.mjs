import { createServer } from 'node:http';

const server = createServer((req, res) => {

    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'OPTIONS, POST',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': 2592000
    };

    if (req.method === 'OPTIONS') { res.writeHead(204, headers); res.end(); return; }
    if (req.url === '/favicon.ico') { res.writeHead(204); res.end(); return; }

    const pathname = req.url.split('?')[0];

    if (pathname.toLowerCase() === '/resta' && req.method === 'POST') {

        let body = '';
        req.on('data', (chunk) => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const datos = JSON.parse(body);
                const num1 = parseFloat(datos.num1);
                const num2 = parseFloat(datos.num2);

                if (isNaN(num1) || isNaN(num2)) {
                    res.writeHead(400, headers);
                    res.end(JSON.stringify({ "error": "El body debe contener num1 y num2 como números" }));
                    return;
                }

                res.writeHead(200, headers);
                res.end(JSON.stringify({ "resultado": (num1 - num2).toString() }));

            } catch (e) {
                res.writeHead(400, headers);
                res.end(JSON.stringify({ "error": "Body JSON inválido. Use: {\"num1\": X, \"num2\": Y}" }));
            }
        });

    } else {
        res.writeHead(404, headers);
        res.end(JSON.stringify({ "error": "Ruta no encontrada. Use POST /resta con body JSON" }));
    }
});

const PORT = process.env.PORT || 3008;
server.listen(PORT, '0.0.0.0', () => console.log(`Resta (Body Params) en ${PORT}`));