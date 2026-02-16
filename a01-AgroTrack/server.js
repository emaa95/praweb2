const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");
const os = require("os");

const PORT = 8888;

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    console.log(`${req.method} ${pathname}`);

    if (req.method === "GET") {
        if (pathname === "/") {
            servirArchivo("public/index.html", res);
        }

        else if (pathname === "/productos.html") {
            servirArchivo("public/productos.html", res);
        }

        else if (pathname === "/login") {
            servirArchivo("public/login.html", res);
        }

        else if (pathname === "/contacto") {
            servirArchivo("public/contacto.html", res);
        }

        else if (pathname === "/estilos.css") {
            servirArchivo("public/estilos.css", res)
        }

        else {
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end("<h1>404 - Ruta no encontrada</h1><a href='/'>Volver</a>");
        }
    }

    else if (req.method === "POST" && pathname === "/auth/recuperar") {

        let body = "";

        req.on("data", parte => {
            body += parte.toString();
        });

        req.on("end", () => {
            const params = new URLSearchParams(body);
            const usuario = params.get("usuario");
            const clave = params.get("clave");

            res.writeHead(200, { "Content-Type":" text / html "});
            res.end(`
                <h1>Datos recibidos</h1>
                <p>Usuario: ${usuario}</p>
                <p>Clave: ${clave}</p>
                <a href="/">Volver</a>
            `);
        });
    }

    else if (req.method === "POST" && pathname === "/contacto/cargar") {
        let body = "";

        req.on("data", parte => {
            body += parte.toString();
        });

        req.on("end", () => {
            const params = new URLSearchParams(body);
            const nombre = params.get("nombre");
            const email = params.get("email");
            const mensaje = params.get("mensaje");

            const fecha = new Date().toISOString().replace("T", " ").split(".")[0];

            const texto = `
                -------------------------
                Fecha: ${fecha}
                Nombre: ${nombre}
                Email: ${email}
                Mensaje: ${mensaje}
                -------------------------
            `;

            fs.appendFile("data/consultas.txt", texto, (err) => {
                if (err) {
                    res.writeHead(500, {"Content-Type": "text/html" });
                    res.end("<h1>Error interno del servidor</h1>");
                    return;
                }

                res.writeHead(200, { "Content-Type": "text/html" });
                res.end("<h1>Gracias por tu consulta</h1><a href='/'>Volver</a>");
            })
        })
    }

    else if (req.method === "GET" && pathname ==="/contacto/listar") {
        fs.readFile("data/consultas.txt", "utf8", (err, data) => {
            if (err || !data) {
                res.writeHead(200, {"Content-type":"text/html"});
                res.end("<h1>Consultas recibidas</h1>");
                return;
            }

            res.writeHead(200, {"Content-Type":"text/html"});
            res.end(`
                <h1>Consultas recibidas</h1>
                <pre>${data}</pre>
                <a href="/">Volver</a>
            `)
        })
    }
})

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

function servirArchivo(rutaArchivo, res) {
    fs.readFile(rutaArchivo, (err, data) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end("<h1>404 - Archivo no encontrado</h1> <a href='/'> Volver </a> ");
            return;
        }

        const ext = path.extname(rutaArchivo);

        const mimeTypes = {
            ".html": "text/html",
            ".css": "text/css",
            ".js": "text/javascript",
            ".png": "image/png",
            ".jpg": "image/jpeg"
        }

        res.writeHead(200, { "content-Type": mimeTypes[ext] || "text/plain" });
        res.end(data);
    })
}