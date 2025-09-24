const express = require("express");
const app = express();

// Route رئيسي
app.get("/", (req, res) => {
    res.send("🚀 Hello from Railway Backend!");
});

// Route تجريبي
app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Ali" },
        { id: 2, name: "Sara" }
    ]);
});

// Railway بيبعت Port في متغير بيئة
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
