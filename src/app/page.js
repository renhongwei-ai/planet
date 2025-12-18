'use client';

import { useState, useEffect, useRef } from 'react';
import World from '@/components/World';
import HUD from '@/components/HUD';

export default function Home() {
    const [moods, setMoods] = useState([]);
    const MAX_MOODS = 200; // Keep last 200 points

    useEffect(() => {
        const eventSource = new EventSource('/api/stream');

        eventSource.onmessage = (event) => {
            const newData = JSON.parse(event.data);
            setMoods((prev) => {
                const updated = [...prev, newData];
                if (updated.length > MAX_MOODS) {
                    return updated.slice(updated.length - MAX_MOODS);
                }
                return updated;
            });
        };

        return () => {
            eventSource.close();
        };
    }, []);

    return (
        <main style={{ width: '100vw', height: '100vh', position: 'relative' }}>
            <World moods={moods} />
            <HUD moods={moods} />
        </main>
    );
}
