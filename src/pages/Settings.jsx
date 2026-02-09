import { useSelector } from "react-redux";
import InviteMemberDialog from "../components/InviteMemberDialog";
import { useState } from "react";

export default function Settings() {
    const currentWorkspace = useSelector((state) => state.workspace?.currentWorkspace || null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-black">Workspace Settings</h1>
                    <p className="text-sm text-zinc-500">Manage workspace details and members.</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setIsDialogOpen(true)} className="px-4 py-2 rounded bg-gradient-to-br from-blue-500 to-blue-600 text-white">Invite Member</button>
                </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-lg">
                <h2 className="font-bold mb-2">Workspace</h2>
                <p className="text-sm text-zinc-600 mb-4">{currentWorkspace?.name || 'No workspace selected'}</p>

                <h3 className="font-semibold mt-4 mb-2">Members ({currentWorkspace?.members?.length || 0})</h3>
                <div className="space-y-2">
                    {currentWorkspace?.members?.map((m) => (
                        <div key={m.user.id} className="flex items-center gap-3 p-2 rounded hover:bg-zinc-50 dark:hover:bg-zinc-800">
                            <img src={m.user.image} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
                            <div>
                                <div className="font-medium">{m.user.name}</div>
                                <div className="text-xs text-zinc-500">{m.user.email}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <InviteMemberDialog isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} />
        </div>
    )
}
