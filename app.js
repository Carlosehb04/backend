import express from "express";
import cors from "cors";
import "dotenv/config";
import data from "./productos.json" with { type: "json" };


const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
   res.json(data);
});

app.post("/api/productos",(req, res) => {
    
    const {nombre, precio} = req.body;

    const nuevoProducto = {
        id: data.length + 1,
        nombre,
        precio
    }

    data.push(nuevoProducto);
    res.json(data);

})

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});