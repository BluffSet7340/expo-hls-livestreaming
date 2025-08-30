# RTMP to HLS Streaming Pipeline with Expo App and Ngrok

This project demonstrates how to set up a local RTMP server, transcode the stream to HLS using FFmpeg, serve the HLS files over HTTP, and expose the stream to the internet using Ngrok. The stream can then be played in a client app (e.g., an Expo React Native app) on your phone.

## Overview

- **NodeMediaServer** is used to create an RTMP server that receives the live stream from OBS Studio.
- **FFmpeg** transcodes the RTMP stream to HLS format (m3u8 file + .ts segments).
- **Express.js** serves the HLS files over HTTP.
- **Ngrok** exposes your localhost on which the HTTP server is hosted on to the internet for remote access.
- **Expo app** (on your phone) plays the HLS stream via the public Ngrok URL.

## How it works

1. **Start the RTMP server**
   - Run `server.js` to start a NodeMediaServer RTMP server on port 1935.
   - Configure OBS (or another RTMP client) to stream to `rtmp://<your-local-ip>/live/<stream_key>`.

2. **Transcode RTMP to HLS**
   - Download the FFmpeg executable and place it in the root of the server folder 
   - Use FFmpeg to convert the RTMP stream to HLS:
     ```sh
     ffmpeg -i rtmp://<your-local-ip>/live/<stream_key> -c:v libx264 -c:a aac -f hls -hls_time 4 -hls_list_size 10 -hls_flags delete_segments ./segments/stream.m3u8
     ```
   - Replace `<your-local-ip>` with your laptop's IP address.
   - This command creates `stream.m3u8` and `.ts` segment files in the `segments/` folder.

3. **Serve HLS over HTTP**
   - Run `http-server.js` to start an Express server on port 8000.
   - The server serves the `segments/` folder at `http://localhost:8000/hls/stream.m3u8`.

4. **Expose HTTP server with Ngrok**
   - Start Ngrok to tunnel port 8000:
     ```sh
     ngrok http 8000
     ```
   - Ngrok provides a public URL (e.g., `https://xxxx.ngrok.io/hls/stream.m3u8`).

5. **Play the stream in your Expo app**
   - Use the Ngrok URL in your Expo app to play the HLS stream on your phone.

## Notes

- **Latency:** There will be some latency between the RTMP input and the HLS stream on your mobile app due to segmenting and transcoding.
- **OBS Setup:** Set the stream URL in OBS to `rtmp://<your-local-ip>/live` and the stream key to `mystream`.
- **FFmpeg:** Make sure `ffmpeg.exe` is in the project directory or available in your PATH.
- **Ngrok:** Download from https://ngrok.com/ and sign up for a free account if needed.