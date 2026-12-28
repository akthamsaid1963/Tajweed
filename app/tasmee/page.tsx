"use client";

import { useMemo, useRef, useState } from "react";
import { Mic, Square, Eye, EyeOff, RotateCcw, CheckCircle2, BookOpen, Volume2 } from "lucide-react";

type RecognitionResult = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type Recognition = {
  lang: string; continuous: boolean; interimResults: boolean;
  onresult: ((event: RecognitionResult) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void; stop: () => void;
};
type RecognitionWindow = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };

function words(value: string) {
  return value.replace(/[\\u064B-\\u065F\\u0670\\u0640]/g, "")
    .replace(/[۞۩،؛؟.!,:]/g, " ").replace(/أ|إ|آ/g, "ا")
    .replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .trim().split(/\\s+/).filter(Boolean);
}
function matchWords(expectedText: string, spokenText: string) {
  const expected = words(expectedText), spoken = words(spokenText);
  const dp = Array.from({ length: expected.length + 1 }, () => Array<number>(spoken.length + 1).fill(0));
  for (let i = expected.length - 1; i >= 0; i--) for (let j = spoken.length - 1; j >= 0; j--)
    dp[i][j] = expected[i] === spoken[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const matched = new Set<number>(); let i = 0, j = 0;
  while (i < expected.length && j < spoken.length) {
    if (expected[i] === spoken[j]) { matched.add(i); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return { tokens: expected.map((word, index) => ({ word, ok: matched.has(index) })), count: matched.size, total: expected.length };
}

export default function TasmeePage() {
  const [surah, setSurah] = useState("البقرة");
  const [range, setRange] = useState("1–5");
  const [passage, setPassage] = useState("");
  const [spoken, setSpoken] = useState("");
  const [hidden, setHidden] = useState(false);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState("");
  const recognition = useRef<Recognition | null>(null);
  const result = useMemo(() => matchWords(passage, spoken), [passage, spoken]);

  function start() {
    const Ctor = (window as RecognitionWindow).SpeechRecognition || (window as RecognitionWindow).webkitSpeechRecognition;
    if (!Ctor) { setError("المتصفح لا يدعم التعرّف على الصوت. يمكنك كتابة التسميع في خانة النص."); return; }
    if (!passage.trim()) { setError("أدخل الآيات أولاً حتى تتمكن من مراجعة التسميع."); return; }
    setError("");
    const rec = new Ctor(); recognition.current = rec;
    rec.lang = "ar-SA"; rec.continuous = true; rec.interimResults = true;
    rec.onresult = (event) => {
      let transcript = "";
      for (let k = 0; k < event.results.length; k++) transcript += event.results[k][0].transcript + " ";
      setSpoken(transcript.trim());
    };
    rec.onerror = (event) => { setError("تعذّر التقاط الصوت (" + event.error + "). يمكنك المحاولة مجدداً أو كتابة النص."); setRecording(false); };
    rec.onend = () => setRecording(false);
    try { rec.start(); setRecording(true); } catch { setError("لم نتمكن من بدء الميكروفون. تحقق من إذن المتصفح."); }
  }
  function stop() { recognition.current?.stop(); setRecording(false); }

  return <main dir="rtl" style={{minHeight:"100vh",background:"linear-gradient(145deg,#f7f5ed,#e9f0e7)",color:"#203d30",fontFamily:"Arial, sans-serif",padding:"24px 16px 70px"}}>
    <header style={{maxWidth:1000,margin:"0 auto 34px",display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
      <a href="/ar" style={{color:"#28553e",fontWeight:800,textDecoration:"none"}}>التجويد · الصفحة الرئيسية</a>
      <a href="/en" style={{color:"#315b43",textDecoration:"none"}}>English</a>
    </header>
    <section style={{maxWidth:900,margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:30}}>
        <p style={{color:"#9a793d",fontWeight:800,letterSpacing:".12em"}}>احفظ · استمع · راجع</p>
        <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(38px,7vw,58px)",margin:"8px 0",color:"#244d3b"}}>التسميع</h1>
        <p style={{fontSize:18,lineHeight:1.9,color:"#53665a",maxWidth:680,margin:"0 auto"}}>اختبر حفظك للقرآن الكريم، واستمع إلى تلاوتك، ثم راجع الكلمات التي تحتاج إلى تثبيت.</p>
      </div>
      <div style={{background:"#fffdf7",border:"1px solid #dcd7c6",borderRadius:22,padding:22,boxShadow:"0 18px 50px #22412f12",display:"grid",gap:18}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14}}>
          <label style={{display:"grid",gap:7,fontWeight:700}}>السورة
            <select value={surah} onChange={e=>setSurah(e.target.value)} style={field}><option>البقرة</option><option>آل عمران</option><option>النساء</option><option>المائدة</option><option>الأنعام</option><option>الأعراف</option><option>يونس</option><option>الكهف</option><option>مريم</option><option>يس</option><option>الملك</option><option>النبأ</option><option>الإخلاص</option></select>
          </label>
          <label style={{display:"grid",gap:7,fontWeight:700}}>الآيات / المقطع
            <input value={range} onChange={e=>setRange(e.target.value)} placeholder="مثال: 1–5" style={field}/>
          </label>
        </div>
        <label style={{display:"grid",gap:8,fontWeight:700}}>نص الآيات للمراجعة
          <textarea value={passage} onChange={e=>setPassage(e.target.value)} rows={5} placeholder="الصق نص الآيات هنا من مصحف موثوق، ثم ابدأ التسميع..." style={{...field,lineHeight:2,fontSize:21}}/>
        </label>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          <button onClick={()=>setHidden(!hidden)} style={primary}>{hidden?<Eye size={18}/>:<EyeOff size={18}/>} {hidden?"إظهار الآيات":"إخفاء الآيات وابدأ التسميع"}</button>
          <button onClick={()=>{setSpoken("");setError("");}} style={secondary}><RotateCcw size={17}/> إعادة المحاولة</button>
        </div>
        {!hidden && passage.trim() && <div style={{background:"#f4f0e3",borderRadius:14,padding:18,fontSize:24,lineHeight:2.1,textAlign:"center"}}>{passage}</div>}
        {hidden && <div style={{padding:18,borderRadius:14,background:"#e9f0e7",textAlign:"center",fontWeight:700}}>الآيات مخفية — اقرأ من حفظك، ثم أوقف التسجيل وراجع النتيجة.</div>}
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          {!recording ? <button onClick={start} style={primary}><Mic size={18}/> ابدأ التسجيل</button> : <button onClick={stop} style={{...primary,background:"#8b3c32"}}><Square size={17}/> إيقاف التسجيل</button>}
          <span style={{alignSelf:"center",color:"#637469",fontSize:14}}>قد يطلب المتصفح إذناً لاستخدام الميكروفون.</span>
        </div>
        <label style={{display:"grid",gap:8,fontWeight:700}}>النص الذي التقطه التعرّف الصوتي — يمكنك تعديله
          <textarea value={spoken} onChange={e=>setSpoken(e.target.value)} rows={4} placeholder="سيظهر النص هنا بعد التحدث، أو اكتب ما سمعته..." style={{...field,lineHeight:2,fontSize:19}}/>
        </label>
        {error && <p role="alert" style={{color:"#9a3e32",margin:0}}>{error}</p>}
        {passage.trim() && spoken.trim() && <div style={{background:"#f4f0e3",borderRadius:16,padding:18}}>
          <h2 style={{fontSize:22,margin:"0 0 8px"}}>مراجعة الكلمات</h2>
          <p style={{margin:"0 0 12px",color:"#5b6b60"}}>تطابق تقريبي للكلمات: {result.count} من {result.total}</p>
          <div style={{fontSize:23,lineHeight:2.2}}>{result.tokens.map((t,i)=><span key={i} style={{display:"inline-block",margin:"0 3px",padding:"0 5px",borderRadius:6,background:t.ok?"#dcebdc":"#f2dfd9",color:t.ok?"#24583b":"#8a392f"}}>{t.word} {t.ok?"✓":"·"}</span>)}</div>
          <p style={{fontSize:13,lineHeight:1.8,color:"#6a7169",marginBottom:0}}>هذه مقارنة آلية تقريبية للنص فقط، وليست حكماً على صحة التجويد أو المخارج أو الأحكام أو الأداء. اعرض تلاوتك على معلّم متقن.</p>
        </div>}
      </div>
      <div style={{marginTop:20,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:12}}>
        {["قسّم الحفظ إلى مقاطع قصيرة","استمع إلى قارئ متقن قبل التسميع","راجع مواضع الخطأ مع معلّمك"].map((x,i)=><div key={i} style={{background:"#fffdf7",border:"1px solid #dcd7c6",borderRadius:14,padding:16,display:"flex",gap:10,alignItems:"center"}}><CheckCircle2 color="#63836a"/><span>{x}</span></div>)}
      </div>
      <p style={{textAlign:"center",fontSize:13,color:"#6b786d",lineHeight:1.8,marginTop:24}}>خصوصية: تتم معالجة الصوت عبر خاصية التعرّف على الكلام في المتصفح، وقد يعتمد المتصفح على خدمة خارجية. لا تحفظ هذه الصفحة التسجيلات على الموقع.</p>
    </section>
  </main>;
}

const field: React.CSSProperties = {width:"100%",boxSizing:"border-box",border:"1px solid #cbd5c8",borderRadius:11,padding:"12px 14px",background:"#fff",color:"#203d30",font:"inherit"};
const primary: React.CSSProperties = {display:"inline-flex",alignItems:"center",gap:9,border:0,borderRadius:999,padding:"13px 20px",background:"#28553e",color:"#fff",fontWeight:700,cursor:"pointer"};
const secondary: React.CSSProperties = {display:"inline-flex",alignItems:"center",gap:9,border:"1px solid #b9c8b7",borderRadius:999,padding:"13px 18px",background:"transparent",color:"#315b43",fontWeight:700,cursor:"pointer"};
