import express from 'express'

const app = express();
const port = 8000;

app.use(express.json());

app.get('/', (req,res) => {
    res.send("Welcome to the Home of Knowledge!");
});

app.listen(port,() => {
    console.log(`server is running at http://localhost:${port}`)
})