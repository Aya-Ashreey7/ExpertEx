import { X, ThumbsDown,ThumbsUp } from "lucide-react"
import Comments from "./comments"

export default function Posts({ post, onClose, onLike, getLikeStatus, comments, commentsLoading, }) {
    return (
        <>
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-white/50">

                    <div className="flex items-center justify-between p-8 border-b border-gray-100 bg-gradient-to-r from-white to-blue-50/30">
                        <div className="flex items-center gap-4">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">Post Details</h3>

                            </div>
                        </div>
                        <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-2xl transition-colors group">
                            <X size={24} className="text-gray-400 group-hover:text-gray-600" />
                        </button>
                    </div>

                    <div className="p-8 overflow-y-auto max-h-[calc(90vh-140px)] custom-scrollbar">

                        <div className="mb-8">
                            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100 mb-6 hover:shadow-md transition-all duration-300">
                                <h4 className="text-2xl font-bold text-gray-900 mb-4 leading-tight hover:text-blue-600 transition-colors">
                                    {post.title}
                                </h4>
                                <p className="text-gray-700 leading-relaxed text-lg">{post.body}</p>
                            </div>

                            <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
                                <button
                                    onClick={() => onLike("post", post.id, "like")}
                                    className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all hover:scale-105 ${getLikeStatus("post", post.id) === "like"
                                        ? "bg-red-100 text-red-600 shadow-lg scale-105"
                                        : "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600"
                                        }`}
                                >
                                    <ThumbsUp
                                        size={20}
                                        className={getLikeStatus("post", post.id) === "like" ? "fill-current" : ""}
                                    />
                                    <span>Like </span>

                                </button>

                                <button
                                    onClick={() => onLike("post", post.id, "dislike")}
                                    className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all hover:scale-105 ${getLikeStatus("post", post.id) === "dislike"
                                        ? "bg-blue-100 text-blue-600 shadow-lg scale-105"
                                        : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                                        }`}
                                >
                                    <ThumbsDown size={20} className={getLikeStatus("post", post.id) === "dislike" ? "fill-current" : ""} />
                                    <span>Dislike</span>
                                </button>

                            </div>
                        </div>


                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <h5 className="text-xl font-bold text-gray-900">Comments</h5>
                            </div>

                            <Comments comments={comments} loading={commentsLoading} onLike={onLike} getLikeStatus={getLikeStatus} />
                        </div>
                    </div>
                </div>

            </div>

        </>
    )

}