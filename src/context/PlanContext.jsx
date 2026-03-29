import React, { createContext, useContext, useState, useEffect } from 'react';

const PlanContext = createContext();

export const usePlan = () => {
    const context = useContext(PlanContext);
    if (!context) throw new Error("usePlan must be used within a PlanProvider");
    return context;
};

export const PlanProvider = ({ children }) => {
    const [activePath, setActivePath] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Initial load from localStorage
    useEffect(() => {
        const savedPath = localStorage.getItem('studyPathActive');
        const savedTasks = localStorage.getItem('studyTasks');
        const savedMetadata = localStorage.getItem('studyPathMetadata');

        if (savedPath === 'true' && savedTasks && savedMetadata) {
            setActivePath(JSON.parse(savedMetadata));
            setTasks(JSON.parse(savedTasks));
        }
        setIsLoaded(true);
    }, []);

    // Sync to localStorage
    useEffect(() => {
        if (!isLoaded) return;
        if (activePath) {
            localStorage.setItem('studyPathActive', 'true');
            localStorage.setItem('studyPathMetadata', JSON.stringify(activePath));
            localStorage.setItem('studyTasks', JSON.stringify(tasks));
        } else {
            localStorage.removeItem('studyPathActive');
            localStorage.removeItem('studyPathMetadata');
            localStorage.removeItem('studyTasks');
        }
    }, [activePath, tasks, isLoaded]);

    const generatePlan = (formData) => {
        const { subject, topics, deadline, commitment } = formData;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Parse the deadline string safely in LOCAL time (avoids UTC offset shifting the date)
        let end;
        if (deadline) {
            const [y, m, d] = deadline.split('-').map(Number);
            end = new Date(y, m - 1, d); // month is 0-indexed
        } else {
            // Default: 30 days from today if no deadline
            end = new Date(today.getTime());
            end.setDate(end.getDate() + 30);
        }

        const diffTime = end - today;
        const totalDays = Math.max(1, Math.ceil(diffTime / (24 * 60 * 60 * 1000)));

        const newTasks = [];
        
        // Calculate the distribution ratio (Days per Topic)
        // This ensures tasks never exceed the totalDays deadline, even if there are more topics than days.
        const ratio = totalDays / topics.length;

        topics.forEach((topic, index) => {
            const dayOffset = Math.floor(index * ratio);
            const taskDayNumber = dayOffset + 1;
            
            const taskDate = new Date(today.getTime());
            taskDate.setDate(taskDate.getDate() + dayOffset);

            // Create a primary task for each topic
            newTasks.push({
                id: `task-${index}`,
                topic: topic,
                day: taskDayNumber,
                date: taskDate.toLocaleDateString(),
                status: 'pending',
                description: `Deep work session for ${topic}.`
            });

            // If we have generous spacing (at least 2 days per topic), add a consolidation review session
            if (ratio >= 2 && index < topics.length - 1) {
                const reviewDate = new Date(taskDate.getTime());
                reviewDate.setDate(reviewDate.getDate() + 1);
                
                newTasks.push({
                    id: `task-${index}-review`,
                    topic: `${topic} Review`,
                    day: taskDayNumber + 1,
                    date: reviewDate.toLocaleDateString(),
                    status: 'pending',
                    description: `Consolidate knowledge on ${topic}.`
                });
            }
        });

        setActivePath({ subject, deadline, totalDays, commitment, createdAt: new Date().toISOString() });
        setTasks(newTasks);
    };

    const updateTaskStatus = (id, status) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    };

    const calculateProgress = () => {
        if (tasks.length === 0) return 0;
        const completed = tasks.filter(t => t.status === 'completed').length;
        return Math.round((completed / tasks.length) * 100);
    };

    const resetPlan = () => {
        setActivePath(null);
        setTasks([]);
    };

    return (
        <PlanContext.Provider value={{
            activePath,
            tasks,
            generatePlan,
            updateTaskStatus,
            calculateProgress,
            resetPlan,
            isLoaded
        }}>
            {children}
        </PlanContext.Provider>
    );
};
