import { Link } from "react-router-dom"
import "../App.css"

function Navbar(){

return(

<nav className="navbar">

<h2>Blog Platform</h2>

<div>

<Link to="/">Home</Link>
<Link to="/blogs">Blogs</Link>


</div>

</nav>

)

}

export default Navbar