const express = require('express');

const app = express();

const PUERTO = 3000;

app.get('/', (req, res) => {
	res.send('¡Nuestra plataforma está funcionando!');
});

app.listen(PUERTO, () => {
	console.log(`Servidor activo en http://localhost:${PUERTO}`);
});
app.get('/api/saludos', (req, res) => {
    res.json({ proyecto: '¡Bienvenido a nuestra API!', Autor: 'Stranger' });
});