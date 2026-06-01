const express = require("express");

const cors = require("cors");

require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const swaggerUi = require("swagger-ui-express");

const swaggerSpec = require("./swagger");


const app = express();

app.use(cors());

app.use(express.json());

app.use(

   "/api-docs",

   swaggerUi.serve,

   swaggerUi.setup(swaggerSpec)

);


app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {

   res.send("TaskFlow API Running");

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

   console.log(`Server running on port ${PORT}`);

});

