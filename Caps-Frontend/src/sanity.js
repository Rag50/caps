// sanity.js
import sanityClient from "@sanity/client";

const client = sanityClient({
  projectId: "ucn1evct", // replace with your Sanity project ID
  dataset: "production", // replace with your dataset name
  apiVersion: "2022-03-07", // use a specific date for API versioning
  useCdn: true, // `true` if you want to use the CDN for faster response times
});

export default client;
