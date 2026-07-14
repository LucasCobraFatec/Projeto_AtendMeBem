import express from "express";

const app = express();

app.listen(3000, () => {    

console.log("Servidor rodando!"); })


app.get("/", (req, res) => {
    res.send("API doAtendMeBem Ativa!");
}
);



