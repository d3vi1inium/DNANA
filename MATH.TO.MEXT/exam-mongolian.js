const exams = {
  "2025-ga-a": {
    year: "2025",
    title: "Бакалавр — Математика A",
    intro: "Нэг их эмхэтгэлээс бүрдсэн 60 минутын шалгалтын Монгол хуулбар.",
    questionPdf: "./assets/exams/2025-ga-math-a.pdf",
    answerPdf: "./assets/exams/2025-ga-math-a-ans.pdf",
    questions: [
      { title: "1.1 Нийт утгын хамгийн бага утга", text: "f(x)=|x+1|+|2x−4| функцийг авч үз. Хамгийн бага утга болон тухайн утга гарч байх x-ийн утгыг ол.", answer: "Хамгийн бага утга 3, үүнийг x=2 үед авна." },
      { title: "1.2 Парабол ба шулуунгийн огтлолцол", text: "a бодит тоо. y=x² ба y=ax−a графикууд хоорондоо хоёр өөр цэгээр огтлолцох тул a-ийн мужийг ол.", answer: "a<0 ба 4<a." },
      { title: "1.3 Дараалал", text: "{an}: a₁=1, aₙ₊₁=aₙ+2n+cos(nπ/6), n=1,...,6. Тэгвэл a₇-г ол.", answer: "a₇=126." },
      { title: "1.4 Тойрог ба шулуунгийн зай", text: "C: x²+y²=1 тойрог, ℓ: 4y=−3x+6 шулуун дээр P(x₀,y₀) явна. P цэгээс ℓ хүртэлх L зайг ол.", answer: "L=(−3x₀−4y₀+6)/5; албан ёсны хариунд хамгийн бага утга 15/4 гэж өгөгджээ." },
      { title: "1.5 Бүхэл шийдийн тоо", text: "x,y ≥ 0 бүхэл тоонууд y≤−1/2 x²+6 ба y≥−1/3x+2 нөхцлийг хангахад хосын тоог ол.", answer: "13." },
      { title: "1.6 Квадрат функц", text: "(2,3), (3,5), (4,11) цэгүүдийг дайрдаг y=ax²+bx+c функцэд a,b,c-г ол.", answer: "a=2, b=−8, c=11." },
      { title: "1.7 Магадлал", text: "A төрлийн зоос сүлд гаргах магадлал 1/2, B төрлийн зоос сүлд гаргах магадлал 1/4. Дөрвөн удаа шидээд сүлд 1 ба түүнээс бага удаа гарвал B гэж, эс бөгөөс A гэж онооно.", answer: "A-ыг B гэж алдах магадлал 5/16; B-ыг A гэж алдах магадлал 67/256; нийт алдах магадлал 267/896." },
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
      { title: "1.2 Дундаж утгын теорем", text: "f(x)=x³−x²+2, [−1,1] завсрын дундаж утгын теоремд тулгуурлан эерэг c утгыг ол.", answer: "c=√3/2." },
      { title: "1.3 Параболын фокус", text: "4y=x² параболыг x тэнхэнд −1, y тэнхэнд +1 шилжүүлэхэд фокусын координатыг ол.", answer: "(−1,2). Эх параболоор фокус (0,1). Шилжүүлсний дараа (−1,2)." },
      { title: "1.4 Тригонометрийн харьцаа", text: "AB=AC гурвалжин; ∠A=α, ∠B=β; tan(α+β)=−5/4 бол tan α-г ол.", answer: "tan α=40/9." },
      { title: "1.5 Дараалал", text: "a₁=2, 2aₖ−aₖ₋₁=k/2 бол a₃ ба ерөнхий aₙ-г ол.", answer: "a₃=5/8; ерөнхий гишүүн aₙ=(n+7)/2ⁿ⁺¹." },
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
      { title: "1. Бутархайн илэрхийлэл", text: "3x+1 / [(x−2)(x+3)] = a/(x−2)+b/(x+3) гэж бичихтэй тэнцэх a,b-г ол.", answer: "a=7/5, b=8/5." },
      { title: "2. Куб тэнцэтгэл биш", text: "x³−4x²+5x−2≥0 нөхцлийг шийд.", answer: "x=1 ба x≥2." },
      { title: "3. Тригонометр", text: "0≤x<2π үед sin x−√3 cos x=0 тэгшитгэлийг шийд.", answer: "x=π/3, 4π/3." },
      { title: "4. 12¹⁰ цифрийн тоо", text: "log₁₀2=0.30102, log₁₀3=0.4771 гэж үзээд 12¹⁰-ын цифрийн тоог ол.", answer: "11 цифр." },
      { title: "5. Эллипсийн фокус", text: "x²+y²/4=1 эллипсийн фокусаа ол.", answer: "(0,√3), (0,−√3)."},
      { title: "6. Биномын коэффициент", text: "(x−2/x)⁷ өргөтгөлийн x-н коэффициент.", answer: "−280." },
      { title: "7. Дараалал", text: "a₁=2, aₙ₊₁=aₙ+2n бол a₁₀₁-г ол.", answer: "a₁₀₁=10102." },
      { title: "8. Хязгаар", text: "lim(x→0) sin 2x/(3x)-г ол.", answer: "2/3." },
      { title: "9. Уламжлал", text: "f(x)=lim(h→0)[cos(x+h)−cos x]/h", answer: "f(x)=−sin x." },
      { title: "10. Тодорхой интеграл", text: "∫₀² x²e^{x³} dx-г ол.", answer: "(e⁸−1)/3." },
      { title: "11. Матриц", text: "A=[[-1,-2],[0,5]], B=[[1,1],[0,x]]. AB=BA бол x-г ол.", answer: "x=−2." },
      { title: "12. Матрицын детерминант", text: "Уг PDF-ийн 3×3 детерминантыг ол.", answer: "−3." },
      { title: "13. Шулуун ба талбай", text: "A=(2,−1), B=(−1,3), C=(3,1). AB шулуун, C цэгийн зай, гурвалжны талбайг ол.", answer: "Шулуун 4x+3y−5=0; зай 2; талбай 5." },
      { title: "14. Функцийн дээд/доод цэг ба талбай", text: "f(x)=−2x³+x²+1. Local максимум, минимум, огтлолцол ба тэдгээр муруй хоорондох талбайг ол.", answer: "ymax=28/27; ymin=1; огтлолцол (0,1), (1,0); талбай 1/6." }
    ]
  },
  "2025-se": {
    year: "2025",
    title: "Мэргэжлийн коллеж — Математика",
    intro: "Мэргэжлийн коллежийн 2025 оны математикийн шалгалтын монгол хуулбар.",
    questionPdf: "./assets/exams/2025-se-math.pdf",
    answerPdf: "./assets/exams/2025-se-math-ans.pdf",
    questions: [
      { title: "1.1 Бодит илэрхийлэл", text: "x=√2−1 бол (x²+1)/x²-ийн утгыг ол.", answer: "6." },
      { title: "1.2 Тригонометр", text: "sin10°cos80°−sin100°cos170°-г хялбарчил.", answer: "1." },
      { title: "1.3 Абсолют утга", text: "|x+2|=4 тэгшитгэлийг шийд.", answer: "x=−6 ба x=2." },
      { title: "1.4 Параболын оройн цэг", text: "y=x²−2x−3 параболын оройн координатыг ол.", answer: "(1,−4)." },
      { title: "2.1 Магадлал", text: "Нэг уутанд 8 хөх, 6 ногоон; нөгөө уутанд 7 хөх, 5 ногоон. Нэг бүрээс нэг бөмбөг автал хоёр нь хоёулаа хөх байх магадлал.", answer: "56/168=1/3 биш; нийт магадлал 56/(14×12)=1/3." },
      { title: "2.2 1400 тооны хуваагч", text: "1400-ын эерэг хуваагчийн тоо ба нийлбэрийг ол.", answer: "24 хуваагч, нийлбэр 3720." },
      { title: "3. Логарифм, куб тэгшитгэл, интеграл", text: "Логарифмын хялбарчилалт, куб тэгшитгэлийн шийд, шүргэгч, талбайн бодлогууд.", answer: "log₂3·log₃4·log₄2=1; кубын бусад язгуур −2,3; шүргэгч y=−8x+12; талбай 12; a+a⁻¹=7." },
      { title: "4. Дараалал ба нийлбэр", text: "Арифметик прогресс ба хоёрх нийтлэлийн утгыг ол.", answer: "a₁₂=42; Σ₁₀(1−3n)=−155; Σ₁₉ 1/[n(n+1)]=19/20." }
    ]
  }
};

const key = new URLSearchParams(location.search).get("exam") || "2025-ga-a";
const exam = exams[key] || exams["2025-ga-a"];
document.getElementById("kicker").textContent = `MEXT · ${exam.year} · МОНГОЛ ХУВИЛБАР`;
document.getElementById("title").textContent = exam.title;
document.getElementById("intro").textContent = exam.intro;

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
notice.textContent = "Доорх Монгол текст нь математикийн агуулгыг хялбархан уншуулахаар ойлгомжтойчилсан хуулбар юм. Эцсийн шалгалтанд анхны PDF-г баримтлаарай.";

const content = document.getElementById("content");
content.append(notice);
exam.questions.forEach((item) => {
  const section = document.createElement("article");
  section.className = "question";
  const title = document.createElement("h2");
  title.textContent = item.title;
  const text = document.createElement("p");
  text.textContent = item.text;
  const answer = document.createElement("div");
  answer.className = "answer";
  const label = document.createElement("strong");
  label.textContent = "Хариу: ";
  answer.append(label, document.createTextNode(item.answer));
  section.append(title, text, answer);
  content.append(section);
});
