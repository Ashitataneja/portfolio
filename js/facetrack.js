// Face tracking for the photo booth: MediaPipe's BlazeFace (Apache 2.0) finds the face in each video
// frame, so filters sit on the visitor's face, follow it and tilt with it. Loaded only when the camera
// is on. If it cannot load, filters fall back to the oval guide in the middle of the frame.
const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
let ready = null;

export function loadTracker() {
  ready ||= (async () => {
    const { FilesetResolver, FaceDetector } = await import(`${CDN}/vision_bundle.mjs`);
    const files = await FilesetResolver.forVisionTasks(`${CDN}/wasm`);
    return FaceDetector.createFromOptions(files, {
      baseOptions: { modelAssetPath: new URL('../assets/models/blaze_face_short_range.tflite', import.meta.url).href, delegate: 'CPU' },
      runningMode: 'VIDEO', minDetectionConfidence: 0.5,
    });
  })().catch(err => { console.warn('Face tracking unavailable:', err); return null; });
  return ready;
}

/** Returns the face in mirrored, video-normalised coordinates: eye mid-point, nose, width and tilt. */
export function readFace(det, video, prev) {
  let res;
  try { res = det.detectForVideo(video, performance.now()); } catch { return prev; }
  const d = res?.detections?.[0];
  if (!d) return prev && prev.miss < 8 ? { ...prev, miss: prev.miss + 1 } : null;
  const vw = video.videoWidth, vh = video.videoHeight, k = d.keypoints;
  const P = i => ({ x: 1 - k[i].x, y: k[i].y });          // mirror, like the preview
  const r = P(0), l = P(1), n = P(2);
  const next = {
    ex: (r.x + l.x) / 2, ey: (r.y + l.y) / 2, nx: n.x, ny: n.y,
    fw: d.boundingBox.width / vw, rot: Math.atan2((l.y - r.y) * vh, (l.x - r.x) * vw), miss: 0,
  };
  if (Math.abs(next.rot) > Math.PI / 2) next.rot += next.rot > 0 ? -Math.PI : Math.PI;
  if (!prev) return next;
  const m = (a, b) => a + (b - a) * 0.55;                  // light smoothing, no lag
  return { ex: m(prev.ex, next.ex), ey: m(prev.ey, next.ey), nx: m(prev.nx, next.nx), ny: m(prev.ny, next.ny), fw: m(prev.fw, next.fw), rot: m(prev.rot, next.rot), miss: 0 };
}
