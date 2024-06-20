const fs = require("fs");
const path = require("path");
const axios = require("axios");
const { AssemblyAI } = require("assemblyai");
const { exec } = require("child_process");
const AWS = require("aws-sdk");
const { v4: uuidv4 } = require("uuid");
const {
  createVideo,
  updateVideoStatus,
  getVideoStatus,
  getLatestVideoStatus,
} = require("../models/video");
const { objectsToSrt, srtToObjects } = require("../util/srtObjectConverter");
const { hexToAssBGR } = require('../util/assHexStyleConverter');
const { uploadFile } = require("../util/uploader");
const { sampleVideoLinks } = require("../util/constants");

const API_KEY = "c8e77c8d314a465d9d533ce363f15519";
const client = new AssemblyAI({ apiKey: API_KEY });

const templateThemes = {
  1: {
    Theme: 'Style: Default,Roboto,18,&H0000ffff,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,1,1.5,2,10,10,60,0',
  },
  2: {
    Theme:
      "Style: Default,Roboto,18,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,10,10,60,0",
  },
  3: {
    Theme:
      'Style: Default,Komika Title - Paint,20,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,60,0',
  },
  4: {
    Theme: 'Style: Default,Roboto,18,&H00000000,&H00000000,&H0001DBFF,&H00A805A7,0,0,0,0,100,100,0,0,3,4,0,2,10,10,60,128',
  },
   5: {
    Theme: 'Style: Default,The Bold Font,25,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,28,28,67,0',
  },
  6: {
    Theme: 'Style: Default,Opinion Pro,120,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0.5,5.5,2,28,28,400,0',
  },
};

async function getSampleVideo(req,res){
  const { userId, email } = req.context || { userId: 'testUser', email: 'test@example.com' };
  console.log('userId:', userId);
  const dirPath = path.join(__dirname, "../");
  console.log("function invoked");

    const templateNo = req.query.templateNo;
    let sampleNumber = req.query.sampleNo;
      try {

        setTimeout(() => {
          console.log('sampleNumber:', sampleNumber)
          console.log('TemplateNo:', templateNo)
          let SampleUrl = sampleVideoLinks[sampleNumber][templateNo]
          console.log('SampleUrl:', SampleUrl)
          res.json({
            data: {
              url: SampleUrl,
            }
          });
          return;
        }, 1000)
      } catch (e) {
        console.log(e)
        res.status(400).json({
          error: "Something went wrong!",
          message: { title: "Invalid template number or sample number" },
        });
      }
    
}

async function createSRTSubtitles(req, res) {
  const { userId, email } = req.context;
  console.log('userId:', userId);
  const dirPath = path.join(__dirname, "../");
  console.log("function invoked");

  try {
    const templateNo = req.query.templateNo;
    const transcriptArray = req.body.transcript;
    const hexCode = req.query.hexCode;

  
      const srtData = await objectsToSrt(transcriptArray)
      console.log("Template Number: " + templateNo);
      const FILE_URL = req.body.videourl  
      
      console.log("File URL: " + FILE_URL);
      const selectedTheme = templateThemes[templateNo];
      console.log(selectedTheme)
      if (!selectedTheme) {
        console.error("Invalid template number:", templateNo);
        res.status(400).json({
          error: "Bad Request",
          message:{title: "Invalid template number"},
        });
        return;
      }
      console.log("FILE_URL: " + FILE_URL);
      const transcriptData = { audio_url: FILE_URL };
      console.log(transcriptData);
      const uniquePrefix = `${uuidv4()}_`;
      const videoData = {
        videoId: uniquePrefix,
        userId: userId,
      }
      await createVideo(videoData);
      await updateVideoStatus(uniquePrefix, "AI is creating transcript");

      fs.writeFileSync(dirPath + uniquePrefix + "output.srt", srtData);

      const srtFilePath = dirPath + uniquePrefix + "output.srt";
      const assFilePath = dirPath + uniquePrefix + "output.ass";


      // Conversion from SRT to ASS using FFmpeg
      const assConversionCommand = `ffmpeg -i ${srtFilePath} -vf "subtitles=${srtFilePath}" ${assFilePath}`;
      exec(assConversionCommand, async (error, stdout, stderr) => {
        if (error) {
          console.error("FFmpeg Conversion Error:", error);
          console.error("FFmpeg stderr:", stderr);
          res.status(500).json({
            error: "Internal Server Error",
            reason:"Conversion Error",
            message: {title:'Downlolad failed!', body:"Error during FFmpeg conversion to ASS"},
          });
          return;
        }

      let fileContent = fs.readFileSync(assFilePath, 'utf-8');
      const selectedTheme = templateThemes[templateNo];
      let newStyleLine = selectedTheme.Theme;
     
    
      if(hexCode)
      {  const primaryColor=hexToAssBGR(hexCode);
        newStyleLine = newStyleLine.replace(/&[^,]*/, primaryColor);}
      if(hexCode) console.log("success")
      
      fileContent = fileContent.replace(/^Style: Default,.+$/m, newStyleLine);
      console.log(fileContent)
      fs.writeFileSync(assFilePath, fileContent, 'utf-8');

        const command = `ffmpeg -i ${FILE_URL} -vf "ass=${assFilePath}" ${dirPath + uniquePrefix}output.mp4`;

        exec(command, async (error, stdout, stderr) => {
          if (error) {
            console.error("FFmpeg Execution Error:", error);
            console.error("FFmpeg stderr:", stderr);
            res.status(500).json({
              error: "Internal Server Error",
              message: {title:"Download failed!", body:"Error during FFmpeg execution"},
            });
            return;
          }

          const fileUrl = await uploadFile(
            `${dirPath + uniquePrefix}output.mp4`,
            uniquePrefix
          );
          console.log(fileUrl);
          await updateVideoStatus(uniquePrefix, "Process Completed");
          await getVideoStatus(uniquePrefix);
          fs.unlinkSync(`${dirPath + uniquePrefix}output.srt`);
          
          fs.unlinkSync(`${dirPath + uniquePrefix}output.mp4`);


          res.json({
            data: {
              url: fileUrl,
            }
          });
        });
      });
    
  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({
      error: "Internal Server Error",
      message:{title:"Error",body: "An error occurred during subtitle creation"},
    });
  }
}


async function getCurrentVideoStatus(req, res) {
  const video = await getLatestVideoStatus();

  res.json({
    data: video,
  });
}

async function getTranscription(req, res) {
  const dirPath = path.join(__dirname, "../");
  console.log("function invoked");

  try {

    const params = { chars_per_caption: 20 };
    console.log(req.body)

    const uniquePrefix = `${uuidv4()}_`;
    let fileUrl;
    const FILE_URL = req?.file?.path;
    if (FILE_URL) {

      console.log("FILE_URL: " + FILE_URL);

      fileUrl = await uploadFile(
        `${FILE_URL}`,
        uniquePrefix
      );
    } else {
      console.log(req.body.awsurl)
      fileUrl = req.body.awsurl;
    }

    const transcriptData = { audio_url: fileUrl };
    console.log(fileUrl);
    // await createVideo(uniquePrefix);
    // await updateVideoStatus(uniquePrefix, "AI is creating transcript");

    let transcript;

    try {
      if (fileUrl) {
        transcript = await client.transcripts.create(transcriptData, {
          ...params,
        });
        // await updateVideoStatus(uniquePrefix, "AI is creating transcript");
        // await getVideoStatus(uniquePrefix);
        console.log("Transcript created");
      }
    } catch (error) {
      console.log('transcriptionerror:', error);
    }

    if (!transcript || !transcript.id) {
      console.error("Invalid transcript object:", transcript);
      res.status(500).json({
        error: "Internal Server Error",
        message:{title: "Invalid transcript object",body: "Invalid transcript object"}
      });
      return;
    }

    let status = "queued";
    while (status !== "completed") {
      const { status: newStatus } = await client.transcripts.get(transcript.id);

      status = newStatus;
      if (status === "completed") {
        console.log("Transcript is completed.");
        // await updateVideoStatus(
        //   uniquePrefix,
        //   "Transcript Created ,Inserting Captions"
        // );
        // await getVideoStatus(uniquePrefix);
      } else {
        console.log("Transcript is still processing...");
        await new Promise((resolve) => setTimeout(resolve, 5000));
      }
    }

    const srtUrl = `https://api.assemblyai.com/v2/transcript/${transcript.id}/srt?chars_per_caption=20`;
    const srtData = await axios.get(srtUrl, {
      headers: { Authorization: API_KEY },
      timeout: 32000,
    });
    

    res.json({
      data: {
        fileUrl:FILE_URL,
        videoUrl: fileUrl,
        transcript: srtToObjects(srtData.data),
      }
    });

  } catch (error) {
    console.error("An error occurred:", error);
    res.status(500).json({
      error: "Internal Server Error",
      message:{title:"Error",body: "An error occurred during subtitle creation"},
    });
  }
}




module.exports = {
  createSRTSubtitles,
  getSampleVideo,
  getCurrentVideoStatus,
  getTranscription
};
