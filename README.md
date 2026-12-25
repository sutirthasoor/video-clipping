<h1>
<p align="center">
  <img src="./static/icon-accent-favicon-96.png" alt="Logo" width="128">
  <br>ClipIt
</h1>
  <p align="center">
    Free, open-source and non-linear video editor designed to run entirely in your web browser.
  </p>
</p>

## About

ClipIt is a free, open-source and non-linear video editor designed to run entirely in your web browser. With no installation or downloads required, it's the perfect tool for quick video edits.

## Features

- **Web-Based Convenience**: Accessible from any modern browser. No installation required.
- **Intuitive Interface**: Designed with simplicity in mind.
- **Non-Linear Editing**: Drag-and-drop timeline editing for easy trimming, cutting, and overlapping clips.
- **Customizable Export**: Export and download your final masterpiece as MP4, GIF, PNG or MP3 with selectable resolution, compression and filename settings.
- **Easy Preview**: Directly preview your video.
- **Local-only**: All processing happens locally in your browser; your files never leave your device.
- **Local Backup**: Current state is regularly saved locally to be able to reload the page and continue where you left off.

### Planned features

- **Effects & Filters**: Add more functionality to workbench such as rotation, changing aspect ratio, etc.
- **Manage Different Projects**: Add a start window to manage different projects
- **Responsive Layout**: Add styling for mobile devices

## Getting started

1. Run `npm ci` and then `npm start`, and open http://localhost:5173/ in your browser.
2. Upload your video, audio or image files.
3. Edit and customize your video.
4. Export and download your final masterpiece with a few clicks!

## Technologies Used

- [Svelte 4 + SvelteKit](https://svelte.dev/): For creating most of the website.
- [Tailwind CSS](https://tailwindcss.com/): For styling the application.
- [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm): Used for video processing and exporting the final video.

## License

MIT. See [LICENSE](./LICENSE) for the copyright notices.
