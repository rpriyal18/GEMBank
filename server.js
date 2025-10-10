
import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const portArgIndex = process.argv.indexOf('--port');
const port = portArgIndex !== -1 && process.argv[portArgIndex + 1] ? parseInt(process.argv[portArgIndex + 1], 10) : 3000;

const hostnameArgIndex = process.argv.indexOf('--hostname');
const hostname = hostnameArgIndex !== -1 && process.argv[hostnameArgIndex + 1] ? process.argv[hostnameArgIndex + 1] : 'localhost';

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(port, hostname, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
