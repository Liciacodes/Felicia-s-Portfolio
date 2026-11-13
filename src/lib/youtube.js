const API_URL = "https://www.youtube.com/iframe_api";
const LOAD_TIMEOUT_MS = 10000;

let apiPromise = null;

// Loads YouTube's IFrame Player API the first time it is asked for, and
// never before. Nothing from YouTube is requested until then.
export function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = API_URL;
    script.async = true;

    // A failed load is forgotten, so a later attempt can try again.
    const fail = () => {
      clearTimeout(timeout);
      script.remove();
      apiPromise = null;
      reject(new Error("The YouTube player could not be loaded"));
    };
    const timeout = setTimeout(fail, LOAD_TIMEOUT_MS);
    script.onerror = fail;

    // YouTube calls this global once its player code is ready.
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeout);
      previous?.();
      resolve(window.YT);
    };

    document.head.appendChild(script);
  });

  return apiPromise;
}

export const youTubeWatchUrl = (videoId) =>
  `https://www.youtube.com/watch?v=${videoId}`;
