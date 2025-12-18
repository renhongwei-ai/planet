import './globals.css';

export const metadata = {
    title: 'Global Mood Monitor',
    description: 'Real-time 3D visualization of global sentiment',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
