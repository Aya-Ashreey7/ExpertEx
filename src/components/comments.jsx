import { ThumbsUp, ThumbsDown, MessageCircle, Loader2 } from "lucide-react"

export default function Comments({ comments, loading, onLike, getLikeStatus }) {
    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="text-center">
                    <Loader2 className="animate-spin text-blue-600 mx-auto mb-4" size={32} />
                </div>
            </div>
        )
    }

    if (!comments || comments.length === 0) {
        return (
            <div className="text-center py-12">
                <MessageCircle className="mx-auto mb-4 text-gray-400" size={48} />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">No Comments Yet</h4>
                <p className="text-gray-600">Be the first to comment on this post!</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {comments.map((comment) => (
                <div
                    key={comment.id}
                    className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all duration-300"
                >
                    <div className="flex items-start gap-4">

                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <h6 className="font-bold text-gray-900 hover:text-blue-600 transition-colors">{comment.name}</h6>
                                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-lg hover:bg-gray-200 transition-colors">
                                    {comment.email}
                                </span>

                            </div>
                            <p className="text-gray-700 leading-relaxed mb-4 bg-white/50 p-3 rounded-lg">{comment.body}</p>

                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => onLike("comment", comment.id, "like")}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 ${getLikeStatus("comment", comment.id) === "like"
                                        ? "bg-red-100 text-red-600 shadow-sm"
                                        : "text-gray-500 hover:bg-red-50 hover:text-red-600"
                                        }`}
                                >
                                    <ThumbsUp
                                        size={16}
                                        className={getLikeStatus("comment", comment.id) === "like" ? "fill-current" : ""}
                                    />
                                    <span>Like</span>

                                </button>

                                <button
                                    onClick={() => onLike("comment", comment.id, "dislike")}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 ${getLikeStatus("comment", comment.id) === "dislike"
                                        ? "bg-blue-100 text-blue-600 shadow-sm"
                                        : "text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                                        }`}
                                >
                                    <ThumbsDown
                                        size={16}
                                        className={getLikeStatus("comment", comment.id) === "dislike" ? "fill-current" : ""}
                                    />
                                    <span>Dislike</span>
                                </button>


                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
