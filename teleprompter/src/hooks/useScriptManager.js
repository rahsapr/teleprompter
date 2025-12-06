import { useState, useEffect } from 'react';

const STORAGE_KEY = 'teleprompter_data';

const generateId = () => Math.random().toString(36).substr(2, 9);

const INITIAL_SCRIPT = {
    id: 'default',
    title: 'Welcome Script',
    content: `Welcome to Teleprompter.Online.

This is a smooth scrolling teleprompter designed for reliability and ease of use.`,
    lastModified: Date.now(),
};

export const useScriptManager = () => {
    const [scripts, setScripts] = useState([]);
    const [folders, setFolders] = useState([]);
    const [activeScriptId, setActiveScriptId] = useState(null);

    // Load from Storage on Mount
    useEffect(() => {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                // Handle both legacy and new format
                if (parsed.scripts) {
                    setScripts(parsed.scripts);
                    setActiveScriptId(parsed.activeId || parsed.scripts[0]?.id);
                    if (parsed.folders) setFolders(parsed.folders);
                } else {
                    // Assume very old legacy or migrate
                    setScripts([INITIAL_SCRIPT]);
                    setActiveScriptId(INITIAL_SCRIPT.id);
                }
            } catch (e) {
                console.error("Failed to load scripts", e);
                setScripts([INITIAL_SCRIPT]);
                setActiveScriptId(INITIAL_SCRIPT.id);
            }
        } else {
            // Check for legacy single script
            const legacyScript = localStorage.getItem('teleprompter_script');
            if (legacyScript) {
                const migratedScript = { ...INITIAL_SCRIPT, content: legacyScript };
                setScripts([migratedScript]);
                setActiveScriptId(migratedScript.id);
            } else {
                setScripts([INITIAL_SCRIPT]);
                setActiveScriptId(INITIAL_SCRIPT.id);
            }
        }
    }, []);

    // Save to Storage whenever changes occur
    useEffect(() => {
        if (scripts.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                scripts,
                folders,
                activeId: activeScriptId
            }));
        }
    }, [scripts, folders, activeScriptId]);

    const activeScript = scripts.find(s => s.id === activeScriptId) || scripts[0] || INITIAL_SCRIPT;

    const updateScript = (content) => {
        setScripts(prev => prev.map(script =>
            script.id === activeScriptId
                ? { ...script, content, lastModified: Date.now() }
                : script
        ));
    };

    const updateTitle = (id, title) => {
        setScripts(prev => prev.map(script =>
            script.id === id
                ? { ...script, title, lastModified: Date.now() }
                : script
        ));
    };

    const createScript = (initialData = {}) => {
        const newScript = {
            id: generateId(),
            title: initialData.title || 'New Script',
            content: initialData.content !== undefined ? initialData.content : '',
            folderId: initialData.folderId || null,
            lastModified: Date.now(),
        };
        setScripts(prev => [...prev, newScript]);
        setActiveScriptId(newScript.id);
    };

    const deleteScript = (id) => {
        if (scripts.length <= 1) {
            alert("Cannot delete the last script.");
            return;
        }
        const newScripts = scripts.filter(s => s.id !== id);
        setScripts(newScripts);
        if (activeScriptId === id) {
            setActiveScriptId(newScripts[0].id);
        }
    };

    const addFolder = (name) => {
        const newFolder = { id: generateId(), name };
        setFolders(prev => [...prev, newFolder]);
    };

    const removeFolder = (id) => {
        // Move scripts in this folder back to root (null)
        setScripts(prev => prev.map(s => s.folderId === id ? { ...s, folderId: null } : s));
        setFolders(prev => prev.filter(f => f.id !== id));
    };

    const moveScript = (scriptId, folderId) => {
        setScripts(prev => prev.map(s => s.id === scriptId ? { ...s, folderId } : s));
    };

    /* Bulk Operations */
    const importScripts = async (files) => {
        const newScripts = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const text = await file.text();
            // Basic title extraction from filename or first line
            let title = file.name.replace(/\.(txt|md)$/i, '');
            newScripts.push({
                id: generateId(),
                title,
                content: text,
                folderId: null,
                lastModified: Date.now()
            });
        }
        setScripts(prev => [...prev, ...newScripts]);
    };

    const deleteScripts = (ids) => {
        if (!ids || ids.length === 0) return;

        // Prevent deleting the *only* script if we are deleting everything
        if (scripts.length === ids.length) {
            // Maybe create a fresh default one? 
            // For now, let's just create a new default if all are gone
            setScripts([INITIAL_SCRIPT]);
            setActiveScriptId(INITIAL_SCRIPT.id);
            return;
        }

        const newScripts = scripts.filter(s => !ids.includes(s.id));
        setScripts(newScripts);

        // If active script was deleted, switch to the first available
        if (ids.includes(activeScriptId)) {
            setActiveScriptId(newScripts[0]?.id || INITIAL_SCRIPT.id);
        }
    };

    // Check if JSZip is available (it should be imported in component likely, but we can pass it in or import here if environment allows. 
    // Since this is a hook, dynamic import or passing dependency is better if we want to keep it pure, but for this app direct import is fine if we updated top of file.)
    // Actually, we can just return the data prepared for zip and let the UI handle the zipping to keep hook clean? 
    // Or we can just import JSZip at the top. User approved dependency.

    return {
        scripts,
        folders,
        activeScript,
        activeScriptId,
        setActiveScriptId,
        updateScript,
        updateTitle,
        createScript,
        deleteScript,
        addFolder,
        removeFolder,
        moveScript,
        // Bulk
        importScripts,
        deleteScripts
    };
};
