// import { useState } from 'react';
// import axios from 'axios';
// import {
//     AppBar,
//     Box,
//     Button,
//     FormControl,
//     InputLabel,
//     MenuItem,
//     Select,
//     Tab,
//     Tabs,
//     TextField,
//     Typography
// } from '@mui/material';
// import { TabPanel, TabContext } from '@mui/lab';
// import { ColorLens, FontDownload, Tune } from '@mui/icons-material';
// import VideoContdemo from '../video/VideoContdemo';

// export default function SubtitleCustomizer({ videoUrl, raw, transcription, video, setVideo, lang }) {
//     const [font, setFont] = useState('Arial');
//     const [color, setColor] = useState('#FFFFFF');
//     const [xPosition, setXPosition] = useState(10);
//     const [yPosition, setYPosition] = useState(10);
//     const [tabIndex, setTabIndex] = useState('1');

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const response = await axios.post('http://localhost:3000/api/change-style', {
//                 videoUrl,
//                 lang,
//                 raw,
//                 font,
//                 color,
//                 xPosition,
//                 yPosition
//             });
//             let vid = response.data.videoUrl;



//             let playvid = vid.replace(
//                 "http://localhost:3000",
//                 "https://prod.capsaibackend.top"
//             );
//             setVideo(vid);
//             //console.log(response, "style");
//             alert('Subtitles customized successfully!');
//         } catch (error) {
//             console.error('Error customizing subtitles:', error);
//             alert('Failed to customize subtitles');
//         }
//     };

//     const handleTabChange = (event, newValue) => {
//         setTabIndex(newValue);
//     };

//     return (
//         <Box sx={{ width: '100%', typography: 'body1' }}>
//             <TabContext value={tabIndex}>
//                 <AppBar position="static">
//                     <Tabs
//                         value={tabIndex}
//                         onChange={handleTabChange}
//                         centered
//                         textColor="inherit"
//                         variant="fullWidth"
//                     >
//                         <Tab label="Captions" icon={<FontDownload />} value="1" />
//                         <Tab label="Style" icon={<ColorLens />} value="2" />
//                         <Tab label="Position" icon={<Tune />} value="3" />
//                     </Tabs>
//                 </AppBar>

//                 <form onSubmit={handleSubmit}>
//                     <TabPanel value="1">
//                         <div className='flex p-4'>
//                             <div>
//                                 <VideoContdemo transcription={transcription} video={video} />
//                             </div>
//                             <div>
//                                 <Typography variant="h6">Customize Captions</Typography>
//                                 <FormControl fullWidth margin="normal">
//                                     <InputLabel id="font-label">Font</InputLabel>
//                                     <Select
//                                         labelId="font-label"
//                                         id="font"
//                                         value={font}
//                                         label="Font"
//                                         onChange={(e) => setFont(e.target.value)}
//                                     >
//                                         <MenuItem value="Arial">Arial</MenuItem>
//                                         <MenuItem value="Helvetica">Helvetica</MenuItem>
//                                     </Select>
//                                 </FormControl>
//                             </div>
//                         </div>
//                     </TabPanel>

//                     <TabPanel value="2">
//                         <Typography variant="h6">Style</Typography>
//                         <TextField
//                             fullWidth
//                             id="color"
//                             label="Color"
//                             type="color"
//                             value={color}
//                             onChange={(e) => setColor(e.target.value)}
//                             InputLabelProps={{ shrink: true }}
//                             margin="normal"
//                         />
//                     </TabPanel>

//                     <TabPanel value="3">
//                         <Typography variant="h6">Positions</Typography>
//                         <TextField
//                             fullWidth
//                             id="xPosition"
//                             label="X Position"
//                             type="number"
//                             value={xPosition}
//                             onChange={(e) => setXPosition(e.target.value)}
//                             inputProps={{ min: 0, max: 100 }}
//                             margin="normal"
//                         />
//                         <TextField
//                             fullWidth
//                             id="yPosition"
//                             label="Y Position"
//                             type="number"
//                             value={yPosition}
//                             onChange={(e) => setYPosition(e.target.value)}
//                             inputProps={{ min: 0, max: 100 }}
//                             margin="normal"
//                         />
//                     </TabPanel>

//                     <Box sx={{ mt: 2, textAlign: 'center' }}>
//                         <Button variant="contained" color="primary" type="submit">
//                             Apply Customization
//                         </Button>
//                     </Box>
//                 </form>
//             </TabContext>
//         </Box>
//     );
// }