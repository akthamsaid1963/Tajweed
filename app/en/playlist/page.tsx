"use client";

const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLVvTcZAKPQWbKp1u8EDM_S2soqZDtzDCx";
const EMBED_URL = "https://www.youtube-nocookie.com/embed/videoseries?list=PLVvTcZAKPQWbKp1u8EDM_S2soqZDtzDCx";

export default function EnglishVideoPlaylistPage() {
  return (
    <main dir="ltr" style={{minHeight:"100vh",background:"linear-gradient(145deg,#f7f5ed 0%,#edf2e9 100%)",color:"#203d30",fontFamily:"Arial, Helvetica, sans-serif"}}>
      <header style={{maxWidth:1120,margin:"0 auto",padding:"26px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap"}}>
        <a href="/en" style={{color:"#244d3b",textDecoration:"none",fontWeight:800,letterSpacing:".04em"}}>TAJWEED TEACHER</a>
        <a href="/en" style={{color:"#315b43",textDecoration:"none",fontWeight:600}}>← Back to English learning</a>
      </header>
      <section style={{maxWidth:1000,margin:"34px auto 80px",padding:"0 24px"}}>
        <div style={{textAlign:"center",marginBottom:30}}>
          <p style={{fontSize:12,letterSpacing:".18em",fontWeight:800,color:"#9a793d",marginBottom:12}}>WATCH · LISTEN · LEARN</p>
          <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(34px,6vw,54px)",lineHeight:1.12,margin:"0 0 16px",color:"#244d3b"}}>Tajweed Video Playlist</h1>
          <p style={{maxWidth:680,margin:"0 auto",fontSize:17,lineHeight:1.75,color:"#53665a"}}>Follow the lessons in this YouTube playlist to reinforce the rules of Quranic recitation. Watch at your own pace and practise alongside a qualified teacher.</p>
        </div>
        <div style={{background:"#fffdf7",border:"1px solid #dcd7c6",borderRadius:22,padding:12,boxShadow:"0 18px 50px rgba(34,65,47,.10)"}}>
          <div style={{position:"relative",width:"100%",aspectRatio:"16 / 9",overflow:"hidden",borderRadius:14,background:"#17271f"}}>
            <iframe src={EMBED_URL} title="Tajweed lessons YouTube playlist" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}} />
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:14,flexWrap:"wrap",marginTop:24}}>
          <a href={PLAYLIST_URL} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 22px",borderRadius:999,background:"#28553e",color:"#fff",fontWeight:700,textDecoration:"none"}}>Open playlist on YouTube ↗</a>
          <a href="/en" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 22px",borderRadius:999,border:"1px solid #b9c8b7",color:"#315b43",fontWeight:700,textDecoration:"none"}}>Return to English section</a>
        </div>
        <p style={{maxWidth:720,margin:"28px auto 0",textAlign:"center",fontSize:14,lineHeight:1.7,color:"#69786d"}}>These videos are a learning aid. Correct Tajweed is best developed through listening, regular practice, and recitation with a qualified teacher.</p>
      </section>
    </main>
  );
}
