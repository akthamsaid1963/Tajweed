"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
declare global { interface Window { onYouTubeIframeAPIReady?: () => void; } }
type VerseMark = { time: number; verse: number };
type VerseMarks = Record<string, VerseMark[]>;
const MARKS_STORAGE_KEY = "tuhfat-al-atfal-verse-marks-v1";
// Verified from the supplied transcript for the first introduction recording.
// Additional verse starts should only be added after listening and checking them.
const DEFAULT_MARKS: VerseMarks = {
  RvsoVBig1i8: [{ time: 52.74, verse: 1 }],
};

const poem: [string, string][] = [
  [
    "يَقُولُ رَاجِي رَحْمَةِ الْغَفُورِ",
    "دَوْمًا سُلَيْمَانُ هُوَ الْجَمْزُورِي"
  ],
  [
    "الْحَمْدُ لِلَّهِ مُصَلِّيًا عَلَى",
    "مُحَمَّدٍ وَآلِهِ وَمَنْ تَلَا"
  ],
  [
    "وَبَعْدُ هَذَا النَّظْمُ لِلْمُرِيدِ",
    "فِي النُّونِ وَالتَّنْوِينِ وَالْمُدُودِ"
  ],
  [
    "سَمَّيْتُهُ بِتُحْفَةِ الْأَطْفَالِ",
    "عَنْ شَيْخِنَا الْمَيْهِيِّ ذِي الْكَمَالِ"
  ],
  [
    "أَرْجُو بِهِ أَنْ يَنْفَعَ الطُّلَّابَا",
    "وَالْأَجْرَ وَالْقَبُولَ وَالثَّوَابَا"
  ],
  [
    "لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ",
    "أَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي"
  ],
  [
    "فَالْأَوَّلُ الْإِظْهَارُ قَبْلَ أَحْرُفِ",
    "لِلْحَلْقِ سِتٌّ رُتِّبَتْ فَلْتَعْرِفِ"
  ],
  [
    "هَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ",
    "مُهْمَلَتَانِ ثُمَّ غَيْنٌ خَاءُ"
  ],
  [
    "وَالثَّانِ إِدْغَامٌ بِسِتَّةٍ أَتَتْ",
    "فِي يَرْمَلُونَ عِنْدَهُمْ قَدْ ثَبَتَتْ"
  ],
  [
    "لَكِنَّهَا قِسْمَانِ قِسْمٌ يُدْغَمَا",
    "فِيهِ بِغُنَّةٍ بِيَنْمُو عُلِمَا"
  ],
  [
    "إِلَّا إِذَا كَانَا بِكِلْمَةٍ فَلَا",
    "تُدْغِمْ كَدُنْيَا ثُمَّ صِنْوَانٌ تَلَا"
  ],
  [
    "وَالثَّانِ إِدْغَامٌ بِغَيْرِ غُنَّةْ",
    "فِي اللَّامِ وَالرَّا ثُمَّ كَرِّرَنَّهْ"
  ],
  [
    "وَالثَّالِثُ الْإِقْلَابُ عِنْدَ الْبَاءِ",
    "مِيمًا بِغُنَّةٍ مَعَ الْإِخْفَاءِ"
  ],
  [
    "وَالرَّابِعُ الْإِخْفَاءُ عِنْدَ الْفَاضِلِ",
    "مِنَ الْحُرُوفِ وَاجِبٌ لِلْفَاضِلِ"
  ],
  [
    "فِي خَمْسَةٍ مِنْ بَعْدِ عَشْرٍ رَمْزُهَا",
    "فِي كِلْمِ هَذَا الْبَيْتِ قَدْ ضَمَّنْتُهَا"
  ],
  [
    "صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا",
    "دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا"
  ],
  [
    "وَغُنَّ مِيمًا ثُمَّ نُونًا شُدِّدَا",
    "وَسَمِّ كُلًّا حَرْفَ غُنَّةٍ بَدَا"
  ],
  [
    "وَالْمِيمُ إِنْ تَسْكُنْ تَجِي قَبْلَ الْهِجَا",
    "لَا أَلِفٍ لَيِّنَةٍ لِذِي الْحِجَا"
  ],
  [
    "أَحْكَامُهَا ثَلَاثَةٌ لِمَنْ ضَبَطْ",
    "إِخْفَاءٌ ادْغَامٌ وَإِظْهَارٌ فَقَطْ"
  ],
  [
    "فَالْأَوَّلُ الْإِخْفَاءُ عِنْدَ الْبَاءِ",
    "وَسَمِّهِ الشَّفَوِيَّ لِلْقُرَّاءِ"
  ],
  [
    "وَالثَّانِ إِدْغَامٌ بِمِثْلِهَا أَتَى",
    "وَسَمِّ إِدْغَامًا صَغِيرًا يَا فَتَى"
  ],
  [
    "وَالثَّالِثُ الْإِظْهَارُ فِي الْبَقِيَّةْ",
    "مِنْ أَحْرُفٍ وَسَمِّهَا شَفَوِيَّهْ"
  ],
  [
    "وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي",
    "لِقُرْبِهَا وَلِاتِّحَادِ فَاعْرِفِ"
  ],
  [
    "لِلَامِ أَلْ حَالَانِ قَبْلَ الْأَحْرُفِ",
    "أُولَاهُمَا إِظْهَارُهَا فَلْتَعْرِفِ"
  ],
  [
    "قَبْلَ ارْبَعٍ مَعْ عَشْرَةٍ خُذْ عِلْمَهُ",
    "مِنْ إِبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ"
  ],
  [
    "ثَانِيهِمَا إِدْغَامُهَا فِي أَرْبَعِ",
    "وَعَشْرَةٍ أَيْضًا وَرَمْزَهَا فَعِ"
  ],
  [
    "طِبْ ثُمَّ صِلْ رَحِمًا تَفُزْ ضِفْ ذَا نِعَمْ",
    "دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ"
  ],
  [
    "وَاللَّامَ الْأُولَى سَمِّهَا قَمْرِيَّهْ",
    "وَاللَّامَ الْأُخْرَى سَمِّهَا شَمْسِيَّهْ"
  ],
  [
    "وَأَظْهِرَنَّ لَامَ فِعْلٍ مُطْلَقًا",
    "فِي نَحْوِ قُلْ نَعَمْ وَقُلْنَا وَالْتَقَى"
  ],
  [
    "إِنْ فِي الصِّفَاتِ وَالْمَخَارِجِ اتَّفَقْ",
    "حَرْفَانِ فَالْمِثْلَانِ فِيهِمَا أَحَقْ"
  ],
  [
    "وَإِنْ يَكُونَا مَخْرَجًا تَقَارَبَا",
    "وَفِي الصِّفَاتِ اخْتَلَفَا يُلَقَّبَا"
  ],
  [
    "مُتَقَارِبَيْنِ أَوْ يَكُونَا اتَّفَقَا",
    "فِي مَخْرَجٍ دُونَ الصِّفَاتِ حُقِّقَا"
  ],
  [
    "بِالْمُتَجَانِسَيْنِ ثُمَّ إِنْ سَكَنْ",
    "أَوَّلُ كُلٍّ فَالصَّغِيرَ سَمِّيَنْ"
  ],
  [
    "أَوْ حُرِّكَ الْحَرْفَانِ فِي كُلٍّ فَقُلْ",
    "كُلٌّ كَبِيرٌ وَافْهَمَنْهُ بِالْمُثُلْ"
  ],
  [
    "وَالْمَدُّ أَصْلِيٌّ وَفَرْعِيٌّ لَهُ",
    "وَسَمِّ أَوَّلًا طَبِيعِيًّا وَهُو"
  ],
  [
    "مَا لَا تَوَقُّفٌ لَهُ عَلَى سَبَبْ",
    "وَلَا بِدُونِهِ الْحُرُوفُ تُجْتَلَبْ"
  ],
  [
    "بَلْ أَيُّ حَرْفٍ غَيْرِ هَمْزٍ أَوْ سُكُونْ",
    "جَا بَعْدَ مَدٍّ فَالطَّبِيعِيَّ يَكُونْ"
  ],
  [
    "وَالْآخَرُ الْفَرْعِيُّ مَوْقُوفٌ عَلَى",
    "سَبَبْ كَهَمْزٍ أَوْ سُكُونٍ مُسْجَلَا"
  ],
  [
    "حُرُوفُهُ ثَلَاثَةٌ فَعِيهَا",
    "مِنْ لَفْظِ وَايٍ وَهْيَ فِي نُوحِيهَا"
  ],
  [
    "وَالْكَسْرُ قَبْلَ الْيَا وَقَبْلَ الْوَاوِ ضَمْ",
    "شَرْطٌ وَفَتْحٌ قَبْلَ أَلْفٍ يُلْتَزَمْ"
  ],
  [
    "وَاللِّينُ مِنْهَا الْيَا وَوَاوٌ سُكِنَا",
    "إِنِ انْفِتَاحٌ قَبْلَ كُلٍّ أُعْلِنَا"
  ],
  [
    "لِلْمَدِّ أَحْكَامٌ ثَلَاثَةٌ تَدُومْ",
    "وَهْيَ الْوُجُوبُ وَالْجَوَازُ وَاللُّزُومْ"
  ],
  [
    "فَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدْ",
    "فِي كِلْمَةٍ وَذَا بِمُتَّصِلْ يُعَدْ"
  ],
  [
    "وَجَائِزٌ مَدٌّ وَقَصْرٌ إِنْ فُصِلْ",
    "كُلٌّ بِكِلْمَةٍ وَهَذَا الْمُنْفَصِلْ"
  ],
  [
    "وَمِثْلُ ذَا إِنْ عَرَضَ السُّكُونُ",
    "وَقْفًا كَتَعْلَمُونَ نَسْتَعِينُ"
  ],
  [
    "أَوْ قُدِّمَ الْهَمْزُ عَلَى الْمَدِّ وَذَا",
    "بَدَلْ كَآمَنُوا وَإِيمَانًا خُذَا"
  ],
  [
    "وَلَازِمٌ إِنِ السُّكُونُ أُصِّلَا",
    "وَصْلًا وَوَقْفًا بَعْدَ مَدٍّ طُوِّلَا"
  ],
  [
    "أَقْسَامُ لَازِمٍ لَدَيْهِمْ أَرْبَعَةْ",
    "وَتِلْكَ كِلْمِيٌّ وَحَرْفِيٌّ مَعَهْ"
  ],
  [
    "كِلَاهُمَا مُخَفَّفٌ مُثَقَّلُ",
    "فَهَذِهِ أَرْبَعَةٌ تُفَصَّلُ"
  ],
  [
    "فَإِنْ بِكِلْمَةٍ سُكُونٌ اجْتَمَعْ",
    "مَعْ حَرْفِ مَدٍّ فَهْوَ كِلْمِيٌّ وَقَعْ"
  ],
  [
    "أَوْ فِي ثُلَاثِيِّ الْحُرُوفِ وُجِدَا",
    "وَالْمَدُّ وَسْطُهُ فَحَرْفِيٌّ بَدَا"
  ],
  [
    "كِلَاهُمَا مُثَقَّلٌ إِنْ أُدْغِمَا",
    "مُخَفَّفٌ كُلٌّ إِذَا لَمْ يُدْغَمَا"
  ],
  [
    "وَاللَّازِمُ الْحَرْفِيُّ أَوَّلَ السُّوَرْ",
    "وُجُودُهُ وَفِي ثَمَانٍ انْحَصَرْ"
  ],
  [
    "يَجْمَعُهَا حُرُوفُ كَمْ عَسَلْ نَقَصْ",
    "وَعَيْنُ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصْ"
  ],
  [
    "وَمَا سِوَى الْحَرْفِ الثُّلَاثِيِّ لَا أَلِفْ",
    "فَمَدُّهُ مَدٌّ طَبِيعِيٌّ أُلِفْ"
  ],
  [
    "وَذَاكَ أَيْضًا فِي فَوَاتِحِ السُّوَرْ",
    "فِي لَفْظِ حَيٌّ طَاهِرٌ قَدِ انْحَصَرْ"
  ],
  [
    "وَيَجْمَعُ الْفَوَاتِحَ الْأَرْبَعْ عَشَرْ",
    "صِلْهُ سُحَيْرًا مَنْ قَطَعْكَ ذَا اشْتَهَرْ"
  ],
  [
    "وَتَمَّ ذَا النَّظْمُ بِحَمْدِ اللَّهِ",
    "عَلَى تَمَامِهِ بِلَا تَنَاهِي"
  ],
  [
    "أَبْيَاتُهُ نَدٌّ بَدَا لِذِي النُّهَى",
    "تَارِيخُهَا بُشْرَى لِمَنْ يُتْقِنُهَا"
  ],
  [
    "ثُمَّ الصَّلَاةُ وَالسَّلَامُ أَبَدَا",
    "عَلَى خِتَامِ الْأَنْبِيَاءِ أَحْمَدَا"
  ],
  [
    "وَالْآلِ وَالصَّحْبِ وَكُلِّ تَابِعِ",
    "وَكُلِّ قَارِئٍ وَكُلِّ سَامِعِ"
  ]
];
const sections = [
  { from: 1, to: 5, title: "المقدمة" },
  { from: 6, to: 17, title: "أحكام النون الساكنة والتنوين والغنة" },
  { from: 18, to: 23, title: "أحكام الميم الساكنة" },
  { from: 24, to: 29, title: "لام التعريف ولام الفعل" },
  { from: 30, to: 34, title: "المتماثلان والمتقاربان والمتجانسان" },
  { from: 35, to: 42, title: "أقسام المد" },
  { from: 43, to: 47, title: "أحكام المد" },
  { from: 48, to: 61, title: "أقسام المد اللازم وخاتمة النظم" }
];

export default function TuhfatAlAtfalPage() {
  const [query, setQuery] = useState("");
  const [activeVerse, setActiveVerse] = useState(1);
  const [marks, setMarks] = useState<VerseMarks>(DEFAULT_MARKS);
  const [videoId, setVideoId] = useState("");
  const [playerReady, setPlayerReady] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const playerRef = useRef<any>(null);
  const marksRef = useRef<VerseMarks>({});
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MARKS_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as VerseMarks;
      // Keep shared defaults for all visitors, while allowing local calibration
      // marks for the same verse to override them in this browser.
      const merged: VerseMarks = { ...DEFAULT_MARKS, ...parsed };
      for (const [id, defaults] of Object.entries(DEFAULT_MARKS)) {
        const local = parsed[id] ?? [];
        const localVerses = new Set(local.map((mark) => mark.verse));
        merged[id] = [...defaults.filter((mark) => !localVerses.has(mark.verse)), ...local]
          .sort((a, b) => a.time - b.time);
      }
      setMarks(merged);
    } catch { /* Ignore malformed local data. */ }
  }, []);
  useEffect(() => { marksRef.current = marks; }, [marks]);
  useEffect(() => {
    let cancelled = false;
    const mountPlayer = () => { if (cancelled || !window.YT?.Player) return; playerRef.current = new window.YT.Player(document.getElementById("tuhfat-youtube-player")!, { width:"100%", height:"100%", playerVars:{listType:"playlist",list:"PLwel5ubeaOfCAYg38nU4xH2ocF_Rroz9R",playsinline:1,rel:0}, events:{onReady:()=>{if(!cancelled)setPlayerReady(true);},onStateChange:()=>{const id=playerRef.current?.getVideoData?.()?.video_id;if(id)setVideoId(id);}} }); };
    if (window.YT?.Player) mountPlayer(); else { const previous = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { previous?.(); mountPlayer(); }; const script = document.createElement("script"); script.src = "https://www.youtube.com/iframe_api"; script.async = true; document.head.appendChild(script); }
    return () => { cancelled=true; playerRef.current?.destroy?.(); playerRef.current=null; };
  }, []);
  useEffect(() => {
    if (!playerReady) return;
    // Polling the YouTube player also catches seeks and playlist transitions,
    // not only the normal PLAYING state.
    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player?.getCurrentTime || !player?.getVideoData) return;
      const id = player.getVideoData()?.video_id;
      const time = player.getCurrentTime();
      if (!id || !Number.isFinite(time)) return;

      setVideoId((previousId) => previousId === id ? previousId : id);
      setPlaybackTime(time);

      const videoMarks = [...(marksRef.current[id] ?? [])].sort((a, b) => a.time - b.time);
      // Select the latest verse marker at or before the playhead. Reset to the
      // first marked verse when the viewer seeks before the first marker.
      const current = videoMarks.filter((mark) => mark.time <= time).at(-1);
      const nextVerse = current?.verse ?? videoMarks[0]?.verse;
      if (nextVerse) setActiveVerse((previousVerse) => previousVerse === nextVerse ? previousVerse : nextVerse);
    }, 200);
    return () => window.clearInterval(timer);
  }, [playerReady]);
  const recordVerseMark = () => { const player=playerRef.current;const id=player?.getVideoData?.()?.video_id;const time=player?.getCurrentTime?.();if(!id||!Number.isFinite(time))return;setMarks(previous=>{const next={...previous,[id]:[...(previous[id]??[]).filter(mark=>mark.verse!==activeVerse),{time:Number(time.toFixed(2)),verse:activeVerse}].sort((a,b)=>a.time-b.time)};marksRef.current=next;try{window.localStorage.setItem(MARKS_STORAGE_KEY,JSON.stringify(next));}catch{/* Ignore storage errors. */}return next;});};
  const removeVideoMarks = () => { if(!videoId)return;setMarks(previous=>{const next={...previous};delete next[videoId];marksRef.current=next;try{window.localStorage.setItem(MARKS_STORAGE_KEY,JSON.stringify(next));}catch{/* Ignore storage errors. */}return next;});};
  useEffect(() => {
    document.getElementById(`tuhfat-verse-${activeVerse}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activeVerse]);
  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return poem.map((verse, index) => ({ verse, number: index + 1 }));
    return poem.map((verse, index) => ({ verse, number: index + 1 }))
      .filter(({ verse, number }) => verse.join(" ").includes(q) || String(number).includes(q));
  }, [query]);

  return (
    <main dir="rtl" lang="ar" style={{minHeight:"100vh",background:"#f7f5ef",color:"#203b30",padding:"28px 16px 64px"}}>
      <div style={{maxWidth:900,margin:"0 auto"}}>
        <nav aria-label="روابط التنقل" style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:24}}>
          <Link href="/" style={{color:"#47745a",textDecoration:"none",fontWeight:700}}>← العودة إلى الصفحة الرئيسية</Link>
          <Link href="/en/tuhfat-al-atfal" lang="en" dir="ltr" style={{color:"#47745a",textDecoration:"none",fontWeight:700}}>Read the English study guide →</Link>
        </nav>
        <header style={{textAlign:"center",padding:"36px 20px",borderRadius:24,background:"linear-gradient(135deg,#e9efe5,#f4ead8)",border:"1px solid #d8dfd1",marginBottom:24}}>
          <div style={{fontSize:14,color:"#8b7040",letterSpacing:".08em",marginBottom:12}}>مَتْنٌ فِي عِلْمِ التَّجْوِيدِ</div>
          <h1 style={{fontSize:"clamp(26px,5vw,42px)",lineHeight:1.6,margin:"0 0 12px",fontFamily:"serif"}}>مَتْنُ تُحْفَةِ الأَطْفَالِ</h1>
          <p style={{fontSize:"clamp(17px,3vw,22px)",lineHeight:1.9,margin:0}}>في علم التجويد للشيخ سليمان بن حسين الجمزوري</p>
          <p style={{fontSize:14,color:"#657568",margin:"12px 0 0"}}>منظومة تعليمية · ٦١ بيتًا</p>
        </header>

        <section style={{background:"#fff",border:"1px solid #e4e3da",borderRadius:18,padding:18,marginBottom:24}}>
          <h2 style={{fontSize:19,margin:"0 0 8px"}}>عن المنظومة</h2>
          <p style={{lineHeight:2,margin:0,color:"#526458"}}>منظومة تحفة الأطفال والغلمان في تجويد القرآن للإمام سليمان بن حسين الجمزوري، وتتناول جملة من أبواب التجويد، منها أحكام النون الساكنة والتنوين، والميم الساكنة، واللامات، والمدود.</p>
        </section>

        <section aria-labelledby="tuhfat-audio-title" style={{background:"#fffdf6",border:"1px solid #d8d0b9",borderTop:"5px solid #398b89",borderRadius:18,padding:20,marginBottom:24,boxShadow:"0 5px 16px rgba(32,59,48,.04)"}}>
          <div style={{color:"#98733b",fontSize:12,fontWeight:850,letterSpacing:".08em"}}>استمع وطبّق</div>
          <h2 id="tuhfat-audio-title" style={{color:"#286c70",fontFamily:"serif",fontSize:25,margin:"8px 0"}}>تلاوة وشرح الشيخ ياسر القرشي</h2>
          <p style={{color:"#53675a",lineHeight:1.9,margin:"0 0 16px"}}>استمع إلى قائمة التشغيل، ثم راجع أبيات المنظومة وتدرّب على أحكام التجويد مع معلّم متقن. قد لا يقابل كل مقطع بيتًا أو قسمًا بعينه.</p>
          <div style={{position:"relative",width:"100%",aspectRatio:"16 / 9",background:"#172d27",overflow:"hidden",borderRadius:12}}>
            <div id="tuhfat-youtube-player" style={{position:"absolute",inset:0,width:"100%",height:"100%"}} />
          </div>
          <div style={{marginTop:16,padding:14,border:"1px solid #d5dfd1",borderRadius:12,background:"#f5f8f2"}}>
            <div style={{fontWeight:800,color:"#28533c",marginBottom:6}}>ضبط تزامن الأبيات</div>
            <p style={{fontSize:13,lineHeight:1.9,color:"#586b5c",margin:"0 0 10px"}}>لضبط التزامن مرة واحدة لكل مقطع: شغّل إنشاد الشيخ، واختر رقم البيت الجاري، ثم اضغط «تسجيل بداية البيت» مع أول لفظ منه. كرر ذلك عند بداية كل بيت. بعد حفظ العلامات، سيتحرك التظليل تلقائيًا مع التشغيل، والإيقاف، والاستئناف، والتنقل داخل المقطع. يمكنك إعادة تسجيل أي بيت لتصحيح توقيته.</p>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
              <button type="button" onClick={recordVerseMark} disabled={!playerReady || !videoId} style={{padding:"10px 14px",border:0,borderRadius:9,background:"#315d45",color:"#fff",fontWeight:800,cursor:"pointer"}}>تسجيل بداية البيت {activeVerse}</button>
              <button type="button" onClick={removeVideoMarks} disabled={!videoId || !(marks[videoId]?.length)} style={{padding:"10px 14px",border:"1px solid #c9d5c6",borderRadius:9,background:"#fff",color:"#526458",fontWeight:700,cursor:"pointer"}}>مسح توقيتات هذا المقطع</button>
            </div>
            <div style={{fontSize:12,color:"#6c7c6d",marginTop:9}}>{playerReady ? (videoId ? "المقطع الحالي: " + videoId + " · توقيت التشغيل " + playbackTime.toFixed(1) + " ثانية · العلامات المسجلة: " + (marks[videoId]?.length ?? 0) : "شغّل القائمة لتحديد المقطع الحالي.") : "جارٍ تجهيز مشغّل يوتيوب…"}</div>
            <p style={{fontSize:12,lineHeight:1.8,color:"#788477",margin:"8px 0 0"}}>تُحفظ العلامات في هذا المتصفح فقط في هذه المرحلة؛ لن تظهر تلقائيًا على أجهزة الزوار الآخرين حتى تُراجع التوقيتات وتُضاف إلى بيانات الموقع.</p>
          </div>
          <p style={{margin:"14px 0 0",fontSize:14}}>
            <a href="https://www.youtube.com/playlist?list=PLwel5ubeaOfCAYg38nU4xH2ocF_Rroz9R" target="_blank" rel="noreferrer" style={{color:"#315d45",fontWeight:750}}>فتح قائمة التشغيل على يوتيوب</a>
          </p>
        </section>

        <section aria-label="التنقل بين الأبيات أثناء التلاوة" style={{background:"#eef4ed",border:"1px solid #cfddce",borderRadius:16,padding:16,marginBottom:22}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:12}}>
            <div>
              <div style={{fontSize:13,color:"#607765",fontWeight:700}}>متابعة الأبيات</div>
              <div aria-live="polite" style={{fontSize:20,fontWeight:800,color:"#28533c"}}>البيت {activeVerse} من {poem.length}</div>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <button type="button" onClick={()=>setActiveVerse(v=>Math.max(1,v-1))} disabled={activeVerse===1} style={{padding:"10px 16px",borderRadius:10,border:"1px solid #b9cbb8",background:activeVerse===1?"#e5e9e3":"#fff",color:"#28533c",fontWeight:750,cursor:activeVerse===1?"not-allowed":"pointer"}}>السابق</button>
              <button type="button" onClick={()=>setActiveVerse(v=>Math.min(poem.length,v+1))} disabled={activeVerse===poem.length} style={{padding:"10px 16px",borderRadius:10,border:0,background:activeVerse===poem.length?"#aab8aa":"#315d45",color:"#fff",fontWeight:750,cursor:activeVerse===poem.length?"not-allowed":"pointer"}}>التالي</button>
            </div>
          </div>
          <input aria-label="اختيار رقم البيت" type="range" min="1" max={poem.length} value={activeVerse} onChange={(e)=>setActiveVerse(Number(e.target.value))} style={{width:"100%",accentColor:"#398b89"}} />
          <p style={{fontSize:12,color:"#788477",lineHeight:1.8,margin:"8px 0 0"}}>يمكنك اختيار البيت من الشريط أو الضغط على البيت المطلوب. عند وجود توقيتات محفوظة للمقطع، يتبع التظليل موضع التشغيل تلقائيًا ويعود إلى البيت الصحيح عند تقديم التسجيل أو إرجاعه.</p>
        </section>

        <label htmlFor="verse-search" style={{display:"block",fontWeight:700,marginBottom:8}}>البحث في الأبيات</label>
        <input id="verse-search" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="ابحث بكلمة أو رقم البيت..." style={{width:"100%",boxSizing:"border-box",padding:"13px 15px",border:"1px solid #d8dfd1",borderRadius:12,fontSize:16,background:"#fff",marginBottom:24}} />

        {sections.map((section) => {
          const verses = filtered.filter(({number}) => number >= section.from && number <= section.to);
          if (!verses.length) return null;
          return <section key={section.from} style={{marginBottom:28}}>
            <h2 style={{fontSize:20,color:"#315b43",borderBottom:"1px solid #d9dfd4",paddingBottom:10,marginBottom:12}}>{section.title}</h2>
            <div style={{display:"grid",gap:10}}>
              {verses.map(({verse,number}) => <article id={`tuhfat-verse-${number}`} key={number} onClick={()=>setActiveVerse(number)} onKeyDown={(e)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setActiveVerse(number);}}} role="button" tabIndex={0} aria-pressed={activeVerse===number} style={{display:"grid",gridTemplateColumns:"42px 1fr",gap:12,alignItems:"center",background:activeVerse===number?"#fff1c9":"#fff",border:activeVerse===number?"2px solid #c69b42":"1px solid #e8e5dc",borderRadius:14,padding:"14px 16px",boxShadow:activeVerse===number?"0 4px 14px rgba(150,110,35,.14)":"0 2px 8px rgba(30,60,40,.035)",cursor:"pointer",transition:"background .2s,border .2s"}}>
                <span style={{width:34,height:34,borderRadius:"50%",background:activeVerse===number?"#c69b42":"#edf2e9",color:activeVerse===number?"#fff":"#47745a",display:"grid",placeItems:"center",fontWeight:700,fontSize:14}}>{number}</span>
                <div style={{fontFamily:"serif",fontSize:"clamp(19px,3.2vw,25px)",lineHeight:2.05,textAlign:"center",textShadow:activeVerse===number?"0 0 1px rgba(139,95,20,.55), 0 2px 12px rgba(198,155,66,.42)":"none",transition:"text-shadow .2s ease"}}>
                  <div>{verse[0]}</div><div>{verse[1]}</div>
                </div>
              </article>)}
            </div>
          </section>;
        })}
        {filtered.length === 0 && <p style={{textAlign:"center",padding:24,color:"#657568"}}>لا توجد أبيات مطابقة للبحث.</p>}
        <footer style={{textAlign:"center",borderTop:"1px solid #d9dfd4",paddingTop:20,marginTop:36,color:"#68776b",fontSize:13,lineHeight:2}}>
          <p>رحم الله الناظم ونفعنا بعلمه.</p>
          <p>ضُبط النص بمقابلته مع مصادر منشورة للمنظومة؛ وقد تختلف بعض الروايات في ألفاظ يسيرة.</p>
          <p><a href="https://www.motoon.com.tr/books/tuhfat-al-atfal/read" target="_blank" rel="noreferrer" style={{color:"#47745a"}}>مصدر للمراجعة والمقابلة</a></p>
          <Link href="/" style={{color:"#47745a",fontWeight:700,textDecoration:"none"}}>العودة إلى معلم التجويد</Link>
        </footer>
      </div>
    </main>
  );
}
