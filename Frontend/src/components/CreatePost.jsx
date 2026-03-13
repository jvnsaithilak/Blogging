import {useState} from "react"
import API from "../services/api"

function CreatePost(){

const [title,setTitle]=useState("")
const [content,setContent]=useState("")
const [author,setAuthor]=useState("")

const handleSubmit=async(e)=>{
e.preventDefault()

await API.post("/posts",{
title,
content,
author
})

setTitle("")
setContent("")
setAuthor("")
}

return(

<div>

<h2>Create Post</h2>

<form onSubmit={handleSubmit}>

<input
placeholder="Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
placeholder="Author"
value={author}
onChange={(e)=>setAuthor(e.target.value)}
/>

<textarea
placeholder="Content"
value={content}
onChange={(e)=>setContent(e.target.value)}
/>

<button type="submit">Create</button>

</form>

</div>

)

}

export default CreatePost