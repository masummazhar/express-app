const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello  Express!');
});

app.get('/greet/:name', (req, res) => {
    res.send("Hello, " + req.params.name + "!");
});

app.post('/echo', (req, res) => {
    res.status(201).json(req.body);
});

app.get('/calc', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    const sum = a + b;

    res.json({ sum: sum });
});
app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    if ([1, 2, 3].includes(id)) {
        res.send(`Product ${id} found`);
    } else {
        res.status(404).send('Product Not Found');
    }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});