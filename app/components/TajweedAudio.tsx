"use client";

export default function TajweedAudio({ ar = false }: { ar?: boolean }) {
  const playlistUrl = "https://www.youtube.com/playlist?list=PLwel5ubeaOfCAYg38nU4xH2ocF_Rroz9R";
  const embedUrl = "https://www.youtube-nocookie.com/embed/videoseries?list=PLwel5ubeaOfCAYg38nU4xH2ocF_Rroz9R";

  return (
    <section dir={ar ? "rtl" : "ltr"} style={{ maxWidth: 1180, margin: "24px auto 0", padding: "0 22px" }}>
      <div style={{ background: "#fffdf6", border: "1px solid #d8d0b9", borderTop: "5px solid #398b89", padding: "20px", color: "#203b30", boxShadow: "0 5px 16px #203b3009" }}>
        <div style={{ color: "#98733b", fontSize: 12, fontWeight: 850, letterSpacing: ".08em" }}>
          {ar ? "استمع وطبّق" : "LISTEN & PRACTISE"}
        </div>
        <h2 style={{ color: "#286c70", fontFamily: "Georgia, serif", fontSize: 25, margin: "8px 0" }}>
          {ar ? "تلاوة وشرح الشيخ ياسر القرشي" : "Sheikh Yasser Al-Qurashi — Audio Playlist"}
        </h2>
        <p style={{ color: "#53675a", lineHeight: 1.8, margin: "0 0 16px" }}>
          {ar
            ? "استمع إلى قائمة التشغيل المرفقة، ثم أعد قراءة الأمثلة وتدرّب عليها مع معلم متقن. قد لا يقابل كل مقطع درسًا بعينه."
            : "Listen to the playlist below, then revisit the lesson examples and practise them with a qualified teacher. Playlist videos are not automatically matched to individual lessons."}
        </p>
        <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", background: "#172d27", overflow: "hidden" }}>
          <iframe
            src={embedUrl}
            title={ar ? "قائمة تشغيل التجويد للشيخ ياسر القرشي" : "Sheikh Yasser Al-Qurashi Tajweed playlist"}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          />
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 14 }}>
          <a href={playlistUrl} target="_blank" rel="noreferrer" style={{ color: "#315d45", fontWeight: 750 }}>
            {ar ? "فتح قائمة التشغيل على يوتيوب" : "Open the original YouTube playlist"}
          </a>
        </p>
      </div>
    </section>
  );
}
