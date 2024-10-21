// "use client";

// import { useSearchParams } from "next/navigation";
// import { useEffect, useState, useCallback } from "react";
// import { doc, getDoc, getFirestore } from "firebase/firestore";
// import { getAuth } from "firebase/auth";
// import { app } from "../../utils/firebaseConfig";
// import EditVideoPlayer from "./player";
// const db = getFirestore(app);
// const auth = getAuth(app);
// import { Suspense } from "react";
// import { Skeleton } from "@mui/material";
// import Link from "next/link";
// import { useTheme } from "next-themes";
// import { useRouter } from 'next/navigation'
// function EditVideo() {
//   const { theme } = useTheme();
//   const searchParams = useSearchParams(); // Access search parameters
//   const videoid = searchParams.get("id"); // Get the `id` parameter

//   const [videoData, setVideoData] = useState(null);
//   const [loading, setLoading] = useState(true); // State to track loading
//   const [error, setError] = useState(null); // State to track errors
//   const router = useRouter()

//   const fetchvideo = useCallback(async () => {
//     try {
//       const user = auth.currentUser;
//       if (user && videoid) {
//         console.log(
//           `Fetching video data for user: ${user.uid}, video ID: ${videoid}`
//         );
//         const videoDocRef = doc(db, "users", user.uid, "videos", videoid);

//         // Fetch the document
//         const docSnap = await getDoc(videoDocRef);
//         if (docSnap.exists()) {
//           const data = docSnap.data();
//           console.log("Fetched video data:", data); // Debugging log
//           setVideoData(data);
//         } else {
//           console.log("No such document!");
//           setError("No such document!");
//           setVideoData(null);
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching video:", error);
//       setError("Error fetching video.");
//     } finally {
//       setLoading(false); // Stop loading after fetching is done
//     }
//   }, [videoid]);

//   useEffect(() => {
//     if (videoid) {
//       // Show skeleton loader for 2 seconds before starting API call
//       const timer = setTimeout(() => {
//         fetchvideo();
//       }, 2000);
//       return () => clearTimeout(timer);
//     } else {
//       setLoading(false);
//     }
//   }, [videoid, fetchvideo]);

//   return (
//     <>
//       <div>
//         {loading ? (
//           <div className="hidden md:flex  flex-col">
//             <div className="flex gap-4 justify-center mt-10">
//               <Skeleton
//                 variant="rounded"
//                 width={360}
//                 height={56}
//                 className="rounded-xl"
//                 sx={{
//                   background:
//                     theme === "dark"
//                       ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
//                       : "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
//                 }}
//               />
//               <Skeleton
//                 variant="rounded"
//                 width={150}
//                 height={56}
//                 className="rounded-xl"
//                 sx={{
//                   background:
//                     theme === "dark"
//                       ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
//                       : "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
//                 }}
//               />
//               <Skeleton
//                 variant="rounded"
//                 width={150}
//                 height={56}
//                 className="rounded-xl"
//                 sx={{
//                   background:
//                     theme === "dark"
//                       ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
//                       : "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
//                 }}
//               />
//             </div>
//             <div className="flex gap-8 justify-center mt-10">
//               <Skeleton
//                 variant="rounded"
//                 width={331}
//                 height={566}
//                 className="rounded-xl"
//                 sx={{
//                   background:
//                     theme === "dark"
//                       ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
//                       : "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
//                 }}
//               />
//               <Skeleton
//                 variant="rounded"
//                 width={331}
//                 height={566}
//                 className="rounded-xl"
//                 sx={{
//                   background:
//                     theme === "dark"
//                       ? "linear-gradient(270.3deg, #2C2D31 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
//                       : "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
//                 }}
//               />
//             </div>
//             <div className="md:hidden flex flex-col">
//               <Skeleton
//                 variant="rounded"
//                 width={300}
//                 height={200}
//                 className="rounded-xl"
//                 sx={{
//                   background:
//                     theme === "dark"
//                       ? "linear-gradient(270.3deg, #384DA2FF 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
//                       : "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
//                 }}
//               />
//               <Skeleton
//                 variant="rounded"
//                 width={300}
//                 height={100}
//                 className="rounded-xl"
//                 sx={{
//                   background:
//                     theme === "dark"
//                       ? "linear-gradient(270.3deg, #466BFFFF 0.07%, rgba(44, 45, 49, 0.1) 118.55%)"
//                       : "linear-gradient(270.3deg, #1A43E8FF 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
//                 }}
//               />
//             </div>
//             <div className="hidden sm:flex justify-center items-center place-items-end h-full mt-5 sm:mt-12 mb-5 gap-5 text-sm font-light">
//               <Link
//                 href={"/terms-and-conditions"}
//                 className="hover:text-secondary duration-300"
//               >
//                 Terms & Conditions
//               </Link>
//               <div className="h-[6px] w-[6px] rounded-full bg-[#727272] dark:bg-[#bcbcbc]"></div>
//               <Link
//                 href={"/privacy-and-policy"}
//                 className="hover:text-secondary duration-300"
//               >
//                 Privacy Policy
//               </Link>
//             </div>
//           </div>
//         ) : error ? (
//           <p>{error}</p> // Show error if any
//         ) : videoData ? (
//           <>
//             <div className="h-[12px] md:[32px]"></div>
//             <EditVideoPlayer videoData={videoData} />
//           </>
//         ) : (
//           <p>No video data found. </p> // Fallback if no data is found
//         )}
//       </div>
//     </>
//   );
// }

// export default function PageWrapper() {
//   return (
//     <Suspense fallback={<div>Loading...</div>}>
//       <EditVideo />
//     </Suspense>
//   );
// }
