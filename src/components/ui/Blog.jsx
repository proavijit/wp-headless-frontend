// Blog.jsx
import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import InfiniteScroll from "react-infinite-scroll-component"
import MyLoading from "./me/MyLoading"
import { Link } from "react-router-dom"

const WP_API = "http://localhost:8080/wp-json/wp/v2/posts?_embed&per_page=3"

const Blog = () => {
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchPosts = () => {
    fetch(`${WP_API}&page=${page}`)
      .then((res) => {
        if (!res.ok) {
          // page exceed → stop infinite scroll
          setHasMore(false)
          return []
        }
        return res.json()
      })
      .then((data) => {
        if (!data || data.length === 0) {
          setHasMore(false)
          return
        }
        setPosts((prev) => [...prev, ...data])
        setPage((prev) => prev + 1)
      })
      .catch((err) => {
        console.error(err)
        setHasMore(false)
      })
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <h1 className="text-4xl font-bold mb-6 text-center">Our Blog</h1>

      <InfiniteScroll
        dataLength={posts.length}
        next={fetchPosts}
        hasMore={hasMore}
        loader={
          <div className="flex justify-center py-4">
            <MyLoading/>
          </div>
        }
        endMessage={
          <p className="text-center py-6 text-gray-500">
            No more posts to show
          </p>
        }
      >
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => {
            const featuredImg =
              post._embedded?.["wp:featuredmedia"]?.[0]?.source_url

            return (
              <Card key={post.id} className="p-6 flex flex-col">
                {featuredImg && (
                  <img
                    src={featuredImg}
                    alt={post.title.rendered}
                    className="w-full h-48 object-cover mb-4 rounded-md"
                  />
                )}
                <h2
                  className="text-xl font-bold mb-2"
                  dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                />
                <p
                  className="text-gray-600 mb-4"
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                />
              <Button asChild className="mt-auto">
                <Link to={`/blog/${post.id}`}>Read More</Link>
                </Button>
              </Card>
            )
          })}
        </div>
      </InfiniteScroll>
    </div>
  )
}

export default Blog



// import { useEffect, useState } from "react"
// import { Card } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import MyLoading from "./me/MyLoading"

// const WP_API = "http://localhost:8080/wp-json/wp/v2/posts?_embed"

// const Blog = () => {
//   const [posts, setPosts] = useState([])
//   const [loading, setLoading] = useState(true)

//   // pagination state
//   const [currentPage, setCurrentPage] = useState(1)
//   const postsPerPage = 6 // প্রতি page এ 6 post দেখানো হবে

//   useEffect(() => {
//     fetch(WP_API)
//       .then((res) => res.json())
//       .then((data) => {
//         setPosts(data)
//         setLoading(false)
//       })
//       .catch((err) => {
//         console.error(err)
//         setLoading(false)
//       })
//   }, [])

//   if (loading) return <div className="text-center py-12"><MyLoading /></div>

//   // calculate posts for current page
//   const indexOfLastPost = currentPage * postsPerPage
//   const indexOfFirstPost = indexOfLastPost - postsPerPage
//   const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost)

//   // total pages
//   const totalPages = Math.ceil(posts.length / postsPerPage)

//   const handlePrev = () => {
//     if (currentPage > 1) setCurrentPage(currentPage - 1)
//   }
//   const handleNext = () => {
//     if (currentPage < totalPages) setCurrentPage(currentPage + 1)
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
//       <h1 className="text-4xl font-bold mb-6 text-center">Our Blog</h1>
//       <div className="grid md:grid-cols-3 gap-6">
//         {currentPosts.map((post) => {
//           const featuredImg =
//             post._embedded &&
//             post._embedded["wp:featuredmedia"] &&
//             post._embedded["wp:featuredmedia"][0]?.source_url

//           return (
//             <Card key={post.id} className="p-6 flex flex-col">
//               {featuredImg && (
//                 <img
//                   src={featuredImg}
//                   alt={post.title.rendered}
//                   className="w-full h-48 object-cover mb-4 rounded-md"
//                 />
//               )}
//               <h2
//                 className="text-xl font-bold mb-2"
//                 dangerouslySetInnerHTML={{ __html: post.title.rendered }}
//               />
//               <p
//                 className="text-gray-600 mb-4"
//                 dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
//               />
//               <Button className="mt-auto">Read More</Button>
//             </Card>
//           )
//         })}
//       </div>

//       {/* Pagination Buttons */}
//       <div className="flex justify-center items-center space-x-4 mt-8">
//         <Button
//           onClick={handlePrev}
//           disabled={currentPage === 1}
//           className="px-4 py-2"
//         >
//           Prev
//         </Button>
//         <span>
//           Page {currentPage} of {totalPages}
//         </span>
//         <Button
//           onClick={handleNext}
//           disabled={currentPage === totalPages}
//           className="px-4 py-2"
//         >
//           Next
//         </Button>
//       </div>
//     </div>
//   )
// }

// export default Blog
