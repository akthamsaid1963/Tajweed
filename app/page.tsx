"use client";

import { useRef, useState } from "react";
import {
  BookOpen, ChevronDown, CircleHelp, Headphones, Languages, Menu,
  Mic, Pause, Play, Sparkles, Star, Volume2, Waves, BookMarked,
  GraduationCap, ShieldCheck, ArrowRight, CheckCircle2, Square, Users
} from "lucide-react";

type Language = "en" | "ar";
type Audience = "children" | "adults";

const copy = {
  en: {
    navLearn: "Learn Quran", navTajweed: "Tajweed", navAbout: "How it works", signIn: "Sign in",
    eyebrow: "YOUR PERSONAL QURAN LEARNING COMPANION",
    headline: "Grow closer to the Quran,\none verse at a time.",
    intro: "Build confidence in your recitation with guided practice, trusted reciter references and a learning path made for you.",
    start: "Start learning", explore: "Explore the academy",
    children: "For children", adults: "For adults",
    childrenTitle: "A joyful start with the Quran",
    childrenText: "Short lessons, encouraging practice and progress parents can follow.",
    adultsTitle: "Deepen your recitation",
    adultsText: "Structured Tajweed learning, focused practice and a clear path to improvement.",
    choosePath: "Choose your learning path",
    practiceEyebrow: "YOUR PRACTICE SPACE", practiceTitle: "Listen. Recite. Improve.",
    practiceText: "Choose a reference reciter, listen to the verse, then record your own recitation.",
    surah: "AL-FATIHAH · VERSE 1", reference: "Reference reciter",
    listen: "Listen to reference", record: "Start recording", stop: "Stop recording",
    recording: "Recording in progress…", recordingHint: "Your browser will ask for microphone permission.",
    recorded: "Your recording is ready to play back.", playback: "Play your recording",
    feedbackTitle: "Your learning feedback", feedbackText: "Your practice recording is ready. AI Tajweed assessment will be connected in a future release.",
    feedbackNote: "This prototype does not yet grade pronunciation or issue Tajweed corrections.",
    rules: "Explore Tajweed foundations", rulesText: "Learn the principles step by step with clear examples.",
    makharij: "Makharij", makharijText: "Articulation points", madd: "Madd", maddText: "Elongation", ghunnah: "Ghunnah", ghunnahText: "Nasal sound",
    trusted: "A thoughtful learning experience", trustedText: "Quran text and recitation deserve care. Learning tools should support—not replace—qualified teachers.",
    footer: "Made for every learner. Built with care."
  },
  ar: {
    navLearn: "تعلم القرآن", navTajweed: "التجويد", navAbout: "كيف يعمل", signIn: "تسجيل الدخول",
    eyebrow: "رفيقك الشخصي لتعلّم القرآن الكريم",
    headline: "اقترب من القرآن،\nآيةً بعد آية.",
    intro: "عزّز ثقتك في التلاوة من خلال التدريب الموجّه والاستماع إلى قرّاء موثوقين ومسار تعلّم يناسبك.",
    start: "ابدأ التعلّم", explore: "استكشف الأكاديمية",
    children: "للأطفال", adults: "للكبار",
    childrenTitle: "بداية ممتعة مع القرآن",
    childrenText: "دروس قصيرة وتدريب مشجّع ومتابعة للتقدّم من قِبل الوالدين.",
    adultsTitle: "ارتقِ بتلاوتك",
    adultsText: "تعلّم التجويد بطريقة منظّمة وتدريب مركّز وخطوات واضحة للتحسّن.",
    choosePath: "اختر مسار التعلّم",
    practiceEyebrow: "مساحة التدريب", practiceTitle: "استمع. رتّل. تحسّن.",
    practiceText: "اختر قارئاً مرجعياً، واستمع إلى الآية، ثم سجّل تلاوتك.",
    surah: "سورة الفاتحة · الآية ١", reference: "القارئ المرجعي",
    listen: "استمع إلى التلاوة", record: "ابدأ التسجيل", stop: "إيقاف التسجيل",
    recording: "جارٍ التسجيل…", recordingHint: "سيطلب المتصفح إذناً لاستخدام الميكروفون.",
    recorded: "أصبح التسجيل جاهزاً للاستماع.", playback: "استمع إلى تسجيلك",
    feedbackTitle: "ملاحظات التعلّم", feedbackText: "تسجيلك جاهز. سيتم ربط نظام تقييم التجويد بالذكاء الاصطناعي في إصدار لاحق.",
    feedbackNote: "هذا النموذج لا يقيّم النطق أو يصدر تصحيحات تجويدية بعد.",
    rules: "اكتشف أساسيات التجويد", rulesText: "تعلّم الأحكام خطوة بخطوة مع أمثلة واضحة.",
    makharij: "المخارج", makharijText: "مواضع نطق الحروف", madd: "المد", maddText: "إطالة الصوت", ghunnah: "الغنة", ghunnahText: "الصوت الأنفي",
    trusted: "تجربة تعلّم تراعي الأمانة", trustedText: "نص القرآن والتلاوة يستحقان العناية. أدوات التعلّم تدعم المعلّمين المؤهلين ولا تحلّ محلّهم.",
    footer: "لكل متعلّم. صُمّم بعناية."
  }
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [audience, setAudience] = useState<Audience>("adults");
  const [reciter, setReciter] = useState("Al-Hussary");
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [activeLesson, setActiveLesson] = useState(0);
  const [quizChoice, setQuizChoice] = useState("");
  const [quizChecked, setQuizChecked] = useState(false);
  const lessons = [
    { title: "Ghunnah", arabic: "الغُنَّة", tag: "Nasal resonance", body: "A nasal sound held for two counts in its well-known places, including نّ and مّ (noon and meem with shaddah).", example: "إِنَّ", tip: "Let the sound resonate gently through the nose without exaggerating it." },
    { title: "Madd Ṭabīʿī", arabic: "المَدّ الطبيعي", tag: "Natural elongation", body: "The natural madd is held for two counts when a madd letter is not followed by a hamzah or sukoon.", example: "قَالَ", tip: "Keep the length even and steady; count two beats." },
    { title: "Iẓhār Ḥalqī", arabic: "الإظهار الحلقي", tag: "Clear pronunciation", body: "When نْ or tanween is followed by one of the six throat letters ء ه ع ح غ خ, pronounce the noon sound clearly.", example: "مِنْ هَادٍ", tip: "Make the noon clear without merging it into the following letter." }
  ];
  const quizQuestion = "In مِنْ يَعْمَلْ, what happens to the noon sākinah?";
  const quizOptions = ["Iẓhār (clear pronunciation)", "Idghām with ghunnah (merge with nasal sound)", "Iqlāb (change to a meem sound)", "Ikhfā’ (concealment)"];

  const t = copy[language];
  const isArabic = language === "ar";

  async function toggleRecording() {
    setError("");
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      streamRef.current?.getTracks().forEach(track => track.stop());
      setRecording(false);
      return;
    }
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError("Microphone recording requires HTTPS or localhost in a supported browser.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = event => { if (event.data.size > 0) chunks.push(event.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
      };
      recorder.start();
      recorderRef.current = recorder;
      setRecording(true);
    } catch {
      setError("Microphone access was not granted. Please check your browser permissions.");
    }
  }

  return (
    <main dir={isArabic ? "rtl" : "ltr"} className={isArabic ? "arabic" : ""}>
      <div className="announcement"><Sparkles size={14} /> {isArabic ? "رحلتك في تعلّم القرآن تبدأ هنا" : "A more thoughtful way to learn and practice Quran"} <span>✦</span></div>
      <header className="site-header container">
        <a className="brand" href="#" aria-label="Quran AI Academy home">
          <span className="brand-mark"><BookOpen size={23}/></span>
          <span><strong>معلم التجويد</strong><small>QURAN AI ACADEMY</small></span>
        </a>
        <nav className="desktop-nav">
          <a href="#practice">{t.navLearn}</a><a href="#tajweed">{t.navTajweed}</a><a href="#about">{t.navAbout}</a>
        </nav>
        <div className="header-actions">
          <button className="language-button" onClick={() => setLanguage(language === "en" ? "ar" : "en")}><Languages size={17}/>{isArabic ? "English" : "العربية"}</button>
          <a className="sign-in" href="#practice">{t.signIn}</a>
          <button className="mobile-menu" aria-label="Open navigation"><Menu/></button>
        </div>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> {t.eyebrow}</div>
          <h1>{t.headline.split("\n").map((line, i) => <span key={i}>{line}{i === 0 && <br/>}</span>)}</h1>
          <p className="hero-description">{t.intro}</p>
          <div className="hero-buttons"><a className="button-primary" href="#practice">{t.start}<ArrowRight size={17}/></a><a className="button-quiet" href="#paths">{t.explore}</a></div>
          <div className="hero-proof"><span className="proof-icon"><ShieldCheck size={17}/></span><span>{isArabic ? "تعلّم هادف لجميع الأعمار" : "A welcoming space for every age and level"}</span></div>
        </div>
        <div className="hero-art">
          <div className="art-glow"/>
          <div className="quran-card">
            <div className="quran-card-top"><span>۞</span><span>{isArabic ? "آيات للتدبّر" : "A MOMENT TO REFLECT"}</span><span>۞</span></div>
            <div className="ornament-line"/>
            <div className="arabic-verse" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
            <div className="verse-translation">{isArabic ? "بسم الله الرحمن الرحيم" : "In the name of Allah, the Most Compassionate, Most Merciful."}</div>
            <div className="ornament-line bottom-line"/>
            <div className="verse-reference">{isArabic ? "سورة الفاتحة · ١" : "AL-FATIHAH · 1"}</div>
          </div>
          <div className="floating-note note-top"><span className="note-icon"><Headphones size={17}/></span><span><b>{isArabic ? "استمع وتعلّم" : "Listen & learn"}</b><small>{isArabic ? "على مهل" : "At your own pace"}</small></span></div>
          <div className="floating-note note-bottom"><span className="note-icon gold"><Star size={17}/></span><span><b>{isArabic ? "خطوة كل يوم" : "One step each day"}</b><small>{isArabic ? "رحلة مستمرة" : "A lifelong journey"}</small></span></div>
        </div>
      </section>

      <section id="paths" className="paths-section">
        <div className="container">
          <div className="section-heading"><div className="eyebrow">{t.choosePath}</div><h2>{isArabic ? "مسار يناسب مرحلتك" : "A learning path for every stage"}</h2><p>{isArabic ? "تجربة مصمّمة لتناسب احتياجات كل متعلّم." : "Separate experiences, thoughtfully designed for different learners."}</p></div>
          <div className="path-grid">
            <button className={`path-card children-card ${audience === "children" ? "selected" : ""}`} onClick={() => setAudience("children")}>
              <span className="path-icon child-icon"><Star size={23}/></span><span className="path-label">{t.children}</span><h3>{t.childrenTitle}</h3><p>{t.childrenText}</p><span className="path-link">{isArabic ? "اختر مسار الأطفال" : "Explore children's path"} <ArrowRight size={16}/></span>
            </button>
            <button className={`path-card adult-card ${audience === "adults" ? "selected" : ""}`} onClick={() => setAudience("adults")}>
              <span className="path-icon adult-icon"><GraduationCap size={24}/></span><span className="path-label">{t.adults}</span><h3>{t.adultsTitle}</h3><p>{t.adultsText}</p><span className="path-link">{isArabic ? "اختر مسار الكبار" : "Explore adults' path"} <ArrowRight size={16}/></span>
            </button>
          </div>
        </div>
      </section>

      <section id="practice" className="practice-section container">
        <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot"/>{t.practiceEyebrow}</div><h2>{t.practiceTitle}</h2><p>{t.practiceText}</p></div>
        <div className="practice-layout">
          <div className="practice-main">
            <div className="practice-topline"><span>{t.surah}</span><span className="live-tag"><span/> {isArabic ? "تدريب" : "PRACTICE"}</span></div>
            <div className="practice-verse" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
            <div className="practice-translation">{isArabic ? "بسم الله الرحمن الرحيم" : "In the name of Allah, the Most Compassionate, Most Merciful."}</div>
            <div className="practice-divider"/>
            <label className="field-label" htmlFor="reciter">{t.reference}</label>
            <div className="select-wrap"><select id="reciter" value={reciter} onChange={e => setReciter(e.target.value)}><option>Al-Hussary</option><option>Al-Minshawi</option><option>Abdul Basit</option><option>Mishary Alafasy</option></select><ChevronDown size={17}/></div>
            <div className="practice-controls">
              <button className="button-outline" onClick={() => setError(isArabic ? "سيتم توفير تسجيلات القرّاء بعد ربط مكتبة الصوت." : "Reciter audio will be available when the licensed audio library is connected.")}><Play size={16}/>{t.listen}</button>
              <button className={`button-record ${recording ? "is-recording" : ""}`} onClick={toggleRecording}>{recording ? <Square size={15}/> : <Mic size={17}/>} {recording ? t.stop : t.record}</button>
            </div>
            <div className="recording-status">{recording && <><span className="recording-dot"/>{t.recording}</>}{!recording && audioBlob && <><CheckCircle2 size={15}/>{t.recorded}</>}{!recording && !audioBlob && <span>{t.recordingHint}</span>}</div>
            {audioUrl && <audio className="audio-player" controls src={audioUrl}>{t.playback}</audio>}
            {error && <p className="error-message" role="status">{error}</p>}
          </div>
          <aside className="feedback-card">
            <div className="feedback-icon"><Waves size={21}/></div><div className="feedback-kicker">{isArabic ? "مساعد التعلّم" : "YOUR LEARNING ASSISTANT"}</div><h3>{t.feedbackTitle}</h3><p>{t.feedbackText}</p>
            <div className="feedback-divider"/>
            <div className="feedback-disclaimer"><CircleHelp size={17}/><span>{t.feedbackNote}</span></div>
          </aside>
        </div>
      </section>

      <section id="tajweed" className="tajweed-section">
        <div className="container">
          <div className="section-heading"><div className="eyebrow">{isArabic ? "تعلّم بثبات" : "BUILD YOUR FOUNDATION"}</div><h2>{t.rules}</h2><p>{t.rulesText}</p></div>
          <div className="rule-grid">
            <div className="rule-card"><span className="rule-arabic">مَخَارِج</span><h3>{t.makharij}</h3><p>{t.makharijText}</p></div>
            <div className="rule-card"><span className="rule-arabic">مَــــدّ</span><h3>{t.madd}</h3><p>{t.maddText}</p></div>
            <div className="rule-card"><span className="rule-arabic">غُنَّة</span><h3>{t.ghunnah}</h3><p>{t.ghunnahText}</p></div>
          </div>
          <div className="learning-lab">
            <div className="lab-heading"><div><span className="lab-kicker">INTERACTIVE TAJWEED LAB</span><h3>Explore a rule</h3><p>Select a lesson to see its meaning, example and practice tip.</p></div><span className="lab-symbol">۞</span></div>
            <div className="lesson-tabs" role="tablist" aria-label="Tajweed lessons">
              {lessons.map((lesson, index) => <button key={lesson.title} role="tab" aria-selected={activeLesson === index} className={activeLesson === index ? "lesson-tab active" : "lesson-tab"} onClick={() => setActiveLesson(index)}>{lesson.title}</button>)}
            </div>
            <article className="lesson-detail">
              <div><span className="lesson-tag">{lessons[activeLesson].tag}</span><h4>{lessons[activeLesson].arabic}</h4><p>{lessons[activeLesson].body}</p><div className="practice-tip"><strong>Practice tip</strong><span>{lessons[activeLesson].tip}</span></div></div>
              <div className="lesson-example"><small>READ THE EXAMPLE</small><span lang="ar" dir="rtl">{lessons[activeLesson].example}</span><small>Practise slowly with a qualified teacher.</small></div>
            </article>
            <div className="quiz-panel">
              <div className="quiz-top"><span className="lab-kicker">QUICK KNOWLEDGE CHECK</span><span className="quiz-count">1 QUESTION</span></div>
              <h4>{quizQuestion}</h4>
              <div className="quiz-options">{quizOptions.map(option => <button key={option} className={quizChoice === option ? "quiz-option chosen" : "quiz-option"} onClick={() => { setQuizChoice(option); setQuizChecked(false); }}><span className="option-dot"/>{option}</button>)}</div>
              <div className="quiz-actions"><button className="quiz-check" disabled={!quizChoice} onClick={() => setQuizChecked(true)}>Check answer</button><button className="quiz-reset" onClick={() => { setQuizChoice(""); setQuizChecked(false); }}>Try again</button></div>
              {quizChecked && <p className={quizChoice === quizOptions[1] ? "quiz-feedback correct" : "quiz-feedback incorrect"} role="status">{quizChoice === quizOptions[1] ? "Correct! Noon sākinah before ي is merged with ghunnah (idghām bi-ghunnah)." : "Not quite. The letter ي is one of the idghām letters paired with ghunnah. Try again and review the rule."}</p>}
            </div>
            <p className="lab-note">Learning aid: examples are for study and should be practised with a qualified Quran teacher. Recitation details can vary by riwāyah.</p>
          </div>
        </div>
      </section>

      <section id="about" className="trust-section container">
        <div className="trust-icon"><BookMarked size={25}/></div><div><h2>{t.trusted}</h2><p>{t.trustedText}</p></div>
      </section>
      <footer className="site-footer"><div className="container footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark"><BookOpen size={20}/></span><span><strong>Quran AI</strong><small>ACADEMY</small></span></a><span>{t.footer}</span><span>© {new Date().getFullYear()} Quran AI Academy</span></div></footer>
    </main>
  );
}