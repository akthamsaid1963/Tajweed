"use client";

import { useState } from "react";

const PLAYLIST_ID = "PLVvTcZAKPQWbKp1u8EDM_S2soqZDtzDCx";
const FIRST_VIDEO_ID = "sNH1i-bzB10";
const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;
const LESSONS = Array.from({ length: 67 }, (_, index) => index + 1);

export default function EnglishSurahBaqarahPage() {
  const [selectedLesson, setSelectedLesson] = useState(1);
  const playerUrl = selectedLesson === 1
    ? `https://www.youtube-nocookie.com/embed/${FIRST_VIDEO_ID}?list=${PLAYLIST_ID}&index=1&rel=0`
    : `https://www.youtube-nocookie.com/embed/videoseries?list=${PLAYLIST_ID}&index=${selectedLesson}&rel=0`;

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
          <p style={{maxWidth:760,margin:"0 auto",fontSize:17,lineHeight:1.75,color:"#53665a"}}>Choose any of the 67 lessons from the list. The selected lesson plays here, without sending you away from this English page.</p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"minmax(0,2fr) minmax(250px,1fr)",gap:18,alignItems:"start"}}>
          <div style={{background:"#fffdf7",border:"1px solid #dcd7c6",borderRadius:20,padding:12,boxShadow:"0 18px 50px rgba(34,65,47,.10)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",padding:"7px 8px 14px"}}>
              <strong style={{fontSize:17,color:"#244d3b"}}>Surah al-Baqarah · Lesson {selectedLesson} of 67</strong>
              <span style={{fontSize:13,color:"#718071"}}>Select a lesson from the panel</span>
            </div>
            <div style={{position:"relative",width:"100%",aspectRatio:"16 / 9",minHeight:240,overflow:"hidden",borderRadius:13,background:"#17271f"}}>
              <iframe key={selectedLesson} src={playerUrl} title={`Surah al-Baqarah Tajweed lesson ${selectedLesson}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}} />
            </div>
            <div style={{display:"flex",justifyContent:"space-between",gap:10,marginTop:14}}>
              <button type="button" onClick={() => setSelectedLesson(n => Math.max(1,n-1))} disabled={selectedLesson===1} style={{padding:"10px 17px",borderRadius:999,border:"1px solid #b9c8b7",background:selectedLesson===1?"#f0eee6":"#fffdf7",color:"#315b43",fontWeight:700,cursor:selectedLesson===1?"not-allowed":"pointer"}}>← Previous</button>
              <button type="button" onClick={() => setSelectedLesson(n => Math.min(67,n+1))} disabled={selectedLesson===67} style={{padding:"10px 17px",borderRadius:999,border:"1px solid #28553e",background:selectedLesson===67?"#f0eee6":"#28553e",color:selectedLesson===67?"#8b958b":"#fff",fontWeight:700,cursor:selectedLesson===67?"not-allowed":"pointer"}}>Next lesson →</button>
            </div>
          </div>

          <aside aria-label="All 67 playlist lessons" style={{background:"#fffdf7",border:"1px solid #dcd7c6",borderRadius:20,padding:14,boxShadow:"0 12px 35px rgba(34,65,47,.07)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,margin:"2px 2px 12px"}}>
              <strong style={{color:"#244d3b",fontSize:17}}>All 67 lessons</strong>
              <span style={{fontSize:12,color:"#8a7959"}}>Playlist</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:7,maxHeight:590,overflowY:"auto",padding:2}}>
              {LESSONS.map(number => (
                <button key={number} type="button" aria-pressed={selectedLesson===number} onClick={() => setSelectedLesson(number)} style={{minHeight:43,borderRadius:10,border:selectedLesson===number?"2px solid #28553e":"1px solid #e1ddcf",background:selectedLesson===number?"#28553e":"#faf8f1",color:selectedLesson===number?"#fff":"#315b43",fontWeight:selectedLesson===number?800:600,cursor:"pointer"}}>
                  Lesson {number}
                </button>
              ))}
            </div>
            <p style={{fontSize:12,lineHeight:1.6,color:"#788276",margin:"12px 3px 2px"}}>The lesson numbers follow the order of the original YouTube playlist.</p>
          </aside>
        </div>

        <div style={{display:"flex",justifyContent:"center",gap:14,flexWrap:"wrap",marginTop:24}}>
          <a href="/en" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 22px",borderRadius:999,border:"1px solid #b9c8b7",color:"#315b43",fontWeight:700,textDecoration:"none"}}>Return to English section</a>
          <a href={PLAYLIST_URL} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 22px",borderRadius:999,border:"1px solid #b9c8b7",color:"#315b43",fontWeight:700,textDecoration:"none"}}>Open original playlist on YouTube ↗</a>
        </div>
        <p style={{maxWidth:760,margin:"28px auto 0",textAlign:"center",fontSize:14,lineHeight:1.7,color:"#69786d"}}>This page provides its own lesson selector. Video playback is still supplied by YouTube, but readers can choose lessons here without navigating to the YouTube playlist page.</p>
      </section>

      <style jsx>{`
        @media (max-width: 760px) {
          section > div[style*="grid-template-columns: minmax(0,2fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
