const generateSensorData = () => {

  return {
    voltage: Math.floor(210 + Math.random() * 20),

    current: Number(
      (1 + Math.random() * 5).toFixed(1)
    ),

    power: Math.floor(200 + Math.random() * 500),

    timestamp: new Date(),

    status:
      Math.random() > 0.8
        ? "critical"
        : "normal",
  };
};

module.exports = generateSensorData;