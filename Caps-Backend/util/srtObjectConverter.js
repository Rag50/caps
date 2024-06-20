function srtToObjects(srtData) {
    // Split SRT data into individual subtitle entries
    const subtitleEntries = srtData.trim().split(/\n\s*\n/);

    // Convert each subtitle entry to an object
    const subtitles = subtitleEntries.map((entry) => {
        const lines = entry.split(/\n/);
        const number = parseInt(lines[0], 10);
        const [startTime, endTime] = lines[1].split(" --> ");
        const text = lines.slice(2).join(" ");

        return {
            number,
            startTime,
            endTime,
            text,
        };
    });

    return subtitles;
}


function objectsToSrt(subtitles) {
    console.log(subtitles)
    const srtData = subtitles.map((subtitle) => {
        const { number, startTime, endTime, text } = subtitle;
        return `${number}\n${startTime} --> ${endTime}\n${text}\n`;
    }).join('\n');

    return srtData;
}

module.exports={
    srtToObjects,
    objectsToSrt,
}