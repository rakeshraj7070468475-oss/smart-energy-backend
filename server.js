require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const generateSensorData = require("./services/mockSensorEngine");
const connectDB = require("./config/db");
const SensorData = require("./models/SensorData");
const sensorRoutes = require("./routes/sensorRoutes");
const authRoutes = require("./routes/authRoutes");
const deviceRoutes = require("./routes/deviceRoutes");
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/devices",
  deviceRoutes
);

app.use("/api/auth", authRoutes);
app.use("/api/sensors", sensorRoutes);

app.get("/", (req, res) => {
  res.send("Smart Energy Backend Running");
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {

  console.log("Client Connected");

  socket.on("disconnect", () => {
    console.log("Client Disconnected");
  });

});

setInterval(async () => {

  const sensorData = generateSensorData();

  io.emit("sensor-data", sensorData);

  try {

    await SensorData.create(sensorData);

  } catch (error) {

    console.log(error);

  }

}, 2000);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});