import * as http from 'node:http';
import addEntry from "./diaryService.ts";

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');


    let body = "";
    let data: object;
    req.setEncoding("utf8");
    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {

        console.log(`request body: ${body}`);
        try {
            data = JSON.parse(body);
        } catch (err: any) {
            res.statusCode = 400;
            res.end(`error: ${err.message}`);
            return;
        }

        const requestUrl = req.url;
        if (requestUrl === undefined) {
            console.log(`request url is undefined`);
            res.end('Undefined request url\n');
            return;
        }

        console.log(`request url: ${requestUrl}`);

        const urlPaths = requestUrl.split("/")
        console.log(`request url path split: ${urlPaths}`);
        if (urlPaths.length === 0) {
            console.log("base url, returning hello world");
            res.end('Hello World\n');
            return;
        }

        if (urlPaths[1] === "entry") {
            console.log(`request data: ${data}`);
            console.log(`request type: ${req.headers['content-type']}`);
            console.log(`request content disposistion: ${req.headers['content-disposition']}`);
            addEntry();
            res.end('entry path\n');
            return;
        }

        console.log("no valid url handler, returning OK")
        res.end('No valid url handler\n');

    });

});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});