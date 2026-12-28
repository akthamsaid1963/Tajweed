"use client";

const PLAYLIST_ID = "PLVvTcZAKPQWbKp1u8EDM_S2soqZDtzDCx";
const FIRST_VIDEO_ID = "sNH1i-bzB10";
const EMBED_URL = `https://www.youtube-nocookie.com/embed/${FIRST_VIDEO_ID}?list=${PLAYLIST_ID}&index=1&rel=0`;
const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;

export default function EnglishSurahBaqarahPage() {
  return (
    <main dir="ltr" style={{minHeight:"100vh",background:"linear-gradient(145deg,#f7f5ed 0%,#edf2e9 100%)",color:"#203d30",fontFamily:"Arial, Helvetica, sans-serif"}}>
      <header style={{maxWidth:1180,margin:"0 auto",padding:"26px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap"}}>
        <a href="/en" style={{color:"#244d3b",textDecoration:"none",fontWeight:800,letterSpacing:".04em"}}>TAJWEED TEACHER</a>
        <a href="/en" style={{color:"#315b43",textDecoration:"none",fontWeight:600}}>← Back to English learning</a>
      </header>
      <section style={{maxWidth:1180,margin:"28px auto 80px",padding:"0 20px"}}>
        <div style={{textAlign:"center",marginBottom:26}}>
          <p style={{fontSize:12,letterSpacing:".18em",fontWeight:800,color:"#9a793d",marginBottom:12}}>WATCH · LISTEN · LEARN</p>
          <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(34px,6vw,54px)",lineHeight:1.12,margin:"0 0 16px",color:"#244d3b"}}>Tajweed Surah al-BAQARAH</h1>
          <p style={{maxWidth:760,margin:"0 auto",fontSize:17,lineHeight:1.75,color:"#53665a"}}>All 67 lessons are available in the embedded playlist below. Choose any lesson from the playlist panel and watch it here without leaving this English page.</p>
        </div>
        <div style={{background:"#fffdf7",border:"1px solid #dcd7c6",borderRadius:22,padding:12,boxShadow:"0 18px 50px rgba(34,65,47,.10)"}}>
          <div style={{position:"relative",width:"100%",height:"min(72vh,760px)",minHeight:480,overflow:"hidden",borderRadius:14,background:"#17271f"}}>
            <iframe src={EMBED_URL} title="All 67 Surah al-Baqarah Tajweed lessons" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}} />
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:14,flexWrap:"wrap",marginTop:24}}>
          <a href="/en" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 22px",borderRadius:999,border:"1px solid #b9c8b7",color:"#315b43",fontWeight:700,textDecoration:"none"}}>Return to English section</a>
          <a href={PLAYLIST_URL} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 22px",borderRadius:999,border:"1px solid #b9c8b7",color:"#315b43",fontWeight:700,textDecoration:"none"}}>Open on YouTube only if preferred ↗</a>
        </div>
        <p style={{maxWidth:760,margin:"28px auto 0",textAlign:"center",fontSize:14,lineHeight:1.7,color:"#69786d"}}>The playlist is embedded on this page. Use its playlist controls to move between all 67 lessons. Correct Tajweed is best developed through listening, regular practice, and recitation with a qualified teacher.</p>
      </section>
    </main>
  );
}
