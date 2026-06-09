const express = require("express");
const router = express.Router();
const inventoryController = require("../controllers/Inventory.controller")

router.get("/fetch", inventoryController.fetchInvertory);
router.post("/insert", inventoryController.addInventory);
router.put("/:id", inventoryController.updateInventory);
router.delete("/:id", inventoryController.deleteInventory);
module.exports =router;
