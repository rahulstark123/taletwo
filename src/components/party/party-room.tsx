"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { IAgoraRTCClient, ILocalAudioTrack, ILocalVideoTrack } from "agora-rtc-sdk-ng";
import { Maximize2, Mic, MicOff, Minimize2, PhoneCall, PhoneOff, Video, VideoOff, X } from "lucide-react";
import { apiCall } from "@/components/onboarding/api-client";
import { PartyChat } from "@/components/party/party-chat";
import { connectPartySignal, type PartySignal, type PartySignalHandle } from "@/components/party/party-signal";
import { startRingtone, unlockRingtone } from "@/lib/ringtone";
import { resolveVideoSource, type VideoSource } from "@/lib/video-source";
import { cn } from "@/lib/utils";

interface JoinResult {
  appId: string;
  channel: string;
  uid: number;
  token: string;
  startedAt: string;
}

interface Playback {
  state: "playing" | "paused";
  position: number;
  at: string;
}

/** What the server tells this partner on each check. */
interface PartyStatus {
  incoming: { callerName: string } | null;
  activeCall: { startedAt: string; partnerJoined: boolean } | null;
  video: { url: string; sharedByName: string | null; playback: Playback | null } | null;
  minutes: { used: number; limit: number };
}

interface CallSession {
  client: IAgoraRTCClient;
  mic: ILocalAudioTrack;
  cam: ILocalVideoTrack;
}

/** The room checks the server every 10 seconds. The call timer counts on this screen without asking the server. */
const STATUS_POLL_MS = 10_000;

/** Elapsed call time as m:ss, or h:mm:ss after an hour. */
function formatElapsed(startedAt: string, now: number): string {
  const total = Math.max(0, Math.floor((now - new Date(startedAt).getTime()) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

/** A readable reason for a failed call, shown so problems can be reported precisely. */
function callFailureMessage(err: unknown): string {
  const name = err instanceof Error ? err.name : "";
  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return "Allow the camera and microphone for this site in your browser, then try again.";
  }
  if (name === "NotFoundError" || name === "OverconstrainedError") {
    return "No camera or microphone was found. Connect one and try again.";
  }
  return `We could not start the call${name ? ` (${name})` : ""}. Please try again.`;
}

/**
 * Party Room. Left: a big screen. The video link is shared with your partner, so both of you see the same
 * video, and for direct video files play and pause follow each other. Right: a voice and video call with
 * your partner, with ringing and a call timer on both screens.
 */
/** The first letter of a name, for a camera that is off. */
function initialOf(name: string): string {
  return name.trim().charAt(0).toUpperCase() || "?";
}

/** A camera box that shows the person's initial while their camera is off, like Google Meet. */
function InitialAvatar({ name }: { name: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-tale-950">
      <span className="flex size-16 items-center justify-center rounded-full bg-ld-primary font-display text-2xl text-ld-on-primary">{initialOf(name)}</span>
    </div>
  );
}

export function PartyRoom({ selfName, partnerName, callsReady }: { selfName: string; partnerName: string; callsReady: boolean }) {
  const [link, setLink] = useState("");
  const [video, setVideo] = useState<VideoSource | null>(null);
  const [sharedBy, setSharedBy] = useState<string | null>(null);
  const [linkError, setLinkError] = useState<string | null>(null);

  const [inCall, setInCall] = useState(false);
  const [partnerJoined, setPartnerJoined] = useState(false);
  const [joining, setJoining] = useState(false);
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [callError, setCallError] = useState<string | null>(null);
  const [incoming, setIncoming] = useState<{ callerName: string } | null>(null);
  const [activeCallStart, setActiveCallStart] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  // Full screen: only the shared video and the call tiles are shown.
  const [immersive, setImmersive] = useState(false);
  // Party Room minutes this week, from the server.
  const [minutes, setMinutes] = useState<{ used: number; limit: number } | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const sessionRef = useRef<CallSession | null>(null);
  const inCallRef = useRef(false);
  const localRef = useRef<HTMLDivElement>(null);
  const remoteRef = useRef<HTMLDivElement>(null);
  const fileVideoRef = useRef<HTMLVideoElement>(null);
  // The video URL the server last told us about, so a change from the partner is applied once.
  const syncedUrlRef = useRef<string | null>(null);
  // Play or pause we are applying from the partner. Those events must not be sent back.
  const applyingRef = useRef(false);
  const lastPlaybackRef = useRef<string | null>(null);
  // The browser blocked the partner's play. Show a tap to start it.
  const [needsTap, setNeedsTap] = useState(false);
  // One live connection for this room, shared by chat and playback.
  const signalRef = useRef<PartySignalHandle | null>(null);
  const listenersRef = useRef(new Set<(signal: PartySignal) => void>());

  // One live connection for the room: chat signals, and play, pause and seek.
  useEffect(() => {
    let closed = false;
    let handle: PartySignalHandle | null = null;
    connectPartySignal((signal) => listenersRef.current.forEach((listener) => listener(signal)))
      .then((h) => {
        if (closed) {
          h?.close();
          return;
        }
        handle = h;
        signalRef.current = h;
      })
      .catch((err) => console.error("[party] live signals unavailable", err));
    return () => {
      closed = true;
      signalRef.current = null;
      handle?.close();
    };
  }, []);

  const subscribe = useCallback((listener: (signal: PartySignal) => void) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const send = useCallback((signal: PartySignal) => signalRef.current?.send(signal), []);

  // A play, pause or seek from the partner arrives at once.
  useEffect(() => {
    return subscribe((signal) => {
      if (signal.type === "playback") applyPlayback(signal);
    });
    // applyPlayback only uses refs and state setters, so it is stable.
  }, [subscribe]);

  // Sound needs one click or tap on the page first. Unlock it on the first interaction.
  useEffect(() => {
    const unlock = () => unlockRingtone();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  // Incoming call: ring until it is answered or dismissed, and show it in the tab title.
  useEffect(() => {
    if (!incoming || inCall) return;
    const stop = startRingtone("incoming");
    const previousTitle = document.title;
    document.title = `Calling you · ${incoming.callerName}`;
    return () => {
      stop();
      document.title = previousTitle;
    };
  }, [incoming, inCall]);

  // Waiting for the partner to answer: a softer ring on this side.
  useEffect(() => {
    if (!inCall || partnerJoined) return;
    return startRingtone("outgoing");
  }, [inCall, partnerJoined]);

  useEffect(() => {
    inCallRef.current = inCall;
  }, [inCall]);

  // Tick once a second while a call is running, to update the timer.
  const callRunning = inCall || activeCallStart !== null;
  useEffect(() => {
    if (!callRunning) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [callRunning]);

  // Check the server every few seconds: calls, the shared video and its play or pause state.
  useEffect(() => {
    if (!callsReady) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const check = async () => {
      // Schedule the next check first, so one slow response never stacks requests.
      timer = setTimeout(check, document.hidden ? 60_000 : STATUS_POLL_MS);
      const res = await apiCall<PartyStatus>("/api/party/status");
      if (cancelled || !res.ok) return;
      setIncoming(inCallRef.current ? null : res.data.incoming);
      setActiveCallStart(res.data.activeCall?.startedAt ?? null);
      setMinutes(res.data.minutes);
      if (res.data.activeCall) setPartnerJoined(res.data.activeCall.partnerJoined);
      // The partner ended the call: leave our side too.
      if (inCallRef.current && !res.data.activeCall) await hangUp(false);

      const url = res.data.video?.url ?? null;
      if (url !== syncedUrlRef.current) {
        syncedUrlRef.current = url;
        lastPlaybackRef.current = null;
        setVideo(url ? resolveVideoSource(url) : null);
        setSharedBy(res.data.video?.sharedByName ?? null);
      }
      const playback = res.data.video?.playback;
      if (playback && playback.at !== lastPlaybackRef.current && fileVideoRef.current) {
        lastPlaybackRef.current = playback.at;
        applyPlayback(playback);
      }
    };
    void check();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [callsReady]);

  // Leave the call quietly if the page closes.
  useEffect(() => {
    return () => {
      const session = sessionRef.current;
      if (!session) return;
      session.mic.close();
      session.cam.close();
      void session.client.leave();
      sessionRef.current = null;
    };
  }, []);

  /** Moves this player to where the partner's player is, and plays or pauses to match. */
  function applyPlayback(p: Playback) {
    const el = fileVideoRef.current;
    if (!el) return;
    const elapsed = p.state === "playing" ? Math.max(0, (Date.now() - Date.parse(p.at)) / 1000) : 0;
    const target = p.position + elapsed;
    applyingRef.current = true;
    if (Math.abs(el.currentTime - target) > 1) el.currentTime = target;
    if (p.state === "playing") {
      if (el.paused) void el.play().then(() => setNeedsTap(false)).catch(() => setNeedsTap(true));
    } else if (!el.paused) {
      el.pause();
    }
    setTimeout(() => {
      applyingRef.current = false;
    }, 700);
  }

  /** Sends this player's play, pause or seek to the partner. */
  function sendPlayback(state: "playing" | "paused") {
    const el = fileVideoRef.current;
    if (!el || applyingRef.current) return;
    send({ type: "playback", state, position: el.currentTime, at: new Date().toISOString() });
    void apiCall("/api/party/playback", { method: "PUT", body: { state, position: el.currentTime } });
  }

  // If the browser leaves full screen (Escape key), leave the room's full-screen layout too.
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setImmersive(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  async function toggleImmersive() {
    if (immersive) {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
      setImmersive(false);
      return;
    }
    setImmersive(true);
    // Browser full screen where supported. Elsewhere (such as iPhone), the room still fills the screen.
    if (rootRef.current?.requestFullscreen) await rootRef.current.requestFullscreen().catch(() => undefined);
  }

  async function shareVideo(url: string | null) {
    syncedUrlRef.current = url;
    lastPlaybackRef.current = null;
    await apiCall("/api/party/video", { method: "PUT", body: { url } });
  }

  async function pasteVideo() {
    const source = resolveVideoSource(link);
    if (!source) {
      setLinkError("That does not look like a web link. Paste the full address of the video.");
      return;
    }
    const pasted = link.trim();
    setLinkError(null);
    setVideo(source);
    setSharedBy("You");
    setLink("");
    await shareVideo(pasted);
  }

  async function stopVideo() {
    setVideo(null);
    setSharedBy(null);
    await shareVideo(null);
  }

  async function startCall(ring: boolean) {
    if (joining || inCall) return;
    setJoining(true);
    setCallError(null);
    setIncoming(null);
    try {
      const res = await apiCall<JoinResult>("/api/party/join", { method: "POST", body: { ring } });
      if (!res.ok) {
        setCallError(res.error.message);
        return;
      }
      const { default: AgoraRTC } = await import("agora-rtc-sdk-ng");
      const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

      /** The partner's camera box. Its initial shows while their camera is off. */
      const remoteTile = (uid: string | number): { player: HTMLDivElement; avatar: HTMLDivElement } | null => {
        if (!remoteRef.current) return null;
        let tile = document.getElementById(`party-remote-${uid}`);
        if (!tile) {
          tile = document.createElement("div");
          tile.id = `party-remote-${uid}`;
          tile.className = "relative aspect-square w-full overflow-hidden rounded-2xl bg-tale-950";
          const player = document.createElement("div");
          player.className = "absolute inset-0";
          const avatar = document.createElement("div");
          avatar.className = "absolute inset-0 flex items-center justify-center bg-tale-950";
          const badge = document.createElement("span");
          badge.className = "flex size-16 items-center justify-center rounded-full bg-ld-primary font-display text-2xl text-ld-on-primary";
          badge.textContent = initialOf(partnerName);
          avatar.appendChild(badge);
          tile.append(player, avatar);
          remoteRef.current.appendChild(tile);
        }
        return {
          player: tile.firstElementChild as HTMLDivElement,
          avatar: tile.lastElementChild as HTMLDivElement,
        };
      };

      client.on("user-published", async (user, mediaType) => {
        await client.subscribe(user, mediaType);
        if (mediaType === "video") {
          const tile = remoteTile(user.uid);
          if (tile) {
            tile.avatar.style.display = "none";
            user.videoTrack?.play(tile.player);
          }
        }
        if (mediaType === "audio") user.audioTrack?.play();
        setPartnerJoined(true);
      });
      client.on("user-unpublished", (user, mediaType) => {
        // Camera off: keep the box and show the initial instead.
        if (mediaType === "video") {
          const tile = remoteTile(user.uid);
          if (tile) tile.avatar.style.display = "flex";
        }
      });
      // A camera switched off without unpublishing also shows the initial.
      client.on("user-info-updated", (uid, msg) => {
        if (msg !== "mute-video" && msg !== "unmute-video") return;
        const tile = remoteTile(uid);
        if (tile) tile.avatar.style.display = msg === "mute-video" ? "flex" : "none";
      });
      client.on("user-left", (user) => document.getElementById(`party-remote-${user.uid}`)?.remove());

      await client.join(res.data.appId, res.data.channel, res.data.token, res.data.uid);
      const [mic, cam] = await AgoraRTC.createMicrophoneAndCameraTracks();
      await client.publish([mic, cam]);
      if (localRef.current) cam.play(localRef.current);
      sessionRef.current = { client, mic, cam };
      setMuted(false);
      setCameraOff(false);
      setPartnerJoined(!ring);
      setActiveCallStart(res.data.startedAt);
      setInCall(true);
    } catch (err) {
      console.error("[party] could not start the call", err);
      setCallError(callFailureMessage(err));
      await apiCall("/api/party/end", { method: "POST" });
    } finally {
      setJoining(false);
    }
  }

  /** Leaves the call on this screen. `endForBoth` also ends the call for the partner. */
  async function hangUp(endForBoth = true) {
    const session = sessionRef.current;
    sessionRef.current = null;
    if (session) {
      session.mic.close();
      session.cam.close();
      await session.client.leave();
    }
    if (remoteRef.current) remoteRef.current.innerHTML = "";
    setInCall(false);
    setActiveCallStart(null);
    if (endForBoth) await apiCall("/api/party/end", { method: "POST" });
  }

  async function toggleMute() {
    const session = sessionRef.current;
    if (!session) return;
    await session.mic.setEnabled(muted);
    setMuted(!muted);
  }

  async function toggleCamera() {
    const session = sessionRef.current;
    if (!session) return;
    await session.cam.setEnabled(cameraOff);
    setCameraOff(!cameraOff);
  }

  const timer = activeCallStart ? formatElapsed(activeCallStart, now) : null;
  const callInProgressByPartner = !inCall && activeCallStart !== null;
  const ringingPartner = inCall && !partnerJoined;

  return (
    <div
      ref={rootRef}
      className={cn(
        "grid gap-6 lg:grid-cols-[minmax(0,1fr)_480px]",
        immersive && "fixed inset-0 z-[80] h-dvh w-full gap-3 overflow-auto bg-tale-950 p-3 lg:grid-cols-[minmax(0,1fr)_300px]"
      )}
    >
      {/* Left: the big screen */}
      <section aria-label="Watch together" className={cn("space-y-4", immersive && "flex min-h-0 flex-col space-y-3")}>
        <div className={cn("flex justify-end", immersive && "order-first")}>
          <button
            type="button"
            onClick={toggleImmersive}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full px-4 text-ld-label-sm transition-colors",
              immersive ? "bg-white/15 text-white hover:bg-white/25" : "bg-ld-surface-container text-ld-on-surface hover:bg-ld-surface-container-high"
            )}
          >
            {immersive ? <Minimize2 className="size-4" aria-hidden="true" /> : <Maximize2 className="size-4" aria-hidden="true" />}
            {immersive ? "Exit full screen" : "Full screen"}
          </button>
        </div>
        <div className={cn("space-y-2", immersive && "hidden")}>
          <label htmlFor="party-link" className="text-ld-label-md text-ld-on-surface">Paste a video link to watch together</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="party-link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && pasteVideo()}
              placeholder="YouTube, Vimeo, Google Drive or a video file link"
              className="h-11 flex-1 rounded-xl border border-ld-outline-variant bg-ld-surface-container-lowest px-4 text-ld-body-md text-ld-on-surface placeholder:text-ld-outline focus:border-ld-primary focus:outline-none"
            />
            <button type="button" onClick={pasteVideo} className="h-11 rounded-full bg-ld-primary px-6 text-ld-label-md text-ld-on-primary">
              Play
            </button>
          </div>
          {linkError && <p role="alert" className="text-ld-caption text-ld-error">{linkError}</p>}
        </div>

        <div className={cn("relative w-full overflow-hidden rounded-3xl bg-tale-950", immersive ? "min-h-0 flex-1" : "h-[58vh] min-h-[280px] w-full")}>
          {video ? (
            <>
              {video.kind === "embed" && (
                <iframe
                  src={video.src}
                  title={`${video.provider} video`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              )}
              {video.kind === "file" && (
                <video
                  ref={fileVideoRef}
                  src={video.src}
                  controls
                  playsInline
                  className="h-full w-full bg-black object-contain"
                  onPlay={() => sendPlayback("playing")}
                  onPause={() => sendPlayback("paused")}
                  onSeeked={(e) => sendPlayback(e.currentTarget.paused ? "paused" : "playing")}
                />
              )}
              {needsTap && (
                <button
                  type="button"
                  onClick={() => {
                    void fileVideoRef.current?.play().then(() => setNeedsTap(false)).catch(() => undefined);
                  }}
                  className="absolute inset-0 flex items-center justify-center bg-black/60"
                >
                  <span className="rounded-full bg-ld-primary px-6 py-3 text-ld-label-md text-ld-on-primary">Tap to watch together with {partnerName}</span>
                </button>
              )}
              {video.kind === "external" && (
                <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center text-white">
                  <p className="max-w-md text-ld-body-sm opacity-90">This site does not let its videos play inside TaleTwo. Open it in a new tab to watch.</p>
                  <a href={video.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-full bg-ld-primary px-6 text-ld-label-md text-ld-on-primary">
                    Open in a new tab
                  </a>
                </div>
              )}
              <button
                type="button"
                onClick={stopVideo}
                aria-label="Stop sharing this video"
                className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center text-ld-body-sm text-white">
              <p className="font-display text-ld-title-lg">Your movie screen</p>
              <p className="max-w-sm text-ld-caption opacity-80">Paste a video link above. It shows on both of your screens.</p>
            </div>
          )}
        </div>
        {video && sharedBy && !immersive && (
          <p className="text-ld-caption text-ld-on-surface-variant">Shared by {sharedBy === "You" ? "you" : sharedBy}.</p>
        )}
        <p className={cn("text-ld-caption text-ld-on-surface-variant", immersive && "hidden")}>
          Play and pause follow each other for direct video files. YouTube, Vimeo, Dailymotion and Google Drive show on both screens, but each of you presses play yourself.
        </p>
      </section>

      {/* Right: the call */}
      <aside aria-label="Call your partner" className="space-y-4 rounded-3xl border border-border bg-card p-5">
        {incoming && !inCall && (
          <div role="alert" className="flex flex-col gap-3 rounded-2xl bg-ld-tertiary-fixed/60 p-4">
            <p className="text-ld-body-sm text-ld-on-tertiary-fixed-variant">{incoming.callerName} is calling you.</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => startCall(false)} disabled={joining} className="inline-flex h-10 items-center gap-2 rounded-full bg-ld-primary px-4 text-ld-label-sm text-ld-on-primary disabled:opacity-50">
                <PhoneCall className="size-4" aria-hidden="true" />
                Join call
              </button>
              <button type="button" onClick={() => setIncoming(null)} className="h-10 rounded-full px-4 text-ld-label-sm text-ld-on-surface-variant hover:bg-ld-surface-container">
                Not now
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-ld-title-lg text-ld-on-surface">{inCall ? `With ${partnerName}` : `Call ${partnerName}`}</p>
          {!inCall && !callInProgressByPartner && (
            <button
              type="button"
              onClick={() => startCall(true)}
              disabled={!callsReady || joining || (minutes !== null && (minutes.limit <= 0 || minutes.used >= minutes.limit))}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ld-primary px-4 text-ld-label-sm text-ld-on-primary disabled:opacity-50"
            >
              <PhoneCall className="size-4" aria-hidden="true" />
              {joining ? "Connecting…" : "Call"}
            </button>
          )}
          {callInProgressByPartner && (
            <button
              type="button"
              onClick={() => startCall(false)}
              disabled={joining}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ld-primary px-4 text-ld-label-sm text-ld-on-primary disabled:opacity-50"
            >
              <PhoneCall className="size-4" aria-hidden="true" />
              {joining ? "Joining…" : "Join call"}
            </button>
          )}
        </div>

        {ringingPartner && (
          <p className="inline-flex items-center gap-2 rounded-full bg-ld-surface-container px-3 py-1.5 text-ld-label-sm text-ld-on-surface" aria-live="polite">
            <span className="size-2 animate-pulse rounded-full bg-ld-primary" aria-hidden="true" />
            Ringing {partnerName}…
          </p>
        )}
        {(inCall || callInProgressByPartner) && timer && !ringingPartner && (
          <p className="inline-flex items-center gap-2 rounded-full bg-ld-surface-container px-3 py-1.5 text-ld-label-sm text-ld-on-surface" aria-live="off">
            <span className="size-2 rounded-full bg-ld-error" aria-hidden="true" />
            {inCall ? "Call time" : "Call in progress"} · {timer}
          </p>
        )}

        {minutes && (
          <p className="text-ld-caption text-ld-on-surface-variant">
            {minutes.limit <= 0
              ? "Party Room calls are part of Pro and Max."
              : `${Math.max(0, minutes.limit - minutes.used)} of ${minutes.limit} Party Room minutes left this week.`}
          </p>
        )}
        {!callsReady && (
          <p className="text-ld-caption text-ld-on-surface-variant">Calls are not set up yet. Your partner can still watch videos with you.</p>
        )}
        {callError && <p role="alert" className="rounded-xl bg-ld-error-container px-4 py-2 text-ld-caption text-ld-on-error-container">{callError}</p>}

        <div className="grid grid-cols-2 gap-2">
          <div className={cn("relative aspect-square w-full overflow-hidden rounded-2xl bg-tale-950", !inCall && "hidden")} aria-label="Your camera">
            <div ref={localRef} className="absolute inset-0" />
            {cameraOff && <InitialAvatar name={selfName} />}
          </div>
          <div ref={remoteRef} className="contents" aria-label="Your partner's camera" />
        </div>

        {inCall && (
          <div className="flex items-center justify-center gap-3 pt-1">
            <button type="button" onClick={toggleMute} aria-pressed={muted} aria-label={muted ? "Unmute microphone" : "Mute microphone"} className={cn("inline-flex size-11 items-center justify-center rounded-full", muted ? "bg-ld-error text-white" : "bg-ld-surface-container text-ld-on-surface")}>
              {muted ? <MicOff className="size-5" aria-hidden="true" /> : <Mic className="size-5" aria-hidden="true" />}
            </button>
            <button type="button" onClick={toggleCamera} aria-pressed={cameraOff} aria-label={cameraOff ? "Turn camera on" : "Turn camera off"} className={cn("inline-flex size-11 items-center justify-center rounded-full", cameraOff ? "bg-ld-error text-white" : "bg-ld-surface-container text-ld-on-surface")}>
              {cameraOff ? <VideoOff className="size-5" aria-hidden="true" /> : <Video className="size-5" aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => hangUp(true)} aria-label="End call" className="inline-flex size-11 items-center justify-center rounded-full bg-ld-error text-white">
              <PhoneOff className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}
        {!immersive && <PartyChat partnerName={partnerName} subscribe={subscribe} sendSignal={send} />}
      </aside>
    </div>
  );
}
