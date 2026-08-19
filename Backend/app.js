import express from "express";
import expenseRoutes from "./routes/expenseRoutes.js";
import sequelize from "./config/db-connection.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const PORT = process.env.PORT || 4000;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/expenses", expenseRoutes);

sequelize.sync().then(() => {
    console.log("Database is connected");
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    })
})

