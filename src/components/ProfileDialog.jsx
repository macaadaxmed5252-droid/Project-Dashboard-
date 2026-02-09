import { useState, useEffect } from "react";
import { XIcon, Camera, Save, User } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { updateMember } from "../features/workspaceSlice";
import { motion, AnimatePresence } from "framer-motion";

const ProfileDialog = ({ isOpen, onClose }) => {
    const currentWorkspace = useSelector((state) => state.workspace?.currentWorkspace || null);
    const dispatch = useDispatch();
    const [user, setUser] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const me = currentWorkspace?.members?.[0] || null; 
        setUser(me?.user ? { ...me.user } : null);
    }, [currentWorkspace, isOpen]);

    if (!isOpen || !user) return null;

    const handleFile = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            setUser((u) => ({ ...u, image: reader.result }));
        };
        reader.readAsDataURL(file);
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => { // Simulation yar
            dispatch(updateMember({ userId: user.id, updates: { name: user.name, email: user.email, image: user.image } }));
            setIsSaving(false);
            onClose();
        }, 500);
    };

    return (
        <div className="fixed inset-0 bg-zinc-950/40 backdrop-blur-md flex items-center justify-center z-[100] p-4">
            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 w-full max-w-md shadow-2xl relative"
            >
                <button className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors" onClick={onClose} >
                    <XIcon className="size-6" />
                </button>

                <div className="mb-8 text-center md:text-left">
                    <h2 className="text-2xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase italic">Personal Identity <span className="text-blue-600">.</span></h2>
                    <p className="text-sm text-zinc-500 font-medium">Update your professional credentials.</p>
                </div>

                <div className="space-y-6">
                    {/* Avatar Upload */}
                    <div className="flex flex-col items-center gap-4 py-4">
                        <div className="relative group">
                            <img src={user.image} alt="avatar" className="w-24 h-24 rounded-3xl object-cover ring-4 ring-zinc-50 dark:ring-zinc-800 shadow-xl" />
                            <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 cursor-pointer transition-all">
                                <Camera className="text-white size-6" />
                                <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
                            </label>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-blue-600">Change Avatar</p>
                    </div>

                    <div className="space-y-4">
                        <div className="group">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-2 ml-1">Full Name</label>
                            <input 
                                value={user.name} 
                                onChange={(e) => setUser((u) => ({ ...u, name: e.target.value }))} 
                                className="w-full bg-zinc-50 dark:bg-zinc-800/50 border-none rounded-2xl px-5 py-3.5 outline-none focus:ring-2 ring-blue-500/20 transition-all font-bold text-zinc-900 dark:text-white" 
                            />
                        </div>

                        <div className="group">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-2 ml-1">Email Address</label>
                            <input 
                                value={user.email} 
                                onChange={(e) => setUser((u) => ({ ...u, email: e.target.value }))} 
                                className="w-full bg-zinc-50 dark:bg-zinc-800/50 border-none rounded-2xl px-5 py-3.5 outline-none focus:ring-2 ring-blue-500/20 transition-all font-bold text-zinc-900 dark:text-white" 
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button onClick={onClose} className="flex-1 py-4 rounded-2xl font-bold text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all">Cancel</button>
                        <button 
                            onClick={handleSave} 
                            disabled={isSaving} 
                            className="flex-1 py-4 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all"
                        >
                            {isSaving ? (
                                <div className="size-5 border-2 border-zinc-400 border-t-transparent animate-spin rounded-full" />
                            ) : (
                                <><Save size={18} /> Update</>
                            )}
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ProfileDialog;