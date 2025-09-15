import { useEffect, useState } from "react";
import UserCards from "../components/userCards"
import axios from "axios";
import { ClipLoader } from "react-spinners";
import toast from "react-hot-toast";
import Posts from "../components/posts";
export default function Users() {
    const [users, setUsers] = useState([])
    const [expandedUser, setExpandedUser] = useState(null)
    const [userPosts, setUserPosts] = useState({})
    const [selectedPost, setSelectedPost] = useState(null)
    const [postComments, setPostComments] = useState({})
    const [likes, setLikes] = useState({})
    const [loading, setLoading] = useState(true)
    const [postsLoading, setPostsLoading] = useState({})
    const [commentsLoading, setCommentsLoading] = useState(false)
    const [error, setError] = useState(null)


    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {
            setUsers(res.data);
        }).catch(error => {
            setError(error.message || "An error occurred");
        })
            .finally(() => {
                setLoading(false);
            });
    }, [])

    const handleUserClick = async (userId) => {
        if (expandedUser === userId) {
            setExpandedUser(null)
        } else {
            setExpandedUser(userId)
            if (!userPosts[userId]) {
                await fetchPosts(userId)
            }
        }
    }

    const fetchPosts = async (userId) => {
        try {
            setPostsLoading((prev) => ({ ...prev, [userId]: true }))
            const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
            setUserPosts((prev) => ({ ...prev, [userId]: response.data }))
        } catch (err) {
            toast.error("Failed to load posts")
            console.error("Error fetching posts:", err)
        } finally {
            setPostsLoading((prev) => ({ ...prev, [userId]: false }))
        }
    }
    const fetchComments = async (postId) => {
        try {
            setCommentsLoading(true)
            const response = await axios.get(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
            setPostComments((prev) => ({ ...prev, [postId]: response.data }))
        } catch (err) {
            toast.error("Failed to load comments")
            console.error("Error fetching comments:", err)
        } finally {
            setCommentsLoading(false)
        }
    }

    const handlePostClick = async (post) => {
        setSelectedPost(post)
        if (!postComments[post.id]) {
            await fetchComments(post.id)
        }
    }

    const handleLike = (type, id, action) => {
        const key = `${type}_${id}`
        setLikes((prev) => ({
            ...prev,
            [key]: action,
        }))

        const actionText = action === "like" ? "liked" : "disliked"
        toast.success(`${type === "post" ? "Post" : "Comment"} ${actionText}!`)
    }
    const getLikeStatus = (type, id) => {
        return likes[`${type}_${id}`] || null
    }




    if (loading) {
        return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
            <ClipLoader color="blue" size={45} />
        </div>
    }
    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
                <div className="text-center max-w-md mx-auto p-8 bg-white rounded-2xl shadow-xl">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <AlertCircle className="text-red-500" size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="bg-blue-600  hover:bg-blue-700  text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 transform hover:scale-102 shadow-lg"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        )
    }


    return (
        <>
            <div className="min-h-screen bg-slate-50 ">

                <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-white/20 sticky top-0 z-40 mb-7">
                    <div className="max-w-7xl mx-auto px-4 py-6">
                        <div className="flex items-center gap-4">

                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">
                                    All Users
                                </h1>
                                <p className="text-gray-600"> users, posts, and comments</p>
                            </div>
                        </div>
                    </div>
                </div>

                <UserCards users={users}
                    expandedUser={expandedUser}
                    handleUserClick={handleUserClick}
                    postsLoading={postsLoading}
                    userPosts={userPosts}
                    onPostClick={handlePostClick}
                />


                {selectedPost ? (
                    <Posts
                        post={selectedPost}
                        onClose={() => setSelectedPost(null)}
                        onLike={handleLike}
                        getLikeStatus={getLikeStatus}
                        commentsLoading={commentsLoading}
                        comments={postComments[selectedPost?.id] || []}
                    />
                ) : null}
            </div>
        </>
    )
}