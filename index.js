const express = require('express');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');
const app = express()
dotenv.config();

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
)

app.use("/css", express.static(__dirname + "/css"));
app.use("/img", express.static(__dirname + "/img"));
app.use("/js", express.static(__dirname + "/js"));

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.listen(3000, () => {
    console.log("Servidor creado corectamente");
});

app.get('/', (req, res) => {
    res.sendFile(__dirname+'/index.html');
});

app.post("/validar", async function(req, res){
    const datos=req.body;
    console.log(datos);

    const dni=parseInt(datos.dni);
    const nombres=datos.nombres;
    const correo=datos.correo;
    const celular=parseInt(datos.celular);

    const { data, error } = await supabase.from('info').insert({
        dni: dni,
        nombres: nombres,
        correo: correo,
        celular: celular
    });

    if (error) {
        console.log("Error al almacenar los datos:", error.message);
        return res.status(500).json({ message: "Error al almacenar los datos" });
    }

    console.log("datos almacenados corectamente");
    return res.status(200).json({ message: "datos almacenados corectamente", data: data });
})

app.get('/contactos', async function(req, res){
    const { data, error } = await supabase.from('info').select('*');

    if (error) {
        console.log("Error al obtener los datos:", error.message);
        return res.status(500).json({ message: "Error al obtener los datos" });
    }

    return res.status(200).json({ data: data });
})
