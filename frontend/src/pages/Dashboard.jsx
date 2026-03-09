import { useEffect, useState } from "react"
import API from "../services/api"

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
CartesianGrid,
ResponsiveContainer
} from "recharts"

import jsPDF from "jspdf"
import html2canvas from "html2canvas"

function Dashboard(){

const [sales,setSales] = useState([])
const [expenses,setExpenses] = useState([])

useEffect(()=>{
loadData()
},[])

const loadData = async()=>{

const salesRes = await API.get("/sales")
const expRes = await API.get("/expenses")

setSales(salesRes.data)
setExpenses(expRes.data)

}

// calculations

const totalSales = sales.reduce(
(sum,s)=>sum+(s.price*s.quantity),0)

const totalUnits = sales.reduce(
(sum,s)=>sum+Number(s.quantity),0)

const totalExpenses = expenses.reduce(
(sum,e)=>sum+Number(e.amount),0)

const profit = totalSales-totalExpenses

// top selling product

const productCount={}

sales.forEach(s=>{

productCount[s.product] =
(productCount[s.product]||0)+Number(s.quantity)

})

let topProduct="None"
let max=0

for(const product in productCount){

if(productCount[product]>max){

max=productCount[product]
topProduct=product

}

}

// chart data

const chartData = sales.map(s=>({

name:s.product,
revenue:s.price*s.quantity

}))

// pdf download

const downloadReport = async()=>{

const element = document.getElementById("report")

const canvas = await html2canvas(element)

const imgData = canvas.toDataURL("image/png")

const pdf = new jsPDF()

pdf.addImage(imgData,"PNG",10,10,180,120)

pdf.save("store-report.pdf")

}

return(

<div id="report" className="p-10 bg-gray-100 min-h-screen">

<h1 className="text-3xl font-bold mb-6">
Store Analytics Dashboard
</h1>

<button
onClick={downloadReport}
className="bg-green-600 text-white px-6 py-2 rounded mb-8"
>
Download Report
</button>

{/* cards */}

<div className="grid grid-cols-4 gap-6 mb-10">

<div className="bg-white p-6 rounded shadow">

<p>Total Revenue</p>

<h2 className="text-2xl font-bold text-green-600">
₹{totalSales}
</h2>

</div>

<div className="bg-white p-6 rounded shadow">

<p>Total Expenses</p>

<h2 className="text-2xl font-bold text-red-500">
₹{totalExpenses}
</h2>

</div>

<div className="bg-white p-6 rounded shadow">

<p>Profit</p>

<h2 className="text-2xl font-bold text-blue-600">
₹{profit}
</h2>

</div>

<div className="bg-white p-6 rounded shadow">

<p>Total Units Sold</p>

<h2 className="text-2xl font-bold">
{totalUnits}
</h2>

</div>

</div>

{/* top product */}

<div className="bg-white p-6 rounded shadow mb-10">

<h2 className="text-xl font-bold mb-3">
Top Selling Product
</h2>

<p className="text-green-600 font-semibold text-lg">

{topProduct} ({max} units sold)

</p>

</div>

{/* chart */}

<div className="bg-white p-6 rounded shadow">

<h2 className="text-xl font-bold mb-4">
Sales Revenue Chart
</h2>

<ResponsiveContainer width="100%" height={300}>

<BarChart data={chartData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="revenue" fill="#3b82f6"/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

)

}

export default Dashboard