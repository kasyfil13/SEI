const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 3000;

// Dummy credentials
const dummyUser = {
  email: "admin@sei.co.id",
  password: "123456"
};

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (email === dummyUser.email && password === dummyUser.password) {
    res.json({ success: true, message: "Login Successful!" });
  } else {
    res.status(401).json({ success: false, message: "Invalid email or password" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
