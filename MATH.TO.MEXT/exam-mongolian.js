const exams = {
  "2025-ga-a": {
    year: "2025",
    title: "Бакалавр — Математика A",
    intro: "Нэг их эмхэтгэлээс бүрдсэн 60 минутын шалгалтын Монгол хуулбар.",
    questionPdf: "./assets/exams/2025-ga-math-a.pdf",
    answerPdf: "./assets/exams/2025-ga-math-a-ans.pdf",
    questions: [
      { title: "1.1 Нийт утгын хамгийн бага утга", text: "f(x)=|x+1|+|2x−4| функцийг авч үз. Хамгийн бага утга болон тухайн утга гарч байх x-ийн утгыг ол.", answer: "Хамгийн бага утга 3, үүнийг x=2 үед авна." },
      { title: "1.2 Парабол ба шулуунгийн огтлолцол", text: "a бодит тоо. y=x² ба y=ax−a графикууд хоорондоо хоёр өөр цэгээр огтлолцох тул a-ийн мужийг ол.", answer: "a<0 эсвэл a>4." },
      { title: "1.3 Дараалал", text: "{aₙ}: a₁=1, aₙ₊₁=aₙ+2n+cos(nπ/6), n=1,...,6. Тэгвэл a₇-г ол.", answer: "a₇=42." },
      { title: "1.4 Тойрог ба шулуунгийн зай", text: "C: x²+y²=1 тойрог, ℓ: 4y=−3x+6 шулуун дээр P(x₀,y₀) цэг хөдөлнө. P цэгээс ℓ хүртэлх L зай болон хамгийн бага L-ийг ол.", answer: "L=|−3x₀−4y₀+6|/5; хамгийн бага утга 1/5." },
      { title: "1.5 Бүхэл шийдийн тоо", text: "x,y ≥ 0 бүхэл тоонууд y≤−x²/2+6 ба y≥−x/3+2 нөхцөлийг хангахад хосын тоог ол.", answer: "13." },
      { title: "1.6 Квадрат функц", text: "(2,3), (3,5), (4,11) цэгүүдийг дайрдаг y=ax²+bx+c функцэд a,b,c-г ол.", answer: "a=2, b=−8, c=11." },
      { title: "1.7 Магадлал", text: "A төрлийн зоос сүлд гаргах магадлал 1/2, B төрлийн зоос сүлд гаргах магадлал 1/4. Зоос A байх магадлал 5/7, B байх магадлал 2/7. Дөрвөн удаа шидээд сүлд 1 ба түүнээс бага удаа гарвал B гэж, эс бөгөөс A гэж онооно.", answer: "A-ыг B гэж алдах магадлал 5/16; B-ыг A гэж алдах магадлал 67/256; нийт алдах магадлал 267/896." },
      { title: "1.8 Диофант тэгшитгэл", text: "x≥0, y≤0 бүхэл тоонууд 12x+7y=2 тэгшитгэлийг хангахад x хамгийн бага байх хос (x,y)-г ол.", answer: "x=6, y=−10." },
      { title: "2. Шүргэгч шулуун ба талбай", text: "a>0, C₁:y=x², C₂:y=x²−2ax+a²−2a. Ижил шулуун хоёрыг хоёуланг нь шүргэх ёстой.", answer: "Шүргэгч y=−2x−1. C₂-ийн шүргэлт (a−1,−2a+1). Будагдсан талбай = (1/12)a³." },
      { title: "3. Бичигдсэн дөрвөлжин", text: "ACDB дөрвөлжин O тойрогт багтсан; AB нь диаметр. Зарим урт өгөхөд AB, AE, BD, харьцаа, FC, FD-ийг ол.", answer: "AB=5√2; AE=25/4; BD=1; FC=15/4; FD=21/4. Дэлгэрэнгүй харьцаа 1."
      }
    ]
  },
  "2025-ga-b": {
    year: "2025",
    title: "Бакалавр — Математика B",
    intro: "2025 оны шинжлэх ухааны багцын математикийн асуулт ба албан ёсны хариу.",
    questionPdf: "./assets/exams/2025-ga-math-b.pdf",
    answerPdf: "./assets/exams/2025-ga-math-b-ans.pdf",
    questions: [
      { title: "1.1 Тоонуудын харьцуулалт", text: "7/8, ⁴√102, sin(π/3), log₈(⁴√2) гэсэн дөрвөн утгаас хамгийн бага ба хамгийн их утгыг ол.", answer: "Хамгийн бага: log₈(⁴√2), хамгийн их: ⁴√102." },
      { title: "1.2 Дундаж утгын теорем", text: "f(x)=x³−x²+2 функцэд [−1,1] завсрын дундаж утгын теоремын c утгыг ол.", answer: "c=−1/3." },
      { title: "1.3 Параболын фокус", text: "4y=x² параболыг x-тэнхлэгийн дагуу −1, y-тэнхлэгийн дагуу +1 нэгж шилжүүлэхэд фокусын координатыг ол.", answer: "(−1,2). Эх параболын фокус (0,1); шилжүүлсний дараа (−1,2)." },
      { title: "1.4 Тригонометрийн харьцаа", text: "AB=AC гурвалжин; ∠A=α, ∠B=β; tan(α+β)=−5/4 бол tan α-г ол.", answer: "tan α=40/9." },
      { title: "1.5 Дараалал", text: "a₁=2, 2aₖ−aₖ₋₁=k/2 (k≥2) бол a₃ ба ерөнхий aₙ-г ол.", answer: "a₃=3/2; aₙ=(n−1)/2+2^(2−n)." },
      { title: "1.6 Бүхэл тэгшитгэл", text: "a(b+1)=2(b+4) тэгшитгэлийг бүхэл a,b-р шийд. b-ийн хамгийн бага ба хамгийн их утгыг ол.", answer: "b хамгийн бага −7, хамгийн их 5." },
      { title: "2.1 Логарифм ба талбай", text: "C₁:y=ln(2x)+5/2 муруйг x=1/2 цэг дээр шүргэх шулууныг, C₂:y=−2x²+a, a=3 үед багтсан талбайг ол.", answer: "Шүргэгч y=2x+3/2; талбай 8/3." },
      { title: "2.2 Нэг нийтлэг шүргэгч", text: "a=2−1/(2e) үед C₁ ба C₂-тэй нэг нийтлэг шүргэгч шулуун байдаг.", answer: "y=√e x+2." },
      { title: "3. Олонлог ба нийлбэр", text: "A(m)= {3k+1}, B(n)= {2k}. Огтлолцол, нэгдэл, нийлбэрийн мужийг ол.", answer: "A(18)∩B(25)-ийн хамгийн их 46; 44 ба 77 хоёрын огтлолцол 22, нэгдэл 99; n муж 26≤n≤28, хамгийн их 52." }
    ]
  },
  "2025-ko": {
    year: "2025",
    title: "Гүрэн коллеж — Математика",
    intro: "Гүрэн коллежийн 2025 оны математикийн шалгалтын монгол хуулбар.",
    questionPdf: "./assets/exams/2025-ko-math.pdf",
    answerPdf: "./assets/exams/2025-ko-math-ans.pdf",
    questions: [
      { title: "1. Бутархайн илэрхийлэл", text: "(3x+1)/[(x−2)(x+3)] = a/(x−2)+b/(x+3) гэж бичихтэй тэнцэх a,b-г ол.", answer: "a=7/5, b=8/5." },
      { title: "2. Куб тэнцэтгэл биш", text: "x³−4x²+5x−2≥0 нөхцлийг шийд.", answer: "x=1 ба x≥2." },
      { title: "3. Тригонометр", text: "0≤x<2π үед sin x−√3 cos x=0 тэгшитгэлийг шийд.", answer: "x=π/3, 4π/3." },
      { title: "4. 12¹⁰ цифрийн тоо", text: "log₁₀2=0.30102, log₁₀3=0.4771 гэж үзээд 12¹⁰-ын цифрийн тоог ол.", answer: "11 цифр." },
      { title: "5. Эллипсийн фокус", text: "x²+y²/4=1 эллипсийн фокусуудыг ол.", answer: "(0,√3), (0,−√3)."},
      { title: "6. Биномын коэффициент", text: "(x−2/x)⁷ өргөтгөлийн x-ийн коэффициентийг ол.", answer: "−280." },
      { title: "7. Дараалал", text: "a₁=2, aₙ₊₁=aₙ+2n бол a₁₀₁-г ол.", answer: "a₁₀₁=10102." },
      { title: "8. Хязгаар", text: "lim(x→0) sin(2x)/(3x)-г ол.", answer: "2/3." },
      { title: "9. Уламжлал", text: "f(x)=lim(h→0)[cos(x+h)−cos x]/h", answer: "f(x)=−sin x." },
      { title: "10. Тодорхой интеграл", text: "∫₀² x²e^(x³) dx-г ол.", answer: "(e⁸−1)/3." },
      { title: "11. Матриц", text: "A=[[-1,-2],[0,5]], B=[[1,1],[0,x]]. AB=BA бол x-г ол.", answer: "x=−2." },
      { title: "12. Матрицын детерминант", text: "Уг PDF-ийн 3×3 детерминантыг ол.", answer: "−3." },
      { title: "13. Шулуун ба талбай", text: "A=(2,−1), B=(−1,3), C=(3,1). AB шулуун, C цэгийн зай, гурвалжны талбайг ол.", answer: "Шулуун 4x+3y−5=0; зай 2; талбай 5." },
      { title: "14. Функцийн экстремум ба талбай", text: "f(x)=−2x³+x²+1 функцийн локал максимум, минимум, тэнхлэгүүдтэй огтлолцол болон заасан мужийн талбайг ол.", answer: "ymax=28/27; ymin=1; огтлолцол (0,1), (1,0); талбай 1/6." }
    ]
  },
  "2025-se": {
    year: "2025",
    title: "Мэргэжлийн коллеж — Математика",
    intro: "Мэргэжлийн коллежийн 2025 оны математикийн шалгалтын монгол хуулбар.",
    questionPdf: "./assets/exams/2025-se-math.pdf",
    answerPdf: "./assets/exams/2025-se-math-ans.pdf",
    questions: [
      { title: "1.1 Бодит илэрхийлэл", text: "x=√2−1 бол (x²+1)/x²-ийн утгыг ол.", answer: "4+2√2." },
      { title: "1.2 Тригонометр", text: "sin10°cos80°−sin100°cos170°-г хялбарчил.", answer: "1." },
      { title: "1.3 Абсолют утга", text: "|x+2|=4 тэгшитгэлийг шийд.", answer: "x=−6 ба x=2." },
      { title: "1.4 Параболын оройн цэг", text: "y=x²−2x−3 параболын оройн координатыг ол.", answer: "(1,−4)." },
      { title: "2.1 Магадлал", text: "Нэг уутанд 8 хөх, 6 ногоон; нөгөө уутанд 7 хөх, 5 ногоон. Уут тус бүрээс нэг бөмбөг авахад хоёулаа хөх байх магадлалыг ол.", answer: "1/3." },
      { title: "2.2 1400 тооны хуваагч", text: "1400-ын эерэг хуваагчийн тоо ба нийлбэрийг ол.", answer: "24 хуваагч, нийлбэр 3720." },
      { title: "3. Логарифм, куб тэгшитгэл, интеграл", text: "Логарифмын хялбарчилалт, куб тэгшитгэлийн шийд, шүргэгч, талбайн бодлогууд.", answer: "log₂3·log₃4·log₄2=1; кубын бусад язгуур −2,3; шүргэгч y=−8x+12; талбай 12; a+a⁻¹=7." },
      { title: "4. Дараалал ба нийлбэр", text: "Арифметик прогресс болон хоёр нийлбэрийн утгыг ол.", answer: "a₁₂=42; Σ₁₀(1−3n)=−155; Σ₁₉ 1/[n(n+1)]=19/20." }
    ]
  }
};

const explanations = {
  "2025-ga-a": [
    "Илэрхийллийг |x+1|+2|x−2| гэж бичнэ. x=2 дээр утга 3. x≤−1, −1≤x≤2, x≥2 гэсэн хэсгүүдээр абсолют утгыг задлахад утга бүр 3-аас багагүй тул минимум x=2 дээр байна.",
    "Огтлолцлын x-үүд x²−ax+a=0 тэгшитгэлийн язгуурууд. Хоёр өөр бодит язгууртай байхын тулд D=a²−4a=a(a−4)>0, тиймээс a<0 эсвэл a>4.",
    "a₇=a₁+Σₙ₌₁⁶(2n)+Σₙ₌₁⁶cos(nπ/6). Эхний нийлбэр 42, косинусын нийлбэр −1 тул a₇=1+42−1=42.",
    "Шулууныг 3x+4y−6=0 гэвэл зай |3x₀+4y₀−6|/5. Тойргийн төвөөс шулуун хүртэл 6/5, радиус 1 учир хамгийн ойр зай 6/5−1=1/5.",
    "x=0,1,2,3 үед зөвшөөрөгдөх y-ийн бүхэл утгын тоо тус тус 5,4,3,1. Нийлбэр 13.",
    "Цэгүүдийг y=ax²+bx+c-д орлуулж ялгавар авахад 5a+b=2, 7a+b=6; эндээс a=2, b=−8. Эхний цэгийг орлуулбал c=11.",
    "A зоосны үед сүлд 0 эсвэл 1 гарах магадлал 5/16. B зоосны үед 2-оос олон гарах магадлал 67/256. Урьдчилсан магадлалууд 5/7,2/7 тул нийт алдаа (5/7)(5/16)+(2/7)(67/256)=267/896.",
    "7-оор хуваахад 5x≡2 (mod 7), тэгэхээр x≡6 (mod 7). x≥0 нөхцөлд хамгийн бага x=6; тэгшитгэлээс y=(2−12·6)/7=−10.",
    "C₁-ийн x=t дээрх шүргэгч y=2tx−t². Хоёр муруйн шүргэлтийн налалт ба огтлолцлыг тэнцүүлэхэд t=−1, шулуун y=−2x−1 болно. Тангенц тус бүрийн талбай a³/24 тул нийлбэр a³/12.",
    "Монгол хуулбарт дүрсний цэгүүд ба уртын нөхцөл орхигдсон тул AE, BD, FC, FD-г эх өгөгдөлгүйгээр алхам алхмаар гаргах боломжгүй. Хариуг зурагтай нь шалгахын тулд асуулт болон албан хариуны PDF-г нээнэ үү."
  ],
  "2025-ga-b": [
    "log₈(⁴√2)=1/12≈0.083, sin(π/3)=√3/2≈0.866, 7/8=0.875. Харин ⁴√102>3 тул энэ нь хамгийн их, логарифмын утга хамгийн бага.",
    "Дундаж налуу [f(1)−f(−1)]/2=1. f′(x)=3x²−2x; f′(c)=1 тэгшитгэлийн шийд −1/3 ба 1. Завсрын (−1,1)-д зөвхөн c=−1/3 багтана. Өмнөх эерэг c ба √3/2 нь хуулсан нөхцөлтэй зөрсөн тул засав.",
    "x²=4y параболын фокус (0,1). Зүүн тийш 1, дээш 1 нэгж шилжүүлэхэд координат (−1,2) болно.",
    "AB=AC тул α+2β=π. tan(α+β)=tan(π−β)=−tanβ учраас tanβ=5/4. Тэгээд tanα=tan(π−2β)=−2tanβ/(1−tan²β)=40/9.",
    "aₖ=aₖ₋₁/2+k/4 тул a₂=3/2, a₃=3/2. Дахин давталтын ерөнхий шийдийг бодвол aₙ=(n−1)/2+2^(2−n). Эх хуулбар дахь хариу давталттай нийцэхгүй байсныг засав.",
    "b(a−2)=8−a гэж хувиргахад b=−1+6/(a−2). b бүхэл байхын тулд a−2 нь 6-г хуваах ёстой. Боломжит b-үүдээс хамгийн бага нь −7, их нь 5.",
    "y′=1/x тул x=1/2 дээр налуу 2; цэгийн y=5/2. Шүргэгч y−5/2=2(x−1/2)=2x−1, өөрөөр хэлбэл y=2x+3/2. Будсан талбайн хил хуулбарт дутуу; 8/3 нь албан хариуны PDF-ээс.",
    "Энэ хуулбарт C₁, C₂-ийн тэгшитгэл болон шүргэлтийн нөхцөл дутуу тул шулууны тэгшитгэлийг бие даан батлах боломжгүй. Албан хариунд y=√e x+2 гэж өгсөн; эх PDF-ээс шалгана уу.",
    "A, B олонлогийн бүрэн тодорхойлолт болон k-ийн муж хуулбарт дутсан тул тоон хариунуудыг товч өгөгдлөөс батлах боломжгүй. Нөхцөл ба албан хариуг PDF-ээс хамтад нь нягтална уу."
  ],
  "2025-ko": [
    "Хуваарийг арилгахад 3x+1=a(x+3)+b(x−2). Ижил зэрэгтийн коэффициентүүдийг тэнцүүлбэл a+b=3, 3a−2b=1; шийд a=7/5, b=8/5.",
    "Олон гишүүнт (x−1)²(x−2) гэж задарна. Квадрат үржигдэхүүн сөрөг биш учраас шийд нь x=1 болон x≥2.",
    "cos x=0 үед анхны тэгшитгэл биелэхгүй. Бусад үед tan x=√3 бөгөөд [0,2π)-д шийдүүд π/3, 4π/3.",
    "log₁₀(12¹⁰)=10(log₁₀3+2log₁₀2)=10.7914. Тоо 10¹⁰ ба 10¹¹-ийн хооронд тул 11 оронтой.",
    "Эллипсийн хагас тэнхлэгүүдийн квадрат 4 ба 1; фокусын зай c=√(4−1)=√3. Гол тэнхлэг y чиглэлтэй тул фокусууд (0,±√3).",
    "Ерөнхий гишүүний x зэрэг 7−2r. x¹ гарахын тулд r=3; коэффициент C(7,3)(−2)³=−280.",
    "a₁₀₁=2+2(1+…+100)=2+100·101=10102.",
    "sin(2x)/(3x)=(2/3)·sin(2x)/(2x), харин sin u/u→1. Иймээс хязгаар 2/3.",
    "Энэ нь cos x-ийн уламжлалын тодорхойлолт тул f(x)=−sin x.",
    "u=x³ гэвэл du=3x²dx. Хязгаар 0,8 болж, интеграл (1/3)∫₀⁸eᵘdu=(e⁸−1)/3.",
    "AB ба BA-ийн баруун дээд элементүүдийг тэнцүүлбэл −1−2x=3; үүнээс x=−2.",
    "Матрицын элементүүд Монгол хуулбарт харагдахгүй байна. Детерминантыг гаргахын тулд асуултын PDF-д байгаа матрицыг ашиглах шаардлагатай; албан хариу −3.",
    "AB чиглэлийн вектор (−3,4), урт 5 тул шулууны нормаль (4,3). A-г орлуулбал 4x+3y−5=0. C-ээс зай |12+3−5|/5=2; талбай 5·2/2=5.",
    "f′(x)=2x(1−3x), критик цэгүүд 0 ба 1/3. Утгууд нь 1, 28/27; огтлолцол (0,1),(1,0). Талбайн хил хязгаар хуулбарт орхигдсон тул 1/6 нь албан хариуны PDF-д тулгуурласан."
  ],
  "2025-se": [
    "1/x=√2+1 тул 1/x²=3+2√2. Иймээс (x²+1)/x²=1+1/x²=4+2√2. Хуучин 6 гэсэн хариу илэрхийллээс гарахгүй байсан тул засав.",
    "cos80°=sin10°, sin100°=cos10°, cos170°=−cos10°. Тэгэхээр sin²10°+cos²10°=1.",
    "x+2=4 эсвэл x+2=−4 тул x=2 эсвэл x=−6.",
    "y=(x−1)²−4 хэлбэрт оруулахад орой (1,−4).",
    "Хоёр уутнаас хөх авах магадлалуудыг үржүүлнэ: (8/14)(7/12)=56/168=1/3.",
    "1400=2³·5²·7. Хуваагчийн тоо 4·3·2=24; нийлбэр (1+2+4+8)(1+5+25)(1+7)=3720.",
    "Логарифмын үржвэрт суурь солиход log₂3·log₃4·log₄2=log₂2=1. Үлдсэн дэд бодлогуудын бүрэн нөхцөл хуулбарт алга тул тэдгээрийн алхмыг PDF-ээс шалгана уу.",
    "1/[n(n+1)]=1/n−1/(n+1), тэгэхээр нийлбэр телескоплож 1−1/20=19/20. Прогресс болон эхний нийлбэрийн нөхцөл хуулбарт дутсан тул PDF-ийг нягтална уу."
  ]
};

const key = new URLSearchParams(location.search).get("exam") || "2025-ga-a";
const exam = exams[key] || exams["2025-ga-a"];
const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeButton.textContent = dark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", dark ? "Цайвар горим асаах" : "Харанхуй горим асаах");
  themeButton.title = dark ? "Цайвар горим" : "Харанхуй горим";
  themeMeta.content = dark ? "#19161e" : "#f7f4f9";
  try {
    localStorage.setItem("toono-theme", theme);
  } catch (error) {
    console.warn("Өнгөний горим хадгалагдсангүй.", error);
  }
}

let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("toono-theme") || "light";
} catch (error) {
  console.warn("Өмнөх өнгөний горимыг уншиж чадсангүй.", error);
}
setTheme(savedTheme === "dark" ? "dark" : "light");
themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

document.getElementById("kicker").textContent = `MEXT · ${exam.year} · МОНГОЛ ХУВИЛБАР`;
document.getElementById("title").textContent = exam.title;
window.mathRender.text(document.getElementById("intro"), exam.intro);

const tools = document.getElementById("tools");
const questionLink = document.createElement("a");
questionLink.className = "tool";
questionLink.href = exam.questionPdf;
questionLink.target = "_blank";
questionLink.rel = "noopener";
questionLink.textContent = "Анхны асуулт PDF";
tools.append(questionLink);
const answerLink = document.createElement("a");
answerLink.className = "tool";
answerLink.href = exam.answerPdf;
answerLink.target = "_blank";
answerLink.rel = "noopener";
answerLink.textContent = "Анхны хариу PDF";
tools.append(answerLink);

const notice = document.createElement("p");
notice.className = "notice";
notice.textContent = "Доорх Монгол текст нь математикийн агуулгыг ойлгомжтой уншуулахаар хөрвүүлсэн хуулбар юм. Бүрэн нөхцөл болон эцсийн хариуг анхны PDF-ээс нягтална уу.";

const content = document.getElementById("content");
content.append(notice);
const revealAllButton = document.getElementById("reveal-all");
const answerToggles = [];

exam.questions.forEach((item, index) => {
  const section = document.createElement("article");
  section.className = "question";
  const title = document.createElement("h2");
  title.textContent = item.title;
  const questionText = document.createElement("p");
  questionText.className = "question-text";
  window.mathRender.text(questionText, item.text);
  const answerToggle = document.createElement("button");
  answerToggle.className = "reveal-answer";
  answerToggle.type = "button";
  answerToggle.textContent = "Хариулт харах";
  answerToggle.setAttribute("aria-expanded", "false");
  const answerId = `answer-${index + 1}`;
  answerToggle.setAttribute("aria-controls", answerId);
  const answer = document.createElement("div");
  answer.className = "answer";
  answer.id = answerId;
  answer.hidden = true;
  const label = document.createElement("strong");
  label.textContent = "Хариу: ";
  const answerText = document.createElement("span");
  window.mathRender.text(answerText, item.answer);
  const explanationTitle = document.createElement("strong");
  explanationTitle.className = "explanation-title";
  explanationTitle.textContent = "Яагаад?";
  const explanation = document.createElement("p");
  window.mathRender.text(
    explanation,
    explanations[key]?.[index] || "Дэлгэрэнгүй тайлбар энэ хуулбарт байхгүй. Бодлогын бүрэн нөхцөлийг албан ёсны PDF-ээс шалгана уу.",
  );
  answer.append(label, answerText, explanationTitle, explanation);
  answerToggle.addEventListener("click", () => {
    const expanded = answerToggle.getAttribute("aria-expanded") !== "true";
    answerToggle.setAttribute("aria-expanded", String(expanded));
    answerToggle.textContent = expanded ? "Хариулт нуух" : "Хариулт харах";
    answer.hidden = !expanded;
    revealAllButton.textContent = answerToggles.every((toggle) => toggle.getAttribute("aria-expanded") === "true")
      ? "Бүх хариултыг нуух"
      : "Бүх хариултыг харах";
  });
  answerToggles.push(answerToggle);
  section.append(title, questionText, answerToggle, answer);
  content.append(section);
});

window.mathRender.typeset(content);

revealAllButton.addEventListener("click", () => {
  const shouldReveal = revealAllButton.textContent !== "Бүх хариултыг нуух";
  answerToggles.forEach((toggle) => {
    const answer = document.getElementById(toggle.getAttribute("aria-controls"));
    toggle.setAttribute("aria-expanded", String(shouldReveal));
    toggle.textContent = shouldReveal ? "Хариулт нуух" : "Хариулт харах";
    answer.hidden = !shouldReveal;
  });
  revealAllButton.textContent = shouldReveal ? "Бүх хариултыг нуух" : "Бүх хариултыг харах";
});
