"use client";

import { useState, useRef, useEffect } from "react";
import { BookOpen, Menu, Languages, ArrowLeft, ArrowUpLeft, Play, Pause, Mic, Square, Headphones, Sparkles, CheckCircle2, ChevronDown, Volume2, GraduationCap, BookMarked, Target, Award, ShieldCheck, AudioLines, CircleHelp } from "lucide-react";

type Lang = "ar" | "en";
type SpeechRecognitionLike = {
  lang:string; continuous:boolean; interimResults:boolean;
  onresult:((event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;
  onerror:((event:{error:string})=>void)|null; onend:(()=>void)|null;
  start:()=>void; stop:()=>void;
};

function CurriculumVisual({section,ar}:{section:number;ar:boolean}){
  const captions=[
    [ "مخارج الحروف: من الحلق واللسان والشفتين والخيشوم","Letter articulation: throat, tongue, lips and nasal passage"],
    [ "النون الساكنة والتنوين: لاحظ الحرف الذي يأتي بعد النون","Noon sakin & tanween: identify the following letter"],
    [ "الميم الساكنة: ثلاثة أحكام بحسب الحرف التالي","Meem sakin: three rules based on the next letter"],
    [ "حروف المد ومقاديرها: حركتان أو أربع/خمس أو ست بحسب السبب والرواية","Madd letters and durations: 2, 4/5 or 6 counts according to rule and recitation"],
    [ "القلقلة: قطب جد، والغنة: صوت أنفي من الخيشوم","Qalqalah: Qutb Jad; Ghunnah: nasal resonance"],
    [ "التفخيم والترقيق: قارن ارتفاع اللسان وأثره في الصوت","Heavy and light sounds: compare tongue elevation and its effect"]
  ];
  const examples=[
    ["ء هـ ع ح غ خ","ق ك ج ش ض ل ن ر","ف ب م و","الخيشوم · غنة"],
    ["نْ + ء هـ ع ح غ خ = إظهار","نْ + ب = إقلاب (مْ)","نْ + ي ن م و = إدغام بغنة","نْ + ل ر = إدغام بغير غنة"],
    ["مْ + ب = إخفاء شفوي","مْ + م = إدغام شفوي","مْ + ت = إظهار شفوي"],
    ["ا  و  ي  = حروف المد","الطبيعي: ٢ حركتان","المتصل/المنفصل: بحسب الرواية","اللازم: ٦ حركات"],
    ["ق  ط  ب  ج  د","قُلْ هُوَ اللَّهُ أَحَدٌ","غنة النون والميم المشددتين","صوت أنفي لطيف بلا مبالغة"],
    ["خ ص ض غ ط ق ظ = استعلاء","س ش ت ر = استفال","قَالَ · تفخيم القاف","بِاللَّهِ · ترقيق اللام"]
  ];
  const labels=[
    ["الحلق","Throat"],["اللسان","Tongue"],["الشفتان","Lips"],["الخيشوم","Nasal"],
    ["إظهار","Izhar"],["إقلاب","Iqlab"],["إدغام","Idgham"],["إخفاء","Ikhfa"],
    ["إخفاء","Ikhfa"],["إدغام","Idgham"],["إظهار","Izhar"],
    ["حركتان","2 counts"],["٤–٥","4–5"],["٦","6"],
    ["قلقلة","Echo"],["غنة","Nasal"],["ساكن","Sakin"],["وقف","Stop"],
    ["مفخم","Heavy"],["مرقق","Light"],["لسان مرتفع","Raised"],["لسان منخفض","Lowered"]
  ];
  return <figure className="taj-visual-card">
    <div className="taj-visual-heading"><span>{ar?"مثال بصري للتعلّم":"VISUAL LEARNING EXAMPLE"}</span><b>{ar?"شاهد ثم طبّق":"LOOK · IDENTIFY · PRACTISE"}</b></div>
    <svg className="taj-learning-svg" viewBox="0 0 640 218" role="img" aria-label={captions[section][1]}>
      <defs><linearGradient id="tajVisualBg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f8f2df"/><stop offset="1" stopColor="#e4eddf"/></linearGradient></defs>
      <rect x="1" y="1" width="638" height="216" rx="15" fill="url(#tajVisualBg)" stroke="#d7c79f"/>
      {section===0&&<g>
        <path d="M75 132 Q105 52 218 51 Q290 55 325 104 Q350 134 317 156 L240 165 L164 154 Q113 160 75 132Z" fill="#f2d5bd" stroke="#9e795c" strokeWidth="3"/>
        <path d="M108 132 Q177 123 227 136 Q263 145 298 130" fill="none" stroke="#b65d50" strokeWidth="9" strokeLinecap="round"/>
        <path d="M220 137 Q256 124 287 106" fill="none" stroke="#2f7858" strokeWidth="10" strokeLinecap="round"/>
        <path d="M296 109 Q331 96 350 70" fill="none" stroke="#b58a3d" strokeWidth="8" strokeLinecap="round"/>
        <path d="M326 150 Q359 143 378 125" fill="none" stroke="#477f9b" strokeWidth="7" strokeLinecap="round"/>
        {([[160,58,"#b58a3d"],[255,92,"#2f7858"],[312,163,"#b65d50"],[365,70,"#477f9b"]] as [number,number,string][]).map((p,i)=><g key={i}><circle cx={p[0]} cy={p[1]} r="6" fill={p[2]}/><path d={`M${p[0]} ${p[1]} L${p[0]+(i%2?34:-25)} ${p[1]-24}`} stroke={p[2]} strokeWidth="2"/></g>)}
        <g fill="#315744" fontSize="16" fontWeight="700"><text x="390" y="48">{ar?"الحلق":"Throat"}</text><text x="390" y="84">{ar?"اللسان":"Tongue"}</text><text x="390" y="120">{ar?"الشفتان":"Lips"}</text><text x="390" y="156">{ar?"الخيشوم":"Nasal passage"}</text></g>
      </g>}
      {section===1&&<g>
        {examples[1].map((s,i)=><g key={i}><rect x="24" y={18+i*47} width="592" height="37" rx="8" fill={["#e5efe2","#f5e9d8","#e2edf0","#eee6f0"][i]} stroke="#d4d9c9"/><text x="320" y={43+i*47} textAnchor="middle" fill="#244d3b" fontSize="19" fontWeight="700">{s}</text></g>)}
      </g>}
      {section===2&&<g>
        {examples[2].map((s,i)=><g key={i}><rect x="32" y={24+i*58} width="576" height="44" rx="10" fill={["#e5efe2","#e4edf0","#f5e9d8"][i]} stroke="#d4d9c9"/><text x="320" y={53+i*58} textAnchor="middle" fill="#244d3b" fontSize="22" fontWeight="700">{s}</text></g>)}
      </g>}
      {section===3&&<g>
        <path d="M80 105 H560" stroke="#b7c5ad" strokeWidth="5" strokeLinecap="round"/>
        {[120,260,400,530].map((x,i)=><g key={x}><circle cx={x} cy="105" r="31" fill={["#dcebdc","#e7eee0","#f0e5d1","#e5e0ef"][i]} stroke="#9bb39c" strokeWidth="2"/><text x={x} y="114" textAnchor="middle" fontSize="25" fill="#28533e" fontWeight="700">{["ا","و","ي","٦"][i]}</text><text x={x} y="164" textAnchor="middle" fontSize="14" fill="#496653">{[ar?"طبيعي":"Natural",ar?"متصل":"Connected",ar?"منفصل":"Separated",ar?"لازم":"Necessary"][i]}</text></g>)}
        <text x="320" y="196" textAnchor="middle" fill="#8b7040" fontSize="13">{ar?"مثال تعليمي للمقادير، ويُرجع في الأداء إلى رواية حفص والمعلم":"Illustrative durations; follow the selected riwayah and teacher for recitation"}</text>
      </g>}
      {section===4&&<g>
        <rect x="25" y="25" width="260" height="168" rx="13" fill="#e4efdf" stroke="#b8cdb5"/><text x="155" y="62" textAnchor="middle" fontSize="17" fill="#315b43" fontWeight="700">{ar?"حروف القلقلة":"Qalqalah letters"}</text><text x="155" y="119" textAnchor="middle" fontSize="42" fill="#1e573c" fontWeight="700">ق ط ب ج د</text><path d="M70 147 Q155 170 240 147" fill="none" stroke="#4f916c" strokeWidth="3"/><text x="155" y="181" textAnchor="middle" fontSize="13" fill="#496653">{ar?"ارتداد لطيف بلا حركة":"A light echo, no added vowel"}</text>
        <rect x="305" y="25" width="310" height="168" rx="13" fill="#f4ead8" stroke="#d9c59b"/><text x="460" y="62" textAnchor="middle" fontSize="17" fill="#8b7040" fontWeight="700">{ar?"الغنة من الخيشوم":"Ghunnah from nasal passage"}</text><path d="M355 112 Q380 75 405 112 T455 112 T505 112 T555 112" fill="none" stroke="#b47e38" strokeWidth="5" strokeLinecap="round"/><circle cx="460" cy="112" r="35" fill="none" stroke="#d4b77a" strokeWidth="2" strokeDasharray="4 5"/><text x="460" y="165" textAnchor="middle" fontSize="14" fill="#705b36">{ar?"نّ   مّ  · حركتان":"نّ   مّ · two counts"}</text>
      </g>}
      {section===5&&<g>
        <rect x="28" y="28" width="276" height="160" rx="13" fill="#e4efdf" stroke="#b8cdb5"/><rect x="336" y="28" width="276" height="160" rx="13" fill="#f3e8d7" stroke="#d9c59b"/>
        <text x="166" y="62" textAnchor="middle" fontSize="18" fill="#315b43" fontWeight="700">{ar?"التفخيم":"Heavy (Tafkheem)"}</text><text x="474" y="62" textAnchor="middle" fontSize="18" fill="#8b7040" fontWeight="700">{ar?"الترقيق":"Light (Tarqeeq)"}</text>
        <text x="166" y="121" textAnchor="middle" fontSize="38" fill="#1e573c" fontWeight="700">قَ  صَ  طَ</text><text x="474" y="121" textAnchor="middle" fontSize="38" fill="#8b7040" fontWeight="700">سَ  تَ  كَ</text>
        <path d="M80 151 Q165 105 250 151" fill="none" stroke="#4f916c" strokeWidth="4"/><path d="M388 151 Q474 168 560 151" fill="none" stroke="#bd9b61" strokeWidth="4"/>
        <text x="166" y="177" textAnchor="middle" fontSize="13" fill="#496653">{ar?"ارتفاع أقصى اللسان":"Back of tongue raised"}</text><text x="474" y="177" textAnchor="middle" fontSize="13" fill="#705b36">{ar?"انخفاض اللسان":"Tongue remains lowered"}</text>
      </g>}
    </svg>
    <figcaption>{ar?captions[section][0]:captions[section][1]}</figcaption>
    <div className="taj-visual-examples">{examples[section].map((example,i)=><span key={i}>{example}</span>)}</div>
    <p className="taj-visual-note">{ar?"تنبيه: هذه الرسوم وسائل مساعدة للفهم، ويُضبط النطق والمقدار بالتلقي من معلم متقن.":"Note: These diagrams support understanding; pronunciation and timing should be learned directly from a qualified teacher."}</p>
  </figure>;
}

function normalizeArabicWords(value:string){
  return value.replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[۞۩،؛؟.!,:]/g," ").replace(/أ|إ|آ/g,"ا").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").trim().split(/\s+/).filter(Boolean);
}
function compareRecitationWords(expectedText:string,spokenText:string){
  const expected=normalizeArabicWords(expectedText), spoken=normalizeArabicWords(spokenText);
  const rows=expected.length+1, cols=spoken.length+1;
  const dp=Array.from({length:rows},()=>Array<number>(cols).fill(0));
  for(let i=expected.length-1;i>=0;i--) for(let j=spoken.length-1;j>=0;j--)
    dp[i][j]=expected[i]===spoken[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
  const matchedExpected=new Set<number>(), matchedSpoken=new Set<number>();
  let i=0,j=0;
  while(i<expected.length&&j<spoken.length){
    if(expected[i]===spoken[j]){matchedExpected.add(i);matchedSpoken.add(j);i++;j++;}
    else if(dp[i+1][j]>=dp[i][j+1]) i++; else j++;
  }
  return {expected:expected.map((word,index)=>({word,matched:matchedExpected.has(index)})),extra:spoken.filter((_,index)=>!matchedSpoken.has(index)),matched:matchedExpected.size,total:expected.length};
}
const curriculum = [
  { n:"01", ar:"مخارج الحروف", en:"Letter articulation", level:"المبتدئ · Beginner", desc:"تعرّف على مخارج الحروف من الجوف والحلق واللسان والشفتين والخيشوم، وتدرّب على نطق كل حرف.", topics:["المخارج العامة والخاصة","مخارج الحلق","مخارج اللسان","مخارج الشفتين والخيشوم","صفات الحروف الأساسية"] },
  { n:"02", ar:"أحكام النون الساكنة والتنوين", en:"Noon sākinah & Tanween", level:"المبتدئ · Beginner", desc:"افهم الأحكام الأربعة وميّز مواضعها في الآيات بالتطبيق العملي.", topics:["الإظهار الحلقي","الإدغام بغنة وبغير غنة","الإقلاب","الإخفاء الحقيقي"] },
  { n:"03", ar:"أحكام الميم الساكنة", en:"Meem sākinah", level:"المتوسط · Intermediate", desc:"تعلّم أحكام الميم الساكنة الثلاثة وكيفية أدائها الصحيح.", topics:["الإخفاء الشفوي","الإدغام الشفوي","الإظهار الشفوي"] },
  { n:"04", ar:"المدود", en:"Madd & elongation", level:"المتوسط · Intermediate", desc:"اضبط مقادير المدود وأسبابها، وتدرّب على التمييز بينها أثناء التلاوة.", topics:["المد الطبيعي","المد المتصل والمنفصل","المد اللازم","المد العارض للسكون واللين"] },
  { n:"05", ar:"القلقلة والغنة", en:"Qalqalah & Ghunnah", level:"المتوسط · Intermediate", desc:"تعلّم صفتي القلقلة والغنة، وحروفهما ومراتبهما، وطبّقهما في أمثلة قرآنية.", topics:["حروف القلقلة ومواضعها","القلقلة الصغرى والكبرى","مخرج الغنة ومقدارها","مواضع الغنة في النون والميم"] }
,
  { n:"06", ar:"التفخيم والترقيق", en:"Heavy & light letters", level:"المتقدم · Advanced", desc:"أتقن أحكام التفخيم والترقيق، وحروف الاستعلاء، وأحكام الراء ولام لفظ الجلالة.", topics:["حروف الاستعلاء والاستفال","مراتب التفخيم","ترقيق الراء وتفخيمها","لام لفظ الجلالة"] },
  { n:"07", ar:"التطبيق والإتقان", en:"Applied recitation", level:"الخبير · Mastery", desc:"استخرج الأحكام من الآيات، ثم طبّقها في تلاوة متصلة مع مراجعة المعلم.", topics:["استخراج الأحكام من الآيات","تحليل الكلمات موضع الحكم","تلاوة سور مختارة","اختبار التلاوة الشامل"] }];
const curriculumExplanations = [[["المخارج العامة والخاصة","المواضع الكلية والتفصيلية التي يخرج منها صوت الحرف، وبمعرفتها يتميّز نطق الحروف المتقاربة.","The broad and precise places from which Arabic letter sounds originate; they help distinguish letters with similar sounds."],["مخارج الحلق","ثلاثة مواضع في الحلق تخرج منها الهمزة والهاء، والعين والحاء، والغين والخاء.","Three throat regions produce the pairs hamzah and ha, ‘ayn and ha, and ghayn and kha."],["مخارج اللسان","تخرج من اللسان حروف متعددة بحسب موضعه من الحنك والأسنان، مثل القاف والكاف والجيم والشين والضاد واللام والنون والراء.","Several letters are articulated by the tongue against the palate or teeth, including qaf, kaf, jim, shin, dad, lam, nun and ra."],["مخارج الشفتين والخيشوم","تخرج الفاء من بطن الشفة السفلى مع أطراف الثنايا العليا، والواو والباء والميم من الشفتين، ويكون الخيشوم مخرج الغنة.","Fa is formed with the lower lip and upper incisors; waw, ba and mim use the lips; the nasal passage is the source of ghunnah."],["صفات الحروف الأساسية","صفات تميّز أصوات الحروف، مثل الهمس والجهر والشدة والرخاوة والاستعلاء والاستفال، وتعين على إعطاء كل حرف حقه.","Letter qualities distinguish sounds, such as whispering, voicing, strength, softness, elevation and lowering."]],[["الإظهار الحلقي","إخراج النون الساكنة أو التنوين واضحين من غير غنة زائدة إذا جاء بعدهما أحد حروف الحلق: ء هـ ع ح غ خ.","Pronounce noon sakin or tanween clearly, without added nasal merging, before one of the throat letters: ء هـ ع ح غ خ."],["الإدغام بغنة وبغير غنة","إدخال النون الساكنة أو التنوين في الحرف التالي؛ بغنة مع ي ن م و، وبغير غنة مع ل ر.","Merge noon sakin or tanween into the following letter: with ghunnah before ي ن م و, and without it before ل ر."],["الإقلاب","قلب النون الساكنة أو التنوين ميماً مخفاة مع الغنة عند مجيء الباء بعدها.","Change noon sakin or tanween into a concealed meem with ghunnah when ba follows."],["الإخفاء الحقيقي","النطق بالنون الساكنة أو التنوين بين الإظهار والإدغام مع بقاء الغنة إذا جاء بعدهما أحد حروف الإخفاء الخمسة عشر.","Pronounce noon sakin or tanween between clear pronunciation and merging, with ghunnah, before any of the fifteen ikhfa letters."]],[["الإخفاء الشفوي","إخفاء الميم الساكنة مع الغنة عند وقوع الباء بعدها، مع إطباق الشفتين برفق.","Conceal a sakin meem with ghunnah before ba, gently bringing the lips together."],["الإدغام الشفوي","إدخال الميم الساكنة في ميم متحركة بعدها لتصبح ميماً مشددة مع الغنة.","Merge a sakin meem into a following vowelled meem, producing a doubled meem with ghunnah."],["الإظهار الشفوي","إظهار الميم الساكنة بوضوح عند جميع الحروف ما عدا الباء والميم، مع الانتباه إلى الواو والفاء.","Pronounce sakin meem clearly before all letters except ba and meem, taking care around waw and fa."]],[["المد الطبيعي","إطالة الصوت بحرف المد بمقدار حركتين، ولا يتوقف على همز أو سكون.","Lengthen a madd letter for two counts; it is not caused by a hamzah or sukoon."],["المد المتصل والمنفصل","المتصل: يأتي الهمز بعد حرف المد في الكلمة نفسها. والمنفصل: يأتي حرف المد في آخر كلمة والهمز في أول التالية.","Muttasil: the hamzah follows the madd letter in the same word. Munfasil: the madd letter ends one word and hamzah begins the next."],["المد اللازم","يأتي بعد حرف المد سكون أصلي ثابت وصلاً ووقفاً، ومقداره ست حركات.","An original, fixed sukoon follows the madd letter, whether continuing or stopping; it is lengthened six counts."],["المد العارض للسكون واللين","العارض: سكون ينشأ عند الوقف بعد حرف المد. واللين: واو أو ياء ساكنتان مفتوح ما قبلهما ويظهر مدهما عند الوقف.","‘Arid: a temporary sukoon occurs when stopping after a madd letter. Leen: a sakin waw or ya preceded by fatḥah, whose lengthening appears when stopping."]], [["حروف القلقلة ومواضعها","حروف القلقلة خمسة مجموعة في (قُطْبُ جَدٍّ): ق، ط، ب، ج، د. تظهر القلقلة عندما يكون أحدها ساكناً، ويُسمع للحرف ارتداد صوتي واضح من غير إضافة حركة.","The five qalqalah letters are ق ط ب ج د, remembered in قطب جد. Qalqalah occurs when one of these letters is sakin; give it a clear, light echo without adding a vowel."],["القلقلة الصغرى والكبرى","الصغرى تكون إذا وقع حرف القلقلة ساكناً في وسط الكلمة أو أثناء الوصل. والكبرى تكون عند الوقف على حرف قلقلة في آخر الكلمة؛ وتكون أقوى إذا كان الحرف مشدداً.","Minor qalqalah occurs when a qalqalah letter is sakin within a word or during continuation. Major qalqalah occurs when stopping on a final qalqalah letter; it is stronger when that letter is doubled."],["مخرج الغنة ومقدارها","الغنة صوت أنفي يخرج من الخيشوم، ويلازم النون والميم. ومقدار الغنة في مواضعها الأصلية المشددة ونحوها حركتان في التعليم المشهور.","Ghunnah is a nasal sound resonating through the nasal passage and accompanies noon and meem. In the commonly taught obligatory contexts, its duration is two counts."],["مواضع الغنة في النون والميم","تظهر الغنة بوضوح في النون والميم المشددتين، وفي الإدغام بغنة والإخفاء والإقلاب، وكذلك في الإخفاء الشفوي والإدغام الشفوي. انتبه إلى عدم المبالغة أو تقصيرها.","Ghunnah is clearly heard with doubled noon and meem, idgham with ghunnah, ikhfa and iqlab, as well as lip concealment and lip merging. Avoid exaggerating it or shortening it."]],[["حروف الاستعلاء والاستفال","حروف الاستعلاء السبعة (خ ص ض غ ط ق ظ) يرتفع معها أقصى اللسان، وبقية الحروف مستفلة.","The seven elevated letters (خ ص ض غ ط ق ظ) involve raising the back of the tongue; the remaining letters are lowered."],["مراتب التفخيم","للتفخيم درجات تتفاوت بحسب حركة الحرف وما بعده، وأقواها المفتوح بعده ألف، ثم المفتوح، فالمضموم، فالساكن، فالمكسور.","Heavy pronunciation has degrees based on the letter's vowel and what follows; an open letter followed by alif is strongest, then open, dammah, sukoon and kasrah."],["ترقيق الراء وتفخيمها","للراء أحوال تفخّم فيها وأخرى ترقّق، ويتحدد ذلك بحركتها وحركة ما قبلها وما يعرض عند الوقف.","Ra is sometimes heavy and sometimes light; its ruling depends on its vowel, the preceding vowel and conditions at a stop."],["لام لفظ الجلالة","تفخّم لام اسم الله إذا سبقها فتح أو ضم، وترقّق إذا سبقها كسر.","The lam in the name Allah is heavy after fatḥah or dammah, and light after kasrah."]],[["استخراج الأحكام من الآيات","تتبّع الحروف والكلمات في الآية لتحديد مواضع أحكام النون والميم والمدود وغيرها.","Examine the letters and words in a verse to identify noon, meem, madd and other rules."],["تحليل الكلمات موضع الحكم","تحديد سبب الحكم والحرف المؤثر فيه، ثم وصف طريقة النطق الصحيحة.","Identify why a rule applies and which letter triggers it, then describe the correct pronunciation."],["تلاوة سور مختارة","قراءة سور مختارة مع تطبيق الأحكام ومراعاة المخارج والصفات ومقادير المد.","Recite selected surahs while applying the rules and observing articulation, letter qualities and madd lengths."],["اختبار التلاوة الشامل","مراجعة عملية تجمع معرفة الحكم وتطبيقه أثناء التلاوة، مع تصحيح الأداء على يد معلم متقن.","A practical review combining rule recognition and recitation, with performance corrected by a qualified teacher."]]];
const curriculumDescriptionsEnglish = [
  "Learn the main and specific articulation points, and practise pronouncing each Arabic letter correctly.",
  "Understand the four noon sakin and tanween rules and recognise them in Quranic verses.",
  "Learn the three rules of meem sakin and how to pronounce them correctly.",
  "Master the causes and durations of madd, and learn to identify each type during recitation.",
  "Learn the articulation and application of qalqalah and ghunnah, with clear Quranic examples."
,
  "Master heavy and light pronunciation, the elevated letters, and the rules of ra and the lam in the name of Allah.",
  "Identify Tajweed rules in Quranic verses and apply them in connected recitation."];
const curriculumTopicTitlesEnglish = [
  ["General and specific articulation points","Throat articulation points","Tongue articulation points","Lip and nasal articulation points","Basic letter characteristics"],
  ["Izhar Halqi (Clear Pronunciation)","Idgham with and without Ghunnah","Iqlab (Conversion)","Ikhfa Haqiqi (Concealment)"],
  ["Ikhfa Shafawi (Lip Concealment)","Idgham Shafawi (Lip Merging)","Izhar Shafawi (Clear Meem)"],
  ["Natural Madd","Connected and Separated Madd","Necessary Madd","Temporary Sukoon Madd and Leen"],
  ["Qalqalah letters and when it occurs","Minor and major qalqalah","The nasal origin and duration of ghunnah","Ghunnah with noon and meem"]
,
  ["Elevated and Lowered Letters","Levels of Tafkheem (Heavy Pronunciation)","Heavy and Light Ra","The Lam in the Name of Allah"],
  ["Identifying Rules in Quranic Verses","Analysing Words Containing a Rule","Reciting Selected Surahs","Comprehensive Recitation Assessment"]];
type CurriculumVideo = { teacher:string; title:string; duration:string; id:string; url:string; note:string; playlist?:boolean };

const curriculumVideos: Record<Lang, CurriculumVideo[]> = {
  ar: [
    {teacher:"4enc.com | الموسوعة للمعلوماتية",title:"مخارج الحروف - شرح مبسط و مختصر",duration:"7:21",id:"4wHxPUPFl7s",url:"https://www.youtube.com/watch?v=4wHxPUPFl7s",note:"شاهد شرحاً مبسطاً ومختصراً لمخارج الحروف، مع أمثلة على مخارج الحلق واللسان والشفتين والخيشوم."},
    {teacher:"الشيخ ياسر سلامة",title:"أحكام النون الساكنة والتنوين",duration:"درس من سلسلة تعلم التجويد في دقيقتين",id:"zCY3n64fxN4",url:"https://www.youtube.com/watch?v=zCY3n64fxN4&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=4",note:"درس الشيخ ياسر سلامة لأحكام النون الساكنة والتنوين: الإظهار والإدغام والإقلاب والإخفاء."},
    {teacher:"الشيخ ياسر سلامة",title:"أحكام الميم الساكنة",duration:"درس من سلسلة تعلم التجويد في دقيقتين",id:"s1iVxMx_sPo",url:"https://www.youtube.com/watch?v=s1iVxMx_sPo&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=3",note:"درس الشيخ ياسر سلامة لأحكام الميم الساكنة: الإخفاء الشفوي والإدغام الشفوي والإظهار الشفوي."},
    {teacher:"الشيخ ياسر سلامة",title:"أحكام المدود",duration:"درس من سلسلة تعلم التجويد في دقيقتين",id:"mf9P3PYWfnc",url:"https://www.youtube.com/watch?v=mf9P3PYWfnc&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=6",note:"درس الشيخ ياسر سلامة في أحكام المدود: تعرّف على المد الطبيعي والمتصل والمنفصل واللازم والعارض للسكون."},
    {teacher:"الشيخ ياسر سلامة",title:"القلقلة والغنة",duration:"درس من سلسلة تعلم التجويد في دقيقتين",id:"N_j6U9LVz6Y",url:"https://www.youtube.com/watch?v=N_j6U9LVz6Y&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=2",note:"درس الشيخ ياسر سلامة للقلقلة والغنة: تعرّف على حروف القلقلة ومواضعها، ومخرج الغنة ومقدارها."},
    {teacher:"الشيخ ياسر سلامة",title:"التفخيم والترقيق",duration:"درس في أحكام التجويد",id:"Rxlio-XoABs",url:"https://www.youtube.com/watch?v=Rxlio-XoABs",note:"درس التفخيم والترقيق: تعرّف على حروف الاستعلاء والاستفال، وراجع أحكام الراء ولام لفظ الجلالة."},
    {teacher:"الشيخ ياسر سلامة",title:"تطبيق التجويد في التلاوة",duration:"تلاوة تطبيقية",id:"BwJw-FSOalw",url:"https://www.youtube.com/watch?v=BwJw-FSOalw",note:"استمع إلى التلاوة التطبيقية لسورة عبس ولاحظ أحكام التجويد."}
  ],
  en: [
    {teacher:"Yusuf Ashraf · Arabic Guru",title:"Tajweed foundations: start here",duration:"Course introduction",id:"_XNzmVPlCd4",url:"https://www.youtube.com/watch?v=_XNzmVPlCd4",note:"Start with Yusuf Ashraf’s structured Tajweed course and follow its lesson sequence."},
    {teacher:"Yusuf Ashraf · Arabic Guru",title:"Noon Sakinah & Tanween",duration:"Short lesson",id:"u5MoeD71R-Y",url:"https://www.youtube.com/watch?v=u5MoeD71R-Y",note:"Learn Izhar, Idgham, Iqlab and Ikhfa with examples."},
    {teacher:"Yusuf Ashraf · Arabic Guru",title:"Meem Sakinah rules",duration:"Focused lesson",id:"sbYE5wmNiAk",url:"https://www.youtube.com/watch?v=sbYE5wmNiAk",note:"Study Ikhfa Shafawi, Idgham Shafawi and Izhar Shafawi."},
    {teacher:"Yusuf Ashraf · Arabic Guru",title:"Madd: Quranic elongation",duration:"Short lesson",id:"pPJB17WFc0E",url:"https://www.youtube.com/watch?v=pPJB17WFc0E",note:"Begin with the types of Madd and practise the correct lengths."},
    {teacher:"Yusuf Ashraf · Arabic Guru",title:"Qalqalah: the bouncing sound",duration:"Short lesson",id:"raMTo9FjeI0",url:"https://www.youtube.com/watch?v=raMTo9FjeI0",note:"Hear and practise the Qalqalah letters in Quranic examples."},
    {teacher:"Yusuf Ashraf · Arabic Guru",title:"Tafkheem & Tarqeeq",duration:"Focused lesson",id:"oOIqvdkoFzQ",url:"https://www.youtube.com/watch?v=oOIqvdkoFzQ",note:"Understand heavy and light pronunciation, including Raa and the name of Allah."},
    {teacher:"Yusuf Ashraf · Arabic Guru",title:"Full Tajweed course and recitation practice",duration:"Course introduction",id:"_XNzmVPlCd4",url:"https://www.youtube.com/watch?v=_XNzmVPlCd4",note:"Continue through the complete course outline and practise with a qualified teacher."}
  ]
};
const ayahCounts = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const surahNames = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
const surahNamesEnglish = ["Al-Fatihah","Al-Baqarah","Ali 'Imran","An-Nisa","Al-Ma'idah","Al-An'am","Al-A'raf","Al-Anfal","At-Tawbah","Yunus","Hud","Yusuf","Ar-Ra'd","Ibrahim","Al-Hijr","An-Nahl","Al-Isra","Al-Kahf","Maryam","Ta-Ha","Al-Anbiya","Al-Hajj","Al-Mu'minun","An-Nur","Al-Furqan","Ash-Shu'ara","An-Naml","Al-Qasas","Al-'Ankabut","Ar-Rum","Luqman","As-Sajdah","Al-Ahzab","Saba","Fatir","Ya-Sin","As-Saffat","Sad","Az-Zumar","Ghafir","Fussilat","Ash-Shura","Az-Zukhruf","Ad-Dukhan","Al-Jathiyah","Al-Ahqaf","Muhammad","Al-Fath","Al-Hujurat","Qaf","Adh-Dhariyat","At-Tur","An-Najm","Al-Qamar","Ar-Rahman","Al-Waqi'ah","Al-Hadid","Al-Mujadilah","Al-Hashr","Al-Mumtahanah","As-Saff","Al-Jumu'ah","Al-Munafiqun","At-Taghabun","At-Talaq","At-Tahrim","Al-Mulk","Al-Qalam","Al-Haqqah","Al-Ma'arij","Nuh","Al-Jinn","Al-Muzzammil","Al-Muddaththir","Al-Qiyamah","Al-Insan","Al-Mursalat","An-Naba","An-Nazi'at","Abasa","At-Takwir","Al-Infitar","Al-Mutaffifin","Al-Inshiqaq","Al-Buruj","At-Tariq","Al-A'la","Al-Ghashiyah","Al-Fajr","Al-Balad","Ash-Shams","Al-Layl","Ad-Duha","Ash-Sharh","At-Tin","Al-'Alaq","Al-Qadr","Al-Bayyinah","Az-Zalzalah","Al-'Adiyat","Al-Qari'ah","At-Takathur","Al-Asr","Al-Humazah","Al-Fil","Quraysh","Al-Ma'un","Al-Kawthar","Al-Kafirun","An-Nasr","Al-Masad","Al-Ikhlas","Al-Falaq","An-Nas"];
const quiz = [
  { q:"ما الحكم في قوله تعالى: ﴿مِنْ آمَنَ﴾؟", opts:["الإظهار الحلقي","الإدغام بغنة","الإقلاب","الإخفاء الحقيقي"], a:0, why:"جاء بعد النون الساكنة همزة، وهي من حروف الإظهار الحلقي." },
  { q:"ما الحكم في ﴿مَنْ يَعْمَلْ﴾؟", opts:["الإظهار","الإدغام بغنة","الإدغام بغير غنة","الإقلاب"], a:1, why:"جاء حرف الياء بعد النون الساكنة، والياء من حروف الإدغام بغنة (ينمو)." },
  { q:"ما الحكم في ﴿مِنْ رَبِّهِمْ﴾؟", opts:["إخفاء حقيقي","إقلاب","إدغام بغير غنة","إظهار حلقي"], a:2, why:"جاءت الراء بعد النون الساكنة، والإدغام في اللام والراء يكون بغير غنة." },
  { q:"ما الحكم في ﴿مِنْ بَعْدِ﴾؟", opts:["إظهار","إخفاء","إقلاب","إدغام"], a:2, why:"تقع الباء بعد النون الساكنة، فيُقلب صوت النون ميماً مخفاة مع الغنة." },
  { q:"ما الحكم في ﴿مِنْ ثَمَرَاتٍ﴾؟", opts:["إخفاء حقيقي","إدغام بغنة","إظهار حلقي","إقلاب"], a:0, why:"الثاء من حروف الإخفاء الحقيقي، وعددها خمسة عشر حرفاً." },
  { q:"ما الحكم في التنوين إذا جاء بعده حرف العين؟", opts:["إقلاب","إظهار حلقي","إدغام بغنة","إخفاء"], a:1, why:"العين من حروف الحلق الستة: ء هـ ع ح غ خ." },
  { q:"ما الحكم في الميم الساكنة قبل الباء في ﴿تَرْمِيهِمْ بِحِجَارَةٍ﴾؟", opts:["إظهار شفوي","إدغام شفوي","إخفاء شفوي","إقلاب"], a:2, why:"إذا جاء بعد الميم الساكنة حرف الباء فالحكم إخفاء شفوي مع الغنة." },
  { q:"ما الحكم في ﴿لَكُمْ مَا﴾؟", opts:["إدغام شفوي","إخفاء شفوي","إظهار شفوي","إظهار حلقي"], a:0, why:"جاءت ميم متحركة بعد الميم الساكنة، فتدغم الأولى في الثانية مع الغنة." },
  { q:"ما حكم الميم الساكنة قبل الفاء؟", opts:["إخفاء شفوي","إدغام شفوي","إظهار شفوي","إقلاب"], a:2, why:"تُظهر الميم الساكنة عند الفاء وعند سائر الحروف عدا الباء والميم." },
  { q:"كم مقدار المد الطبيعي؟", opts:["حركة واحدة","حركتان","أربع حركات","ست حركات"], a:1, why:"المد الطبيعي يمد بمقدار حركتين، ولا يتوقف على همز أو سكون." },
  { q:"ما نوع المد في كلمة ﴿جَاءَ﴾؟", opts:["مد منفصل","مد لازم","مد واجب متصل","مد عارض للسكون"], a:2, why:"جاء حرف المد والهمزة في كلمة واحدة، ولذلك فهو مد واجب متصل." },
  { q:"ما نوع المد في ﴿بِمَا أُنْزِلَ﴾؟", opts:["مد واجب متصل","مد جائز منفصل","مد طبيعي","مد لازم"], a:1, why:"انتهت الكلمة بحرف المد وبدأت الكلمة التالية بالهمزة؛ فهو مد جائز منفصل." },
  { q:"ما مقدار المد اللازم؟", opts:["حركتان","ثلاث حركات","أربع حركات","ست حركات"], a:3, why:"المد اللازم يمد ست حركات لوجود سكون أصلي بعد حرف المد." },
  { q:"ما نوع المد عند الوقف على ﴿الْعَالَمِينَ﴾؟", opts:["مد عارض للسكون","مد بدل","مد لازم","مد صلة"], a:0, why:"يسكن الحرف الأخير بسبب الوقف بعد حرف المد، فيكون مدّاً عارضاً للسكون." },
  { q:"أي كلمة تمثل حرف لين عند الوقف؟", opts:["قِيلَ","خَوْفْ","قَالَ","جَاءَ"], a:1, why:"الواو الساكنة المفتوح ما قبلها في (خَوْف) حرف لين، ويظهر مد اللين عند الوقف." },
  { q:"ما حروف الاستعلاء؟", opts:["يرملون","قطب جد","خص ضغط قظ","حي طهر"], a:2, why:"حروف الاستعلاء سبعة، مجموعة في عبارة: خُصَّ ضَغْطٍ قِظْ." },
  { q:"أي الحروف التالية من حروف القلقلة؟", opts:["س","ق","ن","ل"], a:1, why:"القاف من حروف القلقلة الخمسة المجموعة في (قطب جد)، إذا كانت ساكنة." },
  { q:"ما حكم الراء في كلمة ﴿رِزْقًا﴾؟", opts:["التفخيم","الترقيق","يجوز الوجهان دائماً","الإخفاء"], a:1, why:"الراء مكسورة، والأصل في الراء المكسورة الترقيق." },
  { q:"ما حكم الراء في ﴿رَبِّكَ﴾؟", opts:["الترقيق","التفخيم","الإقلاب","الإدغام"], a:1, why:"الراء مفتوحة، والراء المفتوحة من مواضع التفخيم." },
  { q:"متى تفخم لام لفظ الجلالة؟", opts:["إذا سبقها كسر","إذا سبقها فتح أو ضم","في كل الأحوال","إذا كانت في آخر الآية فقط"], a:1, why:"تفخم لام لفظ الجلالة إذا سبقها فتح أو ضم، وترقق إذا سبقها كسر." },
  { q:"ما حكم لام لفظ الجلالة في ﴿بِاللَّهِ﴾؟", opts:["التفخيم","الترقيق","الإخفاء","القلقلة"], a:1, why:"سبقت لام لفظ الجلالة كسرة في الباء، ولذلك ترقق." },
  { q:"ما الحكم في ﴿إِنَّ﴾؟", opts:["إظهار حلقي","غنة مشددة","إقلاب","مد لازم"], a:1, why:"النون المشددة يجب إظهار غنتها بمقدار حركتين." },
  { q:"ما نوع اللام في كلمة ﴿الشَّمْسُ﴾؟", opts:["لام قمرية","لام شمسية","لام لفظ الجلالة","لام أصلية ظاهرة"], a:1, why:"الشين من الحروف الشمسية، فتدغم لام التعريف في الحرف الذي بعدها." },
  { q:"ما نوع اللام في كلمة ﴿الْقَمَرُ﴾؟", opts:["لام شمسية","لام قمرية","لام مدغمة في الراء","لام مشددة"], a:1, why:"القاف من الحروف القمرية، فتظهر لام التعريف في النطق." },
  { q:"ما المخرج العام لحروف الهمزة والهاء والعين والحاء والغين والخاء؟", opts:["اللسان","الشفتان","الحلق","الخيشوم"], a:2, why:"هذه الحروف الستة حروف حلقية، تخرج من مواضع الحلق الثلاثة." },
  { q:"من أين يخرج حرف القاف؟", opts:["أقصى اللسان مع ما يحاذيه من الحنك الأعلى","طرف اللسان مع الثنايا","الشفتان","الخيشوم"], a:0, why:"القاف تخرج من أقصى اللسان مع ما يحاذيه من الحنك الأعلى." },
  { q:"أي مجموعة تمثل حروف الهمس؟", opts:["قطب جد","لن عمر","فحثه شخص سكت","خص ضغط قظ"], a:2, why:"حروف الهمس عشرة، مجموعة في قولهم: فحثه شخص سكت." },
  { q:"ما الصفة الملازمة لصوت النون والميم المشددتين؟", opts:["القلقلة","الغنة","الصفير","التفشي"], a:1, why:"النون والميم المشددتان لهما غنة واجبة بمقدار حركتين." },
  { q:"ماذا يحدث للتاء المربوطة عند الوقف؟", opts:["تبقى تاءً متحركة","تقلب هاءً ساكنة","تدغم في الحرف السابق","تمد ست حركات"], a:1, why:"يوقف على التاء المربوطة بالهاء الساكنة، مثل (رَحْمَةْ)." },
  { q:"ما المقصود بالوقف في التلاوة؟", opts:["قطع الصوت زمناً يسيراً مع التنفس بنية استئناف القراءة","إطالة كل حرف ست حركات","إخفاء آخر كلمة","إدغام حرفين متماثلين"], a:0, why:"الوقف قطع الصوت على كلمة زمناً يتنفس فيه القارئ عادةً بنية متابعة القراءة." },
  { q:"ما الغاية من معرفة مخارج الحروف وصفاتها؟", opts:["زيادة سرعة القراءة","تمييز الحروف وإعطاء كل حرف حقه ومستحقه","حذف الغنة","تغيير ترتيب الآيات"], a:1, why:"معرفة المخرج والصفة تعين على نطق الحروف نطقاً صحيحاً وتمييز المتقارب منها." }
  ,{ q:"ما نوع الإدغام في ﴿قَدْ تَبَيَّنَ﴾؟", opts:["إدغام متماثلين","إدغام متجانسين","إدغام متقاربين","إخفاء"], a:1, why:"الدال والتاء اتحدتا مخرجاً واختلفتا صفةً، فتدغم الدال الساكنة في التاء." }
  ,{ q:"ما نوع الإدغام في ﴿اضْرِبْ بِعَصَاكَ﴾؟", opts:["إدغام متماثلين صغير","إدغام متجانسين","إدغام متقاربين","إظهار شفوي"], a:0, why:"الباء الساكنة تليها باء متحركة، وهما حرفان متماثلان؛ فتدغم الأولى في الثانية." }
  ,{ q:"ما نوع المد في ﴿آمَنُوا﴾ في أول الكلمة؟", opts:["مد بدل","مد لازم","مد عارض للسكون","مد لين"], a:0, why:"تقدمت الهمزة على حرف المد في كلمة آمنوا، وهذا مد بدل ومقداره حركتان في رواية حفص." }
  ,{ q:"ما مقدار مد العوض عند الوقف على تنوين الفتح؟", opts:["حركتان","أربع حركات","ست حركات","لا يمد"], a:0, why:"يوقف على تنوين الفتح غالباً بإبداله ألفاً تمد حركتين، ويستثنى ما انتهى بتاء مربوطة." }
  ,{ q:"متى يكون مد الصلة الصغرى؟", opts:["إذا وقعت هاء الضمير بين متحركين ولم تأت بعدها همزة","إذا جاء بعد الهاء سكون أصلي","إذا جاءت الهمزة قبل الهاء","عند الوقف على كل هاء"], a:0, why:"تمد هاء الضمير الواقعة بين متحركين بمقدار حركتين إذا لم يقع بعدها همز." }
  ,{ q:"متى يكون مد الصلة الكبرى؟", opts:["إذا جاء بعد هاء الضمير همزة قطع","إذا جاء بعد الهاء حرف ساكن","عند الوقف على الهاء","إذا سبقت الهاء بساكن"], a:0, why:"إذا وقعت هاء الضمير بين متحركين وجاء بعدها همزة قطع، كان مد الصلة الكبرى." }
  ,{ q:"ما حكم همزة الوصل عند البدء بالكلمة؟", opts:["تُنطق في الابتداء وتسقط في الوصل","تسقط في الابتداء وتثبت في الوصل","تُنطق دائماً","تُبدل حرف مد"], a:0, why:"همزة الوصل تثبت عند الابتداء بالكلمة وتسقط في درج الكلام عند وصلها بما قبلها." }
  ,{ q:"ما الفرق الأساسي بين همزة القطع وهمزة الوصل؟", opts:["همزة القطع تثبت نطقاً في الابتداء والوصل","همزة القطع تسقط دائماً","همزة الوصل تثبت في الوصل فقط","لا فرق بينهما"], a:0, why:"همزة القطع منطوقة في أول الكلام ووسطه، أما همزة الوصل فتثبت ابتداءً وتسقط وصلاً." }
  ,{ q:"ما المقصود بالسكت في رواية حفص؟", opts:["قطع الصوت زمناً لطيفاً دون تنفس","التوقف مع أخذ النفس","مد الحرف ست حركات","إخفاء النون"], a:0, why:"السكت قطع الصوت زمناً يسيراً من غير تنفس، وله مواضع مخصوصة في رواية حفص." }
  ,{ q:"ما حكم النون الساكنة إذا جاء بعدها حرف اللام؟", opts:["إدغام بغير غنة","إدغام بغنة","إقلاب","إظهار حلقي"], a:0, why:"اللام من حرفي الإدغام بغير غنة، وهما اللام والراء." }
  ,{ q:"أي عبارة تصف القلقلة الكبرى؟", opts:["قلقلة حرف من حروف قطب جد عند الوقف عليه","غنة النون المشددة","مد ست حركات بعد الهمز","إخفاء الميم قبل الباء"], a:0, why:"تكون القلقلة أكبر وضوحاً عند الوقف على حرف قلقلة متطرف ساكن." }
  ,{ q:"ما حكم الراء الساكنة إذا سبقها كسر أصلي ولم يأت بعدها حرف استعلاء في الكلمة نفسها؟", opts:["الترقيق","التفخيم","الإقلاب","الإدغام"], a:0, why:"ترقق الراء الساكنة إذا سبقها كسر أصلي ولم يقع بعدها حرف استعلاء مؤثر في الكلمة نفسها." }
  ,{ q:"ما معنى الابتداء في التلاوة؟", opts:["الشروع في القراءة بعد قطع أو وقف","إطالة الصوت بحرف المد","إخفاء الحرف","إدغام حرفين"], a:0, why:"الابتداء هو الشروع في القراءة، وينبغي أن يكون من موضع يستقيم به المعنى." }
  ,{ q:"ما الذي ينبغي مراعاته عند اختيار موضع الوقف؟", opts:["سلامة المعنى وعدم الإخلال بترابط الكلام","الوقوف بعد كل كلمة","الوقوف عند كل حرف مد","تجنب علامات المصحف"], a:0, why:"يراعي القارئ تمام المعنى وارتباط ما بعد الوقف بما قبله، مستعيناً بعلامات الوقف وأحكامها." }
  ,{ q:"ما مقدار الغنة في النون والميم المشددتين؟", opts:["حركتان","حركة واحدة","أربع حركات","ست حركات"], a:0, why:"الغنة في النون والميم المشددتين مقدارها حركتان." }
];

const quizEnglish = [
  { q:"What is the Tajweed rule in ﴿مِنْ آمَنَ﴾?", opts:["Clear pronunciation (Izhar)","Merging with ghunnah (Idgham)","Conversion (Iqlab)","Concealment (Ikhfa)"], why:"A hamzah follows the silent noon. Hamzah is one of the six throat letters, so the rule is Izhar Halqi." },
  { q:"What is the rule in ﴿مَنْ يَعْمَلْ﴾?", opts:["Clear pronunciation (Izhar)","Merging with ghunnah","Merging without ghunnah","Conversion (Iqlab)"], why:"The letter ya follows the silent noon. Ya is one of the four letters of Idgham with ghunnah (ي ن م و)." },
  { q:"What is the rule in ﴿مِنْ رَبِّهِمْ﴾?", opts:["Concealment (Ikhfa)","Conversion (Iqlab)","Merging without ghunnah","Clear pronunciation (Izhar)"], why:"The letter ra follows the silent noon. Idgham before ra and lam is performed without ghunnah." },
  { q:"What is the rule in ﴿مِنْ بَعْدِ﴾?", opts:["Clear pronunciation (Izhar)","Concealment (Ikhfa)","Conversion (Iqlab)","Merging (Idgham)"], why:"Ba follows the silent noon, so the noon sound changes into a concealed meem with ghunnah." },
  { q:"What is the rule in ﴿مِنْ ثَمَرَاتٍ﴾?", opts:["Concealment (Ikhfa Haqiqi)","Merging with ghunnah","Clear pronunciation (Izhar)","Conversion (Iqlab)"], why:"Tha is one of the fifteen letters of Ikhfa Haqiqi." },
  { q:"Which rule applies when tanween is followed by the letter ayn (ع)?", opts:["Conversion (Iqlab)","Clear throat pronunciation (Izhar Halqi)","Merging with ghunnah","Concealment (Ikhfa)"], why:"Ayn is one of the six throat letters: ء هـ ع ح غ خ. Therefore, the rule is Izhar Halqi." },
  { q:"What is the rule for the silent meem before ba in ﴿تَرْمِيهِمْ بِحِجَارَةٍ﴾?", opts:["Clear meem (Izhar Shafawi)","Merging meem (Idgham Shafawi)","Labial concealment (Ikhfa Shafawi)","Conversion (Iqlab)"], why:"When a silent meem is followed by ba, the rule is Ikhfa Shafawi, accompanied by ghunnah." },
  { q:"What is the rule in ﴿لَكُمْ مَا﴾?", opts:["Merging of two meems (Idgham Shafawi)","Labial concealment (Ikhfa Shafawi)","Clear meem (Izhar Shafawi)","Clear throat pronunciation"], why:"A vowelled meem follows the silent meem. The first merges into the second, producing a doubled meem with ghunnah." },
  { q:"How is a silent meem pronounced before the letter fa (ف)?", opts:["Concealed (Ikhfa Shafawi)","Merged (Idgham Shafawi)","Clearly (Izhar Shafawi)","Converted (Iqlab)"], why:"The silent meem is pronounced clearly before fa and all other letters except ba and meem." },
  { q:"How long is the natural madd (Madd Tabee'i)?", opts:["One count","Two counts","Four counts","Six counts"], why:"Madd Tabee'i is prolonged for two counts and is not caused by a hamzah or sukoon." },
  { q:"What type of madd occurs in ﴿جَاءَ﴾?", opts:["Separated madd (Madd Munfasil)","Necessary madd (Madd Lazim)","Connected obligatory madd (Madd Wajib Muttasil)","Temporary-sukoon madd"], why:"The madd letter and hamzah occur in the same word, making this Madd Wajib Muttasil." },
  { q:"What type of madd occurs in ﴿بِمَا أُنْزِلَ﴾?", opts:["Connected obligatory madd","Separated permissible madd (Madd Ja'iz Munfasil)","Natural madd","Necessary madd"], why:"The madd letter is at the end of one word and the hamzah begins the next word. This is Madd Ja'iz Munfasil." },
  { q:"How long is Madd Lazim prolonged?", opts:["Two counts","Three counts","Four counts","Six counts"], why:"Madd Lazim is prolonged for six counts because an original sukoon follows the madd letter." },
  { q:"What type of madd occurs when stopping on ﴿الْعَالَمِينَ﴾?", opts:["Temporary madd due to stopping (Madd Arid lis-Sukoon)","Substitute madd (Madd Badal)","Necessary madd (Madd Lazim)","Madd Silah"], why:"When stopping, the final letter becomes temporarily sakin after a madd letter. This is Madd Arid lis-Sukoon." },
  { q:"Which word contains a leen letter when stopping?", opts:["قِيلَ","خَوْفْ","قَالَ","جَاءَ"], why:"The sakin waw in خَوْفْ is preceded by a fatḥah. It is a leen letter, and its lengthening is heard when stopping." },
  { q:"Which group contains the letters of elevation (Isti'la)?", opts:["ي ر م ل و ن","ق ط ب ج د","خ ص ض غ ط ق ظ","ح ي ط ه ر"], why:"The seven letters of Isti'la are خ ص ض غ ط ق ظ." },
  { q:"Which of the following is a Qalqalah letter?", opts:["س","ق","ن","ل"], why:"Qaf is one of the five Qalqalah letters, grouped in ق ط ب ج د. Qalqalah occurs when one of these letters is sakin." },
  { q:"How is the ra pronounced in ﴿رِزْقًا﴾?", opts:["Heavy (Tafkheem)","Light (Tarqeeq)","Both ways are always allowed","Concealed (Ikhfa)"], why:"The ra carries a kasrah. The basic rule is that a ra with kasrah is pronounced lightly." },
  { q:"How is the ra pronounced in ﴿رَبِّكَ﴾?", opts:["Light (Tarqeeq)","Heavy (Tafkheem)","Converted (Iqlab)","Merged (Idgham)"], why:"The ra carries a fatḥah, which is one of the conditions for a heavy ra." },
  { q:"When is the lam in the name of Allah pronounced heavily?", opts:["When preceded by a kasrah","When preceded by a fatḥah or dammah","In every situation","Only at the end of a verse"], why:"The lam in the name Allah is heavy after a fatḥah or dammah, and light after a kasrah." },
  { q:"How is the lam in the name of Allah pronounced in ﴿بِاللَّهِ﴾?", opts:["Heavily (Tafkheem)","Lightly (Tarqeeq)","With Ikhfa","With Qalqalah"], why:"The name Allah is preceded by the kasrah on the ba, so its lam is pronounced lightly." },
  { q:"Which Tajweed feature is required in ﴿إِنَّ﴾?", opts:["Clear throat pronunciation","Ghunnah on a doubled noon","Conversion (Iqlab)","Necessary madd"], why:"A doubled noon (noon mushaddadah) must be pronounced with ghunnah for two counts." },
  { q:"What type of alif-lam occurs in ﴿الشَّمْسُ﴾?", opts:["Lunar lam (Lam Qamariyyah)","Solar lam (Lam Shamsiyyah)","The lam of Allah","Clearly pronounced original lam"], why:"Sheen is a solar letter, so the lam of the definite article assimilates into the following letter." },
  { q:"What type of alif-lam occurs in ﴿الْقَمَرُ﴾?", opts:["Solar lam (Lam Shamsiyyah)","Lunar lam (Lam Qamariyyah)","Lam assimilated into ra","Doubled lam"], why:"Qaf is a lunar letter, so the lam of the definite article is pronounced clearly." },
  { q:"What is the general articulation area of hamzah, ha, ayn, ḥa, ghayn and kha?", opts:["The tongue","The lips","The throat","The nasal passage"], why:"These six letters are throat letters, articulated from the three regions of the throat." },
  { q:"Where is the letter qaf articulated?", opts:["The back of the tongue against the soft palate","The tip of the tongue against the teeth","The lips","The nasal passage"], why:"Qaf is articulated from the back of the tongue, which meets the area of the upper palate." },
  { q:"Which group contains the letters of Hams (whispering)?", opts:["ق ط ب ج د","ل ن ع م ر","ف ح ث ه ش خ ص س ك ت","خ ص ض غ ط ق ظ"], why:"The ten letters of Hams are remembered in the phrase فحثه شخص سكت." },
  { q:"Which quality is always present in a doubled noon and meem?", opts:["Qalqalah","Ghunnah","Safeer (whistling)","Tafashshi (spreading)"], why:"A doubled noon or meem carries an obligatory nasal sound (ghunnah) for two counts." },
  { q:"How is ta marbutah (ة) pronounced when stopping?", opts:["It remains a vowelled ta","It is stopped on as a silent ha","It merges into the previous letter","It is prolonged for six counts"], why:"When stopping on ta marbutah, it is pronounced as a silent ha, as in رَحْمَةْ." },
  { q:"What does waqf (stopping) mean in Quran recitation?", opts:["Pausing on a word for a period sufficient to breathe, intending to continue","Lengthening every letter for six counts","Concealing the final word","Merging two identical letters"], why:"Waqf is stopping the voice at a word for a period, usually long enough to breathe, with the intention of resuming recitation." },
  { q:"Why do we study the articulation points and qualities of letters?", opts:["To recite faster","To distinguish letters and give each its proper rights and characteristics","To remove ghunnah","To change the order of verses"], why:"Knowing articulation points and letter qualities helps produce each letter correctly and distinguish similar sounds." }
  ,{ q:"What type of assimilation occurs in ﴿قَدْ تَبَيَّنَ﴾?", opts:["Identical letters","Same-articulation letters (Mutajanisayn)","Close letters (Mutaqaribayn)","Concealment (Ikhfa)"], why:"Dal and ta share an articulation point but differ in qualities. The silent dal is assimilated into the following ta." }
  ,{ q:"What type of assimilation occurs in ﴿اضْرِبْ بِعَصَاكَ﴾?", opts:["Small assimilation of identical letters","Same-articulation assimilation","Close-letter assimilation","Clear meem"], why:"A silent ba is followed by a vowelled ba. The two identical letters merge into one doubled ba." }
  ,{ q:"What type of madd occurs at the beginning of ﴿آمَنُوا﴾?", opts:["Substitute madd (Madd Badal)","Necessary madd","Temporary madd due to stopping","Leen madd"], why:"The hamzah comes before the madd letter in آمنوا. This is Madd Badal, prolonged for two counts in Hafs." }
  ,{ q:"How long is Madd 'Iwadh when stopping on tanween fatḥ?", opts:["Two counts","Four counts","Six counts","No lengthening"], why:"When stopping on tanween fatḥ, it is generally replaced by an alif prolonged for two counts. Ta marbutah is an exception." }
  ,{ q:"When does minor connecting madd (Madd Silah Sughra) occur?", opts:["When the pronoun haa is between vowelled letters and is not followed by hamzah","When haa is followed by original sukoon","When hamzah comes before haa","Whenever stopping on haa"], why:"The pronoun haa between two vowelled letters is lengthened for two counts when no hamzah follows." }
  ,{ q:"When does major connecting madd (Madd Silah Kubra) occur?", opts:["When hamzat al-qat' follows the pronoun haa","When a silent letter follows haa","When stopping on haa","When haa follows a silent letter"], why:"When the pronoun haa is between vowelled letters and is followed by hamzat al-qat', Madd Silah Kubra occurs." }
  ,{ q:"How is hamzat al-wasl treated when beginning a word?", opts:["Pronounced at the beginning and dropped in connected speech","Dropped at the beginning and pronounced in connected speech","Always pronounced","Changed into a madd letter"], why:"Hamzat al-wasl is pronounced when starting with the word and omitted when connecting it to the preceding word." }
  ,{ q:"What is the key difference between hamzat al-qat' and hamzat al-wasl?", opts:["Hamzat al-qat' is pronounced both at the beginning and when connected","Hamzat al-qat' is always dropped","Hamzat al-wasl is pronounced only in connected speech","There is no difference"], why:"Hamzat al-qat' is pronounced whether starting or connecting, while hamzat al-wasl is dropped in connected speech." }
  ,{ q:"What does sakt mean in the recitation of Hafs?", opts:["A brief pause without taking a breath","A pause while taking a breath","Lengthening for six counts","Concealing the noon"], why:"Sakt is a brief interruption of the sound without breathing. It occurs at specific places in the Hafs narration." }
  ,{ q:"What is the rule when a silent noon is followed by lam?", opts:["Merging without ghunnah","Merging with ghunnah","Conversion (Iqlab)","Clear throat pronunciation"], why:"Lam is one of the two letters of Idgham without ghunnah; the other is ra." }
  ,{ q:"Which description best defines major Qalqalah?", opts:["Echoing a Qalqalah letter when stopping on it at the end of a word","Nasal sound of a doubled noon","Lengthening for six counts after hamzah","Concealing meem before ba"], why:"Qalqalah is more pronounced when stopping on a final sakin letter from the Qalqalah group (ق ط ب ج د)." }
  ,{ q:"How is a silent ra pronounced when preceded by an original kasrah and not followed by an influential Isti'la letter in the same word?", opts:["Lightly (Tarqeeq)","Heavily (Tafkheem)","Converted (Iqlab)","Merged (Idgham)"], why:"A silent ra is light when preceded by an original kasrah and no influential Isti'la letter follows it in the same word." }
  ,{ q:"What does ibtida' mean in Quran recitation?", opts:["Beginning recitation after a pause or stop","Lengthening a madd letter","Concealing a letter","Merging two letters"], why:"Ibtida' means beginning the recitation. The reader should choose a starting point that preserves the meaning." }
  ,{ q:"What should be considered when choosing where to stop during recitation?", opts:["Preserving meaning and the connection between phrases","Stopping after every word","Stopping at every madd letter","Ignoring stop signs in the Mushaf"], why:"The reciter should consider whether the meaning is complete and how following words relate, while observing stop signs." }
  ,{ q:"How long is the ghunnah on a doubled noon or meem?", opts:["Two counts","One count","Four counts","Six counts"], why:"The ghunnah on a doubled noon or meem is held for two counts." }
];

export default function Home({forcedLang}:{forcedLang?:Lang}={}) {
  const [lang,setLang] = useState<Lang>(forcedLang || "ar");
  const [active,setActive] = useState(0);
  useEffect(()=>{if(forcedLang)setLang(forcedLang);},[forcedLang]);
  useEffect(()=>{
    const requestedLevel = Number(new URLSearchParams(window.location.search).get("level"));
    if (Number.isInteger(requestedLevel) && requestedLevel >= 1 && requestedLevel <= curriculum.length) {
      setActive(requestedLevel - 1);
      // Wait for the selected level's lesson content to render before scrolling to it.
      window.setTimeout(() => {
        document.getElementById("lesson-details")?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 180);
    }
  },[]);
  const [qIndex,setQIndex] = useState(0);
  const [choice,setChoice] = useState<number|null>(null);
  const [checked,setChecked] = useState(false);
  const [recording,setRecording] = useState(false);
  const [audio,setAudio] = useState<string|null>(null);
  const [recognizedText,setRecognizedText] = useState("");
  const [recognitionStatus,setRecognitionStatus] = useState<"idle"|"listening"|"ready"|"unsupported"|"error">("idle");
  const [recognitionError,setRecognitionError] = useState("");
  const [notice,setNotice] = useState("");
  const [mobileOpen,setMobileOpen] = useState(false);
  const recorder = useRef<MediaRecorder|null>(null);
  const speechRecognition = useRef<SpeechRecognitionLike|null>(null);
  const referenceAudio = useRef<HTMLAudioElement|null>(null);
  const autoAdvance = useRef(false);
  const [referencePlaying,setReferencePlaying] = useState(false);
  const [selectedSurah,setSelectedSurah] = useState(1);
  const [selectedAyah,setSelectedAyah] = useState(1);
  const [surahAyahs,setSurahAyahs] = useState<string[]>([]);
  const [ayahLoadError,setAyahLoadError] = useState(false);
  const stream = useRef<MediaStream|null>(null);
  const chunks = useRef<BlobPart[]>([]);
  const ar = lang === "ar";
  const t = (a:string,e:string) => ar ? a : e;

  useEffect(() => {
    let cancelled = false;
    setSurahAyahs([]);
    setAyahLoadError(false);
    fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}/quran-uthmani`)
      .then(response => { if (!response.ok) throw new Error("Quran text unavailable"); return response.json(); })
      .then(data => { if (!cancelled && data?.data?.ayahs) setSurahAyahs(data.data.ayahs.map((ayah:{text:string}) => ayah.text)); })
      .catch(() => { if (!cancelled) setAyahLoadError(true); });
    return () => { cancelled = true; };
  }, [selectedSurah]);

  async function record() {
    setNotice("");
    if (recording) {
      const activeRecorder=recorder.current;
      if(activeRecorder && activeRecorder.state!=="inactive") activeRecorder.stop();
      try { speechRecognition.current?.stop(); } catch {}
      setRecording(false);
      return;
    }
    if (!window.isSecureContext) {
      setNotice(t("المتصفح يمنع الميكروفون لأن الصفحة ليست في سياق آمن. افتح https://tajweeds.com مباشرة.","Your browser blocks microphone access on this insecure page. Open https://tajweeds.com directly."));
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setNotice(t("التسجيل غير مدعوم في هذا المتصفح. افتح الموقع في Chrome أو Safari حديث، وليس داخل نافذة متصفح التطبيقات.","Recording is not supported in this browser. Use an up-to-date Chrome or Safari, not an in-app browser."));
      return;
    }
    try {
      const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
      stream.current=s;
      chunks.current=[];
      setRecognizedText("");
      setRecognitionError("");
      setRecognitionStatus("listening");
      const speechWindow=window as Window & {SpeechRecognition?:new()=>SpeechRecognitionLike;webkitSpeechRecognition?:new()=>SpeechRecognitionLike};
      const SpeechRecognitionCtor=speechWindow.SpeechRecognition||speechWindow.webkitSpeechRecognition;
      if(SpeechRecognitionCtor){
        const recognition=new SpeechRecognitionCtor();
        recognition.lang="ar-SA"; recognition.continuous=true; recognition.interimResults=false;
        recognition.onresult=event=>{let text="";for(let i=0;i<event.results.length;i++)text+=event.results[i][0]?.transcript+" ";setRecognizedText(text.trim());};
        recognition.onerror=event=>{setRecognitionStatus("error");setRecognitionError(event.error||"speech recognition failed");};
        recognition.onend=()=>setRecognitionStatus(current=>current==="error"?"error":"ready");
        speechRecognition.current=recognition;
        try{recognition.start();}catch{setRecognitionStatus("error");setRecognitionError("recognition could not start");}
      } else setRecognitionStatus("unsupported");
      const mimeType=["audio/webm;codecs=opus","audio/webm","audio/mp4"].find(type=>MediaRecorder.isTypeSupported(type));
      const r=mimeType?new MediaRecorder(s,{mimeType}):new MediaRecorder(s);
      r.ondataavailable=e=>{if(e.data&&e.data.size>0)chunks.current.push(e.data);};
      r.onerror=()=>{try{speechRecognition.current?.stop();}catch{} setNotice(t("حدث خطأ أثناء التسجيل. أعد المحاولة وتحقق من الميكروفون.","A recording error occurred. Try again and check your microphone."));s.getTracks().forEach(track=>track.stop());stream.current=null;setRecording(false);};
      r.onstop=()=>{
        if(chunks.current.length){
          const blob=new Blob(chunks.current,{type:r.mimeType||"audio/webm"});
          setAudio(URL.createObjectURL(blob));
          try { speechRecognition.current?.stop(); } catch {}
        } else setNotice(t("لم يصل أي صوت من الميكروفون. تحقق من اختيار الميكروفون الصحيح.","No audio was captured. Check that the correct microphone is selected."));
        s.getTracks().forEach(track=>track.stop());
        stream.current=null;
        setRecording(false);
      };
      recorder.current=r;
      r.start();
      setRecording(true);
    } catch(error) {
      const name=error instanceof DOMException?error.name:"UnknownError";
      const messages:Record<string,[string,string]> = {
        NotAllowedError:["تم رفض إذن الميكروفون. اضغط رمز القفل بجانب عنوان الموقع، واجعل الميكروفون Allow ثم أعد تحميل الصفحة.","Microphone permission was denied. Click the lock icon by the address, set Microphone to Allow, then reload."],
        NotFoundError:["لم يتم العثور على ميكروفون متصل بالجهاز.","No microphone was found on this device."],
        NotReadableError:["الميكروفون مستخدم من تطبيق آخر أو تعذّر تشغيله. أغلق التطبيقات التي تستخدمه ثم أعد المحاولة.","The microphone is busy or unavailable. Close other apps using it and try again."],
        SecurityError:["المتصفح حظر الميكروفون لأسباب أمنية. افتح الموقع عبر HTTPS في متصفح كامل.","The browser blocked microphone access for security. Open the HTTPS site in a full browser."]
      };
      const msg=messages[name]||["تعذّر تشغيل الميكروفون ("+name+"). تحقق من أذونات الموقع وإعدادات الجهاز.","Could not start microphone ("+name+"). Check site permissions and device settings."];
      setNotice(t(msg[0],msg[1]));
    }
  }
  const current=quiz[qIndex];
  const wordComparison=compareRecitationWords(surahAyahs[selectedAyah-1]||"",recognizedText);

  return <main dir={ar?"rtl":"ltr"} className={ar?"taj-root rtl":"taj-root"}>
    <div className="taj-topline"><span>۞</span>{t("رحلتك إلى تلاوة متقنة تبدأ بخطوة","A clearer path to confident Quran recitation")}<span>۞</span><a className="taj-topline-lang" href={ar?"/en":"/ar"}><Languages size={15}/>{ar?"English":"العربية"}</a></div>
    <header className="taj-header">
      <a className="taj-brand" href="#"><span className="taj-brand-icon"><BookOpen size={23}/></span><span><b>{t("معلم التجويد","TAJWEED TEACHER")}</b><small>{t("تعليم القرآن والتجويد","QURAN & TAJWEED LEARNING")}</small></span></a>
      <nav><a href="/mushaf/">{t("المصحف الملوّن","Colour Mushaf")}</a><a href={ar?"/ar/rules":"/en/rules"}>{t("قواعد التجويد","Tajweed Rules")}</a><a href="/tuhfat-al-atfal">{t("تحفة الأطفال","Tuhfat al-Atfal")}</a><a href="#curriculum">{t("المناهج","Curriculum")}</a><a href="#practice">{t("التدريب الصوتي","Voice practice")}</a><a href="#lab">{t("مختبر التجويد","Tajweed lab")}</a></nav>
      <div className="taj-head-actions"><a className="taj-cta-small" href="#curriculum">{t("ابدأ التعلّم","Start learning")}<ArrowLeft size={15}/></a><details className="taj-mobile-menu"><summary className="taj-mobile" aria-label={t("فتح القائمة","Open menu")}><Menu/></summary><nav className="taj-mobile-nav" aria-label={t("القائمة الرئيسية","Main navigation")}><a href="/mushaf/">{t("المصحف الملوّن","Colour Mushaf")}</a><a href="/tuhfat-al-atfal">{t("تحفة الأطفال","Tuhfat al-Atfal")}</a><a href="#curriculum">{t("المناهج","Curriculum")}</a><a href="#practice">{t("التدريب الصوتي","Voice practice")}</a><a href="#lab">{t("مختبر التجويد","Tajweed lab")}</a><a href={ar?"/en":"/ar"}>{ar?"English":"العربية"}</a></nav></details></div>
    </header>

    <section className="taj-hero">
      <div className="taj-hero-copy">
        <div className="taj-eyebrow"><span/> {t("من الحرف إلى الإتقان","FROM FIRST LETTER TO MASTERY")}</div>
        <h1>{t("تعلّم التجويد،\nوأتقن تلاوة القرآن.","Learn Tajweed.\nRecite with confidence.")}</h1>
        <p>{t("تعلّم مخارج الحروف وأحكام التجويد بشرح مبسّط داخل الموقع، ثم طبّق ما تعلّمته في التدريب الصوتي والاختبارات التفاعلية.","Learn articulation points and Tajweed rules through clear explanations on this website, then practise with interactive recitation and quizzes.")}</p>
        <div className="taj-hero-actions"><a className="taj-btn-primary" href="#curriculum">{t("اكتشف مستويات التعلّم","Explore the curriculum")}<ArrowLeft size={17}/></a><a className="taj-btn-quiet" href="#practice"><Play size={15}/>{t("جرّب التدريب الصوتي","Try voice practice")}</a></div>
        <div className="taj-trust"><ShieldCheck size={17}/>{t("تعليم يساند المعلم ولا يستبدل التلقي والمشافهة","Technology that supports—not replaces—qualified teachers")}</div>
      </div>
      <div className="taj-hero-visual">
        <div className="taj-orbit orbit-one"/><div className="taj-orbit orbit-two"/>
        <div className="taj-verse-card"><div className="taj-verse-top"><span>۞</span>{t("آية للتدبّر","A VERSE TO REFLECT ON")}<span>۞</span></div><div className="taj-verse-rule"/><div className="taj-verse">{ar?"وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا":"And recite the Qur’an with measured recitation."}</div><p>{t("سورة المزمل · الآية ٤","Al-Muzzammil · 73:4")}</p><div className="taj-verse-rule"/></div>
        <div className="taj-float taj-float-top"><Headphones size={18}/><span><b>{t("استمع وتعلّم","Listen & learn")}</b><small>{t("على مهل","At your own pace")}</small></span></div>
        <div className="taj-float taj-float-bottom"><Sparkles size={18}/><span><b>{t("تقدّم خطوة بخطوة","Progress step by step")}</b><small>{t("منهج واضح ومتدرّج","A guided learning path")}</small></span></div>
      </div>
    </section>

    <section className="taj-stats"><div><b>٧</b><span>{t("مستويات تعليمية","Learning levels")}</span></div><i/><div><b>١:١</b><span>{t("تعلّم وفق سرعتك","Learn at your pace")}</span></div><i/><div><b>∞</b><span>{t("تدريب ومراجعة","Practice & review")}</span></div></section>

    <section id="curriculum" className="taj-section taj-curriculum">
      <div className="taj-section-head"><div className="taj-eyebrow"><span/>{t("مسار تعلّم متكامل","A COMPLETE LEARNING PATH")}</div><h2>{t("مستويات تبني إتقانك","Build mastery, one level at a time")}</h2><p>{t("اقرأ شرح كل حكم داخل المستوى، ثم انتقل إلى التدريب والاختبار لترسيخ فهمك.","Study each rule here, then use the practice and quiz sections to reinforce your understanding.")}</p></div>
      <div className="taj-level-grid">{curriculum.map((c,i)=><button key={c.n} type="button" aria-pressed={active===i} className={"taj-level-card "+(active===i?"is-active":"")} onClick={()=>{window.location.assign(`?level=${i+1}#curriculum`)}}><div className="taj-level-top"><span className="taj-level-number">{c.n}</span><span className={"taj-stage-tag "+(i<2?"stage-beginner":i<4?"stage-intermediate":"stage-advanced")}>{i<2?t("ابدأ من هنا · تأسيس","START HERE · FOUNDATIONS"):i<4?t("الخطوة التالية · تطوير","NEXT STEP · BUILD SKILLS"):t("مرحلة الإتقان · تطبيق","MASTERY · PRACTICE")}</span></div><h3>{ar?c.ar:c.en}</h3><div className="taj-level-en">{ar?c.en:c.ar}</div><p>{c.desc}</p><div className="taj-level-bottom"><span>{t("عرض دروس المستوى","EXPLORE LESSONS")}</span><span className="taj-level-arrow"><ArrowLeft size={15}/></span></div></button>)}</div>
      <div id="lesson-details" className="taj-detail-panel" style={{scrollMarginTop:"96px"}}><div className="taj-detail-title"><span>{t("محتويات المستوى","LEVEL CONTENTS")}</span><h3>{ar?curriculum[active].ar:curriculum[active].en}</h3><p className="taj-bilingual-intro"><span dir="rtl">{curriculum[active].desc}</span><span>{curriculumDescriptionsEnglish[active]}</span></p></div>{active<6&&<CurriculumVisual section={active} ar={ar}/>}<div className="taj-topic-list">{curriculum[active].topics.map((x,i)=><article className="taj-topic-explanation" key={x}><div><CheckCircle2 size={16}/><b>{ar?x:curriculumTopicTitlesEnglish[active][i]}</b></div><p className="taj-bilingual-copy"><span dir="rtl" lang="ar">{curriculumExplanations[active][i][1]}</span><span lang="en">{curriculumExplanations[active][i][2]}</span></p></article>)}</div></div>
        <section className="taj-video-lessons" aria-label={ar?"دروس الشيخ ياسر سلامة":"Yusuf Ashraf English video lessons"}>
          <div className="taj-video-heading"><div><span>{ar?"دروس باللغة العربية":"ENGLISH VIDEO LESSONS"}</span><h4>{ar?"دروس الشيخ ياسر سلامة":"Lessons by Yusuf Ashraf · Arabic Guru"}</h4></div><p>{ar?"تظهر هنا دروس عربية للشيخ ياسر سلامة فقط.":"Only English-language lessons from Yusuf Ashraf · Arabic Guru appear on this page."}</p></div>
          {ar&&active===1?[
            {title:"أحكام النون الساكنة والتنوين — الدرس الأول",id:"zCY3n64fxN4",url:"https://www.youtube.com/watch?v=zCY3n64fxN4&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=4",note:"الدرس الأول للشيخ ياسر سلامة في أحكام النون الساكنة والتنوين."},
            {title:"أحكام النون الساكنة والتنوين — الدرس الثاني",id:"sTMXoR_SUNA",url:"https://www.youtube.com/watch?v=sTMXoR_SUNA&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=5",note:"تابع الدرس الثاني للشيخ ياسر سلامة في أحكام النون الساكنة والتنوين."}
          ].map((video,i)=><article className="taj-video-card" key={video.id}><div className="taj-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><div className="taj-video-copy"><div className="taj-video-meta"><span><Play size={13}/>الشيخ ياسر سلامة</span><small>{`الدرس ${i+1} من 2`}</small></div><h5>{video.title}</h5><p dir="rtl" lang="ar">{video.note}</p><a href={video.url} target="_blank" rel="noreferrer">فتح الدرس على YouTube</a></div></article>)
          :ar&&active===3?[
            {title:"أحكام المدود — الدرس الأول",id:"mf9P3PYWfnc",url:"https://www.youtube.com/watch?v=mf9P3PYWfnc&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=6",note:"الدرس الأول في سلسلة الشيخ ياسر سلامة لأحكام المدود."},
            {title:"أحكام المدود — الدرس الثاني",id:"pYvWqsmZsMg",url:"https://www.youtube.com/watch?v=pYvWqsmZsMg&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=7",note:"تابع الدرس الثاني في سلسلة الشيخ ياسر سلامة لأحكام المدود."},
            {title:"أحكام المدود — الدرس الثالث",id:"0BBdLpJLDFA",url:"https://www.youtube.com/watch?v=0BBdLpJLDFA&list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww&index=8",note:"تابع الدرس الثالث في سلسلة الشيخ ياسر سلامة لأحكام المدود."}
          ].map((video,i)=><article className="taj-video-card" key={video.id}><div className="taj-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><div className="taj-video-copy"><div className="taj-video-meta"><span><Play size={13}/>الشيخ ياسر سلامة</span><small>{`الدرس ${i+1} من 3`}</small></div><h5>{video.title}</h5><p dir="rtl" lang="ar">{video.note}</p><a href={video.url} target="_blank" rel="noreferrer">فتح الدرس على YouTube</a></div></article>)
          :<article className="taj-video-card"><div className="taj-video-frame"><iframe src={curriculumVideos[ar?"ar":"en"][active].playlist?"https://www.youtube-nocookie.com/embed/videoseries?list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww":`https://www.youtube-nocookie.com/embed/${curriculumVideos[ar?"ar":"en"][active].id}`} title={curriculumVideos[ar?"ar":"en"][active].title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
          <div className="taj-video-copy"><div className="taj-video-meta"><span><Play size={13}/>{curriculumVideos[ar?"ar":"en"][active].teacher}</span><small>{curriculumVideos[ar?"ar":"en"][active].duration}</small></div><h5>{curriculumVideos[ar?"ar":"en"][active].title}</h5><p dir={ar?"rtl":"ltr"} lang={ar?"ar":"en"}>{curriculumVideos[ar?"ar":"en"][active].note}</p><a href={curriculumVideos[ar?"ar":"en"][active].url} target="_blank" rel="noreferrer">{ar?"فتح الدرس على YouTube":"Open lesson on YouTube"}</a></div></article>}
          <p className="taj-video-guidance">{ar?"الفيديوهات وسيلة مساعدة، ولا تغني عن التلقي والمشافهة وتصحيح التلاوة مع معلم مؤهل.":"Videos are supplementary; they do not replace learning directly from a qualified teacher and having your recitation corrected."}</p>
          <p className="taj-video-channel"><a href={ar?"https://www.youtube.com/playlist?list=PLV2pvap3uE6CIve876vyPqezOUsSXLCww":"https://www.youtube.com/@yusufashraf__"} target="_blank" rel="noreferrer">{ar?"قناة الشيخ ياسر سلامة على YouTube":"Visit Yusuf Ashraf’s YouTube channel"}</a></p>
        </section>
    </section>

    <section id="practice" className="taj-practice-section"><div className="taj-section taj-practice-wrap"><div className="taj-section-head"><div className="taj-eyebrow"><span/>{t("مساحة التلاوة","RECITATION STUDIO")}</div><h2>{t("استمع، ثم رتّل بصوتك","Listen, then recite in your own voice")}</h2><p>{t("استمع إلى التلاوة المرجعية، سجّل قراءتك، ثم أعد الاستماع لمراجعة أدائك.","Listen to a reference recitation, record your voice, and play it back for self-review.")}</p></div>
      <div className="taj-studio"><div className="taj-studio-main"><div className="taj-studio-label"><span>{t("تدريب التلاوة","RECITATION PRACTICE")}</span><span className="taj-live-dot">{t("تجريبي","DEMO")}</span></div><div className="taj-surah">{t("المصحف كاملًا · رواية حفص · الحصري المعلّم","FULL QURAN · HAFS · AL-HUSARY MUALLIM")}</div><div className="taj-quran-selectors"><label>{t("السورة","Surah")}<select value={selectedSurah} onChange={e=>{setSelectedSurah(Number(e.target.value));setSelectedAyah(1);autoAdvance.current=false;setReferencePlaying(false);if(referenceAudio.current){referenceAudio.current.pause();referenceAudio.current.currentTime=0;}}}>{surahNames.map((name,i)=><option key={i} value={i+1}>{String(i+1).padStart(3,"0")} - {ar?name:surahNamesEnglish[i]}</option>)}</select></label><label>{t("رقم الآية","Ayah number")}<input type="number" min="1" max={ayahCounts[selectedSurah-1]} value={selectedAyah} onChange={e=>{setSelectedAyah(Math.max(1,Math.min(ayahCounts[selectedSurah-1],Number(e.target.value)||1)));autoAdvance.current=false;setReferencePlaying(false);}}/></label></div><div className="taj-studio-verse">{(ar?surahNames:surahNamesEnglish)[selectedSurah-1]} · {selectedAyah}</div><div className="taj-studio-translation">{t("اختر أي سورة وآية للاستماع إلى تلاوة الحصري المعلّم.","Choose any surah and ayah to hear Al-Husary Muallim.")}</div><div className="taj-audio-placeholder"><AudioLines size={22}/><div>{Array.from({length:36},(_,i)=><i key={i} style={{height:(9+(i*17%27))+"px"}}/>)}</div><span>00:00</span></div><div className="taj-studio-controls"><button className="taj-listen" onClick={()=>{const player=referenceAudio.current;if(!player)return;if(player.paused){player.load();player.play().then(()=>setReferencePlaying(true)).catch(()=>setNotice(t("تعذّر تشغيل الصوت. تحقق من اتصال الإنترنت ثم أعد المحاولة.","Audio could not be played. Check your internet connection and try again.")));}else{player.pause();setReferencePlaying(false);}}}>{referencePlaying?<Pause size={16}/>:<Play size={16}/>}{referencePlaying?t("إيقاف التلاوة","Pause recitation"):t("استمع للحصري","Listen to Al-Hussary")}</button><button className={"taj-record "+(recording?"recording":"")} onClick={record}>{recording?<Square size={15}/>:<Mic size={17}/>} {recording?t("إيقاف التسجيل","Stop recording"):t("ابدأ التسجيل","Start recording")}</button></div><audio key={`${selectedSurah}-${selectedAyah}`} ref={referenceAudio} className="taj-reference-audio" controls preload="metadata" src={`https://cdn.mp3quran.net/verse/data/Husary_Muallim_128kbps/${String(selectedSurah).padStart(3,"0")}${String(selectedAyah).padStart(3,"0")}.mp3`} onEnded={()=>{if(selectedAyah<ayahCounts[selectedSurah-1]){autoAdvance.current=true;setSelectedAyah(a=>a+1);}else{autoAdvance.current=false;setReferencePlaying(false);setNotice(t("انتهت تلاوة السورة المختارة.","The selected surah has finished."));}}} onCanPlay={()=>{if(autoAdvance.current){autoAdvance.current=false;const player=referenceAudio.current;if(player)player.play().catch(()=>{setReferencePlaying(false);setNotice(t("توقفت التلاوة التتابعية. اضغط استمع للمتابعة.","Continuous playback paused. Press Listen to continue."));});}}} onError={()=>{autoAdvance.current=false;setReferencePlaying(false);setNotice(t("تعذّر تحميل هذه الآية من مصدر الصوت. جرّب مرة أخرى بعد التحقق من الاتصال.","This ayah could not be loaded from the audio source. Check your connection and try again."));}} onPause={()=>setReferencePlaying(false)} onPlay={()=>setReferencePlaying(true)} /><div className="taj-audio-credit">التلاوة: محمود خليل الحصري</div>{recording&&<div className="taj-recording-state"><span/> {t("جارٍ تسجيل صوتك…","Recording your voice…")}</div>}{audio&&<div className="taj-playback"><b>{t("تسجيلك جاهز للمراجعة","Your recording is ready")}</b><audio controls src={audio}/><div className="taj-speech-review"><div className="taj-speech-review-title"><b>{t("مراجعة أولية للكلمات","Preliminary word review")}</b><span>{recognitionStatus==="ready"?t("اكتمل التحليل الأولي","Initial check complete"):recognitionStatus==="listening"?t("جارٍ تجهيز النص الصوتي…","Preparing speech transcript…"):recognitionStatus==="unsupported"?t("غير مدعوم في هذا المتصفح","Not supported in this browser"):recognitionStatus==="error"?t("تعذّر التعرّف على الكلام","Speech recognition unavailable"):t("بانتظار نتيجة التعرّف","Waiting for recognition")}</span></div>{recognizedText&&<><p className="taj-speech-help">{t("الكلمات الخضراء تطابقت مع نص الآية، والكلمات الحمراء لم يظهر لها تطابق. هذه مقارنة آلية تقريبية وليست حكماً على صحة التجويد.","Green words matched the verse text; red words were not matched. This is an approximate automated text comparison, not a Tajweed accuracy assessment.")}</p><div className="taj-spoken-transcript"><b>{t("النص الذي تعرّف عليه المتصفح:","Browser speech transcript:")}</b><p dir="rtl">{recognizedText}</p></div><div className="taj-word-chips" dir="rtl">{wordComparison.expected.map((item,index)=><span key={index} className={item.matched?"matched":"unmatched"}>{item.word}</span>)}</div>{wordComparison.extra.length>0&&<p className="taj-speech-extra">{t("كلمات إضافية أو غير متطابقة في التفريغ: ","Extra or unmatched words in transcript: ")}{wordComparison.extra.join("، ")}</p>}<small>{t("تطابق نصي تقريبي: ","Approximate text match: ")}{wordComparison.matched} / {wordComparison.total}</small></>}{!recognizedText&&recognitionStatus==="ready"&&<p className="taj-speech-help">{t("لم يتمكن المتصفح من استخراج كلمات واضحة من التسجيل. يمكنك الاستماع إلى تسجيلك ومراجعته مع النص أعلاه.","The browser could not extract clear words from this recording. You can listen to your recording and compare it with the verse displayed above.")}</p>}{recognitionError&&<p className="taj-speech-help">{t("قد لا تتوفر خدمة التعرّف على الكلام أو قد تكون غير مدعومة للقرآن الكريم على جهازك.","Speech recognition may be unavailable or may not support Quranic recitation accurately on this device.")}</p>}<p className="taj-speech-warning">{t("تنبيه: لا يكشف هذا الفحص أخطاء المخارج أو الغنة أو المدود، ولا يُعدّ تقييماً للتجويد. يلزم نموذج متخصص ومراجعة معلم للتصحيح الدقيق.","Important: this check does not detect articulation, ghunnah, or madd errors and is not a Tajweed assessment. Accurate correction requires a specialised model and teacher review.")}</p></div></div>}{notice&&<p className="taj-notice" role="status">{notice}</p>}</div>
        <aside className="taj-studio-aside"><div className="taj-aside-icon"><Volume2 size={21}/></div><span>{t("مراجعة التلاوة","RECITATION REVIEW")}</span><h3>{t("استمع إلى أدائك","Listen to your recitation")}</h3><p>{t("قارن تلاوتك بالنموذج المرجعي، وكرّر الآية حتى تطمئن إلى أدائك.","Compare your recitation with the reference and repeat the verse.")}</p><div className="taj-live-ayah"><div className="taj-live-ayah-head"><BookOpen size={16}/><span>{t("الآية التي يتلوها الشيخ","AYAH BEING RECITED")}</span><b>{selectedAyah} / {ayahCounts[selectedSurah-1]}</b></div><div className="taj-live-ayah-surah">{(ar?surahNames:surahNamesEnglish)[selectedSurah-1]}</div><div className="taj-live-ayah-text" dir="rtl" lang="ar" aria-live="polite">{surahAyahs[selectedAyah-1] || (ayahLoadError ? t("تعذّر تحميل نص الآية. تحقق من اتصال الإنترنت.","Could not load the verse text. Check your internet connection.") : t("جارٍ تحميل الآية…","Loading ayah…"))}</div><div className="taj-live-ayah-foot">{t("يتحدّث النص تلقائيًا مع انتقال التلاوة بين الآيات.","The displayed verse updates automatically as the recitation moves to the next ayah.")}</div></div></aside></div>
    </div></section>

    <section id="lab" className="taj-section taj-lab-section"><div className="taj-section-head"><div className="taj-eyebrow"><span/>{t("تعلّم بالتطبيق","LEARN BY DOING")}</div><h2>{t("مختبر أحكام التجويد","Interactive Tajweed lab")}</h2><p>{t("اختبر فهمك، واستخرج الحكم من الآية، وتعرّف على سبب الإجابة.","Check your understanding, identify the rule in a verse, and learn why.")}</p></div>
      <div className="taj-quiz"><div className="taj-quiz-head"><div><span>{t("اختبر معلوماتك","KNOWLEDGE CHECK")}</span><h3>{t("ما الحكم التجويدي؟","Identify the Tajweed rule")}</h3></div><div className="taj-quiz-count">{qIndex+1} / {quiz.length}</div></div><div className="taj-question">{ar?current.q:quizEnglish[qIndex].q}</div><div className="taj-options">{(ar?current.opts:quizEnglish[qIndex].opts).map((o,i)=><button key={o} className={(choice===i?"selected ":"")+(checked&&i===current.a?"right ":"")+(checked&&choice===i&&i!==current.a?"wrong":"")} onClick={()=>{setChoice(i);setChecked(false)}}><span>{["أ","ب","ج","د"][i]}</span>{o}{checked&&i===current.a&&<CheckCircle2 size={17}/>}</button>)}</div>{checked&&<div className={"taj-explanation "+(choice===current.a?"correct":"incorrect")}>{choice===current.a?t("أحسنت! إجابة صحيحة. ","Correct! "):t("ليست هذه الإجابة الصحيحة. ","Not quite. ")}{ar?current.why:quizEnglish[qIndex].why}</div>}<div className="taj-quiz-actions"><button disabled={choice===null} onClick={()=>setChecked(true)}>{t("تحقق من الإجابة","Check answer")}</button><button className="next" onClick={()=>{setQIndex((qIndex+1)%quiz.length);setChoice(null);setChecked(false)}}>{t("السؤال التالي","Next question")}<ArrowLeft size={15}/></button></div></div>
    </section>

    
    <section id="tuhfat-al-atfal" className="taj-section" style={{paddingTop:"56px",paddingBottom:"64px"}}>
      <div className="taj-section-head">
        <div className="taj-eyebrow"><span/>CLASSICAL TAJWEED TEXT</div>
        <h2>Tuhfat al-Atfal · تحفة الأطفال</h2>
        <p>Read the original English translation of the poem, presented in the source PDF without changes.</p>
      </div>
      <div style={{border:"1px solid #d7c79f",borderRadius:"16px",padding:"20px",background:"#fbfaf5"}}>
        <p style={{marginTop:0,lineHeight:1.7}}>Translation by Sister Ahlaam. The document is provided from its original source so that its wording and page layout remain unchanged.</p>
        <p><a href="https://www.mclportal.com/wp-content/uploads/2020/05/tuhfatul-atfaal.pdf" target="_blank" rel="noreferrer" style={{display:"inline-block",padding:"12px 18px",borderRadius:"9px",background:"#28533e",color:"#fff",textDecoration:"none",fontWeight:700}}>Open / download the original PDF</a></p>
        <iframe title="Tuhfat al-Atfal — English translation by Sister Ahlaam" src="https://www.mclportal.com/wp-content/uploads/2020/05/tuhfatul-atfaal.pdf" style={{width:"100%",height:"760px",border:"1px solid #d7c79f",borderRadius:"10px",background:"#fff"}} />
        <p style={{fontSize:"13px",lineHeight:1.6,color:"#665f50"}}>Source: mclportal.com · Translator: Sister Ahlaam · Please refer to the source document for its terms of use.</p>
      </div>
    </section>

    <footer className="taj-footer"><a className="taj-brand" href="#"><span className="taj-brand-icon"><BookOpen size={21}/></span><span><b>{t("معلم التجويد","TAJWEED TEACHER")}</b><small>QURAN & TAJWEED LEARNING</small></span></a><span>{t("اللهم اجعل القرآن ربيع قلوبنا","May the Quran bring life to our hearts")}</span><span>© {new Date().getFullYear()} Tajweed Teacher</span></footer>
  </main>;
}
