import express from 'express'
import { sql } from 'drizzle-orm'
import { index } from './db/index.js'

const app = express();
const port = 8000;

app.use(express.json());

app.get('/health/db', async (_req, res) => {
    try {
        await index.execute(sql`SELECT 1`);
        res.status(200).json({ database: 'connected' });
    } catch (error) {
        console.error('Database health check failed:', error);
        res.status(503).json({ database: 'disconnected' });
    }
});

app.get('/', (req,res) => {
    res.send("Welcome to the Home of Knowledge!");
});

app.listen(port,() => {
    console.log(`server is running at http://localhost:${port}`)
})