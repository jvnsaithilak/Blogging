import { useState } from "react"

function Signup(){

const[name,setName]=useState("")
const[email,setEmail]=useState("")
const[password,setPassword]=useState("")

const handleSignup=(e)=>{
e.preventDefault()
alert("Signup feature demo")
}

return(

<div className="form-container">

<h2>Sign Up</h2>

<form onSubmit={handleSignup}>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button>Sign Up</button>

</form>

</div>

)

}

export default Signup