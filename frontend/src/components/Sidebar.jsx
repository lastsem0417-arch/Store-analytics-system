import { Link } from "react-router-dom"

function Sidebar(){

return(

<div className="w-64 bg-blue-700 text-white min-h-screen p-6">

<h1 className="text-2xl font-bold mb-10">
Store System
</h1>

<div className="flex flex-col gap-6 text-lg">

<Link to="/">
Dashboard
</Link>

<Link to="/expenses">
Expenses
</Link>

<Link to="/sales">
Sales
</Link>

</div>

</div>

)

}

export default Sidebar