// sanity.js
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "ucn1evct",
  dataset: "production", 
  apiVersion: "2022-03-07", 
  useCdn: true,
});

export default client;
