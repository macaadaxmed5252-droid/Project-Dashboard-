import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { 
    ArrowLeftIcon, PlusIcon, SettingsIcon, BarChart3Icon, 
    CalendarIcon, FileStackIcon, ZapIcon, CheckCircle2, 
    Clock, Users2 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectAnalytics from "../components/ProjectAnalytics";
import ProjectSettings from "../components/ProjectSettings";
import CreateTaskDialog from "../components/CreateTaskDialog";
import ProjectCalendar from "../components/ProjectCalendar";
import ProjectTasks from "../components/ProjectTasks";

export default function ProjectDetail() {
    const [searchParams, setSearchParams] = useSearchParams();
    const tab = searchParams.get('tab');
    const id = searchParams.get('id');

    const navigate = useNavigate();
    const projects = useSelector((state) => state?.workspace?.currentWorkspace?.projects || []);

    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [showCreateTask, setShowCreateTask] = useState(false);
    const [activeTab, setActiveTab] = useState(tab || "tasks");

    useEffect(() => {
        if (tab) setActiveTab(tab);
    }, [tab]);

    useEffect(() => {
        if (projects && projects.length > 0) {
            const proj = projects.find((p) => p.id === id);
            setProject(proj);
            setTasks(proj?.tasks || []);
        }
    }, [id, projects]);

    const statusColors = {
        PLANNING: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
        ACTIVE: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
        ON_HOLD: "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
        COMPLETED: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
        CANCELLED: "bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400",
    };

    if (!project) {
        return (
            <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
                className="p-6 text-center"
            >
                <p className="text-3xl font-black mt-40 mb-6 dark:text-white">Project missing in action</p>
                <button 
                    onClick={() => navigate('/projects')} 
                    className="px-8 py-3 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold hover:scale-105 transition-transform"
                >
                    Return to Projects
                </button>
            </motion.div>
        );
    }

    return (
        <div className="space-y-8 max-w-7xl mx-auto px-4 py-6 text-zinc-900 dark:text-white">
            
            {/* --- Header Section --- */}
            <header className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="flex items-center gap-5">
                    <button 
                        className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-sm" 
                        onClick={() => navigate('/projects')}
                    >
                        <ArrowLeftIcon className="w-5 h-5 text-zinc-500" />
                    </button>
                    <div className="flex items-center gap-2">
                        <button onClick={() => navigate('/team')} className="px-3 py-2 rounded-md text-sm bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800">Team</button>
                        <button onClick={() => navigate('/settings')} className="px-3 py-2 rounded-md text-sm bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800">Settings</button>
                    </div>
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl md:text-3xl font-black tracking-tight">{project.name}</h1>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${statusColors[project.status]}`} >
                                {project.status.replace("_", " ")}
                            </span>
                        </div>
                        <p className="text-zinc-500 text-sm font-medium">Workspace / Projects / {project.name}</p>
                    </div>
                </div>
                
                <button 
                    onClick={() => setShowCreateTask(true)} 
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/25 transition-all active:scale-95"
                >
                    <PlusIcon className="size-5" />
                    New Task
                </button>
            </header>

            {/* --- Stats Grid --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total Tasks", value: tasks.length, icon: FileStackIcon, color: "blue" },
                    { label: "Completed", value: tasks.filter((t) => t.status === "DONE").length, icon: CheckCircle2, color: "emerald" },
                    { label: "In Progress", value: tasks.filter((t) => t.status !== "DONE").length, icon: Clock, color: "amber" },
                    { label: "Contributors", value: project.members?.length || 0, icon: Users2, color: "indigo" },
                ].map((stat, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="group bg-white dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 p-5 rounded-[2rem] hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-sm"
                    >
                        <div className="flex justify-between items-start">
                            <div className="space-y-2">
                                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">{stat.label}</p>
                                <p className="text-3xl font-black tracking-tighter italic">{stat.value}</p>
                            </div>
                            <div className={`p-3 rounded-2xl bg-${stat.color}-50 dark:bg-${stat.color}-500/10 text-${stat.color}-500`}>
                                <stat.icon className="size-5" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* --- Navigation Tabs --- */}
            <div className="space-y-6">
                <div className="flex p-1.5 bg-zinc-100 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-[1.5rem] w-fit max-sm:w-full overflow-x-auto no-scrollbar">
                    {[
                        { key: "tasks", label: "Tasks", icon: FileStackIcon },
                        { key: "calendar", label: "Calendar", icon: CalendarIcon },
                        { key: "analytics", label: "Analytics", icon: BarChart3Icon },
                        { key: "settings", label: "Settings", icon: SettingsIcon },
                    ].map((tabItem) => (
                        <button 
                            key={tabItem.key} 
                            onClick={() => { setActiveTab(tabItem.key); setSearchParams({ id, tab: tabItem.key }) }} 
                            className={`relative flex items-center gap-2 px-6 py-2.5 text-sm font-bold transition-all rounded-xl ${activeTab === tabItem.key ? "text-blue-600 dark:text-white" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`}
                        >
                            {activeTab === tabItem.key && (
                                <motion.div 
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-white dark:bg-zinc-800 shadow-sm rounded-xl border border-zinc-200 dark:border-zinc-700/50"
                                />
                            )}
                            <span className="relative z-10 flex items-center gap-2">
                                <tabItem.icon className="size-4" />
                                {tabItem.label}
                            </span>
                        </button>
                    ))}
                </div>

                {/* --- Tab Content with Animation --- */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="min-h-[400px]"
                    >
                        {activeTab === "tasks" && <ProjectTasks tasks={tasks} />}
                        {activeTab === "analytics" && <ProjectAnalytics tasks={tasks} project={project} />}
                        {activeTab === "calendar" && <ProjectCalendar tasks={tasks} />}
                        {activeTab === "settings" && <ProjectSettings project={project} />}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Create Task Modal */}
            {showCreateTask && (
                <CreateTaskDialog 
                    showCreateTask={showCreateTask} 
                    setShowCreateTask={setShowCreateTask} 
                    projectId={id} 
                />
            )}
        </div>
    );
}