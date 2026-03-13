import { useEffect, useState } from "react"
import API from "../services/api"
import PostItem from "./PostItem"
import "../App.css";
function PostList(){

const [posts,setPosts]=useState([])

useEffect(()=>{
fetchPosts()
},[])

const fetchPosts = async () => {
const res = await API.get("/posts")
setPosts(res.data)
}

return(

<div>

<h2>All Posts</h2>

{posts.map(post => (
<PostItem key={post._id} post={post} refresh={fetchPosts}/>
))}

</div>

)

}

export default PostList