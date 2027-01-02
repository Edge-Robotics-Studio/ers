import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { BookOpen, Film, Calendar } from "lucide-react";
import Blog from "./Blog";
import Media from "./Media";
import Events from "./Events";

const Resources = () => {
    const tabs = [
        { id: "blog", name: "Blog", icon: <BookOpen size={18} /> },
        { id: "media", name: "Media", icon: <Film size={18} /> },
        { id: "events", name: "Events", icon: <Calendar size={18} /> },
    ];

    const [searchParams, setSearchParams] = useSearchParams();
    const tabParam = searchParams.get("tab");
    const activeTab = tabs.some((t) => t.id === tabParam) ? tabParam : "blog";

    const handleTabClick = (tabId) => {
        setSearchParams({ tab: tabId });
    };

    const renderContent = () => {
        switch (activeTab) {
            case "media":
                return (
                    <motion.div
                        key="media"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <Media embedded />
                    </motion.div>
                );
            case "events":
                return (
                    <motion.div
                        key="events"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <Events />
                    </motion.div>
                );
            case "blog":
            default:
                return (
                    <motion.div
                        key="blog"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <Blog embedded />
                    </motion.div>
                );
        }
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-slate-900 text-white relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Centered Heading */}
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white"
                    >
                        Resources
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-white text-lg max-w-2xl mx-auto"
                    >
                        Insights, workshops, events, and project demonstrations from Edge Robotics Studio.
                    </motion.p>
                </div>

                {/* Centered Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-16 px-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 border cursor-pointer ${
                                activeTab === tab.id
                                    ? "bg-primary border-primary text-slate-950 shadow-[0_0_20px_rgba(20,184,166,0.3)]"
                                    : "bg-slate-800/50 border-slate-700 text-gray-400 hover:bg-slate-700 hover:text-white"
                            }`}
                        >
                            {tab.icon}
                            <span className="hidden sm:inline uppercase tracking-wider text-xs">{tab.name}</span>
                            <span className="sm:hidden text-xs">{tab.name}</span>
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="max-w-7xl mx-auto">
                    <AnimatePresence mode="wait">
                        {renderContent()}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Resources;
