import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  req.suma = 4 + parseInt("4");

  res.send("Hello, World!");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
