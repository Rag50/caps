import { useEffect, useState } from "react";
import VideoCaptionComponents from "./common/VideoCaptionComponents";


const VidoContdemo = ({ transcription, video }) => {
    console.log(transcription, "ui")
    console.log(video);
    const [currentCaption, setCurrentCaption] = useState(0);
    const data = transcription;

    // const [videoOptionSession, setVideoOptionSession] = useState(
    //     sessionStorage.getItem("videoOption") || addOptions[0]
    // );
    let [captioncount, setCaptioncount] = useState(transcription);
    console.log(captioncount, "cap");
    // const [color, setColor] = useState("");

    const updateCaptionValue = (index, newValue) => {
        const updatedCaptioncount = [...captioncount];
        updatedCaptioncount[index].value = newValue;
        setCaptioncount(updatedCaptioncount);
    };

    const addCaption = (index) => {
        const newTimeEnd = parseFloat(captioncount[index].timeEnd) + 0.15;

        const newCaptionId = captioncount[index].id + 1;

        const updatedCaptions = captioncount.map((caption, idx) => {
            if (idx === index) {
                return caption;
            } else if (idx > index) {
                return {
                    ...caption,
                    id: caption.id + 1, // Increment the ID for subsequent captions
                };
            }
            return caption; // Leave the preceding captions unchanged
        });

        const newCaption = {
            id: newCaptionId,
            timeStart: newTimeEnd.toFixed(2), // Ensure the new timeStart is greater than the previous timeEnd
            timeEnd: (newTimeEnd + 0.15).toFixed(2), // Adjust this value as needed
            value: "New Caption",
        };

        setCaptioncount([
            ...updatedCaptions.slice(0, index + 1), // Insert new caption after the clicked index
            newCaption,
            ...updatedCaptions.slice(index + 1),
        ]);
        console.log(captioncount);
    };

    const deleteCaption = (index) => {
        const updatedCaptioncount = captioncount.filter((_, i) => i !== index);
        const reindexedCaptions = updatedCaptioncount.map((caption, idx) => ({
            ...caption,
            id: idx + 1,
        }));
        setCaptioncount(reindexedCaptions);
    };

    // const handleOptionClick = (item) => {
    //     setVideoOptionSession(item);
    //     sessionStorage.setItem("videoOption", item);
    // };

    // const [selectedFont, setSelectedFont] = useState("della");

    // const handleSelectFont = (item) => {
    //     setSelectedFont(item);
    // };
    // const handleClick = () => {
    //     const colorInput = document.createElement("input");
    //     colorInput.type = "color";
    //     colorInput.style.display = "none"; // Hide the input visually
    //     colorInput.addEventListener("input", handleColorChange);
    //     document.body.appendChild(colorInput);
    //     colorInput.click(); // Trigger click on the hidden color input
    // };
    // const handleColorChange = (event) => {
    //     const newColor = event.target.value;
    //     setColor(newColor); // Update state with the selected color
    // };

    // const videoStyle = {
    //     maxWidth: "100%",
    //     height: "363px",
    //     width: "204px",
    // };

    // const videoStyleDesktop = {
    //     height: "564px",
    //     width: "317px",
    // };
    // const [showBackground, setShowBackground] = useState(true);

    // const handleAnimationComplete = () => {
    //     setShowBackground(false);
    // };

    useEffect(() => {
        console.log(captioncount, "cap");
    }, [captioncount]);

    useEffect(() => {
        if (transcription) {
            setCaptioncount(transcription);
        }
    }, [transcription])

    return (
        <div className="flex flex-column p-5">
            <div>
                <video src={video} controls width="600">
                    Your browser does not support the video tag.
                </video>
            </div>
            <div className="p-4 overflow-y-auto h-[1095px]">
                {captioncount?.map((item, index) => (
                    <VideoCaptionComponents
                        key={index}
                        indexValue={index}
                        setCurrentCaption={setCurrentCaption}
                        current={currentCaption}
                        item={item}
                        updateCaptionValue={(newValue) =>
                            updateCaptionValue(index, newValue)
                        }
                        addCaption={() => addCaption(index)}
                        deleteCaption={() => deleteCaption(index)} // Pass the deleteCaption function
                    />
                ))}
            </div>

            {/* {transcription?.map((item, index) => (
                <div>
                    {item.value}
                </div>
            ))} */}
        </div>
    )

};

export default VidoContdemo;