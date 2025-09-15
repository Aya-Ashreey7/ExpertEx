import { Building, ChevronDown, ChevronUp, Globe, Mail, MapPin, Phone } from "lucide-react";


export default function UserCards({ users, expandedUser, handleUserClick, postsLoading,
    userPosts, onPostClick }) {
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 pb-16">
                {
                    users.map((user) => (
                        <div
                            key={user.id}
                            className="group bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/80 overflow-hidden"
                        >

                            <div
                                className="p-8 cursor-pointer hover:bg-gradient-to-br hover:from-white/50 hover:to-blue-50/30 transition-all duration-300"
                                onClick={() => handleUserClick(user.id)}
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex items-center gap-4">

                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                                {user.name}
                                            </h3>
                                            <p className="text-sm text-gray-500 font-medium text-start">@{user.username}</p>

                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">

                                        {expandedUser === user.id ? (
                                            <ChevronUp className="text-blue-500 group-hover:scale-110 transition-transform" size={24} />
                                        ) : (
                                            <ChevronDown
                                                className="text-gray-400 group-hover:text-blue-500 group-hover:scale-110 transition-all"
                                                size={24}
                                            />
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 gap-3">
                                        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                                <Mail size={16} className="text-blue-600" />
                                            </div>
                                            <span className="text-sm text-gray-700 font-medium truncate">{user.email}</span>
                                        </div>

                                        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                                <Phone size={16} className="text-green-600" />
                                            </div>
                                            <span className="text-sm text-gray-700 font-medium">{user.phone}</span>
                                        </div>

                                        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                                <Globe size={16} className="text-purple-600" />
                                            </div>
                                            <span className="text-sm text-gray-700 font-medium">{user.website}</span>
                                        </div>

                                        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100">
                                            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                                                <MapPin size={16} className="text-orange-600" />
                                            </div>
                                            <span className="text-sm text-gray-700 font-medium">
                                                {user.address.city}, {user.address.street}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl border border-teal-100">
                                            <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                                                <Building size={16} className="text-teal-600" />
                                            </div>
                                            <span className="text-sm text-gray-700 font-medium">{user.company.name}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>





                            {/* Expanded Posts  */}
                            {expandedUser === user.id && (
                                <div className="px-8 pb-6">
                                    {postsLoading[user.id] ? (
                                        <p className="text-gray-500">Loading posts...</p>
                                    ) : (

                                        <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
                                            {userPosts[user.id]?.map((post, postIndex) => (
                                                <div
                                                    key={post.id}
                                                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 cursor-pointer hover:shadow-lg transition-all duration-300 border border-white/50 hover:border-blue-200 group/post"
                                                    onClick={() => onPostClick(post)}
                                                >
                                                    <div className="flex items-start gap-3 mb-3">
                                                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                                                            {postIndex + 1}
                                                        </div>
                                                        <div className="flex-1">
                                                            <h5 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover/post:text-blue-600 transition-colors">
                                                                {post.title}
                                                            </h5>
                                                            <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">{post.body}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}






                        </div>
                    ))
                }







            </div>



        </>
    )
}