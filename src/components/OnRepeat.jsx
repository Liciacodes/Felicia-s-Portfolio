import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowSquareOut } from "phosphor-react";
import { onRepeat } from "../data";
import { loadYouTubeApi, youTubeWatchUrl } from "../lib/youtube";
import SectionTitle from "./SectionTitle";

const TURN_MS = 1800; // one turn of the record, about 33 rpm
const RAMP_MS = 700; // time to reach full speed, or to coast to a stop
const NEEDLE_MS = 350; // the record starts once the needle has nearly landed
const START_WAIT_MS = 4000; // how long to wait for the song before asking for a tap on the video

// The states YouTube's player reports (YT.PlayerState).
const ENDED = 0;
const PLAYING = 1;
const PAUSED = 2;
const BUFFERING = 3;

// A record that plays the song through YouTube's embedded player. The record
// follows the player, not the button: it only turns while the song is really
// playing, including when it is paused or started from the video itself.
function OnRepeat() {
  const videoId = onRepeat.youtubeId;

  // "idle": needle up. "starting": needle down, waiting for the song.
  // "playing": the song is playing.
  const [phase, setPhase] = useState("idle");
  // The player is only added to the page after the first "Drop the needle".
  const [playerShown, setPlayerShown] = useState(false);
  const [notice, setNotice] = useState(null);
  const needleDown = phase !== "idle";
  const spinning = phase === "playing";

  const reduceMotion = useReducedMotion();
  const disc = useRef(null);
  const spin = useRef(null);
  const speed = useRef(0);
  const frame = useRef(0);
  const timer = useRef(0);
  const needleDroppedAt = useRef(0);

  const player = useRef(null);
  const playerReady = useRef(false);
  const playerMount = useRef(null);
  const playerBox = useRef(null);
  const wantsToPlay = useRef(false);
  const startTimer = useRef(0);

  useEffect(() => {
    if (reduceMotion || !disc.current?.animate) return;

    spin.current = disc.current.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      { duration: TURN_MS, iterations: Infinity }
    );
    spin.current.pause();

    return () => {
      cancelAnimationFrame(frame.current);
      clearTimeout(timer.current);
      spin.current?.cancel();
      spin.current = null;
      speed.current = 0;
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (needleDown) needleDroppedAt.current = performance.now();
  }, [needleDown]);

  // The record eases up to speed and coasts down, like a real turntable.
  useEffect(() => {
    const animation = spin.current;
    if (!animation) return;

    cancelAnimationFrame(frame.current);
    clearTimeout(timer.current);

    const rampTo = (target) => {
      const from = speed.current;
      const start = performance.now();
      if (target > 0) animation.play();

      const step = (now) => {
        const progress = Math.min((now - start) / RAMP_MS, 1);
        const eased = 1 - (1 - progress) ** 3;
        speed.current = from + (target - from) * eased;
        animation.playbackRate = speed.current;
        if (progress < 1) {
          frame.current = requestAnimationFrame(step);
        } else if (target === 0) {
          animation.pause();
        }
      };
      frame.current = requestAnimationFrame(step);
    };

    if (spinning) {
      // If the needle has only just dropped, give it time to land first.
      const sinceDrop = performance.now() - needleDroppedAt.current;
      timer.current = setTimeout(
        () => rampTo(1),
        Math.max(0, NEEDLE_MS - sinceDrop)
      );
    } else if (speed.current > 0) {
      rampTo(0);
    }
  }, [spinning]);

  // Some browsers, mostly on phones, won't start sound unless the person
  // presses play on the video itself. If the song hasn't started after a
  // moment, lift the needle and say so.
  const waitForStart = useCallback(() => {
    clearTimeout(startTimer.current);
    startTimer.current = setTimeout(() => {
      const state = player.current?.getPlayerState?.();
      if (state === PLAYING || state === BUFFERING) return;
      wantsToPlay.current = false;
      setPhase((current) => (current === "starting" ? "idle" : current));
      setNotice("tap");
    }, START_WAIT_MS);
  }, []);

  useEffect(() => {
    if (!playerShown) return;

    let cancelled = false;
    // YouTube swaps this element for its player, so it is made by hand
    // instead of by React.
    const target = document.createElement("div");
    playerMount.current.appendChild(target);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        player.current = new YT.Player(target, {
          host: "https://www.youtube-nocookie.com",
          videoId,
          width: "100%",
          height: "100%",
          playerVars: {
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              playerReady.current = true;
              if (wantsToPlay.current) {
                player.current.playVideo();
                waitForStart();
              }
            },
            onStateChange: ({ data }) => {
              if (data === PLAYING) {
                clearTimeout(startTimer.current);
                wantsToPlay.current = false;
                setNotice(null);
                setPhase("playing");
              } else if (data === PAUSED || data === ENDED) {
                clearTimeout(startTimer.current);
                setPhase("idle");
              }
            },
            onError: () => {
              clearTimeout(startTimer.current);
              wantsToPlay.current = false;
              setPhase("idle");
              setNotice("failed");
            },
          },
        });
      })
      .catch(() => {
        if (cancelled) return;
        wantsToPlay.current = false;
        setPhase("idle");
        setNotice("failed");
        // Take the empty player away so the next click can try again.
        setPlayerShown(false);
      });

    return () => {
      cancelled = true;
      clearTimeout(startTimer.current);
      playerReady.current = false;
      player.current?.destroy();
      player.current = null;
      target.remove();
    };
  }, [playerShown, videoId, waitForStart]);

  // On a phone the player can open below the edge of the screen. Bring it
  // into view, only as far as needed, when it first opens and again when
  // the person is asked to press play on it.
  const needsTap = notice === "tap";
  useEffect(() => {
    if (!playerShown) return;
    playerBox.current?.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [playerShown, needsTap, reduceMotion]);

  const toggleNeedle = () => {
    // A song without a video just spins the record.
    if (!videoId) {
      setPhase((current) => (current === "idle" ? "playing" : "idle"));
      return;
    }

    if (needleDown) {
      clearTimeout(startTimer.current);
      wantsToPlay.current = false;
      setPhase("idle");
      if (playerReady.current) player.current.pauseVideo();
      return;
    }

    setNotice(null);
    wantsToPlay.current = true;
    setPhase("starting");
    if (playerReady.current) {
      player.current.playVideo();
      waitForStart();
    } else {
      setPlayerShown(true);
    }
  };

  return (
    <section
      id="on-repeat"
      className="w-full px-4 sm:px-6 lg:px-10 mt-20 md:mt-[148px] scroll-mt-24"
    >
      <div className="w-full max-w-[1200px] mx-auto">
        <SectionTitle title={"On repeat"} />

        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16 rounded-3xl bg-ink text-white p-6 pt-10 sm:p-10 lg:p-14">
          {/* The tone arm is sized in shares of the record's width (cqw), so the
              needle still lands on the record when the record shrinks to fit
              a narrow screen. */}
          <div
            aria-hidden="true"
            className="relative shrink-0 [container-type:inline-size] aspect-square w-[min(230px,calc(100%-3.5rem))] sm:w-[280px] lg:w-[320px] mr-14 lg:mr-16"
          >
            <div
              ref={disc}
              className="absolute inset-0 rounded-full shadow-[0_18px_40px_-12px_rgba(0,0,0,0.65)]"
            >
              <div className="record-grooves absolute inset-0 rounded-full" />
              {/* The label text sits above the centre hole and shows the record turning. */}
              <div className="absolute left-1/2 top-1/2 w-[36%] h-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent flex items-start justify-center pt-[5%] overflow-hidden">
                <span className="font-mono text-[9px] lg:text-[10px] font-semibold text-ink text-center leading-tight px-3 line-clamp-1">
                  {onRepeat.title}
                </span>
              </div>
              <div className="absolute left-1/2 top-1/2 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
            </div>

            <div
              className={`tone-arm absolute right-[-12cqw] top-[-6.7cqw] w-[13.3cqw] h-[66.7cqw] ${
                needleDown ? "is-playing" : ""
              }`}
            >
              <div className="absolute left-[4cqw] top-[4cqw] w-[5.3cqw] h-[5.3cqw] rounded-full bg-sand" />
              <div className="absolute left-[6cqw] top-[7.3cqw] w-[1.3cqw] h-[50cqw] rounded-sm bg-sand" />
              <div className="absolute left-[4cqw] top-[56cqw] w-[5.3cqw] h-[8.7cqw] rounded bg-accent" />
            </div>
          </div>

          <div className="min-w-0 lg:flex-1">
            <p className="font-mono text-[13px] md:text-[14px] text-sand">
              my song at the moment
            </p>
            <h3 className="text-[40px] md:text-[64px] font-extrabold leading-none tracking-[-0.03em] mt-3 [overflow-wrap:anywhere]">
              {onRepeat.title}
            </h3>
            <p className="text-[20px] md:text-[24px] mt-4">{onRepeat.artist}</p>
            <p className="text-[16px] md:text-[17px] text-sand mt-1">
              {onRepeat.genre}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8">
              <button
                type="button"
                onClick={toggleNeedle}
                aria-pressed={needleDown}
                className="press inline-flex items-center min-h-[48px] rounded-full bg-accent text-ink px-6 text-[16px] font-semibold"
              >
                {needleDown ? "Lift the needle" : "Drop the needle"}
              </button>

              {videoId && (
                <a
                  href={youTubeWatchUrl(videoId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-medium text-white underline-offset-4 hover:underline"
                >
                  Listen on YouTube
                  <ArrowSquareOut size={16} weight="bold" />
                </a>
              )}
            </div>

            <p
              aria-live="polite"
              className={
                notice ? "text-[15px] text-sand mt-3 max-w-[360px]" : "sr-only"
              }
            >
              {notice === "tap" && "Press play on the video to start the song."}
              {notice === "failed" &&
                "The player couldn't play the song here. You can listen on YouTube instead."}
            </p>

            {/* YouTube's player has to stay visible, so it sits here, small,
                once the needle has been dropped for the first time. */}
            {playerShown && (
              <div
                ref={playerBox}
                className="relative w-full max-w-[360px] h-[203px] mt-6 rounded-xl overflow-hidden bg-black/40 scroll-mt-24 scroll-mb-6"
              >
                <p className="absolute inset-0 flex items-center justify-center font-mono text-[13px] text-sand">
                  Loading the player…
                </p>
                <div
                  ref={playerMount}
                  className="absolute inset-0 [&>iframe]:block [&>iframe]:w-full [&>iframe]:h-full"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OnRepeat;
