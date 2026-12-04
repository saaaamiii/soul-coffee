# SOUL Coffee opening photo booth

Static mobile photo booth. Serve `dist` over HTTPS (localhost also works).

- Earlier cobalt sticker-style page retained; three promotional pill labels removed.
- "Take a photo" opens an Instagram Story–style full-screen camera on every device (requests browser fullscreen where supported; iOS Safari shows it as an in-page overlay). Shutter is centered with gallery on the left and camera flip on the right; on desktop the 9:16 view is centered.
- While recording, a ring around the shutter fills over the 15-second limit.
- Tap shutter for JPEG; hold 280ms to record video, release to stop, maximum 15 seconds. Accessible start/stop alternative included.
- Video is silent. MP4 recording is preferred; browsers without MP4 support return WebM with a visible compatibility notice.
- Camera and selected photos stay in the browser. No server photo storage or Instagram credentials.
- "Share to Instagram Story" is always shown. It opens the native share sheet where supported (guest picks Instagram → Stories); otherwise it downloads the file and shows instructions. Websites cannot post to Stories directly: Instagram only allows that from native apps. Guests confirm posting in Instagram themselves.
- Runway task: d5cbe8c8-1cee-4dd1-b3bd-b8fd57b0679f. The noisy first four seconds were excluded. Seconds 4–9 are followed by their reverse for a smooth, continuous loop. 720x1280 H.264, 24fps, GPU transparency keying.

## Checks

`node --test tests/shutter.test.mjs`
`node --check dist/app.js`

Phone hardware and Instagram share-target availability require a final real-device check before the event. Hosting starts private; guest access must be enabled before sharing a QR code.
