export default function HUD({ moods = [] }) {
    // Get the last 5 moods reversed (newest first)
    const recentMoods = [...moods].reverse().slice(0, 5);

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 10,
            padding: '20px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
        }}>
            {/* Header */}
            <header>
                <h1 style={{
                    margin: 0,
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    color: 'white',
                    textShadow: '0 0 10px rgba(0,0,0,0.5)'
                }}>
                    Global Mood Monitor
                </h1>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>
                    Live Stream
                </div>
            </header>

            {/* Feed */}
            <div style={{ width: '300px' }}>
                <h3 style={{ color: 'white', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '5px' }}>Latest Activity</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {recentMoods.map((mood) => {
                        let color = '#00ccff';
                        let label = 'Neutral';
                        if (mood.category === 'HAPPY') { color = '#00ff44'; label = 'Happy'; }
                        else if (mood.category === 'WORRIED') { color = '#a020f0'; label = 'Worried'; }
                        else if (mood.category === 'ANGRY') { color = '#ff0000'; label = 'Angry'; }

                        return (
                            <li key={mood.id} style={{
                                marginBottom: '10px',
                                background: 'rgba(0, 0, 0, 0.6)',
                                padding: '10px',
                                borderRadius: '8px',
                                borderLeft: `4px solid ${color}`,
                                backdropFilter: 'blur(4px)'
                            }}>
                                <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '2px', display: 'flex', justifyContent: 'space-between' }}>
                                    <span>{mood.city} • {new Date(mood.timestamp).toLocaleTimeString()}</span>
                                    <span style={{ color: color, fontWeight: 'bold' }}>{label}</span>
                                </div>
                                <div style={{ color: 'white', fontSize: '0.9rem' }}>
                                    "{mood.text}"
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
