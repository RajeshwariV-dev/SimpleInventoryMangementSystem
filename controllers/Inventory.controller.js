const inventoryModel = require("../models/Inventory.model");

const fetchInvertory =(req,res) =>{

    if(inventoryModel.length ===0){
        return res.status(200).json({message:"No data got added yet"});
    }
    return res.status(200).json(inventoryModel);
};

const addInventory=(req,res)=>{
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "Bad request: Request body is required"
        });
    }

    const {productName,description,Stock} = req.body;

    if (!productName || !description || Stock === undefined) {
        return res.status(400).json({
            message: "productName, description, and Stock are required"
        });
    }

    const newInventory ={
        productId : inventoryModel.length +1,
        productName,
        description,
        Stock
    }
    inventoryModel.push(newInventory);
    return res.status(201).json({message:"Data got added in Inventory"})

};

const updateInventory =(req,res)=>{
 const id = Number(req.params.id);
 const {productName,description,Stock} = req.body;

 const updateInventory = inventoryModel.find(data => data.productId === id);

 if(!updateInventory)
 {
  return res.status(404).json({ message: "Inventory item Not Found" });
 }
// update logic
    updateInventory.productName = productName || updateInventory.productName;
    updateInventory.description = description || updateInventory.description;
    updateInventory.Stock = Stock || updateInventory.Stock;

    res.status(200).json({ message: "Inventory data got updated" });

};

const deleteInventory =(req,res)=>{
  const id = Number(req.params.id);
  const inventoryinfo = inventoryModel.findIndex(data => data.productId === id);

  if(inventoryinfo === -1){
     return res.status(404).json({ message: "In Inventory item Not Found" });
  }
const deletedInventory = inventoryModel.splice(inventoryinfo, 1);
    res.status(200).json({ message: "Inventory item data removed" });
    
};

module.exports ={fetchInvertory,addInventory,updateInventory,deleteInventory}