import express from "express"
import cors from "cors"
import mysql from "mysql2"

const app = express()
app.use(cors())
app.use(express.json())

const PORT = 3000

const connection = mysql.createPool({
    host: "benserverplex.ddns.net",
    user: "alunos",
    password: "senhaAlunos",
    database: "web_03ma",
    connectionLimit: 10
})

app.get("/", (req,res) => {
    res.json( { message: "Olá mundo" } )
})

app.post("/register", (req,res) => {
    let { name, price, quantity, category, description } = req.body

    let sqlQuery = "INSERT INTO products_matheuscorrea(name, price, quantity, category, description) VALUES(?,?,?,?,?)"

    connection.query(sqlQuery, [name, price, quantity, category, description], (err, result) => {
        if (err) {
            res.json({ error: "Erro ao salvar produto" })
            return
        }

        res.json({ message: "Produto salvo com sucesso!" })
    })
})

app.get("/get", (req,res) => {
    
    let sqlQuery = "SELECT name, price, quantity, category, description FROM products_matheuscorrea"

    connection.query(sqlQuery, (err, result) => {
        if (err) {
            res.json({ error: "Erro ao buscar produtos" })
            console.log(err)
            return
        }

        res.json(result)
    })
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}\nhttp://localhost:${PORT}/`)
})