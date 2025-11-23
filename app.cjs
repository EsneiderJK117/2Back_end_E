const express = require('express')
const app = express()
const port = 3000
// Get the client
const mysql = require('mysql2/promise');
const cors = require('cors')
app.use(cors())

// Create the connection to database
const connection = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database: 'login',
});


app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/login',async (req, res) => { //req = request, res = response, respuesta
    const datos = req.query;
    // A simple SELECT query
try {
    const [results, fields] = await connection.query(
    "SELECT * FROM `usuarios` WHERE `usuarios` = ? AND `clave` = ?",
    [datos.usuarios, datos.clave]
    );
    if (results.length > 0) {
        res.status(200).send('Inicio de sesion correcto')
    }   else {
        res.status(401).send('Usuario o clave incorrectos')
    }

  console.log(results); // results contains rows returned by server
  console.log(fields); // fields contains extra meta data about results, if available
} catch (err) {
    console.log(err);
}
})
app.get('/validar', (req, res) => {
    res.send('Sesion validada')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
