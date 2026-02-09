import { createSlice } from "@reduxjs/toolkit";
import { dummyWorkspaces } from "../assets/assets";

const initialState = {
    workspaces: dummyWorkspaces || [],
    currentWorkspace: (dummyWorkspaces && dummyWorkspaces[0]) || null,
    loading: false,
};

const workspaceSlice = createSlice({
    name: "workspace",
    initialState,
    reducers: {
        setWorkspaces: (state, action) => {
            state.workspaces = action.payload;
        },
        setCurrentWorkspace: (state, action) => {
            localStorage.setItem("currentWorkspaceId", action.payload);
            state.currentWorkspace = state.workspaces.find((w) => w.id === action.payload);
        },
        addWorkspace: (state, action) => {
            state.workspaces.push(action.payload);
            // Haddii workspace-ka cusub uu yahay kan u horreeya, ka dhig current
            if (!state.currentWorkspace) {
                state.currentWorkspace = action.payload;
            }
        },
        updateWorkspace: (state, action) => {
            state.workspaces = state.workspaces.map((w) =>
                w.id === action.payload.id ? action.payload : w
            );
            if (state.currentWorkspace?.id === action.payload.id) {
                state.currentWorkspace = action.payload;
            }
        },
        deleteWorkspace: (state, action) => {
            state.workspaces = state.workspaces.filter((w) => w.id !== action.payload);
            if (state.currentWorkspace?.id === action.payload) {
                state.currentWorkspace = state.workspaces[0] || null;
            }
        },
        // Member Management
        addMember: (state, action) => {
            const member = action.payload;
            if (state.currentWorkspace) {
                if (!state.currentWorkspace.members) state.currentWorkspace.members = [];
                state.currentWorkspace.members.push(member);
                state.workspaces = state.workspaces.map((w) =>
                    w.id === state.currentWorkspace.id ? { ...w, members: [...w.members, member] } : w
                );
            }
        },
        updateMember: (state, action) => {
            const { userId, updates } = action.payload;
            if (state.currentWorkspace && state.currentWorkspace.members) {
                state.currentWorkspace.members = state.currentWorkspace.members.map((m) =>
                    m.user.id === userId ? { ...m, user: { ...m.user, ...updates } } : m
                );
                state.workspaces = state.workspaces.map((w) =>
                    w.id === state.currentWorkspace.id ? { ...w, members: state.currentWorkspace.members } : w
                );
            }
        },
        addProjectMember: (state, action) => {
            const { projectId, member } = action.payload;
            if (state.currentWorkspace) {
                state.currentWorkspace.projects = state.currentWorkspace.projects.map((p) =>
                    p.id === projectId ? { ...p, members: [...(p.members || []), member] } : p
                );
            }
        },
        // Project Management
        addProject: (state, action) => {
            if (state.currentWorkspace) {
                state.currentWorkspace.projects.push(action.payload);
                state.workspaces = state.workspaces.map((w) =>
                    w.id === state.currentWorkspace.id ? { ...w, projects: [...w.projects, action.payload] } : w
                );
            }
        },
        // Task Management
        addTask: (state, action) => {
            const { projectId } = action.payload;
            if (state.currentWorkspace) {
                state.currentWorkspace.projects = state.currentWorkspace.projects.map((p) => {
                    if (p.id === projectId) {
                        return { ...p, tasks: [...p.tasks, action.payload] };
                    }
                    return p;
                });
            }
        },
        updateTask: (state, action) => {
            const { projectId, id } = action.payload;
            if (state.currentWorkspace) {
                state.currentWorkspace.projects = state.currentWorkspace.projects.map((p) => {
                    if (p.id === projectId) {
                        return {
                            ...p,
                            tasks: p.tasks.map((t) => (t.id === id ? action.payload : t)),
                        };
                    }
                    return p;
                });
            }
        },
        deleteTask: (state, action) => {
            const { projectId, taskIds } = action.payload;
            if (state.currentWorkspace) {
                state.currentWorkspace.projects = state.currentWorkspace.projects.map((p) => {
                    if (p.id === projectId) {
                        return {
                            ...p,
                            tasks: p.tasks.filter((t) => !taskIds.includes(t.id)),
                        };
                    }
                    return p;
                });
            }
        },
    },
});

// Halkan waa meesha ay ka dhoofayaan (Export) dhammaan actions-ka
export const {
    setWorkspaces,
    setCurrentWorkspace,
    addWorkspace,
    updateWorkspace,
    deleteWorkspace,
    addMember,
    addProjectMember,
    updateMember, // <--- Hadda kani waa Exported si ProfileDialog uu u helo
    addProject,
    addTask,
    updateTask,
    deleteTask,
} = workspaceSlice.actions;

export default workspaceSlice.reducer;