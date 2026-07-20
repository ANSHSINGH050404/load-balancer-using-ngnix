import express from "express";
import ip from "ip";

const app = express();

app.get("/", (req, res) => {
  const ipAddress = ip.address();
  res.send(`Server IP = ${ipAddress}`);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server started on http://0.0.0.0:3000");
});