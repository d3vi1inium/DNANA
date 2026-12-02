const lessons = {
  addition: {
    title: "Нэмэх үйлдэл",
    summary: "Тоонуудыг нийлүүлж тоолох",
    symbol: "+",
    explanation: "Нэмэх гэдэг нь хоёр буюу түүнээс олон тоог нийлүүлж, нийт хэд болсныг олох үйлдэл юм. Нэмэхдээ + тэмдэг хэрэглэнэ.",
    formula: "a + b = b + a;  (a + b) + c = a + (b + c)",
    formulaNote: "Нэмэгдэхүүний байрыг солих, бүлэглэхэд нийлбэр өөрчлөгдөхгүй.",
    example: "3 алим дээр 2 алим нэмбэл нийт 3 + 2 = 5 алим болно.",
  },
  subtraction: {
    title: "Хасах үйлдэл",
    summary: "Тооны зөрүүг олж сурах",
    symbol: "−",
    explanation: "Хасах гэдэг нь нэг тооноос нөгөө тоог авч, хэд үлдсэнийг олох үйлдэл юм. Хасахдаа − тэмдэг хэрэглэнэ.",
    formula: "a − b = a + (−b)",
    formulaNote: "Хасахыг эсрэг тоог нэмэх гэж ойлгож болно. Хасах үйлдэлд тоонуудын байрыг сольж болохгүй.",
    example: "8 бөмбөлгөөс 3-ыг өгвөл 8 − 3 = 5 бөмбөлөг үлдэнэ.",
  },
  multiplication: {
    title: "Үржих үйлдэл",
    summary: "Ижил тоог давтан нэмэх",
    symbol: "×",
    explanation: "Үржих гэдэг нь ижил тоог хэд хэдэн удаа нэмэхийг товч илэрхийлнэ. Үржихдээ × тэмдэг хэрэглэнэ.",
    formula: "a × b = b × a;  a × (b + c) = a×b + a×c",
    formulaNote: "Үржүүлэхэд үржигдэхүүний байрыг сольж болно. Мөн нийлбэрт үржүүлэхдээ үржигдэхүүнийг гишүүн бүрт тараана.",
    example: "3 уутанд тус бүр 2 чихэр байвал 2 + 2 + 2 = 3 × 2 = 6 чихэр.",
  },
  division: {
    title: "Хуваах үйлдэл",
    summary: "Тэнцүү хэсгүүдэд хуваарилах",
    symbol: "÷",
    explanation: "Хуваах гэдэг нь зүйлийг тэнцүү хэсгүүдэд хуваарилахад нэг хэсэгт хэд ногдохыг олох үйлдэл юм. Хуваахдаа ÷ тэмдэг хэрэглэнэ.",
    formula: "a = b × q + r,  0 ≤ r < |b|",
    formulaNote: "b ≠ 0. q нь ноогдвор, r нь үлдэгдэл. Үлдэгдэл 0 бол хуваалт яг таг хуваагдана.",
    example: "12 чихрийг 3 хүүхдэд тэнцүү хуваавал хүүхэд бүр 12 ÷ 3 = 4 чихэр авна.",
  },
  integers: {
    title: "Бүхэл тоо",
    summary: "Сөрөг тоо, тэг, эерэг тоог ойлгох",
    symbol: "ℤ",
    explanation: "Бүхэл тоонд эерэг бүхэл тоо, сөрөг бүхэл тоо болон тэг орно. Эдгээр нь бутархай хэсэггүй тоонууд бөгөөд тоон шулуун дээр зүүнээс баруун тийш өснө.",
    formula: "ℤ = {…, −3, −2, −1, 0, 1, 2, 3, …}",
    formulaNote: "Тооны шулуун дээр 0-ээс баруун талд эерэг, зүүн талд сөрөг тоонууд байрлана.",
    detail: "Тооны эсрэг тоо нь 0-ээс ижил зайд, эсрэг талд байрладаг. Тиймээс 5-ын эсрэг тоо −5 бөгөөд нийлбэр нь 0 болно. Абсолют утга |a| нь тухайн тооны 0-ээс зайг илэрхийлдэг.",
    points: ["0 нь эерэг ч биш, сөрөг ч биш.", "|−7| = 7, харин |7| = 7.", "−2 нь −5-аас их: тоон шулуун дээр илүү баруун талд байна."],
    example: "−4, −1, 0, 3 нь бүхэл тоо. Харин 1/2 болон 2.5 нь бүхэл тоо биш.",
  },
  integerAddition: {
    title: "Бүхэл тоог нэмэх, хасах",
    summary: "Эерэг ба сөрөг тоог тоон шулуунаар бодох",
    symbol: "±",
    explanation: "Нэмэхийг тоон шулуун дээр хөдөлгөөн гэж төсөөлж болно: эерэг тоо нэмэхэд баруун тийш, сөрөг тоо нэмэхэд зүүн тийш явна. Хасах үйлдлийг эсрэг тоог нэмэх болгон хувиргаж болно.",
    formula: "a − b = a + (−b)",
    formulaNote: "Ижил тэмдэгтэй тоонуудын абсолют утгыг нэмээд тэмдгийг хэвээр үлдээнэ. Өөр тэмдэгтэй тоонуудын абсолют утгыг хасаад их абсолют утгатай тооны тэмдгийг авна.",
    detail: "Сөрөг тоог хасах нь эсрэг чиглэлд шилжихтэй адил. Иймээс −3 − (−5) нь −3 + 5 болж, утга нь 2 гарна.",
    points: ["(−4) + (−3) = −7: ижил тэмдэгтэй тул абсолют утгуудыг нэмнэ.", "(−8) + 5 = −3: абсолют утгуудыг хасаад 8-ын тэмдгийг авна.", "6 − (−2) = 6 + 2 = 8: сөрөг тоог хасахад нэмэх болно."],
    example: "−3 + 7 = 4. Тоон шулуун дээр −3-аас эхлээд 7 нэгж баруун тийш шилжинэ.",
  },
  integerMultiplication: {
    title: "Бүхэл тоог үржүүлэх, хуваах",
    summary: "Тэмдгийн дүрмээр үржвэрийн тэмдгийг тогтоох",
    symbol: "× ÷",
    explanation: "Бүхэл тоонуудыг үржүүлэх, хуваахдаа эхлээд абсолют утгуудыг үйлдээд, дараа нь тэмдгийг тогтооно. Ижил тэмдэгтэй хоёр тооны үржвэр эерэг, өөр тэмдэгтэй хоёр тооны үржвэр сөрөг.",
    formula: "(+)×(+) = +; (−)×(−) = +; (+)×(−) = −",
    formulaNote: "Хуваахад ч тэмдгийн ижил дүрэм үйлчилнэ. Харин 0-д хуваах боломжгүй.",
    detail: "Сөрөг тоог үржүүлэх нь эсрэг чиглэлийг өөрчлөх санаатай холбоотой. Хоёр удаа чиглэлээ эсрэг болговол эх чиглэлдээ буцаж ирдэг тул (−)×(−) эерэг болдог.",
    points: ["(−4)×3 = −12: тэмдэг өөр тул хариу сөрөг.", "(−4)×(−3) = 12: тэмдэг ижил тул хариу эерэг.", "0 ÷ 5 = 0 боловч 5 ÷ 0 тодорхойлогдохгүй."],
    example: "(−6)×(−2) = 12, харин (−12)÷3 = −4.",
  },
  fractions: {
    title: "Энгийн бутархай",
    summary: "Бүхлийг тэнцүү хэсгээр илэрхийлэх",
    symbol: "½",
    explanation: "Бутархай нь бүхлийг тэнцүү хуваасан хэсгийг илэрхийлнэ. Хүртвэр нь авсан хэсгийг, хуваарь нь бүхлийг хэд хуваасныг заана.",
    formula: "a/b + c/d = (ad + bc)/bd",
    formulaNote: "Хуваарь нь 0 байж болохгүй. Нэмэх, хасахын өмнө бутархайнуудыг ижил хуваарьтай болгоно.",
    detail: "Хуваарь ижил бол хүртвэрүүдийг хооронд нь нэмж, хуваарийг хэвээр үлдээнэ. Хуваарь өөр бол ижил хуваарь болгон өргөтгөсний дараа нэмнэ.",
    points: ["2/5 + 1/5 = 3/5.", "1/2 + 1/3 = 3/6 + 2/6 = 5/6.", "Бутархайг хураахдаа хүртвэр, хуваарийг ижил тоонд хуваана."],
    example: "Бялууг 4 тэнцүү хуваагаад 3 хэсгийг авбал 3/4 болно.",
  },
  decimals: {
    title: "Аравтын бутархай",
    summary: "Аравтын орны утгыг ойлгох",
    symbol: "0.1",
    explanation: "Аравтын бутархай нь бүхлийн аравны, зууны зэрэг хэсгийг аравтын таслалаар тэмдэглэдэг. Таслалын дараах эхний орон аравны хэсгийг илэрхийлнэ.",
    example: "0.7 нь долоон аравны нэг буюу 7/10-тай тэнцүү.",
  },
  percentages: {
    title: "Хувь",
    summary: "Зууны нэгжээр хэмжих",
    symbol: "%",
    explanation: "Хувь гэдэг нь зууны нэг хэсгийг илэрхийлдэг хэмжүүр юм. Хувийг бутархай эсвэл аравтын тоонд хувиргаж бодож болно.",
    formula: "Хувь = (хэсэг ÷ нийт) × 100%",
    formulaNote: "Тооноос p% олохдоо тухайн тоог p/100-аар үржүүлнэ.",
    detail: "Хувь нь өөр өөр хэмжээтэй бүхлийн хэсгүүдийг ижил зууны нэгжээр харьцуулахад тусалдаг. Жишээ нь, 25% гэдэг нь 100 хэсгээс 25 буюу дөрөвний нэг юм.",
    example: "50% = 50/100 = 0.5. Тэгэхээр 80-ийн 50% нь 80 × 0.5 = 40.",
  },
  variable: {
    title: "Хувьсагч гэж юу вэ?",
    summary: "Үсгээр тэмдэглэсэн тоог ойлгох",
    symbol: "x",
    explanation: "Хувьсагч гэдэг нь утга нь өөрчлөгдөж болох тоог үсгээр тэмдэглэсэн хэлбэр юм. x, y зэрэг үсгийг ихэвчлэн үл мэдэгдэх тоог илэрхийлэхэд хэрэглэнэ.",
    example: "x + 3 = 7 бол x нь 4 байна.",
  },
  equation: {
    title: "Энгийн тэгшитгэл",
    summary: "Үл мэдэгдэх тоог олох",
    symbol: "=",
    explanation: "Тэгшитгэл нь хоёр илэрхийлэл тэнцүү гэдгийг харуулна. Тэнцүү байдлыг хадгалан хоёр талд ижил үйлдэл хийж үл мэдэгдэх тоог олно.",
    formula: "a x + b = c  ⟹  x = (c − b)/a  (a ≠ 0)",
    formulaNote: "Үл мэдэгдэхийг ганцаардуулахдаа тэнцэтгэлийн хоёр талд ижил үйлдлийг хийнэ.",
    detail: "Тэнцэтгэлийн хоёр талыг жинлүүрийн хоёр таваг гэж төсөөл. Нэг талд хийсэн үйлдлийг нөгөө талд мөн хийвэл тэнцвэр хадгалагдана.",
    points: ["Эхлээд x-тэй гишүүнийг үлдээнэ.", "Нэмэх, хасахыг урвуу үйлдлээр арилгана.", "Шийдийг анхны тэгшитгэлд орлуулж шалгана."],
    example: "x + 5 = 9. Хоёр талаас 5-ыг хасвал x = 4.",
  },
  perimeter: {
    title: "Периметр",
    summary: "Дүрсний хүрээний уртыг олох",
    symbol: "P",
    explanation: "Периметр гэдэг нь дүрсний бүх талын уртын нийлбэр буюу хүрээг тойрсон нийт урт юм.",
    formula: "Тэгш өнцөгт: P = 2(урт + өргөн)",
    formulaNote: "Периметрийг уртын нэгжээр бичнэ. Жишээ нь см, м.",
    example: "Урт нь 5 см, өргөн нь 3 см тэгш өнцөгтийн периметр 5 + 3 + 5 + 3 = 16 см.",
  },
  area: {
    title: "Талбай",
    summary: "Дүрсний эзэлж буй хэмжээг олох",
    symbol: "A",
    explanation: "Талбай нь хавтгай дүрс хэр их зай эзэлж байгааг хэмждэг. Тэгш өнцөгтийн талбайг уртыг өргөнөөр үржүүлж олно.",
    formula: "Тэгш өнцөгт: A = урт × өргөн\nГурвалжин: A = (суурь × өндөр) ÷ 2",
    formulaNote: "Талбайг квадрат нэгжээр бичнэ. Жишээ нь см², м².",
    example: "Урт нь 5 см, өргөн нь 3 см бол талбай нь 5 × 3 = 15 см².",
  },
  function: {
    title: "Функц гэж юу вэ?",
    summary: "Оролтын тооноос гаралтын утга олох",
    symbol: "ƒ(x)",
    explanation: "Функц нь оролтын утга бүрд гаралтын нэг утга оноодог дүрэм юм. x нь оролт, ƒ(x) нь тухайн оролтод харгалзах гаралт байна.",
    example: "ƒ(x) = x + 2 бол x = 3 үед f(3) = 3 + 2 = 5.",
  },
  derivative: {
    title: "Уламжлалын эхлэл",
    summary: "Өөрчлөлтийн хурдыг ойлгох",
    symbol: "ƒ′",
    explanation: "Уламжлал нь функцийн утга хэр хурдан өөрчлөгдөж байгааг илэрхийлнэ. График дээр тухайн цэг дэх налууг харуулдаг.",
    formula: "f′(x) = limₕ→₀ [f(x + h) − f(x)] / h",
    formulaNote: "Энэ хязгаар оршин байвал тухайн цэг дэх агшин зуурын өөрчлөлтийн хурд буюу шүргэгчийн налууг өгнө.",
    detail: "Дундаж өөрчлөлтийн хурдыг хоёр цэгийн хоорондох налуугаар олдог. Харин хоёр цэгийг улам ойртуулахад налуу уламжлалд дөхнө.",
    example: "ƒ(x) = x² функцийн уламжлал ƒ′(x) = 2x. x = 3 үед налуу нь 6.",
  },
  angles: {
    title: "Өнцөг хэмжих",
    summary: "Өнцгийг градусаар илэрхийлэх",
    symbol: "∠",
    explanation: "Өнцөг нь нэг цэгээс эхэлсэн хоёр цацрагийн хоорондох хэмжээг илэрхийлнэ. Өнцгийг градус (°)-аар хэмждэг.",
    example: "Тэгш өнцөг 90°. Үүнээс бага өнцгийг хурц, ихийг мохоо өнцөг гэнэ.",
  },
  sine: {
    title: "Синус ба косинус",
    summary: "Тэгш өнцөгт гурвалжны талуудын харьцаа",
    symbol: "sin",
    explanation: "Тэгш өнцөгт гурвалжинд синус нь эсрэг талын уртыг гипотенузад, косинус нь залгаа талын уртыг гипотенузад харьцуулсан хэмжээ юм.",
    formula: "sin(θ) = эсрэг тал / гипотенуз\ncos(θ) = залгаа тал / гипотенуз",
    formulaNote: "Танихад SOH–CAH дүрмийг ашиглаж болно.",
    example: "3–4–5 гурвалжинд 3-ын эсрэг өнцгийн синус нь 3 ÷ 5 = 0.6.",
  },
  average: {
    title: "Арифметик дундаж",
    summary: "Өгөгдлийн дундаж утгыг олох",
    symbol: "x̄",
    explanation: "Арифметик дундажийг олохын тулд бүх утгыг нэмээд, хэдэн утга байгаагаар нь хуваана.",
    formula: "x̄ = (x₁ + x₂ + ⋯ + xₙ) / n",
    formulaNote: "Энд n нь өгөгдлийн нийт утгын тоо.",
    example: "2, 4, 6 тоонуудын дундаж (2 + 4 + 6) ÷ 3 = 4.",
  },
  probability: {
    title: "Магадлал",
    summary: "Үйл явдал болох боломжийг хэмжих",
    symbol: "P",
    explanation: "Бүх үр дүн адил боломжтой үед магадлал нь тухайн үйл явдалд таарах үр дүнгийн тоог нийт үр дүнгийн тоонд хуваасантай тэнцүү.",
    formula: "P(A) = A-д тохирох үр дүнгийн тоо / нийт үр дүнгийн тоо",
    formulaNote: "Магадлал 0-ээс 1-ийн хооронд байна. 0 бол боломжгүй, 1 бол гарцаагүй.",
    example: "Зургаан талт шоог орхиход 3 буух магадлал 1 ÷ 6.",
  },
  median: {
    title: "Медиан",
    summary: "Эрэмбэлсэн өгөгдлийн гол утгыг олох",
    symbol: "Me",
    explanation: "Медиан нь өгөгдлийг багаас их рүү эрэмбэлэхэд яг голд байрлах утга юм. Утгын тоо тэгш бол голын хоёр утгын дунджийг авна.",
    example: "2, 5, 9 өгөгдлийн медиан нь 5. Харин 2, 5, 9, 10 бол (5 + 9) ÷ 2 = 7.",
  },
  spread: {
    title: "Далайц",
    summary: "Өгөгдлийн тархалтыг хэмжих",
    symbol: "R",
    explanation: "Далайц нь өгөгдлийн хамгийн их ба хамгийн бага утгын зөрүү бөгөөд утгууд хэр өргөн тархсаныг товч харуулна.",
    example: "3, 5, 8, 11 өгөгдлийн далайц 11 − 3 = 8.",
  },
  dataCharts: {
    title: "Өгөгдлийг графикаар үзүүлэх",
    summary: "Хүснэгт ба графикаас мэдээлэл унших",
    symbol: "▥",
    explanation: "График нь өгөгдлийг харьцуулах, хэв маягийг ажиглахад тусална. Баганан график ангиллыг, шугаман график хугацааны өөрчлөлтийг харуулахад тохиромжтой.",
    example: "Хэрэв даваа гарагт 4, мягмар гарагт 7 ном уншсан бол баганан графикаар мягмар гарагийн багана өндөр харагдана.",
  },
  countingRule: {
    title: "Тоолох үндсэн зарчим",
    summary: "Сонголтуудын нийт хувилбарыг олох",
    symbol: "×",
    explanation: "Үе шат бүрийн сонголтын тоо мэдэгдэж байвал дараалсан сонголтуудын нийт хувилбарыг тэдгээрийн тоог үржүүлж олно.",
    example: "3 цамц, 2 өмднөөс нэг нэгийг сонгох 3 × 2 = 6 хувилбар байна.",
  },
  permutations: {
    title: "Сэлгэмэл",
    summary: "Эрэмбэ чухал үед байрлуулах",
    symbol: "n!",
    explanation: "Сэлгэмэл нь сонгосон зүйлсийн дараалал чухал байх тохиолдлын тоо юм. n өөр зүйлийг байрлуулах арга n! байдаг.",
    example: "3 номыг тавиурт байрлуулах арга 3! = 3 × 2 × 1 = 6.",
  },
  combinations: {
    title: "Хэсэглэл",
    summary: "Эрэмбэ хамаарахгүйгээр сонгох",
    symbol: "C",
    explanation: "Хэсэглэл нь бүлгээс хэдэн зүйл сонгох аргыг тоолдог бөгөөд сонгосон зүйлсийн дараалал чухал биш.",
    formula: "C(n, r) = n! / [r!(n − r)!]",
    formulaNote: "n зүйлээс r-ийг дараалал харгалзахгүй сонгох боломжийн тоо.",
    example: "4 сурагчаас 2-ыг сонгох арга C(4,2) = 4! ÷ (2! × 2!) = 6.",
  },
  binomialTheorem: {
    title: "Биномын томьёо",
    summary: "Хоёр гишүүнт илэрхийллийг задлах",
    symbol: "(a+b)ⁿ",
    explanation: "Биномын томьёо нь хоёр гишүүний нийлбэрийг бүхэл зэрэгт дэвшүүлэхэд гарах гишүүдийг биномиал коэффициентоор илэрхийлнэ.",
    example: "(a + b)² = a² + 2ab + b².",
  },
  divisibility: {
    title: "Хуваагдах шинж",
    summary: "Үлдэгдэлгүй хуваагдах эсэхийг таних",
    symbol: "∣",
    explanation: "a тоо b-д хуваагдана гэдэг нь a-г b-д хуваахад үлдэгдэлгүй гэсэн үг. Зарим тооны хуваагдах шинжийг цифрүүдээр нь таньж болно.",
    formula: "a = bq + r,  0 ≤ r < b",
    formulaNote: "b > 0 үед q нь ноогдвор, r нь үлдэгдэл. r = 0 бол a нь b-д үлдэгдэлгүй хуваагдана.",
    example: "Сүүлийн цифр нь тэгш бол бүхэл тоо 2-т хуваагдана. 138 нь тэгш тул 2-т хуваагдана.",
  },
  primes: {
    title: "Анхны тоо",
    summary: "Хоёрхон хуваагчтай тоог таних",
    symbol: "p",
    explanation: "Анхны тоо нь 1 болон өөрөөрөө л хуваагддаг, 1-ээс их бүхэл тоо юм. 1 өөрөө анхны тоо биш.",
    formula: "n > 1 анхны ⇔ хуваагч нь зөвхөн 1 ба n",
    formulaNote: "Анхны тоо бүр 1-ээс их бөгөөд яг хоёр эерэг хуваагчтай.",
    example: "7-ын эерэг хуваагч нь 1 ба 7 тул 7 анхны тоо. Харин 8 нь 2-т хуваагддаг.",
  },
  gcdLcm: {
    title: "ХИЕХ ба ХБЕХ",
    summary: "Ерөнхий хуваагч ба үржвэрийг олох",
    symbol: "ХИЕХ",
    explanation: "Хамгийн их ерөнхий хуваагч (ХИЕХ) нь хоёр тоог хоёуланг нь хуваах хамгийн их тоо. Хамгийн бага ерөнхий крат (ХБЕХ) нь хоёуланд нь хуваагдах хамгийн бага эерэг тоо юм.",
    formula: "ХИЕХ(a,b) × ХБЕХ(a,b) = |a × b|",
    formulaNote: "Энэ холбоо нь эерэг бүхэл a, b тоонд үйлчилнэ.",
    example: "12 ба 18-ын ХИЕХ = 6, харин ХБЕХ = 36.",
  },
  modularArithmetic: {
    title: "Үлдэгдлийн арифметик",
    summary: "Хуваасны дараах үлдэгдлээр тооцоолох",
    symbol: "mod",
    explanation: "Модуль арифметик нь тоог хуваахад гарах үлдэгдлийг авч үздэг. Энэ аргыг цагийн тоолол болон давтагдах мөчлөгт хэрэглэнэ.",
    formula: "a ≡ b (mod n)  ⟺  n нь (a − b)-г хуваана",
    formulaNote: "Өөрөөр хэлбэл a ба b-г n-д хуваахад ижил үлдэгдэл гарна.",
    example: "17 mod 5 = 2, учир нь 17-г 5-д хуваахад үлдэгдэл 2.",
  },
  vectors: {
    title: "Вектор",
    summary: "Чиглэл ба хэмжээгээр илэрхийлэх",
    symbol: "→",
    explanation: "Вектор нь хэмжээ болон чиглэлтэй хэмжигдэхүүн юм. Координатаар өгсөн векторын уртыг Пифагорын теоремоор олж болно.",
    formula: "v = (a, b)  ⟹  |v| = √(a² + b²)",
    formulaNote: "Хоёр хэмжээст векторын уртыг координатын эхлэлээс тухайн цэг хүртэлх зайгаар олно.",
    example: "(3, 4) векторын урт √(3² + 4²) = 5.",
  },
  matrices: {
    title: "Матриц",
    summary: "Тоонуудыг мөр, баганаар зохион байгуулах",
    symbol: "[ ]",
    explanation: "Матриц нь тоонуудыг мөр ба баганад байрлуулсан хүснэгтэн бүтэц юм. Ижил хэмжээтэй матрицуудыг харгалзах элементүүдийг нэмэн нэмж болно.",
    example: "[[1, 2], [3, 4]] + [[5, 6], [7, 8]] = [[6, 8], [10, 12]].",
  },
  linearSystems: {
    title: "Шугаман тэгшитгэлийн систем",
    summary: "Хэд хэдэн тэгшитгэлийг зэрэг хангах утга олох",
    symbol: "{x,y}",
    explanation: "Тэгшитгэлийн системийн шийд нь бүх тэгшитгэлийг зэрэг үнэн болгох хувьсагчдын утга юм. Орлуулах болон нэмэх-хасах аргаар шийдэж болно.",
    example: "x + y = 5, x − y = 1 тэгшитгэлүүдийг нэмбэл 2x = 6. Иймээс x = 3, y = 2.",
  },
  arithmeticSequence: {
    title: "Арифметик дараалал",
    summary: "Ижил зөрүүгээр өсөх эсвэл буурах",
    symbol: "aₙ",
    explanation: "Арифметик дарааллын дараалсан гишүүдийн зөрүү тогтмол байдаг. Энэ тогтмолыг ялгавар гэдэг.",
    formula: "aₙ = a₁ + (n − 1)d",
    formulaNote: "a₁ нь эхний гишүүн, d нь тогтмол ялгавар, n нь гишүүний дугаар.",
    example: "2, 5, 8, 11 дарааллын ялгавар 3. Дараагийн гишүүн нь 14.",
  },
  geometricSequence: {
    title: "Геометр дараалал",
    summary: "Ижил харьцаагаар үржигдэх",
    symbol: "r",
    explanation: "Геометр дарааллын дараалсан гишүүн бүрийг өмнөх гишүүнийг тогтмол тоогоор үржүүлж гаргана. Тэр тоог илтгэгч буюу харьцаа гэнэ.",
    formula: "aₙ = a₁ × rⁿ⁻¹",
    formulaNote: "a₁ нь эхний гишүүн, r нь дараалсан гишүүдийн тогтмол харьцаа.",
    example: "3, 6, 12, 24 дарааллын харьцаа 2. Дараагийн гишүүн нь 48.",
  },
  series: {
    title: "Дарааллын нийлбэр",
    summary: "Дарааллын гишүүдийг нэмэх",
    symbol: "Σ",
    explanation: "Цуваа гэдэг нь дарааллын гишүүдийн нийлбэр юм. Арифметик дарааллын эхний n гишүүний нийлбэрийг эхний ба сүүлийн гишүүний дунджийг гишүүний тоогоор үржүүлж олно.",
    formula: "Sₙ = n(a₁ + aₙ) / 2",
    formulaNote: "Арифметик дарааллын эхний n гишүүний нийлбэр.",
    example: "2 + 5 + 8 + 11 = 4 × (2 + 11) ÷ 2 = 26.",
  },
  sets: {
    title: "Олонлог",
    summary: "Элементүүдийг бүлэг болгон авч үзэх",
    symbol: "{ }",
    explanation: "Олонлог нь тодорхой нөхцөлийг хангах элементүүдийн цуглуулга юм. A ∪ B нь хоёр олонлогийн нэгдэл, A ∩ B нь огтлолцол.",
    example: "A = {1, 2, 3}, B = {3, 4} бол A ∩ B = {3}, A ∪ B = {1, 2, 3, 4}.",
  },
  logic: {
    title: "Математик логик",
    summary: "Өгүүлбэрийн үнэн худлыг дүгнэх",
    symbol: "∧",
    explanation: "Логик нь өгүүлбэр үнэн эсвэл худал эсэх, мөн өгүүлбэрүүдийг холбосны дараах үнэн утгыг судална. “Ба” (∧) нь хоёр өгүүлбэр хоёулаа үнэн үед үнэн.",
    example: "“4 тэгш тоо” ба “4 > 2” хоёр үнэн тул эдгээрийг ∧-ээр холбоход үнэн.",
  },
  limits: {
    title: "Хязгаар",
    summary: "Ойртож буй утгыг олох",
    symbol: "lim",
    explanation: "Функцийн хязгаар нь оролт тодорхой утгад ойртох үед функцийн утга ямар тоонд ойртож байгааг илэрхийлнэ. Функц тэр цэг дээр заавал тодорхойлогдсон байх албагүй.",
    formula: "limₓ→ₐ f(x) = L",
    formulaNote: "x нь a-д ойртох үед f(x) нь L-д ойртож байгааг уншина.",
    detail: "Хязгаар нь яг x = a дээрх утгыг бус, x нь a-д ойр байх үеийн функцийн хандлагыг хэлдэг. Тиймээс цэг дээр нүхтэй байсан ч хязгаар оршин байж болно.",
    example: "x ≠ 2 үед (x² − 4)/(x − 2) = x + 2. Тэгэхээр x нь 2-т ойртоход илэрхийлэл 4-т ойртоно.",
  },
  continuity: {
    title: "Тасралтгүй функц",
    summary: "Графикийн тасралтгүй байдлыг ойлгох",
    symbol: "↗",
    explanation: "Функц нэг цэг дээр тасралтгүй байхын тулд тухайн цэгт функцийн утга байх, хязгаар оршин байх, хязгаар нь функцийн утгатай тэнцүү байх шаардлагатай.",
    example: "f(x) = x² нь x = 2 дээр тасралтгүй. Учир нь хязгаар болон функцийн утга хоёулаа 4.",
  },
  derivativeRules: {
    title: "Уламжлалын дүрмүүд",
    summary: "Нийлбэр ба зэргийн уламжлал олох",
    symbol: "d/dx",
    explanation: "Нийлбэрийн уламжлал нь гишүүн бүрийн уламжлалын нийлбэртэй тэнцүү. Зэргийн дүрмээр xⁿ-ийн уламжлал nxⁿ⁻¹ болно.",
    formula: "d(xⁿ)/dx = n·xⁿ⁻¹",
    formulaNote: "Зэрэг n-ийг урд үржүүлэгч болгон буулгаад, зэргийг нэгээр бууруулна.",
    points: ["Тогтмол тооны уламжлал 0.", "Нийлбэрийн уламжлал нь гишүүн бүрийн уламжлалын нийлбэр.", "d(5x³)/dx = 15x²."],
    example: "f(x) = x³ + 2x бол f′(x) = 3x² + 2.",
  },
  integral: {
    title: "Интегралын эхлэл",
    summary: "Уламжлалын урвуу үйлдлийг ойлгох",
    symbol: "∫",
    explanation: "Тодорхойгүй интеграл нь уламжлал нь өгөгдсөн функц болох анхны функцийг олдог урвуу үйлдэл юм. Интегралд дурын тогтмол C нэмнэ.",
    formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C,  n ≠ −1",
    formulaNote: "Зэргийг нэгээр нэмээд, шинэ зэрэгт хуваана. C нь уламжлал авахад арилдаг тогтмол.",
    detail: "Интегралыг шалгах хамгийн энгийн арга нь гарсан хариуны уламжлалыг авах. Эхний интегралын доторх функц буцаж гарвал хариу зөв.",
    example: "∫ 2x dx = x² + C, учир нь x²-ийн уламжлал 2x.",
  },
  definiteIntegral: {
    title: "Тодорхой интеграл",
    summary: "Хязгаартай завсрын хуримтлагдсан хэмжээг олох",
    symbol: "∫ₐᵇ",
    explanation: "Тодорхой интеграл нь [a, b] завсарт функцийн хуримтлагдсан өөрчлөлтийг хэмжинэ. График нь тэнхлэгийн дээр байвал энэ нь муруйн доорх талбайтай тэнцэнэ.",
    formula: "∫ₐᵇ f(x) dx = F(b) − F(a),  F′(x) = f(x)",
    formulaNote: "Эхлээд f(x)-ийн анхны функц F(x)-ийг олж, дээд хязгаарт тооцсоноос доод хязгаарт тооцсоныг хасна.",
    example: "∫₀² x dx = [x²/2]₀² = 2.",
  },
  fundamentalTheorem: {
    title: "Калькулусын үндсэн теорем",
    summary: "Уламжлал ба интегралыг холбох",
    symbol: "FTC",
    explanation: "Калькулусын үндсэн теорем нь уламжлал ба тодорхой интеграл хоёр урвуу холбоотойг харуулна. Анхны функцийг олбол тодорхой интегралыг хязгаарын утгуудаар тооцож болно.",
    example: "∫₁³ 2x dx = [x²]₁³ = 9 − 1 = 8.",
  },
  tangent: {
    title: "Тангенс",
    summary: "Өнцөг ба талуудын харьцааг холбох",
    symbol: "tan",
    explanation: "Тэгш өнцөгт гурвалжинд өнцгийн тангенс нь эсрэг талын уртыг залгаа талын уртад хуваасантай тэнцүү.",
    example: "Эсрэг тал 3, залгаа тал 4 бол tan(θ) = 3/4.",
  },
  trigIdentities: {
    title: "Тригонометрийн үндсэн адилтгал",
    summary: "Синус ба косинусын холбоо",
    symbol: "sin²",
    explanation: "Нэг өнцгийн синус ба косинусын квадратын нийлбэр үргэлж 1 байдаг. Энэ адилтгалыг илэрхийлэл хялбарчлахад ашиглана.",
    example: "sin²(θ) + cos²(θ) = 1. Хэрэв sin(θ) = 3/5 бол cos²(θ) = 16/25.",
  },
  standardDeviation: {
    title: "Стандарт хазайлт",
    summary: "Утгууд дунджаас хэр зөрүүтэйг хэмжих",
    symbol: "σ",
    explanation: "Стандарт хазайлт нь өгөгдлийн утгууд дунджаасаа хэр тархсаныг хэмжинэ. Бага утга нь өгөгдөл дундаждаа ойр, их утга нь тархалт өргөн байгааг илтгэнэ.",
    example: "2, 4, 6 өгөгдлийн дундаж 4. Хазайлтууд −2, 0, 2 тул популяцийн стандарт хазайлт √(8/3) орчим 1.63.",
  },
  inequality: {
    title: "Тэнцэтгэл биш",
    summary: "Их, бага утгын нөхцөлийг бодох",
    symbol: "≤",
    explanation: "Тэнцэтгэл биш нь хоёр илэрхийлэл тэнцүү биш, харин их эсвэл бага байгааг харуулна. Сөрөг тоонд үржүүлэх эсвэл хуваахад тэмдгийн чиглэлийг эсрэг болгоно.",
    example: "2x + 1 < 7 бол 2x < 6, тэгэхээр x < 3.",
  },
  expressions: {
    title: "Алгебрын илэрхийлэл",
    summary: "Хувьсагч ба тоон гишүүдийг нэгтгэх",
    symbol: "2x",
    explanation: "Алгебрын илэрхийлэл нь тоо, хувьсагч, үйлдлээс бүрдэнэ. Ижил хувьсагчтай гишүүдийн коэффициентийг нэмж хялбарчилж болно.",
    example: "3x + 2x − 4 = 5x − 4.",
  },
  exponents: {
    title: "Зэрэг ба язгуур",
    summary: "Давтан үржүүлэх болон урвууг ойлгох",
    symbol: "xⁿ",
    explanation: "Зэрэг нь ижил үржигдэхүүнийг давтан үржүүлэхийг товчилно. Квадрат язгуур нь ямар тоог өөрөөр нь үржүүлэхэд өгөгдсөн тоо гарахыг асуудаг урвуу үйлдэл юм.",
    example: "3⁴ = 3 × 3 × 3 × 3 = 81, харин √81 = 9.",
  },
  factoring: {
    title: "Үржигдэхүүн болгон задлах",
    summary: "Илэрхийллийг үржвэр хэлбэрт бичих",
    symbol: "( )( )",
    explanation: "Үржигдэхүүн болгон задлах нь нийлбэр эсвэл ялгаврыг үржвэр хэлбэрээр бичих үйлдэл. Энэ нь илэрхийлэл хялбарчлах, тэгшитгэл бодоход хэрэгтэй.",
    example: "x² − 9 нь квадратуудын ялгавар тул (x − 3)(x + 3) гэж задарна.",
  },
  logarithms: {
    title: "Логарифм",
    summary: "Зэргийг хэд болохыг олох",
    symbol: "log",
    explanation: "Логарифм нь суурийг хэдэн зэрэгт дэвшүүлэхэд өгөгдсөн тоо гарахыг илэрхийлнэ. Энэ нь зэрэг дэвшүүлэхийн урвуу үйлдэл юм.",
    formula: "logₐ(b) = c  ⇔  aᶜ = b",
    formulaNote: "Энд a > 0, a ≠ 1, b > 0 байна.",
    example: "log₂(8) = 3, учир нь 2³ = 8.",
  },
  complexNumbers: {
    title: "Комплекс тоо",
    summary: "Бодит ба хуурмаг хэсэгтэй тоо",
    symbol: "i",
    explanation: "Комплекс тоо нь a + bi хэлбэртэй. Энд a нь бодит хэсэг, b нь хуурмаг хэсгийн коэффициент бөгөөд i² = −1.",
    formula: "z = a + bi,  i² = −1",
    formulaNote: "a нь бодит хэсэг, b нь хуурмаг хэсгийн коэффициент.",
    example: "(2 + 3i) + (1 − i) = 3 + 2i.",
  },
  triangles: {
    title: "Гурвалжин",
    summary: "Талууд ба өнцгүүдийн холбоо",
    symbol: "△",
    explanation: "Гурвалжны дотоод өнцгүүдийн нийлбэр 180°. Тэгш өнцөгт гурвалжинд гипотенузын квадрат нь нөгөө хоёр талын квадратын нийлбэртэй тэнцүү.",
    formula: "α + β + γ = 180°\na² + b² = c²",
    formulaNote: "Хоёр дахь нь зөвхөн тэгш өнцөгт гурвалжинд үйлчлэх Пифагорын теорем.",
    example: "Катетууд 3 ба 4 бол гипотенуз √(3² + 4²) = 5.",
  },
  circles: {
    title: "Тойрог ба дугуй",
    summary: "Радиус, тойргийн урт, талбай",
    symbol: "○",
    explanation: "Радиус нь төвөөс хүрээ хүртэлх зай. Тойргийн урт 2πr, харин дугуйн талбай πr² байна.",
    formula: "Тойргийн урт: C = 2πr\nДугуйн талбай: A = πr²",
    formulaNote: "r нь радиус. Тойргийн уртыг нэгжээр, талбайг квадрат нэгжээр илэрхийлнэ.",
    example: "Радиус 3 см бол тойргийн урт 6π см, талбай нь 9π см².",
  },
  volume: {
    title: "Эзлэхүүн",
    summary: "Гурван хэмжээст биетийн зайг олох",
    symbol: "V",
    explanation: "Эзлэхүүн нь биетийн дотор багтах орон зайн хэмжээг илэрхийлнэ. Тэгш өнцөгт хайрцгийн эзлэхүүнийг урт, өргөн, өндрийг үржүүлж олно.",
    formula: "V = урт × өргөн × өндөр",
    formulaNote: "Эзлэхүүнийг куб нэгжээр бичнэ. Жишээ нь см³, м³.",
    example: "Урт 4 см, өргөн 3 см, өндөр 2 см бол V = 4 × 3 × 2 = 24 см³.",
  },
  coordinateGeometry: {
    title: "Координатын хавтгай",
    summary: "Цэгийн байрлалыг координатаар тэмдэглэх",
    symbol: "(x,y)",
    explanation: "Координатын хавтгайд хэвтээ x тэнхлэг ба босоо y тэнхлэг огтлолцож эх цэг үүсгэнэ. Цэгийг (x, y) хосоор байрлуулна.",
    example: "(3, 2) цэгийг эх цэгээс баруун тийш 3, дээш 2 нэгж явж тэмдэглэнэ.",
  },
};

const categories = {
  basic: {
    title: "Энгийн үйлдэл",
    symbol: "+−",
    lessons: ["addition", "subtraction", "multiplication", "division", "integers", "integerAddition", "integerMultiplication", "fractions", "decimals", "percentages"],
  },
  algebra: {
    title: "Алгебр",
    symbol: "x²",
    lessons: ["variable", "equation", "inequality", "expressions", "exponents", "factoring", "logarithms", "complexNumbers"],
  },
  geometry: {
    title: "Геометр",
    symbol: "△",
    lessons: ["perimeter", "area", "triangles", "circles", "volume", "coordinateGeometry"],
  },
  calculus: {
    title: "Калькулус",
    symbol: "∫",
    lessons: ["function", "limits", "continuity", "derivative", "derivativeRules", "integral", "definiteIntegral", "fundamentalTheorem"],
  },
  trigonometry: {
    title: "Тригонометр",
    symbol: "sin",
    lessons: ["angles", "sine", "tangent", "trigIdentities"],
  },
  statistics: {
    title: "Магадлал ба статистик",
    symbol: "%",
    lessons: ["average", "median", "spread", "standardDeviation", "dataCharts", "probability"],
  },
  combinatorics: {
    title: "Комбинаторик",
    symbol: "n!",
    lessons: ["countingRule", "permutations", "combinations", "binomialTheorem"],
  },
  numberTheory: {
    title: "Тооны онол",
    symbol: "ℕ",
    lessons: ["divisibility", "primes", "gcdLcm", "modularArithmetic"],
  },
  linearAlgebra: {
    title: "Шугаман алгебр",
    symbol: "[ ]",
    lessons: ["vectors", "matrices", "linearSystems"],
  },
  sequences: {
    title: "Дараалал ба цуваа",
    symbol: "Σ",
    lessons: ["arithmeticSequence", "geometricSequence", "series"],
  },
  setsLogic: {
    title: "Олонлог ба логик",
    symbol: "{ }",
    lessons: ["sets", "logic"],
  },
};

const root = document.documentElement;
const courseNav = document.getElementById("course-nav");
const introView = document.getElementById("intro-view");
const lessonView = document.getElementById("lesson-view");
const themeButton = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeButton.textContent = dark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", dark ? "Цайвар горим асаах" : "Харанхуй горим асаах");
  themeMeta.content = dark ? "#704985" : "#b175d1";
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

function showHome() {
  lessonView.hidden = true;
  introView.hidden = false;
  courseNav.querySelectorAll(".lesson-link").forEach((link) => {
    link.classList.remove("active");
    link.removeAttribute("aria-current");
  });
  history.replaceState(null, "", "#home");
}

function showLesson(lessonKey, categoryKey, activeButton) {
  const lesson = lessons[lessonKey];
  const category = categories[categoryKey];

  document.getElementById("lesson-symbol").textContent = lesson.symbol;
  document.getElementById("lesson-category").textContent = category.title;
  document.getElementById("lesson-title").textContent = lesson.title;
  document.getElementById("lesson-summary").textContent = lesson.summary;
  document.getElementById("lesson-explanation").textContent = lesson.explanation;
  document.getElementById("lesson-example-text").textContent = lesson.example;

  const formulaCard = document.getElementById("lesson-formula-card");
  formulaCard.hidden = !lesson.formula;
  document.getElementById("lesson-formula").textContent = lesson.formula || "";
  const formulaNote = document.getElementById("lesson-formula-note");
  formulaNote.textContent = lesson.formulaNote || "";
  formulaNote.hidden = !lesson.formulaNote;

  const detailCard = document.getElementById("lesson-detail-card");
  detailCard.hidden = !lesson.detail && !lesson.points?.length;
  const detailText = document.getElementById("lesson-detail-text");
  detailText.textContent = lesson.detail || "";
  detailText.hidden = !lesson.detail;
  const points = document.getElementById("lesson-points");
  points.replaceChildren();
  (lesson.points || []).forEach((point) => {
    const item = document.createElement("li");
    item.textContent = point;
    points.append(item);
  });

  introView.hidden = true;
  lessonView.hidden = false;
  courseNav.querySelectorAll(".lesson-link").forEach((link) => {
    link.classList.remove("active");
    link.removeAttribute("aria-current");
  });
  activeButton.closest(".course-group").open = true;
  activeButton.classList.add("active");
  activeButton.setAttribute("aria-current", "page");
  history.replaceState(null, "", `#${lessonKey}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCourseNavigation() {
  Object.entries(categories).forEach(([categoryKey, category]) => {
    const group = document.createElement("details");
    group.className = "course-group";
    group.name = "course-categories";

    const heading = document.createElement("summary");
    const symbol = document.createElement("span");
    symbol.className = "course-group-icon";
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = category.symbol;

    const name = document.createElement("span");
    name.className = "course-group-name";
    name.textContent = category.title;

    const count = document.createElement("span");
    count.className = "course-group-count";
    count.textContent = category.lessons.length;

    const caret = document.createElement("span");
    caret.className = "course-caret";
    caret.setAttribute("aria-hidden", "true");
    caret.textContent = "›";
    heading.append(symbol, name, count, caret);

    const lessonList = document.createElement("div");
    lessonList.className = "lesson-list";
    category.lessons.forEach((lessonKey) => {
      const lesson = lessons[lessonKey];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "lesson-link";
      button.dataset.lesson = lessonKey;
      button.dataset.category = categoryKey;

      const lessonSymbol = document.createElement("span");
      lessonSymbol.className = "lesson-link-symbol";
      lessonSymbol.setAttribute("aria-hidden", "true");
      lessonSymbol.textContent = lesson.symbol;

      const title = document.createElement("span");
      title.textContent = lesson.title;
      button.append(lessonSymbol, title);
      button.addEventListener("click", () => {
        showLesson(lessonKey, categoryKey, button);
      });
      lessonList.append(button);
    });

    group.append(heading, lessonList);
    courseNav.append(group);
  });
}

renderCourseNavigation();
const initialLessonKey = location.hash.slice(1);
if (Object.hasOwn(lessons, initialLessonKey)) {
  const initialLessonLink = [...courseNav.querySelectorAll(".lesson-link")]
    .find((link) => link.dataset.lesson === initialLessonKey);
  if (initialLessonLink) {
    initialLessonLink.closest(".course-group").open = true;
    initialLessonLink.click();
  }
}
document.getElementById("lesson-back").addEventListener("click", showHome);
document.getElementById("home-link").addEventListener("click", (event) => {
  event.preventDefault();
  showHome();
});
