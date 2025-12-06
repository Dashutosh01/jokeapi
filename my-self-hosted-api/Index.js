const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// 1. The Data (Our Array of Jokes)
const jokes = [
    {
        id: 1,
        type: "programming",
        setup: "Why do programmers prefer dark mode?",
        punchline: "Because light attracts bugs."
    },
    {
        id: 2,
        type: "programming",
        setup: "How many programmers does it take to change a light bulb?",
        punchline: "None, that's a hardware problem."
    },
    {
        id: 3,
        type: "general",
        setup: "What do you call a fake noodle?",
        punchline: "An Impasta."
    },
    {
        id: 4,
        type: "general",
        setup: "Why did the scarecrow win an award?",
        punchline: "Because he was outstanding in his field."
    },
    {
        id: 5,
        type: "programming",
        setup: "Why do Java developers wear glasses?",
        punchline: "Because they don't C#."
    }
];

// 2. The Routes

// Root Route (Home Page)
app.get('/', (req, res) => {
    res.json({
        message: "Welcome to the Random Jokes API!",
        endpoints: [
            "/api/jokes (Get all jokes)",
            "/api/jokes/random (Get a random joke)",
            "/api/jokes/:id (Get joke by ID)"
        ]
    });
});

// Get ALL Jokes
app.get('/api/jokes', (req, res) => {
    res.json(jokes);
});

// Get a RANDOM Joke
app.get('/api/jokes/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * jokes.length);
    res.json(jokes[randomIndex]);
});

// Get Joke by ID
app.get('/api/jokes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const joke = jokes.find(j => j.id === id);
    if (joke) {
        res.json(joke);
    } else {
        res.status(404).json({ message: "Joke not found" });
    }
});

// 3. Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});