import express from "express";
import dotenv from "dotenv";
import { produtosRouter } from "./routes/produtos.js"; 


dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT;

app.get("/heath", (req, res) => res.json({ok: true}));

app.use("/produtos", produtosRouter);

app.listen(PORT, () => {
    console.log(`API está rodando na porta ${PORT}`);
});
