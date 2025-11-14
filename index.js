const express = require("express");
const cors = require("cors");
const connectDb = require("./connection/db");
require("dotenv").config();

const PORT = process.env.PORT;

const app = express();
app.use(
    cors({
        origin: "*",
    })
);

app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
const userRoute = require("./router/user");
app.use("/api/user", userRoute);

const authRoute = require("./router/auth");
app.use("/api/auth", authRoute);

const taskRoute = require("./router/task");
app.use("/api/task", taskRoute);

//You have to add PORT in the .env file
const server = () => {
    //Connetion of Database
    connectDb();

    //The application will listen to particular
    app.listen(PORT, () => {
        console.log(`Server is runing on port ${PORT}`);
    });
};

server();