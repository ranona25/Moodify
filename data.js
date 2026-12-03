/* ===== الألوان والرسومات المولدة (صور لكل حالة ونشاط وفيلم احتياطي) ===== */
const SH = {
 sun:'<circle cx="100" cy="95" r="30" fill="#fff"/>'+[0,45,90,135,180,225,270,315].map(a=>`<line x1="${100+42*Math.cos(a*Math.PI/180)}" y1="${95+42*Math.sin(a*Math.PI/180)}" x2="${100+62*Math.cos(a*Math.PI/180)}" y2="${95+62*Math.sin(a*Math.PI/180)}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`).join(""),
 moon:'<path d="M120 40a58 58 0 1 0 45 85a48 48 0 1 1-45-85z" fill="#fff"/>',
 heart:'<path d="M100 155C35 108 52 52 100 80C148 52 165 108 100 155z" fill="#fff"/>',
 bolt:'<path d="M112 28L58 108h36l-10 66 58-84h-40z" fill="#fff"/>',
 wave:'<path d="M20 90q20-30 40 0t40 0 40 0 40 0" stroke="#fff" stroke-width="9" fill="none"/><path d="M20 125q20-30 40 0t40 0 40 0 40 0" stroke="#fff" stroke-width="9" fill="none" opacity=".6"/>',
 cloud:'<path d="M58 125a28 28 0 0 1 6-55a40 40 0 0 1 74 10a25 25 0 0 1-2 45z" fill="#fff"/><path d="M75 140l-6 18M100 140l-6 18M125 140l-6 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
 leaf:'<path d="M48 152C48 72 98 40 160 44C160 110 128 152 48 152z" fill="#fff"/><path d="M58 142L130 70" stroke="#7c4dff" stroke-width="5"/>',
 star:'<path d="M100 28l21 46 50 5-37 34 11 49-45-26-45 26 11-49-37-34 50-5z" fill="#fff"/>',
 flame:'<path d="M100 26C112 72 152 82 142 128a42 42 0 0 1-84 0C58 100 86 92 100 26z" fill="#fff"/>',
 note:'<path d="M92 48v86a24 19 0 1 1-12-17V58l72-16v74a24 19 0 1 1-12-17V32z" fill="#fff"/>',
 target:'<circle cx="100" cy="95" r="58" stroke="#fff" stroke-width="8" fill="none"/><circle cx="100" cy="95" r="34" stroke="#fff" stroke-width="8" fill="none"/><circle cx="100" cy="95" r="11" fill="#fff"/>',
 film:'<rect x="42" y="52" width="116" height="92" rx="10" fill="none" stroke="#fff" stroke-width="8"/><path d="M88 77v42l37-21z" fill="#fff"/>',
 dumb:'<rect x="30" y="85" width="22" height="40" rx="5" fill="#fff"/><rect x="148" y="85" width="22" height="40" rx="5" fill="#fff"/><rect x="52" y="98" width="96" height="14" fill="#fff"/>',
 game:'<rect x="38" y="68" width="124" height="70" rx="30" fill="#fff"/><path d="M66 90v26M53 103h26" stroke="#7c4dff" stroke-width="7"/><circle cx="132" cy="94" r="7" fill="#7c4dff"/><circle cx="148" cy="108" r="7" fill="#7c4dff"/>',
 pen:'<path d="M50 150l10-34 70-70 24 24-70 70z" fill="#fff"/>',
 book:'<path d="M40 60h60v90H40zM100 60h60v90h-60z" fill="#fff" opacity=".9"/><path d="M100 60v90" stroke="#7c4dff" stroke-width="4"/>',
 timer:'<circle cx="100" cy="100" r="50" stroke="#fff" stroke-width="9" fill="none"/><path d="M100 100V68M100 100l22 14" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
 person:'<circle cx="100" cy="72" r="28" fill="#fff"/><path d="M45 160a55 50 0 0 1 110 0z" fill="#fff"/>'
};

function art(shape, c1, c2, txt){
  let dots = "";
  for(let i=0;i<22;i++) dots += `<circle cx="${(i*53)%200}" cy="${(i*97)%260}" r="${(i%3)*.6+.6}" fill="#fff" opacity=".7"/>`;
  const label = txt ? `<text x="100" y="236" text-anchor="middle" fill="#fff" font-size="15" font-weight="700" font-family="Tahoma,Arial">${String(txt).slice(0,22).replace(/&/g,"&amp;").replace(/</g,"&lt;")}</text>` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="200" height="260" fill="url(#g)"/>${dots}<g transform="translate(0,${txt?5:35})">${SH[shape]||SH.star}</g>${label}</svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function avatar(name, i){
  const c = [["#8f5bff","#5b8cff"],["#b79bff","#6bb8ff"],["#5b2bc0","#a9d6ff"],["#7c4dff","#cbb8ff"]][i%4];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><circle cx="50" cy="38" r="17" fill="#fff" opacity=".9"/><path d="M18 100a32 34 0 0 1 64 0z" fill="#fff" opacity=".9"/></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/* ===== التصنيفات ===== */
const GEN = {
 comedy:{ar:"كوميدي",en:"Comedy",c:["#FFB86B","#FF6FB5"]}, drama:{ar:"دراما",en:"Drama",c:["#5B6CFF","#9B5BFF"]},
 action:{ar:"أكشن",en:"Action",c:["#FF5B5B","#7C1FA8"]}, romance:{ar:"رومانسي",en:"Romance",c:["#FF8FD0","#8E5BFF"]},
 horror:{ar:"رعب",en:"Horror",c:["#2B1055","#7C1D6F"]}, thriller:{ar:"تشويق",en:"Thriller",c:["#1F2A6B","#6B3FD1"]},
 fantasy:{ar:"فانتازيا",en:"Fantasy",c:["#9B7CFF","#5BD1FF"]}, scifi:{ar:"خيال علمي",en:"Sci-Fi",c:["#2E5BFF","#9B5BFF"]},
 animation:{ar:"أنيميشن",en:"Animation",c:["#6BD1FF","#B58CFF"]}, adventure:{ar:"مغامرة",en:"Adventure",c:["#3FC9A5","#6B7CFF"]},
 documentary:{ar:"وثائقي",en:"Documentary",c:["#5BA8FF","#7C4DFF"]}
};

/* ===== المودات: الكلمات تفهم العامية واللغات ===== */
const MOODS = [
 {k:"happy",ar:"مبسوطة",en:"Happy",s:"sun",c:["#FFB86B","#FF6FB5"],q:"happy pop hits",g:"comedy",a:["memory","dance"],w:["مبسوط","سعيد","فرحان","فرحانة","فرحت","happy","joy","glad","excited","feliz","contento","heureux","glücklich","freut"]},
 {k:"sad",ar:"حزينة",en:"Sad",s:"cloud",c:["#4B5BD6","#7C4DFF"],q:"اغاني حزينة",g:"drama",a:["journal","breath"],w:["حزين","زعلان","مخنوق","مكتئب","بعيط","وحيد","sad","cry","lonely","depress","triste","traurig","déprim"]},
 {k:"calm",ar:"هادية",en:"Calm",s:"wave",c:["#6BD1FF","#9B7CFF"],q:"chill relaxing",g:"documentary",a:["breath","draw"],w:["رايق","هادي","استرخاء","calm","relax","peace","tranquil","tranquilo","ruhig"]},
 {k:"energy",ar:"نشيطة",en:"Energetic",s:"bolt",c:["#FF5B9B","#7C4DFF"],q:"workout gym hits",g:"action",a:["workout","reaction"],w:["نشيط","متحمس","حماس","جيم","energ","pump","gym","motivat","energía","énergie"]},
 {k:"love",ar:"رومانسية",en:"Romantic",s:"heart",c:["#FF8FD0","#8E5BFF"],q:"اغاني رومانسية",g:"romance",a:["affirm","journal"],w:["حب","بحب","عاشق","واقع في الحب","love","romantic","crush","amor","amour","liebe"]},
 {k:"anxious",ar:"قلقانة",en:"Anxious",s:"leaf",c:["#3FC9A5","#6B7CFF"],q:"calm piano",g:"fantasy",a:["breath","affirm"],w:["قلقان","قلق","متوتر","خايف","توتر","anxious","nervous","stress","worried","ansioso","angst","anxieux"]},
 {k:"bored",ar:"زهقانة",en:"Bored",s:"star",c:["#FFD36B","#7C4DFF"],q:"top pop hits",g:"adventure",a:["ttt","guess"],w:["زهقان","زهق","ملل","مملل","مفيش حاجة","bored","boring","aburrido","langweil","ennui"]},
 {k:"angry",ar:"متضايقة",en:"Angry",s:"flame",c:["#FF6B6B","#6B2FD1"],q:"arabic rap",g:"thriller",a:["draw","workout"],w:["متضايق","عصبي","غضبان","زهقت منه","مضايق","angry","mad","furious","annoyed","enojado","wütend","énervé"]},
 {k:"tired",ar:"تعبانة",en:"Tired",s:"moon",c:["#2B1B6B","#6BA8FF"],q:"sleep lofi",g:"animation",a:["stretch","breath"],w:["تعبان","مرهق","نعسان","مجهد","tired","exhaust","sleepy","cansado","müde","fatigué"]},
 {k:"focus",ar:"مركزة",en:"Focused",s:"target",c:["#3FA8FF","#7C4DFF"],q:"lofi study",g:"scifi",a:["timer","stretch"],w:["مذاكرة","تركيز","شغل","امتحان","focus","study","concentr","work","estudiar","lernen"]},
 {k:"nostalgia",ar:"نوستالجيا",en:"Nostalgic",s:"note",c:["#B58CFF","#FF9BC6"],q:"أم كلثوم",g:"drama",a:["journal","affirm"],w:["وحشني","ذكريات","اشتياق","نوستالجيا","nostalg","miss","memories","recuerdos","souvenir"]},
 {k:"dance",ar:"عايزة أرقص",en:"Dancing",s:"star",c:["#FF5BD1","#5B8CFF"],q:"dance hits",g:"comedy",a:["dance","memory"],w:["ارقص","رقص","نرقص","dance","party","baile","danser","tanzen"]}
];

/* ===== الترجمة ===== */
const I18N = {
ar:{login:"تسجيل الدخول",signup:"إنشاء حساب",forgot:"نسيت كلمة المرور",name:"الاسم",email:"الإيميل",pass:"كلمة المرور",newpass:"كلمة المرور الجديدة",code:"كود الاستعادة",sendcode:"إرسال الكود",reset:"تغيير كلمة المرور",haveAcc:"عندي حساب - تسجيل الدخول",newUser:"مستخدم جديد؟ أنشئي حساب",tag:"عالم من المزاج والموسيقى والأفلام",logout:"خروج",home:"الرئيسية",mood:"Mood Finder",music:"الموسيقى",movies:"الأفلام",acts:"الأنشطة",favs:"المفضلة",ai:"Moodi AI",hello:"أهلا",heroSub:"موودك مش شرط يحدد اختياراتك، خلي Moodify يسهلهالك.",tryMood:"جربي Mood Finder",howFeel:"إنتي حاسة بإيه؟",songsFor:"أغاني تناسب مزاجك",moviesFor:"أفلام تناسب مزاجك",actsFor:"أنشطة مقترحة",search:"بحث",searchSong:"ابحثي باسم الأغنية أو المطرب",searchMovie:"ابحثي باسم الفيلم",all:"الكل",play:"تشغيل",stop:"إيقاف",save:"حفظ",saved:"محفوظ",trailer:"التريلر على يوتيوب",story:"القصة",loading:"جاري التحميل...",none:"مفيش نتائج، جربي كلمة تانية.",typeHere:"احكيلي حاسة بإيه...",send:"إرسال",favEmpty:"لسه مفيش حاجة محفوظة.",moodiHi:"أهلا، أنا Moodi. احكيلي حاسة بإيه بأي لغة أو لهجة وأرشحلك أغنية وفيلم ونشاط.",moodiUnknown:"مش متأكدة حاسة بإيه. احكيلي أكتر أو اختاري مود من Mood Finder.",moodiFound:"واضح إنك حاسة بمزاج",openMood:"افتحي الاقتراحات",moves:"الحركات",win:"كسبتي",lose:"خسرتي",draw:"تعادل",again:"من جديد",higher:"أعلى",lower:"أقل",rxStart:"دوسي للبدء",rxNow:"دوسي دلوقتي",rxEarly:"بدري! جربي تاني",start:"ابدأ",pause:"إيقاف مؤقت",resetT:"إعادة",next:"التالي",done:"خلصتي، برافو",clear:"مسح",writeHere:"حاسة بإيه النهارده؟",trending:"الأكثر شعبية",origins:{all:"الكل",eg:"مصري",ar:"عربي",fo:"أجنبي"},cats:"أقسام",singers:"مطربين",e_invalid:"البيانات غير صحيحة",e_exists:"الإيميل مسجل قبل كده",e_bad:"بيانات خاطئة",e_network:"مشكلة في الاتصال بالسيرفر",resetDone:"تم تغيير كلمة المرور",codeSent:"لو الإيميل مسجل، تم إنشاء كود الاستعادة",inhale:"شهيق",exhale:"زفير",breathTip:"شهيق 4 ثواني، زفير 4 ثواني",done2:"تمام",focusDone:"خلص الوقت، برافو",min:"دقيقة",lang:"English"},
en:{login:"Log in",signup:"Sign up",forgot:"Forgot password",name:"Name",email:"Email",pass:"Password",newpass:"New password",code:"Reset code",sendcode:"Send code",reset:"Reset password",haveAcc:"I have an account - Log in",newUser:"New here? Create an account",tag:"A universe of mood, music and movies",logout:"Log out",home:"Home",mood:"Mood Finder",music:"Music",movies:"Movies",acts:"Activities",favs:"Favorites",ai:"Moodi AI",hello:"Welcome",heroSub:"Your mood doesn't have to define your choices. Let Moodify make them easier.",tryMood:"Try Mood Finder",howFeel:"How are you feeling?",songsFor:"Songs for your mood",moviesFor:"Movies for your mood",actsFor:"Suggested activities",search:"Search",searchSong:"Search a song or artist",searchMovie:"Search a movie",all:"All",play:"Play",stop:"Stop",save:"Save",saved:"Saved",trailer:"Trailer on YouTube",story:"Story",loading:"Loading...",none:"No results, try another word.",typeHere:"Tell me how you feel...",send:"Send",favEmpty:"Nothing saved yet.",moodiHi:"Hi, I'm Moodi. Tell me how you feel in any language or dialect and I will suggest a song, a movie and an activity.",moodiUnknown:"I'm not sure how you feel. Tell me more or pick a mood in Mood Finder.",moodiFound:"It sounds like your mood is",openMood:"Open suggestions",moves:"Moves",win:"You win",lose:"You lose",draw:"Draw",again:"Again",higher:"Higher",lower:"Lower",rxStart:"Tap to start",rxNow:"Tap now",rxEarly:"Too early! Try again",start:"Start",pause:"Pause",resetT:"Reset",next:"Next",done:"All done, great job",clear:"Clear",writeHere:"How do you feel today?",trending:"Trending",origins:{all:"All",eg:"Egyptian",ar:"Arabic",fo:"Foreign"},cats:"Categories",singers:"Artists",e_invalid:"Invalid data",e_exists:"Email already registered",e_bad:"Wrong details",e_network:"Cannot reach the server",resetDone:"Password changed",codeSent:"If the email exists, a reset code was created",inhale:"Inhale",exhale:"Exhale",breathTip:"Inhale 4 seconds, exhale 4 seconds",done2:"Done",focusDone:"Time is up, well done",min:"min",lang:"العربية"}
};

/* ===== وجوه بتعبيرات للحالات (ذكر / أنثى) ===== */
function face(ex, g, k, c1, c2){
  const sk=["#f3cfae","#e3b088","#c98f66","#f7dcc0"][k%4], hr=["#2a1a14","#4a2f1f","#1c1c34","#6b4025"][(k+2)%4], st=["#7c4dff","#3b82f6","#c084fc","#60a5fa"][k%4], ink="#2a1a3a";
  const EY={
   open:'<circle cx="76" cy="112" r="6.5" fill="'+ink+'"/><circle cx="124" cy="112" r="6.5" fill="'+ink+'"/><circle cx="78" cy="110" r="2" fill="#fff"/><circle cx="126" cy="110" r="2" fill="#fff"/>',
   closed:'<path d="M64 113q12 9 24 0M112 113q12 9 24 0" stroke="'+ink+'" stroke-width="4" fill="none" stroke-linecap="round"/>',
   arc:'<path d="M64 116q12-11 24 0M112 116q12-11 24 0" stroke="'+ink+'" stroke-width="4" fill="none" stroke-linecap="round"/>',
   heart:'<path d="M76 124l-10-10a6 6 0 0 1 10-7a6 6 0 0 1 10 7zM124 124l-10-10a6 6 0 0 1 10-7a6 6 0 0 1 10 7z" fill="#ff3b7a"/>',
   lid:'<circle cx="76" cy="114" r="6.5" fill="'+ink+'"/><circle cx="124" cy="114" r="6.5" fill="'+ink+'"/><path d="M66 107h20M114 107h20" stroke="'+sk+'" stroke-width="9"/><path d="M66 107h20M114 107h20" stroke="'+ink+'" stroke-width="2.5"/>'
  };
  const MO={
   big:'<path d="M74 140q26 36 52 0z" fill="#fff" stroke="'+ink+'" stroke-width="3.5" stroke-linejoin="round"/>',
   smile:'<path d="M80 146q20 14 40 0" stroke="'+ink+'" stroke-width="4" fill="none" stroke-linecap="round"/>',
   frown:'<path d="M80 158q20-16 40 0" stroke="'+ink+'" stroke-width="4" fill="none" stroke-linecap="round"/>',
   flat:'<path d="M84 152h32" stroke="'+ink+'" stroke-width="4" stroke-linecap="round"/>',
   wavy:'<path d="M78 152q7-8 14 0t14 0 14 0" stroke="'+ink+'" stroke-width="4" fill="none" stroke-linecap="round"/>',
   yawn:'<ellipse cx="100" cy="152" rx="10" ry="13" fill="#7a2a4a"/>'
  };
  const BR={ang:'<path d="M58 94l28 10M142 94l-28 10" stroke="'+hr+'" stroke-width="5" stroke-linecap="round"/>',sad:'<path d="M58 104l28-10M142 104l-28-10" stroke="'+hr+'" stroke-width="5" stroke-linecap="round"/>',up:'<path d="M60 92q12-8 26-2M140 92q-12-8-26-2" stroke="'+hr+'" stroke-width="5" fill="none" stroke-linecap="round"/>'};
  const blush='<ellipse cx="62" cy="134" rx="10" ry="6" fill="#ff7aa8" opacity=".5"/><ellipse cx="138" cy="134" rx="10" ry="6" fill="#ff7aa8" opacity=".5"/>';
  const T={
   happy:[EY.arc,MO.big,"",""], sad:[EY.open,MO.frown,BR.sad,'<path d="M70 124q-6 12 0 16q6-4 0-16z" fill="#7fc8ff"/>'], calm:[EY.closed,MO.smile,"",""],
   energy:[EY.open,MO.big,BR.up,""], love:[EY.heart,MO.smile,"",blush], anxious:[EY.open,MO.wavy,BR.sad,'<path d="M158 96q-8 14 0 18q8-4 0-18z" fill="#9fd8ff"/>'],
   bored:[EY.lid,MO.flat,"",""], angry:[EY.open,MO.frown,BR.ang,blush], tired:[EY.closed,MO.yawn,"",'<text x="146" y="60" font-size="28" font-weight="700" fill="#fff" font-family="Arial">Z z</text>'],
   focus:[EY.open,MO.smile,"",'<circle cx="76" cy="112" r="17" fill="none" stroke="'+ink+'" stroke-width="4"/><circle cx="124" cy="112" r="17" fill="none" stroke="'+ink+'" stroke-width="4"/><path d="M93 112h14" stroke="'+ink+'" stroke-width="4"/>'],
   nostalgia:[EY.arc,MO.smile,"",'<g transform="translate(128,6) scale(.3)">'+SH.star+'</g>'], dance:[EY.arc,MO.big,"",'<g transform="translate(124,6) scale(.36)">'+SH.note+'</g>']
  }[ex] || [EY.open,MO.smile,"",""];
  const back = g=="f" ? '<path d="M36 128C28 30 172 30 164 128L176 230H24z" fill="'+hr+'"/>' : "";
  const top = g=="f" ? '<path d="M46 104C48 54 152 54 154 104C138 78 118 74 100 74C82 74 62 78 46 104z" fill="'+hr+'"/>' : '<path d="M44 108C40 48 160 48 156 108C142 86 120 78 100 78C80 78 58 86 44 108z" fill="'+hr+'"/>';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><rect width="200" height="260" fill="url(#g)"/><circle cx="100" cy="120" r="88" fill="#fff" opacity=".12"/>'+back+'<rect x="82" y="170" width="36" height="34" fill="'+sk+'"/><path d="M20 262C20 205 60 190 100 190S180 205 180 262z" fill="'+st+'"/><ellipse cx="100" cy="124" rx="56" ry="62" fill="'+sk+'"/>'+top+T[2]+T[0]+T[1]+T[3]+'</svg>';
  return "data:image/svg+xml;utf8,"+encodeURIComponent(svg);
}

/* ===== المودات: بيانات إضافية ===== */
(function(){
  const X={happy:["مبسوط",["memory","whack","color"]],sad:["حزين",["journal","breath","gratitude"]],calm:["هادي",["meditate","draw","yoga"]],energy:["نشيط",["workout","reaction","dance"]],love:["رومانسي",["affirm","gratitude","journal"]],anxious:["قلقان",["b478","breath","eyes"]],bored:["زهقان",["ttt","quiz","simon"]],angry:["متضايق",["draw","workout","rps"]],tired:["تعبان",["stretch","b478","desk"]],focus:["مركز",["timer","eyes","math"]],nostalgia:["نوستالجيا",["journal","affirm","quiz"]],dance:["عايز أرقص",["dance","memory","whack"]]};
  MOODS.forEach(m=>{m.am=X[m.k][0];m.a=X[m.k][1];m.ex=m.k;});
  MOODS.find(m=>m.k=="nostalgia").ar="نوستالجيا";
  MOODS.find(m=>m.k=="dance").ar="عايزة أرقص";
})();

/* ===== الأنشطة ===== */
const ACTS = [
 ["breath","تنفس عميق","Deep Breathing","relax","wave","#6BD1FF","#7C4DFF"],
 ["b478","تنفس 4-7-8","4-7-8 Breathing","relax","cloud","#7C4DFF","#3FA8FF"],
 ["meditate","تأمل هادئ","Quiet Meditation","relax","moon","#2B1B6B","#8F5BFF"],
 ["journal","يوميات المشاعر","Mood Journal","relax","book","#B58CFF","#5B8CFF"],
 ["gratitude","ثلاثة أشياء جميلة","Three Gratitudes","relax","heart","#FF8FD0","#7C4DFF"],
 ["affirm","جملة إيجابية","Positive Words","relax","sun","#FFB86B","#FF6FB5"],
 ["timer","مؤقت تركيز","Focus Timer","relax","timer","#3FA8FF","#7C4DFF"],
 ["stretch","تمارين تمدد","Stretching","body","person","#3FC9A5","#6B7CFF"],
 ["workout","تمارين رياضة","Quick Workout","body","dumb","#FF6B6B","#7C4DFF"],
 ["yoga","يوجا","Yoga Flow","body","leaf","#3FC9A5","#8F5BFF"],
 ["eyes","راحة العينين","Eye Rest","body","target","#6BD1FF","#B58CFF"],
 ["desk","تمارين المكتب","Desk Moves","body","person","#5B8CFF","#B58CFF"],
 ["dance","حفلة رقص","Dance Party","body","note","#FF5BD1","#5B8CFF"],
 ["memory","لعبة الذاكرة","Memory Game","game","game","#FFB86B","#7C4DFF"],
 ["ttt","إكس أو","Tic-Tac-Toe","game","game","#5B8CFF","#B58CFF"],
 ["reaction","اختبار السرعة","Reaction Test","game","bolt","#FFD36B","#FF5B9B"],
 ["guess","خمن الرقم","Guess the Number","game","target","#6BD1FF","#FF8FD0"],
 ["rps","حجر ورقة مقص","Rock Paper Scissors","game","star","#FF8FD0","#5B8CFF"],
 ["simon","سايمن بالألوان","Simon Colors","game","game","#7C4DFF","#3FC9A5"],
 ["whack","اضرب الهدف","Whack the Target","game","target","#FF5B9B","#7C4DFF"],
 ["quiz","اختبار معلومات","Trivia Quiz","game","book","#3FA8FF","#B58CFF"],
 ["math","رياضيات سريعة","Quick Math","game","timer","#8F5BFF","#FFB86B"],
 ["color","لعبة الألوان","Color Match","game","star","#FF6FB5","#3FC9A5"],
 ["draw","لوحة رسم","Drawing Pad","create","pen","#FF8FD0","#7C4DFF"]
].map(a=>({k:a[0],ar:a[1],en:a[2],cat:a[3],s:a[4],c:[a[5],a[6]]}));

/* ===== الموسيقى ===== */
const CATS = [
 {k:"dance",ar:"رقص",en:"Dance",q:"dance hits"},
 {k:"mahra",ar:"مهرجانات",en:"Mahraganat",q:"مهرجانات"},
 {k:"love",ar:"رومانسي",en:"Romantic",q:"اغاني رومانسية"},
 {k:"sad",ar:"حزين",en:"Sad",q:"اغاني حزينة"},
 {k:"classic",ar:"كلاسيك",en:"Classic",q:"أم كلثوم"},
 {k:"pop",ar:"بوب",en:"Pop",q:"top pop hits"},
 {k:"chill",ar:"هادي",en:"Chill",q:"chill lofi"},
 {k:"gym",ar:"رياضة",en:"Workout",q:"workout gym"},
 {k:"rap",ar:"راب",en:"Rap",q:"arabic rap"}
];

/* المطرب: [عربي, English, كلمة بحث الأغاني (اختياري), كلمة بحث الصورة (اختياري)] */
const SINGERS = {
 eg:[
  ["عمرو دياب","Amr Diab"],["تامر حسني","Tamer Hosny"],
  ["محمد حماقي","Mohamed Hamaki"],["شيرين","Sherine"],
  ["أنغام","Angham"],["ويجز","Wegz"],["زياد ظاظا","Ziad Zaza"],
  ["مروان بابلو","Marwan Pablo"],["عفروتو","Afroto"],
  ["محمد منير","Mohamed Mounir"],["أم كلثوم","Umm Kulthum"],
  ["مسلم","Muslim","Muslim مسلم","Muslim Egyptian rapper"],
  ["تامر عاشور","Tamer Ashour"],["رامي صبري","Ramy Sabry"]
 ],
 ar:[
  ["فيروز","Fairuz"],["كاظم الساهر","Kadim Al Sahir"],
  ["نانسي عجرم","Nancy Ajram"],["إليسا","Elissa"],
  ["ماجد المهندس","Majid Al Mohandis"],["أصالة","Assala"],
  ["فضل شاكر","Fadel Shaker"],["عاصي الحلاني","Assi El Hallani"],
  ["وائل كفوري","Wael Kfoury"],["حسين الجسمي","Hussain Al Jassmi"]
 ],
 fo:["Taylor Swift","The Weeknd","Adele","Ed Sheeran","Dua Lipa","Billie Eilish","Coldplay","Bruno Mars","Shakira","Rihanna"].map(n=>[n,n])
};

/* ===== ترجمة إضافية ===== */
Object.assign(I18N.ar,{
 tag2:"كل مزاج له حكاية.. وإحنا بنختارلها لحن وفيلم يشبهها.",
 male:"ذكر",female:"أنثى",e_gender:"من فضلك اختر النوع",
 newT:"جديد",newMovies:"أفلام مصرية جديدة",egArtists:"مطربين مصريين",
 hold:"احبس النفس",level:"المستوى",score:"النقاط",
 red:"أحمر",blue:"أزرق",green:"أخضر",purple:"بنفسجي",yellow:"أصفر",
 rock:"حجر",paper:"ورقة",scissors:"مقص",
 gratPrompt:"اكتب ثلاثة أشياء جميلة حدثت لك:",
 g1:"الشيء الأول",g2:"الشيء الثاني",g3:"الشيء الثالث",
 gsaved:"تم الحفظ، يوم جميل",medTip:"جلوس هادئ مع التركيز على النفس فقط",
 cRelax:"استرخاء",cBody:"حركة",cGame:"ألعاب",cCreate:"إبداع",
 forgot:"نسيت كلمة المرور؟",haveAcc:"الرجوع لتسجيل الدخول",
 newUser:"إنشاء حساب جديد",yourMood:"مزاجك الآن",allActs:"كل الأنشطة"
});

Object.assign(I18N.en,{
 tag2:"Every mood has a story. We pick the song and the film that fit it.",
 male:"Male",female:"Female",e_gender:"Please choose your gender",
 newT:"New",newMovies:"New Egyptian Movies",egArtists:"Egyptian Artists",
 hold:"Hold",level:"Level",score:"Score",
 red:"Red",blue:"Blue",green:"Green",purple:"Purple",yellow:"Yellow",
 rock:"Rock",paper:"Paper",scissors:"Scissors",
 gratPrompt:"Write three good things that happened to you:",
 g1:"First thing",g2:"Second thing",g3:"Third thing",
 gsaved:"Saved, have a lovely day",
 medTip:"Sit quietly and focus only on your breath",
 cRelax:"Relax",cBody:"Body",cGame:"Games",cCreate:"Create",
 forgot:"Forgot password?",haveAcc:"Back to log in",
 newUser:"Create a new account",yourMood:"Your mood now",allActs:"All activities"
});

/* صور محلية للمطربين */
const LOCAL_SINGERS = {
 "Afroto":"img/singers/afroto.jpg",
 "Ziad Zaza":"img/singers/ziad-zaza.jpg"
};

/* بوسترات محلية (الأفلام المصرية والعربية) - الصور جوه static/img/posters */
const LOCAL_POSTERS = {
  "Searching for an Exit, Mr. Rambo": "img/posters/rambo.jpg",
  "6 Days": "img/posters/6-days.jpg",
  "Rocky El Ghalaba": "img/posters/rocky.jpg",
  "Ahmed and Ahmed": "img/posters/ahmed-and-ahmed.jpg",
  "El Harifa": "img/posters/el-harifa.jpg",
  "El Harifa 2: The Comeback": "img/posters/el-harifa-2.jpg",
  "El Sett": "img/posters/el-sett.jpg",
  "The Squadron": "img/posters/el-serb.jpg",
  "Awlad Rizk 3: The Knockout": "img/posters/awlad-rizk-3.jpg",
  "Eagles of the Republic": "img/posters/eagles.jpg",
  "A Matter of Life and Death": "img/posters/matter-of-life.jpg",
  "Norah": "img/posters/norah.jpg",
  "No Other Land": "img/posters/no-other-land.jpg",
  "Layla Bazet Khales": "img/posters/layla-bazet-khales.jpg",
  "Bahr": "img/posters/bahr.jpg",
  "Barshama": "img/posters/barshama.jpg",
  "Mahmoud El Tany": "img/posters/mahmoud-el-tany.jpg",
  "Red Flag": "img/posters/red-flag.jpg",
  "Shish Dou": "img/posters/shish-dou.jpg",
  "Wala Kan Aal Bal": "img/posters/wala-kan-aal-bal.jpg",
  "Gawaza wala Ganaza": "img/posters/gawaza.jpg",
  "The Seven Dogs": "img/posters/7-dogs.jpg",
  "Asad": "img/posters/asad.jpg",
  "Egy Best": "img/posters/egy-best.jpg",
  "Elkalam Ala Eh? First Night": "img/posters/elkalam-ala-eh.jpg",
  "The Jeweler": "img/posters/the-jeweler.jpg",
  "In Ghab El Qott": "img/posters/in-ghab-el-qott.jpg",
  "Idhma": "img/posters/idhma.jpg",
  "The Tagamoa Killer": "img/posters/tagamoa-killer.jpg"
};

/* ===== نبرة الكلام والتحية حسب النوع ===== */
Object.assign(I18N.ar,{
 hello:"أهلا يا كوتي",
 hello_m:"أهلا يا صاحبي",
 moodiHi:"أهلا يا كوتي، أنا Moodi. احكيلي حاسة بإيه بأي لغة أو لهجة وأرشحلك أغنية وفيلم ونشاط.",
 moodiHi_m:"أهلا يا صاحبي، أنا Moodi. احكيلي حاسس بإيه بأي لغة أو لهجة وأرشحلك أغنية وفيلم ونشاط.",
 moodiFound:"واضح إنك حاسة بمزاج",
 heroSub:"موودك مش شرط يحدد اختياراتك، خلي Moodify يسهلهالك.",
 moodiTail:"ويا رب تحسي بتحسن قريب.",
 moodiTail_m:"ويا رب تحس بتحسن قريب.",
 wk:"تمارين مناسبة ليكي"
});

Object.assign(I18N.en,{
 heroSub:"Your mood doesn't have to define your choices. Let Moodify make them easier.",
 moodiTail:"I hope you feel better soon.",
 wk:"Workouts for you"
});