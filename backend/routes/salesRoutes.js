const express = require("express")
const router = express.Router()

const Sale = require("../models/Sale")

router.post("/", async(req,res)=>{

const sale = new Sale(req.body)

await sale.save()

res.json(sale)

})

router.get("/", async(req,res)=>{

const sales = await Sale.find()

res.json(sales)

})

module.exports = router