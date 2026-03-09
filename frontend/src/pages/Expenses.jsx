import { useState, useEffect } from "react"
import API from "../services/api"

function Expenses(){

const [title,setTitle] = useState("")
const [amount,setAmount] = useState("")
const [expenses,setExpenses] = useState([])

useEffect(()=>{
loadExpenses()
},[])

const loadExpenses = async()=>{

try{

const res = await API.get("/expenses")
setExpenses(res.data)

}catch(err){

console.log(err)

}

}

const addExpense = async()=>{

if(!title || !amount){

alert("Enter all fields")
return

}

await API.post("/expenses",{

title,
amount:Number(amount)

})

setTitle("")
setAmount("")

loadExpenses()

}

const deleteExpense = async(id)=>{

await API.delete(`/expenses/${id}`)

loadExpenses()

}

const totalExpense = expenses.reduce(
(sum,e)=>sum + Number(e.amount),0)

return(

<div className="p-10 bg-gray-100 min-h-screen">

<h1 className="text-3xl font-bold mb-6">
Expense Manager
</h1>

{/* Add Expense */}

<div className="bg-white p-6 rounded shadow mb-8">

<h2 className="text-xl font-semibold mb-4">
Add New Expense
</h2>

<input
placeholder="Expense Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
className="border p-2 mr-3"
/>

<input
placeholder="Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
className="border p-2 mr-3"
/>

<button
onClick={addExpense}
className="bg-blue-600 text-white px-4 py-2 rounded"
>

Add Expense

</button>

</div>

{/* Expense Table */}

<div className="bg-white p-6 rounded shadow">

<h2 className="text-xl font-semibold mb-4">
Expense List
</h2>

<table className="w-full">

<thead>

<tr className="border-b">

<th className="text-left p-2">
Title
</th>

<th className="text-left p-2">
Amount
</th>

<th className="text-left p-2">
Action
</th>

</tr>

</thead>

<tbody>

{expenses.map(e=>(

<tr key={e._id} className="border-b">

<td className="p-2">
{e.title}
</td>

<td className="p-2">
₹{e.amount}
</td>

<td className="p-2">

<button
onClick={()=>deleteExpense(e._id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>

Delete

</button>

</td>

</tr>

))}

</tbody>

</table>

{/* Total */}

<div className="mt-6 text-xl font-bold">

Total Expenses: ₹{totalExpense}

</div>

</div>

</div>

)

}

export default Expenses