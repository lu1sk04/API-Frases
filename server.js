const express = require("express");
const app = express();
const port = 2000;

app.use(express.json());

let quotes = [
  "La mejor manera de predecir el futuro es crearlo ",
  "Aunque el camino se torne difícil, cada paso cuenta ",
  "De cada caída se aprende, y de cada aprendizaje, se crece",
];

app.get("/random/quotes", (req, res) => {
  res.json(quotes);
});

app.get("/random/quotes/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[randomIndex] });
});

app.post("/random/quotes", (req, res) => {
  const newQuote = req.body.quote;
  if (!newQuote) {
    return res.status(400).json({ error: "Debes enviar una frase" });
  }
  quotes.push(newQuote);
  res.status(201).json({ message: "Frase agregada", quote: newQuote });
});

app.listen(port, () => {
  console.log(`API de frases corriendo en http://localhost:${port}`);
});
