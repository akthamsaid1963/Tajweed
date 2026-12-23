"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const lessons = [
  {
    number: "01",
    title: "Introduction",
    range: "Verses 1–5",
    summary: "The author introduces himself, praises Allah, sends blessings upon Prophet Muhammad ﷺ, and explains that this short poem is a teaching guide to the rules of Noon Sakinah, Tanween, and Madd.",
    points: [
      "The poem is called Tuhfat al-Atfal wa al-Ghilman fi Tajwid al-Qur'an (A Gift for Young Learners in the Rules of Qur'anic Recitation).",
      "It is attributed to Imam Sulayman al-Jamzuri.",
      "The author hopes the poem will benefit students and be accepted as a good deed."
    ]
  },
  {
    number: "02",
    title: "Noon Sakinah and Tanween",
    range: "Verses 6–16",
    summary: "When Noon Sakinah (نْ) or Tanween (ً ٍ ٌ) is followed by another letter, one of four rules applies.",
    points: [
      "Izhar (clear pronunciation): pronounce the Noon clearly before the six throat letters ء ه ع ح غ خ.",
      "Idgham (merging): merge the sound into ي ر م ل و ن. It is with ghunnah for ي ن م و, and without ghunnah for ل ر. The poem also points out the special case within a single word, such as دُنْيَا and صِنْوَان.",
      "Iqlab (conversion): before ب, the Noon or Tanween sound changes to a concealed Meem with ghunnah.",
      "Ikhfa (concealment): pronounce the sound between clear pronunciation and merging, with ghunnah, before the remaining fifteen letters."
    ],
    cue: "Memory phrase for the Idgham letters: يَرْمَلُونَ. The Ikhfa letters are the remaining fifteen letters after the Izhar, Idgham, and Iqlab letters are excluded."
  },
  {
    number: "03",
    title: "Ghunnah and Meem Sakinah",
    range: "Verses 17–23",
    summary: "The poem reminds the learner to give a nasal sound to a Noon or Meem carrying a shaddah, then explains the three rules of Meem Sakinah (مْ).",
    points: [
      "A Noon or Meem with shaddah is recited with a clear, held ghunnah.",
      "Ikhfa Shafawi: a Meem Sakinah before ب is concealed with ghunnah.",
      "Idgham Shafawi: a Meem Sakinah before another م merges into it, with ghunnah.",
      "Izhar Shafawi: before all other letters, pronounce the Meem clearly. Take particular care before و and ف."
    ]
  },
  {
    number: "04",
    title: "The Lam of the Definite Article",
    range: "Verses 24–29",
    summary: "The Lam in ال has two familiar rules, and the poem also reminds the reader that the Lam in an ordinary verb is pronounced clearly.",
    points: [
      "Lam Qamariyyah (moon Lam): pronounce the ل clearly. Its letters are ا ب غ ح ج ك و خ ف ع ق ي م ه.",
      "Lam Shamsiyyah (sun Lam): do not pronounce the ل separately; it merges into the following sun letter, which carries a shaddah.",
      "The Lam in a verb is pronounced clearly, as in قُلْ نَعَمْ."
    ],
    cue: "Look for the shaddah on the letter after ال: it is a useful visual sign of Lam Shamsiyyah."
  },
  {
    number: "05",
    title: "Similar, Close, and Matching Letters",
    range: "Verses 30–34",
    summary: "These verses introduce relationships between two consecutive letters according to their articulation points (makharij) and characteristics (sifat).",
    points: [
      "Mithlayn (identical letters): the two letters share the same articulation point and characteristics.",
      "Mutaqaribayn (close letters): their articulation points or characteristics are close.",
      "Mutajanisayn (matching in articulation): they share an articulation point but differ in characteristics.",
      "The poem also distinguishes a small form, where the first letter is sakin, from a large form, where both letters are vowelled."
    ],
    cue: "These categories describe how adjacent letters interact. Apply the detailed recitation rules with a qualified teacher."
  },
  {
    number: "06",
    title: "The Natural and Secondary Madd",
    range: "Verses 35–42",
    summary: "Madd means lengthening a vowel sound. The poem divides Madd into original (natural) and secondary types.",
    points: [
      "The Madd letters are ا و ي, with their required preceding vowel: Fathah before ا, Dammah before و, and Kasrah before ي.",
      "Madd Asli or Tabii (natural Madd) is the basic lengthening that does not depend on a Hamzah or a Sukoon.",
      "Madd Far'i (secondary Madd) occurs because of a Hamzah or a Sukoon.",
      "The two Lin letters are وْ and يْ when preceded by Fathah; their treatment is learned in context, especially at a stopping point."
    ]
  },
  {
    number: "07",
    title: "The Main Rulings of Madd",
    range: "Verses 43–47",
    summary: "The poem names three broad rulings: necessary, permissible, and obligatory Madd, then gives examples of the causes.",
    points: [
      "Madd Wajib Muttasil: a Madd letter is followed by a Hamzah in the same word.",
      "Madd Ja'iz Munfasil: a Madd letter is at the end of one word and a Hamzah begins the next word.",
      "Madd 'Arid li-s-Sukun: a temporary Sukoon occurs because the reader stops at the end of a word.",
      "Madd Badal: the Hamzah comes before the Madd letter, as in آمَنُوا and إِيمَانًا.",
      "The exact length depends on the recitation transmission being followed; learn and apply one consistent riwayah with a teacher."
    ]
  },
  {
    number: "08",
    title: "Madd Lazim and the Closing Verses",
    range: "Verses 48–61",
    summary: "The final teaching section explains Madd Lazim, then the author concludes the poem with praise and blessings.",
    points: [
      "Madd Lazim occurs when a permanent Sukoon follows a Madd letter, in connected recitation and at a stop.",
      "It is divided into Kalimi (within a word) and Harfi (in an individual letter at the beginning of certain Surahs).",
      "Each type may be Muthaqqal (heavy, with assimilation) or Mukhaffaf (light, without assimilation).",
      "The poem names the opening-letter group حَيٌّ طَاهِرٌ and the letters collected in كَمْ عَسَلْ نَقَصْ; the letter ع has more than one permitted length in the relevant recitation."
    ]
  }
];

export default function EnglishTuhfatAlAtfalPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return lessons;
    return lessons.filter((lesson) =>
      [lesson.title, lesson.range, lesson.summary, ...lesson.points, lesson.cue || ""]
        .join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main lang="en" style={{minHeight:"100vh",background:"#f7f5ef",color:"#203b30",padding:"28px 16px 64px"}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",marginBottom:24}}>
          <Link href="/en" style={{color:"#47745a",textDecoration:"none",fontWeight:700}}>← English home</Link>
          <Link href="/tuhfat-al-atfal" style={{color:"#47745a",textDecoration:"none",fontWeight:700}}>اقرأ المتن العربي ←</Link>
        </div>

        <header style={{textAlign:"center",padding:"38px 20px",borderRadius:24,background:"linear-gradient(135deg,#e9efe5,#f4ead8)",border:"1px solid #d8dfd1",marginBottom:24}}>
          <div style={{fontSize:13,color:"#8b7040",letterSpacing:".12em",fontWeight:800,marginBottom:12}}>A CLASSICAL TAJWEED POEM</div>
          <h1 style={{fontSize:"clamp(29px,5vw,46px)",lineHeight:1.35,margin:"0 0 8px",fontFamily:"Georgia,serif"}}>Tuhfat al-Atfal</h1>
          <div dir="rtl" style={{fontSize:"clamp(23px,4vw,32px)",fontFamily:"serif",marginBottom:12}}>تُحْفَةُ الأَطْفَالِ</div>
          <p style={{fontSize:"clamp(16px,2.5vw,20px)",lineHeight:1.8,margin:0,color:"#526458"}}>An accessible English study guide to the famous Tajweed poem by Imam Sulayman al-Jamzuri.</p>
          <p style={{fontSize:13,color:"#657568",margin:"14px 0 0"}}>Eight learning sections · Arabic terminology · Practical study notes</p>
        </header>

        <section style={{background:"#fff",border:"1px solid #e4e3da",borderRadius:18,padding:20,marginBottom:22}}>
          <h2 style={{fontSize:22,margin:"0 0 10px",fontFamily:"Georgia,serif"}}>About the poem</h2>
          <p style={{lineHeight:1.9,margin:"0 0 10px",color:"#526458"}}><em>Tuhfat al-Atfal wa al-Ghilman fi Tajwid al-Qur'an</em> is a concise instructional poem traditionally studied by learners of Qur'anic recitation. It introduces important rules involving Noon Sakinah and Tanween, Meem Sakinah, the Lam of the definite article, letter relationships, and the different types of Madd (lengthening).</p>
          <p style={{lineHeight:1.9,margin:0,color:"#526458"}}>This page explains the poem's subject matter in clear English while retaining the Arabic names used in traditional Tajweed study. It is a learning aid, not a substitute for listening to a qualified teacher and practising recitation aloud.</p>
        </section>

        <section aria-labelledby="audio-title" style={{background:"#fffdf6",border:"1px solid #d8d0b9",borderTop:"5px solid #398b89",borderRadius:18,padding:20,marginBottom:24,boxShadow:"0 5px 16px rgba(32,59,48,.04)"}}>
          <div style={{color:"#98733b",fontSize:12,fontWeight:850,letterSpacing:".08em"}}>LISTEN AND PRACTISE</div>
          <h2 id="audio-title" style={{color:"#286c70",fontFamily:"Georgia,serif",fontSize:25,margin:"8px 0"}}>Recitation and Explanation by Sheikh Yasser Al-Qurashi</h2>
          <p style={{color:"#53675a",lineHeight:1.85,margin:"0 0 16px"}}>The recordings are in Arabic. Listen to the explanation, follow the corresponding topic in this English guide, and practise the examples with a qualified Tajweed teacher. The playlist may not follow the exact section order shown below.</p>
          <div style={{position:"relative",width:"100%",aspectRatio:"16 / 9",background:"#172d27",overflow:"hidden",borderRadius:12}}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/videoseries?list=PLwel5ubeaOfCAYg38nU4xH2ocF_Rroz9R"
              title="Tuhfat al-Atfal playlist by Sheikh Yasser Al-Qurashi"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}}
            />
          </div>
          <p style={{margin:"14px 0 0",fontSize:14}}>
            <a href="https://www.youtube.com/playlist?list=PLwel5ubeaOfCAYg38nU4xH2ocF_Rroz9R" target="_blank" rel="noreferrer" style={{color:"#315d45",fontWeight:750}}>Open the playlist on YouTube</a>
          </p>
        </section>

        <section style={{marginBottom:20}}>
          <h2 style={{fontFamily:"Georgia,serif",fontSize:25,margin:"0 0 8px"}}>Study the poem, topic by topic</h2>
          <p style={{color:"#657568",lineHeight:1.8,margin:"0 0 14px"}}>Each summary follows the subject of the corresponding verses in the Arabic poem. The English explanations are meaning-based study notes, not a word-for-word poetic translation.</p>
          <label htmlFor="lesson-search" style={{display:"block",fontWeight:700,marginBottom:8}}>Find a topic or Tajweed term</label>
          <input id="lesson-search" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search: Ikhfa, Madd, Meem..." style={{width:"100%",boxSizing:"border-box",padding:"13px 15px",border:"1px solid #d8dfd1",borderRadius:12,fontSize:16,background:"#fff",marginBottom:18}} />
        </section>

        <div style={{display:"grid",gap:16}}>
          {filtered.map((lesson)=>(
            <article key={lesson.number} style={{background:"#fff",border:"1px solid #e8e5dc",borderRadius:16,padding:"20px 20px 18px",boxShadow:"0 2px 8px rgba(30,60,40,.035)"}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:8}}>
                <span style={{width:38,height:38,flex:"0 0 38px",borderRadius:"50%",background:"#edf2e9",color:"#47745a",display:"grid",placeItems:"center",fontWeight:800,fontSize:13}}>{lesson.number}</span>
                <div>
                  <h3 style={{fontFamily:"Georgia,serif",fontSize:21,margin:0,color:"#315b43"}}>{lesson.title}</h3>
                  <div style={{fontSize:13,color:"#8b7040",fontWeight:700,marginTop:3}}>{lesson.range}</div>
                </div>
              </div>
              <p style={{lineHeight:1.85,color:"#526458",margin:"10px 0 12px"}}>{lesson.summary}</p>
              <ul style={{paddingLeft:23,margin:"0 0 4px",lineHeight:1.9,color:"#344d3e"}}>
                {lesson.points.map((point,index)=><li key={index} style={{paddingLeft:3,marginBottom:5}}>{point}</li>)}
              </ul>
              {lesson.cue && <p style={{background:"#f5f7f1",borderLeft:"3px solid #8ca58c",padding:"10px 13px",lineHeight:1.8,color:"#526458",margin:"14px 0 0"}}><strong>Study note: </strong>{lesson.cue}</p>}
            </article>
          ))}
          {filtered.length===0 && <p style={{textAlign:"center",padding:24,color:"#657568"}}>No matching topic found. Try another word.</p>}
        </div>

        <section style={{background:"#eef2e9",border:"1px solid #d8dfd1",borderRadius:18,padding:20,marginTop:26}}>
          <h2 style={{fontFamily:"Georgia,serif",fontSize:21,margin:"0 0 8px"}}>How to study effectively</h2>
          <ol style={{paddingLeft:22,margin:0,lineHeight:1.95,color:"#405b49"}}>
            <li>Read the relevant Arabic verses from the original poem.</li>
            <li>Study the English explanation and learn the Arabic rule names.</li>
            <li>Listen to a qualified reciter and notice how the rule sounds.</li>
            <li>Practise with Qur'anic examples under a teacher's guidance.</li>
          </ol>
        </section>

        <footer style={{textAlign:"center",borderTop:"1px solid #d9dfd4",paddingTop:20,marginTop:34,color:"#68776b",fontSize:13,lineHeight:2}}>
          <p>May Allah grant us beneficial knowledge and make our recitation sound and sincere.</p>
          <Link href="/tuhfat-al-atfal" style={{color:"#47745a",fontWeight:700,textDecoration:"none"}}>View the complete Arabic poem</Link>
        </footer>
      </div>
    </main>
  );
}
