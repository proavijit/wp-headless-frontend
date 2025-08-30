// SinglePost.jsx
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import MyLoading from "../ui/me/MyLoading"


const SinglePost = () => {
  const { id } = useParams() // React Router থেকে post id
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:8080/wp-json/wp/v2/posts/${id}?_embed`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  if (loading) return <div className="text-center py-12"><MyLoading /></div>

  if (!post) return <p className="text-center py-12">Post not found</p>

  const featuredImg = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Card className="p-6 flex flex-col space-y-4">
        {featuredImg && (
          <img
            src={featuredImg}
            alt={post.title.rendered}
            className="w-full h-64 object-cover rounded-md"
          />
        )}
        <h1
          className="text-3xl font-bold"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />
        <div
          className="text-gray-700 space-y-4"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
        <Button className="mt-4" onClick={() => window.history.back()}>
          Back
        </Button>
      </Card>
    </div>
  )
}

export default SinglePost
