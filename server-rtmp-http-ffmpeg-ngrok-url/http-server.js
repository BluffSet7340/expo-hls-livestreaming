import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 8000;

// Resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve your HLS folder (contains playlist.m3u8 and segments/)
app.use("/hls", express.static(path.join(__dirname, "segments")));

app.listen(PORT, () => {
  // finally works with the sexy ngrok
  console.log(`Access your HLS stream at http://localhost:${PORT}/hls/stream.m3u8`);
});
