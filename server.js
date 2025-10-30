// Instale dependências antes: npm install express serialport
const express = require("express");
const { SerialPort } = require("serialport");

const app = express();
const port = 3000;

// Altere COM3 para a porta do seu Arduino (no Windows) ou /dev/ttyUSB0 (Linux/Mac)
const arduino = new SerialPort({ path: "COM3", baudRate: 9600 });

// Servir o HTML
app.use(express.static(__dirname));

// Rota para ligar LED
app.get("/ligar", (req, res) => {
  arduino.write("1"); // envia comando 1 para o Arduino
  res.send("LED ligado!");
});

// Rota para desligar LED
app.get("/desligar", (req, res) => {
  arduino.write("0"); // envia comando 0 para o Arduino
  res.send("LED desligado!");
});

app.listen(port, () => console.log(`Servidor rodando em http://localhost:3306`));
