"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    YT?: {
      Player: new (element: HTMLElement, options: Record<string, unknown>) => YouTubePlayer;
      PlayerState?: { ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

type YouTubePlayer = {
  loadPlaylist: (options: { listType: "playlist"; list: string; index: number }) => void;
  cuePlaylist: (options: { listType: "playlist"; list: string; index: number }) => void;
  getPlaylist: () => string[];
  getVideoData: () => { title?: string; video_id?: string };
  cueVideoById: (options: { videoId: string }) => void;
  loadVideoById: (options: { videoId: string }) => void;
  destroy: () => void;
};

const PLAYLIST_ID = "PLVvTcZAKPQWbKp1u8EDM_S2soqZDtzDCx";
const FIRST_VIDEO_ID = "sNH1i-bzB10";
const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;
const LESSONS = Array.from({ length: 67 }, (_, index) => index + 1);

function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();

  return new Promise(resolve => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      resolve();
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }
  });
}

export default function EnglishSurahBaqarahPage() {
  const [selectedLesson, setSelectedLesson] = useState(1);
  const [playerReady, setPlayerReady] = useState(false);
  const [playerError, setPlayerError] = useState("");
  const [mappingStatus, setMappingStatus] = useState("Reading lesson numbers from video titles…");
  const [lessonVideoIds, setLessonVideoIds] = useState<Record<number, string>>({});
  const playerElementRef = useRef<HTMLDivElement>(null);
  const scannerElementRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const scannerRef = useRef<YouTubePlayer | null>(null);
  const scanTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadYouTubeApi().then(() => {
      if (cancelled || !playerElementRef.current || !window.YT?.Player) return;
      const playerWidth = Math.max(320, playerElementRef.current.clientWidth);
      const playerHeight = Math.max(200, Math.round(playerWidth * 9 / 16));
      playerRef.current = new window.YT.Player(playerElementRef.current, {
        width: playerWidth,
        height: playerHeight,
        videoId: FIRST_VIDEO_ID,
        playerVars: {
          list: PLAYLIST_ID,
          rel: 0,
          origin: window.location.origin,
          playsinline: 1
        },
        events: {
          onReady: (event: { target: YouTubePlayer }) => {
            playerRef.current = event.target;
            setPlayerReady(true);
            event.target.loadPlaylist({ listType: "playlist", list: PLAYLIST_ID, index: 0 });
            const findPlaylist = (attempt: number) => {
              if (cancelled) return;
              const ids = event.target.getPlaylist?.() || [];
              if (!ids.length) {
                if (attempt < 20) setTimeout(() => findPlaylist(attempt + 1), 500);
                else setMappingStatus("YouTube did not provide the playlist list. Please use the original playlist link.");
                return;
              }
              if (!window.YT?.Player || !scannerElementRef.current || scannerRef.current) return;
              let scanPosition = 0;
              let waitingForCue = false;
              const found: Record<number, string> = {};
              const duplicates = new Set<number>();
              const scanNext = () => {
                if (cancelled || !scannerRef.current) return;
                if (scanPosition >= ids.length) {
                  setLessonVideoIds(found);
                  const missing = LESSONS.filter(number => !found[number]);
                  const duplicateText = duplicates.size ? ` Duplicate labels: ${Array.from(duplicates).join(", ")}.` : "";
                  const missingText = missing.length ? ` Missing labels: ${missing.join(", ")}.` : "";
                  setMappingStatus(`Scan complete: ${Object.keys(found).length} of 67 lessons matched.${duplicateText}${missingText}`);
                  return;
                }
                waitingForCue = true;
                setMappingStatus(`Reading video ${scanPosition + 1} of ${ids.length}…`);
                scannerRef.current.cueVideoById({ videoId: ids[scanPosition] });
                scanTimerRef.current = setTimeout(() => {
                  if (!waitingForCue) return;
                  waitingForCue = false;
                  scanPosition += 1;
                  scanNext();
                }, 10000);
              };
              scannerRef.current = new window.YT.Player(scannerElementRef.current, {
                width: 200,
                height: 200,
                events: {
                  onReady: (scanEvent: { target: YouTubePlayer }) => {
                    scannerRef.current = scanEvent.target;
                    scanNext();
                  },
                  onStateChange: (stateEvent: { data: number }) => {
                    if (stateEvent.data !== 5 || !waitingForCue) return;
                    waitingForCue = false;
                    if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
                    scanTimerRef.current = setTimeout(() => {
                      if (cancelled || !scannerRef.current) return;
                      const videoData = scannerRef.current.getVideoData?.();
                      const videoId = ids[scanPosition];
                      if (videoData?.video_id && videoData.video_id !== videoId) {
                        scanPosition += 1;
                        scanNext();
                        return;
                      }
                      const title = videoData?.title || "";
                      const match = title.match(/#\s*Lesson\s*(\d+)/i);
                      if (match) {
                        const lessonNumber = Number(match[1]);
                        if (lessonNumber >= 1 && lessonNumber <= 67) {
                          if (found[lessonNumber] && found[lessonNumber] !== videoId) duplicates.add(lessonNumber);
                          else {
                            found[lessonNumber] = videoId;
                            setLessonVideoIds(current => ({ ...current, [lessonNumber]: videoId }));
                          }
                        }
                      }
                      scanPosition += 1;
                      scanNext();
                    }, 350);
                  },
                  onError: () => {
                    if (!waitingForCue) return;
                    waitingForCue = false;
                    if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
                    scanPosition += 1;
                    scanNext();
                  }
                }
              });
            };
            findPlaylist(0);
          },
          onError: (event: { data: number }) => {
            setPlayerError(`YouTube could not play this lesson (error ${event.data}). Please try another lesson or open the playlist on YouTube.`);
          }
        }
      });
    });
    return () => {
      cancelled = true;
      if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
      scannerRef.current?.destroy();
      scannerRef.current = null;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  const chooseLesson = (number: number) => {
    const exactVideoId = lessonVideoIds[number];
    if (!exactVideoId) {
      setPlayerError(`Lesson ${number} is not mapped yet. Please wait for the playlist scan to reach it.`);
      return;
    }
    setSelectedLesson(number);
    setPlayerError("");
    if (playerReady && playerRef.current) playerRef.current.loadVideoById({ videoId: exactVideoId });
  };

  return (
    <main dir="ltr" style={{minHeight:"100vh",background:"linear-gradient(145deg,#f7f5ed 0%,#edf2e9 100%)",color:"#203d30",fontFamily:"Arial, Helvetica, sans-serif"}}>
      <header style={{maxWidth:1180,margin:"0 auto",padding:"26px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap"}}>
        <a href="/en" style={{color:"#244d3b",textDecoration:"none",fontWeight:800,letterSpacing:".04em"}}>TAJWEED TEACHER</a>
        <a href="/en" style={{color:"#315b43",textDecoration:"none",fontWeight:600}}>← Back to English learning</a>
      </header>

      <section style={{maxWidth:1180,margin:"24px auto 80px",padding:"0 20px"}}>
        <div style={{textAlign:"center",marginBottom:26}}>
          <p style={{fontSize:12,letterSpacing:".18em",fontWeight:800,color:"#9a793d",marginBottom:12}}>WATCH · LISTEN · LEARN</p>
          <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(34px,6vw,54px)",lineHeight:1.12,margin:"0 0 16px",color:"#244d3b"}}>Tajweed Surah al-BAQARAH</h1>
          <p style={{maxWidth:760,margin:"0 auto",fontSize:17,lineHeight:1.75,color:"#53665a"}}>Choose any of the 67 lessons. The player will load the exact position in the original playlist.</p>
        </div>

        <div className="lesson-layout" style={{display:"grid",gridTemplateColumns:"minmax(0,2fr) minmax(250px,1fr)",gap:18,alignItems:"start"}}>
          <div style={{background:"#fffdf7",border:"1px solid #dcd7c6",borderRadius:20,padding:12,boxShadow:"0 18px 50px rgba(34,65,47,.10)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",padding:"7px 8px 14px"}}>
              <strong style={{fontSize:17,color:"#244d3b"}}>Surah al-Baqarah · Lesson {selectedLesson} of 67</strong>
              <span style={{fontSize:13,color:"#718071"}}>{playerError || (playerReady ? "Player ready" : "Loading video player…")}</span>
            </div>
            <div style={{position:"relative",width:"100%",aspectRatio:"16 / 9",minHeight:240,overflow:"hidden",borderRadius:13,background:"#17271f"}}>
              <div ref={playerElementRef} style={{position:"absolute",inset:0,width:"100%",height:"100%"}} />
            </div>
            <div style={{display:"flex",justifyContent:"space-between",gap:10,marginTop:14}}>
              <button type="button" onClick={() => chooseLesson(Math.max(1,selectedLesson-1))} disabled={selectedLesson===1} style={{padding:"10px 17px",borderRadius:999,border:"1px solid #b9c8b7",background:selectedLesson===1?"#f0eee6":"#fffdf7",color:"#315b43",fontWeight:700,cursor:selectedLesson===1?"not-allowed":"pointer"}}>← Previous</button>
              <button type="button" onClick={() => chooseLesson(Math.min(67,selectedLesson+1))} disabled={selectedLesson===67} style={{padding:"10px 17px",borderRadius:999,border:"1px solid #28553e",background:selectedLesson===67?"#f0eee6":"#28553e",color:selectedLesson===67?"#8b958b":"#fff",fontWeight:700,cursor:selectedLesson===67?"not-allowed":"pointer"}}>Next lesson →</button>
            </div>
          </div>

          <aside aria-label="All 67 playlist lessons" style={{background:"#fffdf7",border:"1px solid #dcd7c6",borderRadius:20,padding:14,boxShadow:"0 12px 35px rgba(34,65,47,.07)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,margin:"2px 2px 12px"}}>
              <strong style={{color:"#244d3b",fontSize:17}}>All 67 lessons</strong>
              <span style={{fontSize:12,color:"#8a7959"}}>Playlist</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:7,maxHeight:590,overflowY:"auto",padding:2}}>
              {LESSONS.map(number => (
                <button key={number} type="button" aria-pressed={selectedLesson===number} onClick={() => chooseLesson(number)} style={{minHeight:43,borderRadius:10,border:selectedLesson===number?"2px solid #28553e":"1px solid #e1ddcf",background:selectedLesson===number?"#28553e":"#faf8f1",color:selectedLesson===number?"#fff":"#315b43",fontWeight:selectedLesson===number?800:600,cursor:"pointer"}}>
                  Lesson {number}
                </button>
              ))}
            </div>
            <p style={{fontSize:12,lineHeight:1.6,color:"#788276",margin:"12px 3px 2px"}}>{mappingStatus}</p>
            <div ref={scannerElementRef} aria-hidden="true" style={{position:"fixed",left:"-10000px",top:0,width:200,height:200,overflow:"hidden",opacity:0,pointerEvents:"none"}} />
          </aside>
        </div>

        <div style={{display:"flex",justifyContent:"center",gap:14,flexWrap:"wrap",marginTop:24}}>
          <a href="/en" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 22px",borderRadius:999,border:"1px solid #b9c8b7",color:"#315b43",fontWeight:700,textDecoration:"none"}}>Return to English section</a>
          <a href={PLAYLIST_URL} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 22px",borderRadius:999,border:"1px solid #b9c8b7",color:"#315b43",fontWeight:700,textDecoration:"none"}}>Open original playlist on YouTube ↗</a>
        </div>
        <p style={{maxWidth:760,margin:"28px auto 0",textAlign:"center",fontSize:14,lineHeight:1.7,color:"#69786d"}}>Video playback is provided by YouTube. The lesson controls on this page use YouTube's player API to select the requested playlist position.</p>
      </section>

      <style jsx>{`
        @media (max-width: 760px) {
          .lesson-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
