import { generateMoodData } from '@/lib/dataGenerator';

export async function GET(request) {
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
        start(controller) {
            const interval = setInterval(() => {
                const data = generateMoodData();
                const message = `data: ${JSON.stringify(data)}\n\n`;
                controller.enqueue(encoder.encode(message));
            }, 200); // Speed up: Send data every 200ms

            request.signal.addEventListener('abort', () => {
                clearInterval(interval);
                controller.close();
            });
        },
    });

    return new Response(stream, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
        },
    });
}
