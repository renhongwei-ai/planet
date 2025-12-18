import Sentiment from 'sentiment';

const sentiment = new Sentiment();

const CITIES = [
    { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
    { name: 'New York', lat: 40.7128, lng: -74.0060 },
    { name: 'London', lat: 51.5074, lng: -0.1278 },
    { name: 'Paris', lat: 48.8566, lng: 2.3522 },
    { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
    { name: 'Moscow', lat: 55.7558, lng: 37.6173 },
    { name: 'Beijing', lat: 39.9042, lng: 116.4074 },
    { name: 'Cairo', lat: 30.0444, lng: 31.2357 },
    { name: 'Rio de Janeiro', lat: -22.9068, lng: -43.1729 },
    { name: 'Cape Town', lat: -33.9249, lng: 18.4241 },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
    { name: 'Los Angeles', lat: 34.0522, lng: -118.2437 },
];

const CATEGORIES = {
    HAPPY: {
        label: 'Happy',
        templates: [
            "So happy about {topic}!",
            "Just love {topic} so much.",
            "{topic} is absolutely amazing today.",
            "Best day ever thanks to {topic}.",
            "Feeling great about {topic}!",
            "Win! {topic} is finally here."
        ],
        topics: ['summer', 'coffee', 'friends', 'life', 'the weekend', 'my job', 'this update', 'everything']
    },
    WORRIED: {
        label: 'Worried',
        templates: [
            "Really worried about {topic}...",
            "Scared that {topic} might happen.",
            "Anxious about {topic} lately.",
            "I don't know what to do about {topic}.",
            "Nervous for {topic} tomorrow.",
            "Is anyone else worried about {topic}?"
        ],
        topics: ['the economy', 'climate change', 'the future', 'my exams', 'this deadline', 'the news', 'my health']
    },
    ANGRY: {
        label: 'Angry',
        templates: [
            "I hate {topic} so much!",
            "Furious about {topic}. Unacceptable.",
            "{topic} is absolute garbage.",
            "So angry at {topic} right now.",
            "Stop doing {topic}!",
            "Can't believe {topic} is still a thing."
        ],
        topics: ['traffic', 'politics', 'delays', 'bad service', 'lies', 'this weather', 'noise']
    }
};

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateMessage(categoryKey) {
    const category = CATEGORIES[categoryKey];
    const template = getRandomItem(category.templates);
    const topic = getRandomItem(category.topics);
    return template.replace('{topic}', topic);
}

export function generateMoodData() {
    const city = getRandomItem(CITIES);
    // Add some jitter to coordinates
    const lat = city.lat + (Math.random() - 0.5) * 5;
    const lng = city.lng + (Math.random() - 0.5) * 5;

    // Pick a random category
    const keys = Object.keys(CATEGORIES);
    const categoryKey = getRandomItem(keys);

    const text = generateMessage(categoryKey);
    // Sentiment analysis is still useful for score, but we trust our category
    const result = sentiment.analyze(text);

    return {
        id: Math.random().toString(36).substr(2, 9),
        lat,
        lng,
        city: city.name,
        text,
        category: categoryKey, // HAPPY, WORRIED, ANGRY
        score: result.score,
        timestamp: new Date().toISOString(),
    };
}
