import CreatePost from "../components/CreatePost"

function Home(){

return(

<div className="container">

<h1>Welcome to Blogging Platform</h1>

<p style={{textAlign:"center"}}>
Share your thoughts and create your own blog posts.
</p>

<CreatePost/>

</div>

)

}

export default Home