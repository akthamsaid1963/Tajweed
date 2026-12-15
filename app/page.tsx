"use client";

import { useState, useRef } from "react";
import { BookOpen, Menu, Languages, ArrowLeft, ArrowUpLeft, Play, Pause, Mic, Square, Headphones, Sparkles, CheckCircle2, ChevronDown, Volume2, GraduationCap, BookMarked, Target, Award, ShieldCheck, AudioLines, CircleHelp } from "lucide-react";

type Lang = "ar" | "en";
const curriculum = [
  { n:"01", ar:"مخارج الحروف", en:"Letter articulation", level:"المبتدئ · Beginner", desc:"تعرّف على مخارج الحروف من الجوف والحلق واللسان والشفتين والخيشوم، وتدرّب على نطق كل حرف.", topics:["المخارج العامة والخاصة","مخارج الحلق","مخارج اللسان","مخارج الشفتين والخيشوم","صفات الحروف الأساسية"] },
  { n:"02", ar:"أحكام النون الساكنة والتنوين", en:"Noon sākinah & Tanween", level:"المبتدئ · Beginner", desc:"افهم الأحكام الأربعة وميّز مواضعها في الآيات بالتطبيق العملي.", topics:["الإظهار الحلقي","الإدغام بغنة وبغير غنة","الإقلاب","الإخفاء الحقيقي"] },
  { n:"03", ar:"أحكام الميم الساكنة", en:"Meem sākinah", level:"المتوسط · Intermediate", desc:"تعلّم أحكام الميم الساكنة الثلاثة وكيفية أدائها الصحيح.", topics:["الإخفاء الشفوي","الإدغام الشفوي","الإظهار الشفوي"] },
  { n:"04", ar:"المدود", en:"Madd & elongation", level:"المتوسط · Intermediate", desc:"اضبط مقادير المدود وأسبابها، وتدرّب على التمييز بينها أثناء التلاوة.", topics:["المد الطبيعي","المد المتصل والمنفصل","المد اللازم","المد العارض للسكون واللين"] },
  { n:"05", ar:"التفخيم والترقيق", en:"Heavy & light letters", level:"المتقدم · Advanced", desc:"أتقن أحكام التفخيم والترقيق، وحروف الاستعلاء، وأحكام الراء ولام لفظ الجلالة.", topics:["حروف الاستعلاء والاستفال","مراتب التفخيم","ترقيق الراء وتفخيمها","لام لفظ الجلالة"] },
  { n:"06", ar:"التطبيق والإتقان", en:"Applied recitation", level:"الخبير · Mastery", desc:"استخرج الأحكام من الآيات، ثم طبّقها في تلاوة متصلة مع مراجعة المعلم.", topics:["استخراج الأحكام من الآيات","تحليل الكلمات موضع الحكم","تلاوة سور مختارة","اختبار التلاوة الشامل"] }
];
const quiz = [
  { q:"ما الحكم في قوله تعالى: ﴿مِن شَرِّ﴾؟", opts:["الإظهار الحلقي","الإدغام","الإقلاب","الإخفاء الحقيقي"], a:3, why:"النون الساكنة جاء بعدها حرف الشين، وهو من حروف الإخفاء الحقيقي." },
  { q:"ما حكم الميم الساكنة قبل الباء؟", opts:["الإخفاء الشفوي","الإظهار الشفوي","الإدغام الشفوي","الإقلاب"], a:0, why:"إذا جاءت الميم الساكنة قبل الباء كان الحكم إخفاءً شفوياً." },
  { q:"أي الحروف التالية من حروف الاستعلاء؟", opts:["ت","س","ق","م"], a:2, why:"حروف الاستعلاء مجموعة في: خُصَّ ضَغْطٍ قِظْ." }
];

export default function Home() {
  const [lang,setLang] = useState<Lang>("ar");
  const [active,setActive] = useState(0);
  const [qIndex,setQIndex] = useState(0);
  const [choice,setChoice] = useState<number|null>(null);
  const [checked,setChecked] = useState(false);
  const [recording,setRecording] = useState(false);
  const [audio,setAudio] = useState<string|null>(null);
  const [notice,setNotice] = useState("");
  const [mobileOpen,setMobileOpen] = useState(false);
  const recorder = useRef<MediaRecorder|null>(null);
  const referenceAudio = useRef<HTMLAudioElement|null>(null);
  const [referencePlaying,setReferencePlaying] = useState(false);
  const stream = useRef<MediaStream|null>(null);
  const chunks = useRef<BlobPart[]>([]);
  const ar = lang === "ar";
  const t = (a:string,e:string) => ar ? a : e;

  async function record() {
    setNotice("");
    if (recording) { recorder.current?.stop(); stream.current?.getTracks().forEach(x=>x.stop()); setRecording(false); return; }
    try {
      if (!window.isSecureContext) { setNotice(t("التسجيل لا يعمل عبر HTTP. افتح الموقع من الرابط الآمن https://tajweeds.com ثم اسمح باستخدام الميكروفون.","Microphone recording requires HTTPS. Open https://tajweeds.com and allow microphone access.")); return; }
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") { setNotice(t("متصفحك لا يدعم التسجيل الصوتي. جرّب أحدث إصدار من Chrome أو Edge أو Safari.","Your browser does not support audio recording. Try the latest Chrome, Edge, or Safari.")); return; }
      const s = await navigator.mediaDevices.getUserMedia({audio:true}); stream.current=s; chunks.current=[];
      const r = new MediaRecorder(s);
      r.ondataavailable = e => { if(e.data.size) chunks.current.push(e.data); };
      r.onstop = () => setAudio(URL.createObjectURL(new Blob(chunks.current,{type:r.mimeType||"audio/webm"})));
      recorder.current=r; r.start(); setRecording(true);
    } catch { setNotice(t("تعذّر الوصول إلى الميكروفون. تحقق من أذونات المتصفح.","Microphone access was not granted. Check your browser permissions.")); }
  }
  const current=quiz[qIndex];

  return <main dir={ar?"rtl":"ltr"} className={ar?"taj-root rtl":"taj-root"}>
    <div className="taj-topline"><span>۞</span>{t("رحلتك إلى تلاوة متقنة تبدأ بخطوة","A clearer path to confident Quran recitation")}<span>۞</span></div>
    <header className="taj-header">
      <a className="taj-brand" href="#"><span className="taj-brand-icon"><BookOpen size={23}/></span><span><b>{t("معلم التجويد","TAJWEED TEACHER")}</b><small>{t("تعليم القرآن والتجويد","QURAN & TAJWEED LEARNING")}</small></span></a>
      <nav><a href="#curriculum">{t("المناهج","Curriculum")}</a><a href="#practice">{t("التدريب الصوتي","Voice practice")}</a><a href="#lab">{t("مختبر التجويد","Tajweed lab")}</a></nav>
      <div className="taj-head-actions"><button className="taj-lang" onClick={()=>setLang(ar?"en":"ar")}><Languages size={16}/>{ar?"English":"العربية"}</button><a className="taj-cta-small" href="#curriculum">{t("ابدأ التعلّم","Start learning")}<ArrowLeft size={15}/></a><button className="taj-mobile" aria-label={t("فتح القائمة","Open menu")} aria-expanded={mobileOpen} onClick={()=>setMobileOpen(v=>!v)}><Menu/></button></div>
      {mobileOpen&&<nav className="taj-mobile-nav" aria-label={t("القائمة الرئيسية","Main navigation")}><a href="#curriculum" onClick={()=>setMobileOpen(false)}>{t("المناهج","Curriculum")}</a><a href="#practice" onClick={()=>setMobileOpen(false)}>{t("التدريب الصوتي","Voice practice")}</a><a href="#lab" onClick={()=>setMobileOpen(false)}>{t("مختبر التجويد","Tajweed lab")}</a><button onClick={()=>{setLang(ar?"en":"ar");setMobileOpen(false)}}>{ar?"English":"العربية"}</button></nav>}
    </header>

    <section className="taj-hero">
      <div className="taj-hero-copy">
        <div className="taj-eyebrow"><span/> {t("من الحرف إلى الإتقان","FROM FIRST LETTER TO MASTERY")}</div>
        <h1>{t("تعلّم التجويد،\nوأتقن تلاوة القرآن.","Learn Tajweed.\nRecite with confidence.")}</h1>
        <p>{t("منهج متدرّج يبدأ بمخارج الحروف، ويمرّ بأحكام التجويد، وصولاً إلى التطبيق العملي والتدريب الصوتي التفاعلي.","A structured learning journey from articulation points and core Tajweed rules to practical verse analysis and guided recitation practice.")}</p>
        <div className="taj-hero-actions"><a className="taj-btn-primary" href="#curriculum">{t("اكتشف مستويات التعلّم","Explore the curriculum")}<ArrowLeft size={17}/></a><a className="taj-btn-quiet" href="#practice"><Play size={15}/>{t("جرّب التدريب الصوتي","Try voice practice")}</a></div>
        <div className="taj-trust"><ShieldCheck size={17}/>{t("تعليم يساند المعلم ولا يستبدل التلقي والمشافهة","Technology that supports—not replaces—qualified teachers")}</div>
      </div>
      <div className="taj-hero-visual">
        <div className="taj-orbit orbit-one"/><div className="taj-orbit orbit-two"/>
        <div className="taj-verse-card"><div className="taj-verse-top"><span>۞</span>{t("آية للتدبّر","A VERSE TO REFLECT ON")}<span>۞</span></div><div className="taj-verse-rule"/><div className="taj-verse">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</div><p>{t("سورة المزمل · الآية ٤","Al-Muzzammil · 73:4")}</p><div className="taj-verse-rule"/></div>
        <div className="taj-float taj-float-top"><Headphones size={18}/><span><b>{t("استمع وتعلّم","Listen & learn")}</b><small>{t("على مهل","At your own pace")}</small></span></div>
        <div className="taj-float taj-float-bottom"><Sparkles size={18}/><span><b>{t("تقدّم خطوة بخطوة","Progress step by step")}</b><small>{t("منهج واضح ومتدرّج","A guided learning path")}</small></span></div>
      </div>
    </section>

    <section className="taj-stats"><div><b>٦</b><span>{t("مستويات تعليمية","Learning levels")}</span></div><i/><div><b>١:١</b><span>{t("تعلّم وفق سرعتك","Learn at your pace")}</span></div><i/><div><b>∞</b><span>{t("تدريب ومراجعة","Practice & review")}</span></div></section>

    <section id="curriculum" className="taj-section taj-curriculum">
      <div className="taj-section-head"><div className="taj-eyebrow"><span/>{t("مسار تعلّم متكامل","A COMPLETE LEARNING PATH")}</div><h2>{t("مستويات تبني إتقانك","Build mastery, one level at a time")}</h2><p>{t("ابدأ من الأساسيات، ولا تنتقل إلى المستوى التالي إلا بعد فهم القاعدة وتطبيقها.","Start with the foundations. Progress through each stage with understanding and practice.")}</p></div>
      <div className="taj-level-grid">{curriculum.map((c,i)=><button key={c.n} type="button" aria-pressed={active===i} className={"taj-level-card "+(active===i?"is-active":"")} onClick={()=>setActive(i)}><div className="taj-level-top"><span className="taj-level-number">{c.n}</span><span className={"taj-stage-tag "+(i<2?"stage-beginner":i<4?"stage-intermediate":"stage-advanced")}>{i<2?t("المرحلة الأولى · مبتدئ","STAGE 1 · BEGINNER"):i<4?t("المرحلة الثانية · متوسط","STAGE 2 · INTERMEDIATE"):t("المرحلة الثالثة · متقدم","STAGE 3 · ADVANCED")}</span></div><h3>{ar?c.ar:c.en}</h3><div className="taj-level-en">{ar?c.en:c.ar}</div><p>{c.desc}</p><div className="taj-level-bottom"><span>{t("عرض دروس المستوى","EXPLORE LESSONS")}</span><span className="taj-level-arrow"><ArrowLeft size={15}/></span></div></button>)}</div>
      <div className="taj-detail-panel"><div className="taj-detail-title"><span>{t("محتويات المستوى","LEVEL CONTENTS")}</span><h3>{curriculum[active].ar}</h3><p>{curriculum[active].desc}</p></div><div className="taj-topic-list">{curriculum[active].topics.map((x,i)=><div key={x}><CheckCircle2 size={16}/>{x}</div>)}</div></div>
    </section>

    <section id="practice" className="taj-practice-section"><div className="taj-section taj-practice-wrap"><div className="taj-section-head"><div className="taj-eyebrow"><span/>{t("مساحة التلاوة","RECITATION STUDIO")}</div><h2>{t("استمع، ثم رتّل بصوتك","Listen, then recite in your own voice")}</h2><p>{t("استمع إلى التلاوة المرجعية، سجّل قراءتك، ثم أعد الاستماع لمراجعة أدائك.","Listen to a reference recitation, record your voice, and play it back for self-review.")}</p></div>
      <div className="taj-studio"><div className="taj-studio-main"><div className="taj-studio-label"><span>{t("تدريب التلاوة","RECITATION PRACTICE")}</span><span className="taj-live-dot">{t("تجريبي","DEMO")}</span></div><div className="taj-surah">{t("سورة الفاتحة · الآية الأولى","AL-FATIHAH · VERSE 1")}</div><div className="taj-studio-verse">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><div className="taj-studio-translation">{t("بسم الله الرحمن الرحيم","In the name of Allah, the Most Compassionate, Most Merciful.")}</div><div className="taj-audio-placeholder"><AudioLines size={22}/><div>{Array.from({length:36},(_,i)=><i key={i} style={{height:(9+(i*17%27))+"px"}}/>)}</div><span>00:00</span></div><div className="taj-studio-controls"><button className="taj-listen" onClick={()=>{const player=referenceAudio.current;if(!player)return;if(player.paused){player.play().then(()=>setReferencePlaying(true)).catch(()=>setNotice(t("تعذّر تشغيل الصوت. تحقق من اتصال الإنترنت ثم أعد المحاولة.","Audio could not be played. Check your internet connection and try again.")));}else{player.pause();setReferencePlaying(false);}}}>{referencePlaying?<Pause size={16}/>:<Play size={16}/ >}{referencePlaying?t("إيقاف التلاوة","Pause recitation"):t("استمع للحصري","Listen to Al-Hussary")}</button><button className={"taj-record "+(recording?"recording":"")} onClick={record}>{recording?<Square size={15}/>:<Mic size={17}/>} {recording?t("إيقاف التسجيل","Stop recording"):t("ابدأ التسجيل","Start recording")}</button></div><audio ref={referenceAudio} className="taj-reference-audio" controls preload="none" src="https://verse.mp3quran.net/data/Husary_128kbps/001001.mp3" onEnded={()=>setReferencePlaying(false)} onPause={()=>setReferencePlaying(false)} onPlay={()=>setReferencePlaying(true)} /><div className="taj-audio-credit">التلاوة: محمود خليل الحصري · المصدر: <a href="https://everyayah.com/" target="_blank" rel="noreferrer">EveryAyah</a></div>{recording&&<div className="taj-recording-state"><span/> {t("جارٍ تسجيل صوتك…","Recording your voice…")}</div>}{audio&&<div className="taj-playback"><b>{t("تسجيلك جاهز للمراجعة","Your recording is ready")}</b><audio controls src={audio}/></div>}{notice&&<p className="taj-notice" role="status">{notice}</p>}</div>
        <aside className="taj-studio-aside"><div className="taj-aside-icon"><Volume2 size={21}/></div><span>{t("مراجعة التلاوة","RECITATION REVIEW")}</span><h3>{t("استمع إلى أدائك","Listen to your recitation")}</h3><p>{t("قارن تلاوتك بالنموذج المرجعي، وكرّر الآية حتى تطمئن إلى أدائك. يمكن للمعلم مراجعة التسجيل وتقديم التوجيه.","Compare your recitation with the reference and repeat the verse. A qualified teacher can review your recording and provide guidance.")}</p><div className="taj-aside-note"><CircleHelp size={17}/>{t("التسجيل متاح في هذا النموذج. التقييم الآلي الدقيق للمخارج وأحكام التجويد يحتاج إلى محرك صوتي متخصص ومراجعة بشرية.","Recording is available in this prototype. Accurate automated Tajweed assessment requires a specialist audio model and human review.")}</div></aside></div>
    </div></section>

    <section id="lab" className="taj-section taj-lab-section"><div className="taj-section-head"><div className="taj-eyebrow"><span/>{t("تعلّم بالتطبيق","LEARN BY DOING")}</div><h2>{t("مختبر أحكام التجويد","Interactive Tajweed lab")}</h2><p>{t("اختبر فهمك، واستخرج الحكم من الآية، وتعرّف على سبب الإجابة.","Check your understanding, identify the rule in a verse, and learn why.")}</p></div>
      <div className="taj-quiz"><div className="taj-quiz-head"><div><span>{t("اختبر معلوماتك","KNOWLEDGE CHECK")}</span><h3>{t("ما الحكم التجويدي؟","Identify the Tajweed rule")}</h3></div><div className="taj-quiz-count">{qIndex+1} / {quiz.length}</div></div><div className="taj-question">{current.q}</div><div className="taj-options">{current.opts.map((o,i)=><button key={o} className={(choice===i?"selected ":"")+(checked&&i===current.a?"right ":"")+(checked&&choice===i&&i!==current.a?"wrong":"")} onClick={()=>{setChoice(i);setChecked(false)}}><span>{["أ","ب","ج","د"][i]}</span>{o}{checked&&i===current.a&&<CheckCircle2 size={17}/>}</button>)}</div>{checked&&<div className={"taj-explanation "+(choice===current.a?"correct":"incorrect")}>{choice===current.a?t("أحسنت! إجابة صحيحة. ","Correct! "):t("ليست هذه الإجابة الصحيحة. ","Not quite. ")}{current.why}</div>}<div className="taj-quiz-actions"><button disabled={choice===null} onClick={()=>setChecked(true)}>{t("تحقق من الإجابة","Check answer")}</button><button className="next" onClick={()=>{setQIndex((qIndex+1)%quiz.length);setChoice(null);setChecked(false)}}>{t("السؤال التالي","Next question")}<ArrowLeft size={15}/></button></div></div>
    </section>

    <section className="taj-teacher"><div className="taj-teacher-icon"><GraduationCap size={25}/></div><div><span>{t("العلم بالتلقي والمشافهة","LEARNING WITH QUALIFIED GUIDANCE")}</span><h2>{t("التقنية رفيق تعلّمك، والمعلم مرجعك","Technology is your companion. Your teacher is your guide.")}</h2><p>{t("التطبيقات الذكية تساعد على التكرار والمراجعة، أما ضبط الأداء القرآني فيكون بالتلقي عن أهل الاختصاص.","Digital tools can support repetition and revision. Correct Quran recitation is learned through qualified instruction.")}</p></div></section>
    <footer className="taj-footer"><a className="taj-brand" href="#"><span className="taj-brand-icon"><BookOpen size={21}/></span><span><b>{t("معلم التجويد","TAJWEED TEACHER")}</b><small>QURAN & TAJWEED LEARNING</small></span></a><span>{t("اللهم اجعل القرآن ربيع قلوبنا","May the Quran bring life to our hearts")}</span><span>© {new Date().getFullYear()} Tajweed Teacher</span></footer>
  </main>;
}
