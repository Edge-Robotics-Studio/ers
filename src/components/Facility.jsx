import { motion } from "framer-motion";
import { Cpu, Plane } from "lucide-react";
import { facilityData } from "../data/facilityData";

export const FacilityGrid = () => {
    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {facilityData.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-surface rounded-2xl border border-slate-700 hover:border-primary/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(14,165,233,0.15)] flex flex-col h-full group"
                >
                    {item.image ? (
                        <div className="relative h-56 w-full overflow-hidden bg-white border-b border-slate-700/80 p-2 flex items-center justify-center">
                            <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-contain scale-110 transition-transform duration-500 group-hover:scale-[1.16]"
                            />
                            <span className="absolute top-3 right-3 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900/90 backdrop-blur-sm text-primary border border-primary/30 shadow-sm">
                                {item.category}
                            </span>
                        </div>
                    ) : (
                        <div className="flex items-start justify-between gap-4 px-8 pt-8">
                            <div className="p-3.5 bg-slate-800 rounded-xl w-fit group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                {item.category === "Aerial Robotics" ? (
                                    <Plane className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                                ) : (
                                    <Cpu className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                                )}
                            </div>
                            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                                {item.category}
                            </span>
                        </div>
                    )}
                    <div className="p-8 pt-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                            {item.name}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                            {item.description}
                        </p>
                        {item.manufacturer && (
                            <div className="mt-5 pt-4 border-t border-slate-800 text-xs text-slate-400 font-medium">
                                {item.manufacturer}
                            </div>
                        )}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

const Facility = () => {
    return (
        <div className="pt-32 pb-24 min-h-[calc(100vh-80px)] bg-slate-900 relative overflow-hidden text-white">
            {/* Background Orbs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16 space-y-4"
                >
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white">
                        Facility
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Hardware platforms and development kits available at Edge Robotics Studio.
                    </p>
                </motion.div>

                <FacilityGrid />
            </div>
        </div>
    );
};

export default Facility;
