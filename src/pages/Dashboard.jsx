import { Plus, LayoutDashboard, Calendar, LayoutGrid } from 'lucide-react'
import { useState } from 'react'
import StatsGrid from '../components/StatsGrid'
import ProjectOverview from '../components/ProjectOverview'
import RecentActivity from '../components/RecentActivity'
import TasksSummary from '../components/TasksSummary'
import CreateProjectDialog from '../components/CreateProjectDialog'

const Dashboard = () => {
    const user = { fullName: 'Muad' } // Waxaan u qaatay magacaaga
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    return (
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10'>
            
            {/* Header Section */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-2 border-b border-gray-100 dark:border-zinc-800">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-primary font-medium text-sm mb-1">
                        <LayoutDashboard size={16} />
                        <span className="tracking-wider uppercase">Workspace Overview</span>
                    </div>
                    <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
                        Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">{user?.fullName || 'User'}</span>
                    </h1>
                    <p className="text-gray-500 dark:text-zinc-400 text-sm font-light">
                        Monitor your progress and manage your creative pipeline.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    {/* Secondary Action (Optional) */}
                    <button className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all shadow-sm">
                        <Calendar size={16} />
                        View Schedule
                    </button>

                    {/* Primary Action */}
                    <button 
                        onClick={() => setIsDialogOpen(true)} 
                        className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-blue-500/10"
                    >
                        <Plus size={18} strokeWidth={3} />
                        New Project
                    </button>
                </div>

                <CreateProjectDialog isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} />
            </header>

            {/* Main Content Area */}
            <main className="space-y-12">
                
                {/* Statistics Section */}
                <section className="relative">
                    <div className="absolute inset-0 bg-blue-500/5 blur-[100px] rounded-full -z-10" />
                    <StatsGrid />
                </section>

                {/* Dashboard Grid Layout */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left & Middle Column (Main Content) */}
                    <div className="lg:col-span-8 space-y-10">
                        <div className="bg-white/50 dark:bg-zinc-900/40 backdrop-blur-md rounded-[2rem] border border-gray-100 dark:border-zinc-800 p-1 shadow-sm">
                             <ProjectOverview />
                        </div>
                        
                        <div className="p-1">
                            <RecentActivity />
                        </div>
                    </div>

                    {/* Right Column (Sidebar Summary) */}
                    <aside className="lg:col-span-4 sticky top-8">
                        <div className="bg-gradient-to-b from-gray-50 to-white dark:from-zinc-900/50 dark:to-zinc-900 rounded-[2rem] border border-gray-100 dark:border-zinc-800 p-6 shadow-xl shadow-gray-200/20 dark:shadow-none">
                            <div className="flex items-center gap-2 mb-6 px-2">
                                <LayoutGrid size={18} className="text-blue-500" />
                                <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-tighter">Your Tasks</h3>
                            </div>
                            <TasksSummary />
                        </div>
                    </aside>

                </div>
            </main>
        </div>
    )
}

export default Dashboard