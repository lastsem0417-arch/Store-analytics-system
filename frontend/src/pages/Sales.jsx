import { useState,useEffect } from "react"
import API from "../services/api"

function Sales(){

const [product,setProduct] = useState("")
const [quantity,setQuantity] = useState("")
const [price,setPrice] = useState("")

const [sales,setSales] = useState([])

useEffect(()=>{
loadSales()
},[])

const loadSales = async()=>{

const res = await API.get("/sales")
setSales(res.data)

}

const addSale = async()=>{

await API.post("/sales",{

product,
quantity,
price

})

setProduct("")
setQuantity("")
setPrice("")

loadSales()

}

const totalRevenue = sales.reduce(
(sum,s)=>sum + (s.price*s.quantity),0)

return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-8">
Sales Tracker
</h1>

<div className="flex gap-4 mb-8">

<input
placeholder="Product"
value={product}
onChange={(e)=>setProduct(e.target.value)}
className="border p-3 rounded w-40"
/>

<input
placeholder="Quantity"
value={quantity}
onChange={(e)=>setQuantity(e.target.value)}
className="border p-3 rounded w-32"
/>

<input
placeholder="Price"
value={price}
onChange={(e)=>setPrice(e.target.value)}
className="border p-3 rounded w-32"
/>

<button
onClick={addSale}
className="bg-green-500 text-white px-6 py-3 rounded"
>

Add Sale

</button>

</div>

<h2 className="text-xl font-semibold mb-4">
Sales History
</h2>

<div className="bg-white shadow rounded p-4">

{sales.map(s=>(

<div key={s._id} className="border-b py-2">

{s.product} — {s.quantity} pcs — ₹{s.price}

</div>

))}

</div>

<div className="mt-6 text-xl font-bold text-green-600">

Total Revenue: ₹{totalRevenue}

</div>

</div>

)

}

export default Sales