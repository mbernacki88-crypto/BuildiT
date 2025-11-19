require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/projects/generate', async (req, res) => {
  try {
    const { intent, object, skillLevel, modifiers, constraints } = req.body;

    if (!intent || !object) {
      return res.status(400).json({ error: 'Intent and Object are required.' });
    }

    // 1. Generate Project Plan with OpenAI
    const prompt = `
      Create a detailed DIY project plan for a user who wants to "${intent} ${object}".
      Skill Level: ${skillLevel || 'Beginner'}
      Modifiers: ${modifiers || 'None'}
      Constraints: ${constraints || 'None'}

      Return ONLY a JSON object with the following structure (no markdown formatting):
      {
        "title": "Project Title",
        "description": "Brief description",
        "difficulty": "${skillLevel}",
        "timeEstimate": "Estimated time",
        "tools": [{"id": "t1", "name": "Tool Name"}],
        "materials": [{"id": "m1", "name": "Material Name"}],
        "steps": [{"id": 1, "text": "Step description"}]
      }
    `;

    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
    });

    let projectPlan;
    try {
      projectPlan = JSON.parse(completion.choices[0].message.content);
    } catch (e) {
      console.error("Failed to parse OpenAI response:", completion.choices[0].message.content);
      return res.status(500).json({ error: 'Failed to generate valid project plan.' });
    }

    // 2. Fetch YouTube Videos
    let videos = [];
    if (process.env.YOUTUBE_API_KEY) {
      try {
        const youtubeResponse = await axios.get('https://www.googleapis.com/youtube/v3/search', {
          params: {
            part: 'snippet',
            q: `how to ${intent} ${object} DIY tutorial`,
            key: process.env.YOUTUBE_API_KEY,
            maxResults: 3,
            type: 'video'
          }
        });

        videos = youtubeResponse.data.items.map(item => ({
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.medium.url,
          url: `https://www.youtube.com/watch?v=${item.id.videoId}`
        }));
      } catch (error) {
        console.error('YouTube API Error:', error.message);
        // Continue without videos if API fails
      }
    }

    res.json({ ...projectPlan, videos });

  } catch (error) {
    console.error('Server Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
