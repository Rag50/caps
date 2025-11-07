// import { NextResponse } from 'next/server';
// import { Storage } from "@google-cloud/storage";

// const storage = new Storage({
//   credentials: JSON.parse(process.env.GCP_SERVICE_ACCOUNT_JSON),
// });

// export async function POST(req) {
//   try {
//     const { srtUrl } = await req.json(); // receive the gs:// link
//     if (!srtUrl.startsWith("gs://")) {
//       return NextResponse.json({ error: "Invalid GCS URL" }, { status: 400 });
//     }

//     // Extract bucket and file path
//     const parts = srtUrl.replace("gs://", "").split("/");
//     const bucketName = parts.shift();
//     const filePath = parts.join("/");

//     // Download the file contents
//     const bucket = storage.bucket(bucketName);
//     const file = bucket.file(filePath);
//     const [contents] = await file.download();

//     // Return plain text (SRT caption content)
//     return new NextResponse(contents.toString(), {
//       headers: { "Content-Type": "text/plain" },
//     });
//   } catch (error) {
//     console.error("Error fetching SRT:", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }


// // export async function POST(request) {
// //   try {
// //     const { srtUrl } = await request.json();
    
// //     if (!srtUrl) {
// //       return NextResponse.json(
// //         { error: 'SRT URL is required' },
// //         { status: 400 }
// //       );
// //     }

// //     // Fetch the SRT file from the S3 bucket
// //     const response = await fetch(srtUrl);
    
// //     if (!response.ok) {
// //       throw new Error(`HTTP error! status: ${response.status}`);
// //     }
    
// //     const srtContent = await response.text();
    
// //     // Return the SRT content with proper CORS headers
// //     return NextResponse.json(
// //       { content: srtContent },
// //       {
// //         status: 200,
// //         headers: {
// //           'Access-Control-Allow-Origin': '*',
// //           'Access-Control-Allow-Methods': 'POST, OPTIONS',
// //           'Access-Control-Allow-Headers': 'Content-Type',
// //         },
// //       }
// //     );
// //   } catch (error) {
// //     console.error('Error fetching SRT file:', error);
// //     return NextResponse.json(
// //       { error: 'Failed to fetch SRT file' },
// //       { 
// //         status: 500,
// //         headers: {
// //           'Access-Control-Allow-Origin': '*',
// //           'Access-Control-Allow-Methods': 'POST, OPTIONS',
// //           'Access-Control-Allow-Headers': 'Content-Type',
// //         },
// //       }
// //     );
// //   }
// // }

export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
} 