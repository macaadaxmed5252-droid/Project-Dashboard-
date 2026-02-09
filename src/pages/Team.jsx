import { useEffect, useState } from "react";
import { UsersIcon, Search, UserPlus, Shield, Activity, Crown, Mail, Sparkles } from "lucide-react";
import InviteMemberDialog from "../components/InviteMemberDialog";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";

const Team = () => {
    const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    
    const currentWorkspace = useSelector((state) => state?.workspace?.currentWorkspace || null);
    const users = currentWorkspace?.members || [];
    const projects = currentWorkspace?.projects || [];

    const filteredUsers = users.filter(
        (member) =>
            member?.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member?.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        if (currentWorkspace?.projects) {
            const allTasks = currentWorkspace.projects.reduce((acc, project) => [...acc, ...project.tasks], []);
            setTasks(allTasks);
        }
    }, [currentWorkspace]);

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-10 max-w-7xl mx-auto px-6 py-10"
        >
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-zinc-100 dark:border-zinc-800 pb-10">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-1.5 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.4)]" />
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase italic">
                            Team Crew <span className="text-blue-600">.</span>
                        </h1>
                        <p className="flex items-center gap-2 text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">
                            <Sparkles size={12} className="text-blue-500" />
                            {users.length} Active Collaborators
                        </p>
                    </div>
                </div>
                <button 
                    onClick={() => setIsDialogOpen(true)} 
                    className="flex items-center gap-2 px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl"
                >
                    <UserPlus size={18} strokeWidth={3} />
                    Invite Specialist
                </button>
                <InviteMemberDialog isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} />
            </header>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { label: "Total Members", value: users.length, icon: UsersIcon, color: "blue" },
                    { label: "Live Projects", value: projects.length, icon: Activity, color: "emerald" },
                    { label: "Tasks Assigned", value: tasks.length, icon: Shield, color: "purple" }
                ].map((stat, i) => (
                    <motion.div 
                        key={i}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-[2.5rem] shadow-sm relative overflow-hidden group"
                    >
                        <div className="relative z-10 flex justify-between items-center">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">{stat.label}</p>
                                <p className="text-4xl font-black text-zinc-900 dark:text-white">{stat.value}</p>
                            </div>
                            <div className={`p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white group-hover:bg-blue-600 group-hover:text-white transition-all`}>
                                <stat.icon size={24} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Table Container */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] overflow-hidden shadow-2xl shadow-zinc-200/50 dark:shadow-none">
                <div className="p-8 border-b border-zinc-50 dark:border-zinc-800 flex justify-between items-center">
                    <div className="relative w-full max-w-xs group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={16} />
                        <input 
                            placeholder="Quick search..." 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-zinc-50 dark:bg-zinc-800/50 border-none rounded-2xl outline-none text-sm font-medium"
                        />
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {users.length === 0 ? (
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="py-32 text-center"
                        >
                            <div className="w-24 h-24 mx-auto mb-6 bg-zinc-50 dark:bg-zinc-800 rounded-[2.5rem] flex items-center justify-center border-2 border-dashed border-zinc-200 dark:border-zinc-700">
                                <UsersIcon size={32} className="text-zinc-300" />
                            </div>
                            <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase italic">No Squad Members</h3>
                            <p className="text-zinc-500 text-sm mt-2">Start by inviting your first specialist to the team.</p>
                        </motion.div>
                    ) : (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
                                        <th className="px-10 py-6">Member Identity</th>
                                        <th className="px-10 py-6">Contact</th>
                                        <th className="px-10 py-6 text-right">Clearance</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800/50">
                                    {filteredUsers.map((member, idx) => (
                                        <motion.tr 
                                            key={member.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group hover:bg-zinc-50 dark:hover:bg-white/[0.01] transition-all"
                                        >
                                            <td className="px-10 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="relative">
                                                        <img 
                                                            src={member.user?.image || `https://ui-avatars.com/api/?name=${member.user?.name}&background=random`} 
                                                            className="size-12 rounded-2xl object-cover ring-2 ring-zinc-100 dark:ring-zinc-800 shadow-lg"
                                                        />
                                                        {member.role === "ADMIN" && (
                                                            <div className="absolute -top-2 -right-2 bg-amber-400 p-1.5 rounded-xl shadow-lg border-2 border-white dark:border-zinc-900">
                                                                <Crown size={10} className="text-white fill-white" />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-zinc-900 dark:text-white tracking-tighter">{member.user?.name}</p>
                                                        <p className="text-[10px] text-blue-500 font-black uppercase">@{member.user?.name?.split(' ')[0].toLowerCase()}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-6">
                                                <div className="flex items-center gap-2 text-sm text-zinc-500 font-medium italic">
                                                    <Mail size={14} /> {member.user?.email}
                                                </div>
                                            </td>
                                            <td className="px-10 py-6 text-right">
                                                <span className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                                    member.role === "ADMIN" 
                                                    ? "bg-zinc-900 text-white dark:bg-white dark:text-black" 
                                                    : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                                                }`}>
                                                    <Shield size={10} strokeWidth={3} /> {member.role || "Specialist"}
                                                </span>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default Team;