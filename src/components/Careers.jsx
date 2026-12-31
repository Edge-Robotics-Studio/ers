import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";

const Careers = () => {
    return (
        <div className="pt-32 pb-24 min-h-[calc(100vh-80px)] bg-slate-900 flex flex-col items-center justify-center relative overflow-hidden text-white">
            {/* Background Orbs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>

            <div className="max-w-3xl mx-auto px-6 relative z-10 text-center w-full">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                >
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white">
                        Careers
                    </h1>

                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Join us in building accessible robotics, embedded systems, and intelligent machines.
                    </p>

                    <div className="mt-10 bg-surface/80 backdrop-blur-sm p-8 sm:p-12 rounded-3xl border border-slate-700/80 shadow-xl flex flex-col items-center">
                        <div className="mb-6 p-4 bg-slate-800 rounded-2xl w-fit border border-slate-700">
                            <Briefcase className="w-8 h-8 text-primary" />
                        </div>
                        <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-widest mb-4">
                            No Current Openings
                        </span>
                        <h2 className="text-2xl font-bold text-white mb-3">
                            Nothing open right now
                        </h2>
                        <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed mb-8">
                            We don&apos;t have any open positions at the moment. Please check back after sometime for future opportunities at Edge Robotics Studio.
                        </p>
                        <Link
                            to="/contact/"
                            className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-slate-800 hover:bg-primary text-white hover:text-slate-950 border border-slate-700 hover:border-primary font-medium text-sm transition-all duration-300"
                        >
                            Get in Touch
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Careers;
