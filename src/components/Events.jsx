import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { attendedEvents } from "../media/mediaData";

const EVENT_CATEGORIES = ["Organizer", "Presenter", "Attended"];

export default function Events() {
    const groupedEvents = EVENT_CATEGORIES
        .map((category) => ({
            category,
            items: attendedEvents.filter(
                (event) => (event.category || event.role) === category
            )
        }))
        .filter((group) => group.items.length > 0);

    return (
        <section id="events" className="space-y-8 scroll-mt-24">
            <div className="flex items-center gap-3.5 pb-4 border-b border-slate-800">
                <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                    <Calendar size={22} />
                </div>
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                        Events
                    </h2>
                </div>
            </div>

            {groupedEvents.length > 0 ? (
                <div className="space-y-8">
                    {groupedEvents.map((group, groupIndex) => (
                        <div
                            key={group.category}
                            className={groupIndex > 0 ? "pt-8 border-t border-slate-800" : ""}
                        >
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {group.items.map((event, index) => (
                                    <motion.div
                                        key={event.id}
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="bg-surface/80 backdrop-blur-sm rounded-2xl border border-slate-700/80 p-6 flex flex-col justify-between gap-4 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <div className="space-y-2.5">
                                            <div className="flex items-center justify-between gap-2">
                                                {(event.category || event.role) && (
                                                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                                        {event.category || event.role}
                                                    </span>
                                                )}
                                                {event.date && (
                                                    <span className="text-xs text-slate-400 font-medium">
                                                        {event.date}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="text-lg font-bold text-white leading-snug">
                                                {event.title}
                                            </h3>
                                            {event.description && (
                                                <p className="text-slate-300 text-sm leading-relaxed">
                                                    {event.description}
                                                </p>
                                            )}
                                        </div>
                                        {event.location && (
                                            <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                                                <MapPin size={14} className="text-primary shrink-0" />
                                                <span>{event.location}</span>
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-slate-400 text-sm">No events listed yet.</p>
            )}
        </section>
    );
}
