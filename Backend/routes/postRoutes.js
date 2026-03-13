const express = require("express")
const router = express.Router()

const Post = require("../models/Post")

router.post("/", async(req,res)=>{
const post = new Post(req.body)
await post.save()
res.json(post)
})

router.get("/", async(req,res)=>{
const posts = await Post.find()
res.json(posts)
})

router.delete("/:id", async(req,res)=>{
await Post.findByIdAndDelete(req.params.id)
res.json({message:"Post deleted"})
})

module.exports = router