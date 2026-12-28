import express from 'express'
import { sql } from 'drizzle-orm'
import { db } from './db/index.js'
import subjectsRouter from "./routes/subjects.js";
import cors from 'cors';

const app = express();
const port = 8000;

app.use(express.json());

if(!process.env.FRONTEND_URL) throw new Error("Please specify frontend url");

app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}))

app.get('/health/db', async (_req, res) => {
    try {
        await db.execute(sql`SELECT 1`);
        res.status(200).json({ database: 'connected' });
    } catch (error) {
        console.error('Database health check failed:', error);
        res.status(503).json({ database: 'disconnected' });
    }
});

app.use('/api/subjects', subjectsRouter)


app.get('/', (req,res) => {
    res.send("Welcome to the Home of Knowledge!");
});

app.listen(port,() => {
    console.log(`server is running at http://localhost:${port}`)
})