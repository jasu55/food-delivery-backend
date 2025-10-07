import express, { Application, Request, Response } from "express";
import cors from "cors";

const app: Application = express();
const port = 4000;
app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.post("/create-food", (req: Request, res: Response) => {
  const { name, price } = req.body;
  console.log("Received food item:", { name, price });
  res.status(201).json({ message: "Food item created", food: { name, price } });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
