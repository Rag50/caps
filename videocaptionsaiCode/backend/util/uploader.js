
const fs = require("fs");
const AWS = require("aws-sdk");


function uploadFile(fileName, prefix) {
    const s3 = new AWS.S3({
        accessKeyId: "AKIA3MMPTYCMOPYVVPS6",
        secretAccessKey: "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",
    });

    const fileContent = fs.readFileSync(fileName);

    const params = {
        Bucket: "i.videocaptions.com",
        Key: `/user/v/${prefix}output.mp4`,
        Body: fileContent,
    };

    return new Promise((resolve, reject) => {
        s3.upload(params, function (err, data) {
            if (err) {
                console.error("Error uploading file:", err);
                reject(err);
            } else {
                console.log(`File uploaded successfully. ${data.Location}`);
                resolve(data.Location);
            }
        });
    });
}

module.exports={
    uploadFile,
}