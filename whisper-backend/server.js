const express = require('express')
const multer = require('multer')
const fs = require('fs')
const { exec } = require('child_process')
const ffmpeg = require('fluent-ffmpeg')
const path = require('path');
const axios = require('axios');
const cors = require('cors');
const { transliterate } = require('transliteration');
const Sanscript = require("@indic-transliteration/sanscript")
const app = express()
var slug = require('slug');
// const upload = multer({ dest: 'uploads/' })
const OpenAI = require('openai');
const openai = new OpenAI({
  apiKey: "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",
});

app.use(cors());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.post('/api/process-video', upload.single('video'), async (req, res) => {
  try {
    const videoPath = req.file.path
    console.log(videoPath);
    const outputPath = `${videoPath}_output.mp4`


    const transcription = await transcribeVideo(videoPath)
    console.log(transcription);
    const srtContent = generateSRT(transcription.words);

    const hindi = await convertHindiToHinglish(srtContent, transcription.language);
    console.log(hindi);

    const formatedcaptions = formatSubtitle(hindi);


    const srtFilePath = path.join(__dirname, 'uploads', `${req.file.filename}.srt`);
    fs.writeFileSync(srtFilePath, hindi);


    const outputFilePath = path.join(__dirname, 'uploads', `${req.file.filename}_output.mp4`);
    const ffmpegCommand = `ffmpeg -i ${videoPath} -vf "subtitles=${srtFilePath}" ${outputFilePath}`;
    require('child_process').execSync(ffmpegCommand);

    fs.unlinkSync(videoPath);
    fs.unlinkSync(srtFilePath);


    res.json({ videoUrl: `http://localhost:3000/uploads/${req.file.filename}_output.mp4`, transcription: formatedcaptions });
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})



function parseTimecode(timecode) {
  const [hours, minutes, secondsMilliseconds] = timecode.split(':');
  const [seconds, milliseconds] = secondsMilliseconds.split(',');
  const totalSeconds = parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds) + parseInt(milliseconds) / 1000;
  return totalSeconds.toFixed(2);
}

function formatSubtitle(text) {
  const entries = text.trim().split('\n\n');
  const result = [];

  entries.forEach(entry => {
    const lines = entry.split('\n');
    const idLine = lines[0].trim();
    const timeLine = lines[1].trim();
    const valueLine = lines.slice(2).join(' ').trim();

    const idValue = parseInt(idLine);
    const [timeStart, timeEnd] = timeLine.match(/\d{2}:\d{2}:\d{2},\d{3}/g);

    const formattedEntry = {
      id: idValue,
      timeStart: parseTimecode(timeStart),
      timeEnd: parseTimecode(timeEnd),
      value: valueLine
    };
    result.push(formattedEntry);
  });

  return result;
}


async function transcribeVideo(videoPath) {
  try {
    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(videoPath),
      model: "whisper-1",
      response_format: "verbose_json",
      timestamp_granularities: ["word"]
    });
    // const words = transcription;
    return transcription;
  } catch (error) {
    console.error('Error transcribing video:', error);
    throw error;
  }
}


async function convertHindiToHinglish(changetext, language) {
  try {
    const completion = await openai.chat.completions.create({
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: `Translate the following ${language} text to Hinglish and if the ${language} is english dont change it:\n\n${changetext}` }
      ],
      model: "gpt-4o",
    });

    const hinglishText = completion.choices[0].message.content;
    return hinglishText;
  } catch (error) {
    console.error("Error translating text:", error);
  }
}


function generateSRT(words) {
  console.log(words, "srt");
  let srt = '';
  words.forEach((el, index) => {
    const startTime = timestampToSRTFormat(el.start);
    const endTime = timestampToSRTFormat(el.end);

    srt += `${index + 1}\n`;
    srt += `${startTime} --> ${endTime}\n`;
    srt += `${el.word}\n\n`;
  });
  return srt;
}

function timestampToSRTFormat(timestamp) {
  const date = new Date(timestamp * 1000);
  const hours = date.getUTCHours().toString().padStart(2, '0');
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');
  const seconds = date.getUTCSeconds().toString().padStart(2, '0');
  const milliseconds = (date.getUTCMilliseconds() / 1000).toFixed(3).slice(2, 5);
  return `${hours}:${minutes}:${seconds},${milliseconds}`;
}


app.listen(3000, () => console.log('Server running on port 3000'))