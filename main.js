const express = require("express");
const app =express();
const inventoryRouter = require("./routes/Inventory.route");
let port = 8081;

app.use(express.json());
app.use("/inventory",inventoryRouter);

app.listen(port, ()=>{
    console.log(`Server is up and runnning ${port}`);
});