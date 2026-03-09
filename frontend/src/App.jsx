import { BrowserRouter, Routes, Route } from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Expenses from "./pages/Expenses"
import Sales from "./pages/Sales"

import Sidebar from "./components/Sidebar"

function App(){

return(

<BrowserRouter>

<div className="flex">

<Sidebar/>

<div className="flex-1">

<Routes>

<Route path="/" element={<Dashboard />} />

<Route path="/expenses" element={<Expenses />} />

<Route path="/sales" element={<Sales />} />

</Routes>

</div>

</div>

</BrowserRouter>

)

}

export default App