import { useEffect } from "react";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../data/blogData";
import { Calendar, ChevronLeft, User, Lightbulb } from "lucide-react";
import Comments from "./Comments";

const BlogPost = () => {
    const { slug } = useParams();
    const post = blogPosts.find((p) => p.slug === slug);

    useEffect(() => {
        if (!post || post.disableLink) return;

        const originalTitle = document.title;
        document.title = `${post.title} - Edge Robotics Studio`;

        const updateTag = (selector, attr, val, createTag) => {
            let el = document.querySelector(selector);
            if (!el && createTag) {
                el = createTag();
                document.head.appendChild(el);
            }
            if (el) el.setAttribute(attr, val);
        };

        const canonicalUrl = `https://edgeroboticsstudio.com/blog/${post.slug}/`;
        updateTag('link[rel="canonical"]', 'href', canonicalUrl, () => {
            const link = document.createElement('link');
            link.setAttribute('rel', 'canonical');
            return link;
        });

        if (post.excerpt) {
            updateTag('meta[name="description"]', 'content', post.excerpt, () => {
                const meta = document.createElement('meta');
                meta.setAttribute('name', 'description');
                return meta;
            });
            updateTag('meta[property="og:description"]', 'content', post.excerpt);
            updateTag('meta[name="twitter:description"]', 'content', post.excerpt);
        }

        updateTag('meta[property="og:title"]', 'content', `${post.title} - Edge Robotics Studio`);
        updateTag('meta[name="twitter:title"]', 'content', `${post.title} - Edge Robotics Studio`);
        updateTag('meta[property="og:url"]', 'content', canonicalUrl);

        return () => {
            document.title = originalTitle;
        };
    }, [post]);
    if (!post || post.disableLink) {
        return (
            <div className="pt-32 pb-24 min-h-screen bg-background text-white flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold mb-4">
                    {post?.disableLink ? "Content Coming Soon" : "Post not found"}
                </h1>
                <Link to="/blog/" className="text-primary hover:underline flex items-center gap-2">
                    <ChevronLeft className="w-4 h-4" />
                    Back to Blog
                </Link>
            </div>
        );
    }
    return (
        <div className="pt-32 pb-24 min-h-screen bg-slate-900 border-b border-slate-800 text-white relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>
            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Link
                        to="/blog/"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Back to Blog
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-black mb-12 leading-[1.1] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 pb-2">
                        {post.title}
                    </h1>
                    <div className="prose prose-invert max-w-none space-y-8">
                        {post.content.map((item, index) => {
                            if (item.type === "heading") {
                                return (
                                    <h2 key={index} className="text-2xl font-bold text-white mt-12 mb-6">
                                        {item.text}
                                    </h2>
                                );
                            }
                            if (item.type === "subheading") {
                                return (
                                    <h3 key={index} className="text-xl font-semibold text-gray-200 mt-8 mb-4">
                                        {item.text}
                                    </h3>
                                );
                            }
                            if (item.type === "image") {
                                return (
                                    <div key={index} className="my-12 flex justify-center">
                                        <img
                                            src={item.src}
                                            alt={item.alt || `Image from: ${post.title}`}
                                            className="max-h-[500px] w-auto rounded-3xl shadow-2xl border border-slate-700/50 object-cover"
                                        />
                                    </div>
                                );
                            }
                            if (item.type === "callout") {
                                return (
                                    <div key={index} className="my-8 p-6 rounded-2xl bg-sky-500/10 border border-sky-500/30 backdrop-blur-sm">
                                        <div className="flex items-start gap-3">
                                            <Lightbulb className="w-5 h-5 text-sky-400 mt-1 flex-shrink-0" />
                                            <p className={`text-sky-100 text-base leading-relaxed italic ${(post.category === 'Personal' || post.category === 'Technical') ? 'text-justify' : ''}`}>
                                                {item.text}
                                            </p>
                                        </div>
                                    </div>
                                );
                            }
                            if (item.type === "diagram") {
                                const DiagramComponent = item.component;
                                return (
                                    <div key={index} className="my-12 flex justify-center">
                                        <div className="w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-700/50 overflow-hidden bg-slate-800/60 backdrop-blur-sm">
                                            <DiagramComponent />
                                            {item.caption && (
                                                <p className="text-center text-sm text-gray-400 py-3 px-4 border-t border-slate-700/50">
                                                    {item.caption}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            }
                            return (
                                <p key={index} className={`text-gray-300 text-lg leading-relaxed ${(post.category === 'Personal' || post.category === 'Technical') ? 'text-justify' : ''}`}>
                                    {item.text}
                                </p>
                            );
                        })}
                    </div>

                    {/* Comments Section (Only for non-personal posts) */}
                    {post.category !== 'Personal' && <Comments />}
                </motion.div>
            </div>
        </div>
    );
};
export default BlogPost;
