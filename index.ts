
import "dotenv/config";
import * as express from "express";
import * as path from "path";
import * as swaggerUi from "swagger-ui-express";
import * as mongoose from "mongoose";

import { specs } from "./swagger";
import authRoutes from "./routes/auth";

const app = express();
const port = parseInt(process.env.PORT) || process.argv[3] || 8080;

// --- Database Connection ---
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("FATAL ERROR: MONGODB_URI is not defined.");
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => console.log("MongoDB connected successfully."))
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
// -------------------------

// --- Middleware ---
app.use(express.json()); // Essential for parsing JSON bodies
// ------------------

app.use(express.static(path.join(__dirname, 'public')))
  .set('views', path.join(__dirname, 'views'))
  .set('view engine', 'ejs');

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// --- API Routes ---
app.use("/api/auth", authRoutes);
// ------------------

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/api', (req, res) => {
  res.json({"msg": "Hello world"});
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
