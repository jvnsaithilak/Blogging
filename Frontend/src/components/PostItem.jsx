import API from "../services/api"

function PostItem({post,refresh}){

const deletePost=async()=>{

await API.delete("/posts/"+post._id)

refresh()

}

return(

<div style={{border:"1px solid black",margin:"10px",padding:"10px"}}>

<h3>{post.title}</h3>

<p>{post.content}</p>

<p><b>{post.author}</b></p>

<button onClick={deletePost}>Delete</button>

</div>

)

}

export default PostItem