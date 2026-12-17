const lessons = window.lessonCatalog;

const categories = window.lessonCategories;

const lessonIllustrations = {
  addition: "counters",
  subtraction: "subtract",
  multiplication: "groups",
  division: "sharing",
  integers: "numberLine",
  integerAddition: "numberLine",
  integerMultiplication: "signGrid",
  fractions: { kind: "fractionBar", filled: 3, total: 4, label: "3/4" },
  decimals: { kind: "fractionBar", filled: 7, total: 10, label: "0.7 = 7/10" },
  percentages: { kind: "fractionBar", filled: 5, total: 10, label: "50% = 1/2" },
  variable: "balance",
  equation: "balance",
  perimeter: "rectangle",
  area: "rectangle",
  function: "graphLine",
  derivative: "tangentLine",
  angles: "angle",
  sine: "rightTriangle",
  average: "bars",
  probability: "dieProbability",
  median: "boxPlot",
  spread: "boxPlot",
  dataCharts: "bars",
  countingRule: "tree",
  permutations: "arrangements",
  combinations: "selection",
  binomialTheorem: "pascal",
  divisibility: "digitRule",
  primes: "primeTest",
  gcdLcm: "multiples",
  modularArithmetic: "clock",
  vectors: "vector",
  matrices: "matrix",
  linearSystems: "graphLines",
  arithmeticSequence: "sequenceArithmetic",
  geometricSequence: "sequenceGeometric",
  series: "sequenceArithmetic",
  sets: "venn",
  logic: "truthTable",
  limits: "limitGraph",
  continuity: "continuousGraph",
  derivativeRules: "tangentLine",
  integral: "graphParabola",
  definiteIntegral: "parabolaArea",
  fundamentalTheorem: "areaToSlope",
  tangent: "rightTriangle",
  trigIdentities: "unitCircle",
  standardDeviation: "deviation",
  inequality: "numberLine",
  expressions: "algebraTiles",
  exponents: "powers",
  factoring: "factorRoots",
  logarithms: "powers",
  complexNumbers: "complexPlane",
  triangles: "rightTriangle",
  circles: "circle",
  volume: "cube",
  coordinateGeometry: "coordinatePoint",
  orderOfOperations: "steps",
  ratio: "ratioObjects",
  proportion: "proportionBar",
  unitConversion: "conversion",
  speedDistanceTime: "speedTriangle",
  rounding: "rounding",
  linearFunction: "graphLine",
  quadraticEquation: "factorRoots",
  polynomials: "algebraTiles",
  scientificNotation: "powers",
  directInverseProportion: "rateGraphs",
  absoluteValue: "numberLine",
  similarity: "similarShapes",
  transformations: "transformation",
  surfaceArea: "cubeNet",
  scaleDrawing: "scale",
  radians: "radianAngle",
  sineRuleCosineRule: "triangle",
  quartilesIQR: "boxPlot",
  histogram: "histogram",
  relativeFrequency: { kind: "fractionBar", filled: 11, total: 20, label: "11/20 = 55%" },
  primeFactorization: "primeFactors",
  simpleInterest: "linearGrowth",
  compoundInterest: "growthGraph",
  discountsAndTax: { kind: "fractionBar", filled: 1, total: 10, label: "10% хөнгөлөлт" },
  geometricSeries: "seriesSum",
};

const svgNamespace = "http://www.w3.org/2000/svg";

function svgElement(name, attributes = {}, content) {
  const element = document.createElementNS(svgNamespace, name);
  Object.entries(attributes).forEach(([attribute, value]) => {
    element.setAttribute(attribute, value);
  });
  if (content !== undefined) element.textContent = content;
  return element;
}

function renderLessonIllustration(lessonKey) {
  const figure = document.getElementById("lesson-illustration");
  const lesson = lessons[lessonKey];
  const illustration = lessonIllustrations[lessonKey];
  const kind = typeof illustration === "string" ? illustration : illustration.kind;
  const svg = svgElement("svg", {
    viewBox: "0 0 420 270",
    role: "img",
    "aria-labelledby": "lesson-visual-title lesson-visual-description",
  });
  svg.append(
    svgElement("title", { id: "lesson-visual-title" }, `${lesson.title} — жишээний зураг`),
    svgElement("desc", { id: "lesson-visual-description" }, lesson.example),
  );
  const add = (name, attributes, content) => svg.append(svgElement(name, attributes, content));
  const text = (x, y, value, className = "diagram-label", anchor = "middle") => {
    add("text", { x, y, class: className, "text-anchor": anchor }, value);
  };
  const line = (x1, y1, x2, y2, className = "diagram-line") => {
    add("line", { x1, y1, x2, y2, class: className });
  };
  const rect = (x, y, width, height, className = "diagram-shape", rx = 0) => {
    add("rect", { x, y, width, height, class: className, rx });
  };
  const circle = (cx, cy, radius, className = "diagram-dot") => {
    add("circle", { cx, cy, r: radius, class: className });
  };
  const path = (d, className = "diagram-line") => add("path", { d, class: className });
  const axes = () => {
    line(48, 220, 390, 220, "diagram-axis");
    line(70, 238, 70, 35, "diagram-axis");
    text(397, 225, "x", "diagram-axis-label");
    text(67, 29, "y", "diagram-axis-label");
  };
  const dotRow = (count, startX, y, gap, mutedFrom = count + 1) => {
    for (let index = 0; index < count; index += 1) {
      circle(startX + index * gap, y, 11, index >= mutedFrom ? "diagram-dot-muted" : "diagram-dot");
    }
  };

  switch (kind) {
    case "counters":
      text(125, 70, "3", "diagram-title");
      text(295, 70, "2", "diagram-title");
      [0, 1, 2].forEach((index) => circle(95 + index * 30, 125, 11));
      text(210, 132, "+", "diagram-title");
      [0, 1].forEach((index) => circle(270 + index * 30, 125, 11, "diagram-dot-alt"));
      line(65, 165, 355, 165, "diagram-grid");
      text(210, 205, "3 + 2 = 5", "diagram-result");
      break;
    case "subtract":
      text(210, 70, "8 − 3", "diagram-title");
      dotRow(8, 92, 130, 34, 5);
      [0, 1, 2].forEach((index) => {
        const x = 92 + (index + 5) * 34;
        line(x - 8, 118, x + 8, 142, "diagram-cross");
        line(x + 8, 118, x - 8, 142, "diagram-cross");
      });
      text(210, 200, "5 үлдэнэ", "diagram-result");
      break;
    case "groups":
      text(210, 54, "3 бүлэг · бүлэг бүрт 2", "diagram-title");
      [0, 1, 2].forEach((group) => {
        const x = 55 + group * 105;
        rect(x, 78, 82, 92, "diagram-outline", 12);
        circle(x + 28, 112, 11);
        circle(x + 55, 112, 11);
      });
      text(210, 210, "3 × 2 = 6", "diagram-result");
      break;
    case "sharing":
      text(210, 52, "12 ширхэгийг 3-т тэнцүү хуваах", "diagram-title");
      [0, 1, 2].forEach((group) => {
        const x = 46 + group * 112;
        rect(x, 76, 96, 95, "diagram-outline", 12);
        [0, 1, 2, 3].forEach((item) => circle(x + 25 + (item % 2) * 44, 104 + Math.floor(item / 2) * 40, 9));
      });
      text(210, 211, "12 ÷ 3 = 4", "diagram-result");
      break;
    case "numberLine":
      line(48, 145, 375, 145, "diagram-axis");
      for (let value = -4; value <= 4; value += 1) {
        const x = 58 + (value + 4) * 38;
        line(x, 137, x, 153, "diagram-tick");
        text(x, 178, String(value));
      }
      if (lessonKey === "integers") {
        [-4, -1, 0, 3].forEach((value) => circle(58 + (value + 4) * 38, 145, 6, "diagram-dot-alt"));
        text(210, 90, "… −1, 0, 1 … бүхэл тоо", "diagram-result");
      } else if (lessonKey === "integerAddition") {
        const start = 58 + (-3 + 4) * 38;
        const end = 58 + (4 + 4) * 38;
        circle(start, 145, 7, "diagram-dot-alt");
        circle(end, 145, 7, "diagram-dot");
        line(start, 118, end, 118, "diagram-vector");
        text(start, 105, "−3", "diagram-label");
        text(end, 105, "4", "diagram-label");
        text(210, 214, "−3 + 7 = 4", "diagram-result");
      } else if (lessonKey === "absoluteValue") {
        line(60, 145, 360, 145, "diagram-axis");
        [-5, 0, 5].forEach((value, index) => {
          const x = 70 + index * 140;
          line(x, 137, x, 153, "diagram-tick");
          circle(x, 145, 7, "diagram-dot-alt");
          text(x, 178, String(value));
        });
        line(70, 105, 350, 105, "diagram-vector");
        text(210, 82, "|−5| = 5 нэгж", "diagram-result");
      } else if (lessonKey === "inequality") {
        const boundary = 58 + (3 + 4) * 38;
        line(58, 110, boundary, 110, "diagram-vector");
        circle(boundary, 110, 8, "diagram-hole");
        text(boundary, 92, "3", "diagram-result");
        text(210, 214, "x < 3", "diagram-result");
      } else {
        circle(172, 145, 7, "diagram-dot-alt");
        text(172, 104, "−1", "diagram-result");
      }
      break;
    case "rounding":
      line(60, 145, 360, 145, "diagram-axis");
      [60, 160, 260, 360].forEach((x) => line(x, 137, x, 153, "diagram-tick"));
      text(60, 180, "3.6");
      text(160, 180, "3.7");
      text(260, 180, "3.8");
      text(360, 180, "3.9");
      circle(210, 145, 8, "diagram-dot-alt");
      text(210, 105, "3.746 ≈ 3.7", "diagram-result");
      break;
    case "signGrid":
      [["×", "+", "−"], ["+", "+", "−"], ["−", "−", "+" ]].forEach((row, rowIndex) => {
        row.forEach((value, colIndex) => {
          rect(100 + colIndex * 72, 54 + rowIndex * 55, 65, 48, rowIndex === 0 || colIndex === 0 ? "diagram-outline" : "diagram-cell", 7);
          text(132 + colIndex * 72, 86 + rowIndex * 55, value, "diagram-result");
        });
      });
      text(210, 245, "Ижил тэмдэг → эерэг", "diagram-label");
      break;
    case "fractionBar": {
      const total = illustration.total || 10;
      const filled = illustration.filled || 5;
      const cellWidth = 300 / total;
      for (let index = 0; index < total; index += 1) {
        rect(60 + index * cellWidth, 100, cellWidth - 2, 58, index < filled ? "diagram-fill" : "diagram-cell");
      }
      text(210, 76, illustration.label || lesson.symbol, "diagram-title");
      text(210, 205, `${filled} / ${total} хэсэг будсан`, "diagram-result");
      break;
    }
    case "balance":
      line(210, 88, 210, 178, "diagram-axis");
      line(94, 115, 326, 115, "diagram-axis");
      circle(210, 115, 8, "diagram-dot-alt");
      line(110, 115, 110, 157, "diagram-line");
      line(310, 115, 310, 157, "diagram-line");
      rect(65, 157, 90, 42, "diagram-fill", 8);
      rect(265, 157, 90, 42, "diagram-fill", 8);
      text(110, 184, "x + 5");
      text(310, 184, "9");
      text(210, 235, "Хоёр тал тэнцүү", "diagram-result");
      break;
    case "rectangle":
      rect(96, 72, 228, 118, "diagram-fill");
      text(210, 58, "5 см", "diagram-result");
      text(337, 137, "3 см", "diagram-result");
      text(210, 222, lessonKey === "area" ? "A = 5 × 3 = 15 см²" : "P = 2 × (5 + 3) = 16 см", "diagram-label");
      break;
    case "graphLine":
      axes();
      path(lessonKey === "function" ? "M 78 185 L 350 82" : "M 78 205 L 350 62", "diagram-curve");
      circle(78, lessonKey === "function" ? 185 : 205, 5, "diagram-dot-alt");
      circle(350, lessonKey === "function" ? 82 : 62, 5, "diagram-dot-alt");
      text(275, 82, lessonKey === "function" ? "f(x) = x + 2" : "y = 2x + 1", "diagram-result");
      break;
    case "tangentLine":
      axes();
      path("M 94 72 Q 210 245 340 75", "diagram-curve");
      line(118, 188, 302, 92, "diagram-tangent");
      circle(210, 140, 6, "diagram-dot-alt");
      text(290, 75, "шүргэгч", "diagram-label");
      break;
    case "angle":
      line(100, 200, 320, 200, "diagram-axis");
      line(100, 200, 255, 75, "diagram-curve");
      path("M 150 200 A 50 50 0 0 0 139 168", "diagram-tangent");
      text(158, 177, "θ", "diagram-result");
      text(207, 235, "Өнцөг", "diagram-label");
      break;
    case "radianAngle":
      circle(205, 165, 70, "diagram-outline");
      line(205, 165, 275, 165, "diagram-axis");
      line(205, 165, 240, 104, "diagram-vector");
      path("M 250 165 A 45 45 0 0 0 228 126", "diagram-tangent");
      text(224, 152, "1 rad", "diagram-result");
      text(205, 255, "Нумын урт = радиус", "diagram-label");
      break;
    case "rightTriangle":
      path("M 95 205 L 95 75 L 315 205 Z", "diagram-outline");
      path("M 95 186 L 113 186 L 113 205", "diagram-grid");
      text(78, 143, "3", "diagram-result");
      text(205, 226, "4", "diagram-result");
      text(215, 125, "5", "diagram-result");
      text(115, 85, "θ", "diagram-label");
      break;
    case "triangle":
      path("M 85 210 L 195 55 L 335 210 Z", "diagram-outline");
      text(133, 142, "a", "diagram-result");
      text(270, 142, "b", "diagram-result");
      text(210, 232, "c", "diagram-result");
      text(193, 84, "C", "diagram-label");
      break;
    case "circle":
      circle(210, 140, 88, "diagram-outline");
      circle(210, 140, 5, "diagram-dot-alt");
      line(210, 140, 298, 140, "diagram-tangent");
      text(255, 129, "r", "diagram-result");
      text(210, 250, "C = 2πr     A = πr²", "diagram-label");
      break;
    case "bars":
    case "histogram":
      line(65, 207, 365, 207, "diagram-axis");
      [2, 4, 6, 3, 5].forEach((value, index) => {
        const height = value * 22;
        rect(82 + index * 53, 207 - height, 38, height, kind === "histogram" ? "diagram-fill" : "diagram-bar");
        text(101 + index * 53, 230, String(index + 1));
      });
      text(210, 50, kind === "histogram" ? "Интервал дахь давтамж" : "Өгөгдлийг харьцуулах", "diagram-title");
      break;
    case "tree":
    case "arrangements":
    case "selection":
      text(210, 42, kind === "tree" ? "Сонголтын мод" : kind === "arrangements" ? "Дараалал чухал" : "Дараалал хамаарахгүй", "diagram-title");
      circle(210, 75, 12, "diagram-dot-alt");
      [105, 210, 315].forEach((x, index) => {
        line(210, 87, x, 130, "diagram-line");
        circle(x, 142, 11);
        line(x, 153, x - 32, 192, "diagram-line");
        line(x, 153, x + 32, 192, "diagram-line");
        circle(x - 32, 200, 8, "diagram-dot-alt");
        circle(x + 32, 200, 8, "diagram-dot-alt");
        text(x, 238, ["A", "B", "C"][index], "diagram-label");
      });
      break;
    case "boxPlot":
      line(55, 155, 365, 155, "diagram-axis");
      [80, 135, 205, 285, 340].forEach((x) => line(x, 145, x, 165, "diagram-tick"));
      line(80, 155, 340, 155, "diagram-line");
      rect(135, 124, 150, 62, "diagram-fill");
      line(205, 124, 205, 186, "diagram-tangent");
      ["min", "Q₁", "Me", "Q₃", "max"].forEach((label, index) => text([80, 135, 205, 285, 340][index], 205, label));
      text(210, 70, "Өгөгдлийн тархалт", "diagram-title");
      break;
    case "venn":
      circle(170, 135, 68, "diagram-circle");
      circle(250, 135, 68, "diagram-circle");
      text(142, 140, "A", "diagram-result");
      text(210, 140, "A∩B", "diagram-result");
      text(278, 140, "B", "diagram-result");
      text(210, 235, "Давхцал = огтлолцол", "diagram-label");
      break;
    case "truthTable":
      [["p", "q", "p ∧ q"], ["Ү", "Ү", "Ү"], ["Ү", "Х", "Х"], ["Х", "Ү", "Х"], ["Х", "Х", "Х"]].forEach((row, rowIndex) => {
        row.forEach((value, colIndex) => {
          rect(70 + colIndex * 95, 46 + rowIndex * 38, 90, 34, rowIndex === 0 ? "diagram-fill" : "diagram-cell");
          text(115 + colIndex * 95, 69 + rowIndex * 38, value);
        });
      });
      break;
    case "vector":
    case "complexPlane":
    case "coordinatePoint":
      axes();
      line(70, 220, 310, 80, "diagram-vector");
      circle(310, 80, 7, "diagram-dot-alt");
      text(330, 75, kind === "complexPlane" ? "a + bi" : "(3, 4)", "diagram-result");
      text(190, 160, kind === "complexPlane" ? "Im" : "v", "diagram-label");
      break;
    case "graphLines":
      axes();
      path("M 82 206 L 350 68", "diagram-curve");
      path("M 82 70 L 350 205", "diagram-tangent");
      circle(216, 137, 7, "diagram-dot-alt");
      text(231, 122, "(3, 2)", "diagram-result");
      break;
    case "sequenceArithmetic":
    case "sequenceGeometric":
      line(55, 215, 365, 215, "diagram-axis");
      line(55, 215, 55, 50, "diagram-axis");
      [48, 78, 108, 138].forEach((height, index) => {
        const x = 90 + index * 72;
        circle(x, 215 - height, 9, "diagram-dot-alt");
        text(x, 238, String(index + 1));
      });
      path(kind === "sequenceArithmetic" ? "M 90 167 L 162 137 L 234 107 L 306 77" : "M 90 167 L 162 137 L 234 107 L 306 77", "diagram-curve");
      text(210, 48, kind === "sequenceArithmetic" ? "Гишүүн бүрт +d" : "Гишүүн бүрт ×r", "diagram-result");
      break;
    case "matrix":
      [["1", "2"], ["3", "4"]].forEach((row, rowIndex) => {
        row.forEach((value, colIndex) => {
          rect(125 + colIndex * 88, 68 + rowIndex * 70, 78, 60, "diagram-cell", 5);
          text(164 + colIndex * 88, 106 + rowIndex * 70, value, "diagram-result");
        });
      });
      text(210, 235, "Мөр × багана", "diagram-label");
      break;
    case "steps":
      ["Хаалт", "Зэрэг", "× ÷", "+ −"].forEach((label, index) => {
        const x = 35 + index * 95;
        rect(x, 95, 80, 62, index === 0 ? "diagram-fill" : "diagram-cell", 10);
        text(x + 40, 132, label, "diagram-result");
        if (index < 3) path(`M ${x + 82} 126 L ${x + 92} 126`, "diagram-tangent");
      });
      text(210, 205, "18 − 2 × (3 + 1) = 10", "diagram-title");
      break;
    case "ratioObjects":
      text(210, 62, "Улаан : цэнхэр = 2 : 3", "diagram-title");
      [0, 1].forEach((index) => circle(120 + index * 42, 130, 15, "diagram-dot-alt"));
      [0, 1, 2].forEach((index) => circle(245 + index * 42, 130, 15));
      text(210, 205, "Хоёр хэмжээг хэсгээр харьцуулна", "diagram-label");
      break;
    case "proportionBar":
      [0, 1, 2].forEach((row) => {
        text(55, 82 + row * 52, `${row + 1} дэвтэр`, "diagram-label", "start");
        rect(130, 59 + row * 52, (row + 1) * 65, 32, "diagram-fill");
        text(345, 82 + row * 52, `${(row + 1) * 2},000₮`, "diagram-label", "start");
      });
      break;
    case "conversion":
      rect(47, 92, 130, 76, "diagram-cell", 10);
      rect(243, 92, 130, 76, "diagram-fill", 10);
      text(112, 140, "1 km", "diagram-result");
      text(308, 140, "1,000 m", "diagram-result");
      path("M 180 130 L 238 130", "diagram-vector");
      text(210, 211, "Ижил зай, өөр нэгж", "diagram-label");
      break;
    case "speedTriangle":
      path("M 210 60 L 95 205 L 325 205 Z", "diagram-outline");
      line(110, 154, 310, 154, "diagram-grid");
      text(210, 118, "Зам = хурд × хугацаа", "diagram-result");
      text(152, 190, "Хурд", "diagram-label");
      text(265, 190, "Хугацаа", "diagram-label");
      text(210, 232, "d = v × t", "diagram-title");
      break;
    case "rateGraphs":
      axes();
      path("M 78 205 L 355 60", "diagram-curve");
      path("M 78 65 Q 150 85 200 130 T 355 205", "diagram-tangent");
      text(285, 68, "шууд", "diagram-result");
      text(295, 190, "урвуу", "diagram-label");
      break;
    case "factorRoots":
      axes();
      path("M 82 70 Q 210 405 340 70", "diagram-curve");
      circle(169, 220, 6, "diagram-dot-alt");
      circle(253, 220, 6, "diagram-dot-alt");
      text(169, 245, lessonKey === "factoring" ? "−3" : "2", "diagram-label");
      text(253, 245, "3", "diagram-label");
      text(210, 45, lessonKey === "factoring" ? "(x − 3)(x + 3)" : "(x − 2)(x − 3)", "diagram-result");
      break;
    case "algebraTiles":
      rect(60, 75, 118, 72, "diagram-fill", 8);
      rect(182, 75, 118, 72, "diagram-fill", 8);
      rect(304, 75, 55, 72, "diagram-cell", 8);
      text(119, 120, "2x²");
      text(241, 120, "x²");
      text(331, 120, "+x");
      text(210, 205, "Ижил зэрэгтэй гишүүдийг нэгтгэнэ", "diagram-result");
      break;
    case "powers":
      if (lessonKey === "exponents") {
        text(210, 70, "3⁴ = 3 × 3 × 3 × 3 = 81", "diagram-title");
        [0, 1, 2, 3].forEach((index) => {
          rect(54 + index * 78, 105, 62, 50, "diagram-fill", 8);
          text(85 + index * 78, 137, "3", "diagram-result");
        });
        text(210, 205, "√81 = 9", "diagram-result");
        break;
      }
      if (lessonKey === "logarithms") {
        text(210, 76, "2³ = 8", "diagram-title");
        [2, 2, 2].forEach((value, index) => {
          rect(92 + index * 82, 105, 62, 50, "diagram-fill", 8);
          text(123 + index * 82, 137, String(value), "diagram-result");
        });
        text(210, 205, "log₂(8) = 3", "diagram-result");
        break;
      }
      ["10⁻²", "10⁰", "10²", "10⁴"].forEach((label, index) => {
        const x = 62 + index * 96;
        rect(x, 103, 78, 54, index === 2 ? "diagram-fill" : "diagram-cell", 8);
        text(x + 39, 137, label, "diagram-result");
      });
      text(210, 205, "Зэрэг нь орны шилжилтийг товчилно", "diagram-label");
      break;
    case "similarShapes":
      path("M 65 205 L 115 125 L 165 205 Z", "diagram-outline");
      path("M 210 205 L 300 65 L 390 205 Z", "diagram-curve");
      text(112, 230, "жижиг", "diagram-label");
      text(300, 230, "томруулсан", "diagram-label");
      break;
    case "transformation":
      rect(75, 110, 70, 70, "diagram-cell");
      rect(270, 110, 70, 70, "diagram-fill");
      path("M 155 145 L 255 145", "diagram-vector");
      text(110, 95, "эх дүрс", "diagram-label");
      text(305, 95, "шилжүүлсэн", "diagram-label");
      break;
    case "cube":
      path("M 140 70 L 240 70 L 290 110 L 290 205 L 190 205 L 140 165 Z", "diagram-outline");
      line(140, 70, 140, 165, "diagram-line");
      line(190, 110, 290, 110, "diagram-line");
      line(190, 110, 190, 205, "diagram-line");
      line(140, 165, 190, 110, "diagram-line");
      text(210, 240, "V = урт × өргөн × өндөр", "diagram-result");
      break;
    case "cubeNet":
      [[1, 0], [1, 1], [1, 2], [1, 3], [0, 1], [2, 1]].forEach(([column, row]) => {
        rect(146 + column * 43, 28 + row * 43, 41, 41, "diagram-fill");
      });
      text(210, 240, "Кубын 6 талын талбайг нэмнэ", "diagram-label");
      break;
    case "scale":
      line(70, 170, 350, 170, "diagram-axis");
      [70, 140, 210, 280, 350].forEach((x) => line(x, 160, x, 180, "diagram-tick"));
      text(210, 104, "Зураг: 4 см     Бодит: 4 м", "diagram-title");
      text(210, 220, "Масштаб 1 : 100", "diagram-result");
      break;
    case "multiples":
      text(210, 48, "12 ба 18-ын үржвэрүүд", "diagram-title");
      text(55, 106, "12-ын:", "diagram-label", "start");
      text(55, 176, "18-ын:", "diagram-label", "start");
      [12, 24, 36, 48, 60].forEach((value) => {
        const x = 105 + value * 2.5;
        if (value === 36) circle(x, 101, 17, "diagram-hole");
        text(x, 106, String(value), "diagram-result");
      });
      [18, 36, 54, 72, 90].forEach((value) => {
        const x = 105 + value * 2.5;
        if (value === 36) circle(x, 171, 17, "diagram-hole");
        text(x, 176, String(value), "diagram-result");
      });
      text(210, 230, "Давхцсан хамгийн бага утга: 36", "diagram-label");
      break;
    case "primeFactors":
      ["60", "2", "30", "2", "15", "3", "5"].forEach((label, index) => {
        const x = index < 3 ? 90 + index * 105 : 125 + (index - 3) * 85;
        const y = index < 3 ? 90 : 165;
        circle(x, y, 23, index % 2 ? "diagram-dot-alt" : "diagram-dot");
        text(x, y + 5, label, "diagram-label");
      });
      text(210, 232, "60 = 2² × 3 × 5", "diagram-result");
      break;
    case "primeTest":
      line(55, 145, 365, 145, "diagram-axis");
      [1, 2, 3, 4, 5, 6, 7].forEach((value, index) => {
        const x = 65 + index * 48;
        line(x, 137, x, 153, "diagram-tick");
        circle(x, 145, value === 7 ? 8 : 6, [2, 3, 5, 7].includes(value) ? "diagram-dot-alt" : "diagram-dot-muted");
        text(x, 180, String(value));
      });
      text(210, 88, "Анхны тоо: яг хоёр хуваагчтай", "diagram-result");
      break;
    case "clock":
      circle(210, 135, 82, "diagram-outline");
      [0, 1, 2, 3, 4].forEach((index) => {
        const angle = (-Math.PI / 2) + index * (Math.PI * 2 / 5);
        text(210 + Math.cos(angle) * 63, 140 + Math.sin(angle) * 63, String(index), "diagram-result");
      });
      line(210, 135, 258, 105, "diagram-tangent");
      text(210, 247, "Мөчлөгт үлдэгдэл", "diagram-label");
      break;
    case "pascal":
      [["1"], ["1", "1"], ["1", "2", "1"], ["1", "3", "3", "1"]].forEach((row, rowIndex) => {
        row.forEach((value, index) => text(210 + (index - (row.length - 1) / 2) * 50, 66 + rowIndex * 42, value, "diagram-result"));
      });
      text(210, 245, "(a + b)² = a² + 2ab + b²", "diagram-label");
      break;
    case "digitRule":
      rect(80, 78, 260, 100, "diagram-fill", 12);
      text(210, 120, "1 3 8", "diagram-title");
      text(210, 153, "Сүүлийн цифр 8 → 2-т хуваагдана", "diagram-label");
      break;
    case "unitCircle":
      circle(210, 135, 82, "diagram-outline");
      line(110, 135, 310, 135, "diagram-axis");
      line(210, 35, 210, 235, "diagram-axis");
      line(210, 135, 268, 77, "diagram-vector");
      circle(268, 77, 6, "diagram-dot-alt");
      text(275, 66, "(cos θ, sin θ)", "diagram-result", "start");
      text(210, 255, "sin²θ + cos²θ = 1", "diagram-label");
      break;
    case "limitGraph":
      axes();
      path("M 82 190 L 205 105", "diagram-curve");
      path("M 215 105 L 355 47", "diagram-curve");
      circle(210, 105, 8, "diagram-hole");
      text(210, 248, "x → 2 үед f(x) → 4", "diagram-result");
      break;
    case "continuousGraph":
      axes();
      path("M 80 205 C 140 180 155 120 210 120 S 290 190 355 55", "diagram-curve");
      circle(210, 120, 6, "diagram-dot-alt");
      text(210, 250, "Муруй тасралтгүй үргэлжилнэ", "diagram-result");
      break;
    case "graphParabola":
      axes();
      path("M 78 72 Q 210 250 350 72", "diagram-curve");
      text(210, 54, "f(x) = x²", "diagram-result");
      break;
    case "parabolaArea":
      add("path", { d: "M 72 220 Q 210 220 348 52 L 348 220 Z", class: "diagram-area" });
      line(72, 52, 348, 52, "diagram-grid");
      line(348, 52, 348, 220, "diagram-grid");
      line(52, 220, 380, 220, "diagram-axis");
      line(72, 236, 72, 34, "diagram-axis");
      path("M 72 220 Q 210 220 348 52", "diagram-curve");
      [72, 210, 348].forEach((x, index) => {
        line(x, 215, x, 225, "diagram-tick");
        text(x, 254, String(index));
      });
      text(49, 57, "4");
      text(385, 225, "x", "diagram-axis-label");
      text(65, 31, "y", "diagram-axis-label");
      text(260, 112, "y = x²", "diagram-result");
      break;
    case "areaToSlope":
      axes();
      add("path", { d: "M 90 220 L 90 180 Q 170 115 245 75 L 245 220 Z", class: "diagram-area" });
      path("M 90 180 Q 170 115 245 75", "diagram-curve");
      text(155, 235, "∫ f(x) dx = талбай", "diagram-result");
      text(270, 80, "f′(x)", "diagram-label");
      break;
    case "growthGraph":
      axes();
      path("M 80 200 C 170 190 220 165 265 120 S 325 55 360 45", "diagram-curve");
      [0, 1, 2, 3].forEach((index) => circle(90 + index * 85, 200 - index * index * 15, 6, "diagram-dot-alt"));
      text(212, 52, "Нийлмэл хүү", "diagram-result");
      break;
    case "linearGrowth":
      axes();
      path("M 80 195 L 350 75", "diagram-curve");
      [0, 1, 2, 3].forEach((index) => circle(90 + index * 85, 190 - index * 35, 6, "diagram-dot-alt"));
      text(210, 52, "Энгийн хүү тогтмол нэмэгдэнэ", "diagram-result");
      break;
    case "deviation":
      line(65, 150, 355, 150, "diagram-axis");
      [2, 4, 6].forEach((value) => {
        const x = 90 + value * 32;
        circle(x, 150, 8, value === 4 ? "diagram-dot-alt" : "diagram-dot");
        text(x, 185, String(value));
      });
      line(218, 112, 218, 174, "diagram-tangent");
      text(210, 75, "Дундаж = 4; утгуудын зөрүүг харна", "diagram-result");
      break;
    case "dieProbability":
      text(210, 52, "Зургаан талт шооны боломжит үр дүн", "diagram-title");
      [0, 1, 2, 3, 4, 5].forEach((index) => {
        const x = 70 + index * 56;
        rect(x, 85, 44, 44, index === 2 ? "diagram-fill" : "diagram-cell", 8);
        text(x + 22, 115, String(index + 1), "diagram-result");
      });
      text(210, 190, "3 буух 1 боломж / нийт 6 = 1/6", "diagram-result");
      break;
    case "seriesSum":
      [2, 4, 8, 16].forEach((value, index) => {
        const x = 60 + index * 78;
        rect(x, 105, 62, 52, "diagram-fill", 8);
        text(x + 31, 139, String(value), "diagram-result");
        if (index < 3) text(x + 70, 137, "+", "diagram-label");
      });
      text(210, 215, "2 + 4 + 8 + 16 = 30", "diagram-title");
      break;
    default:
      throw new Error(`Unknown lesson illustration: ${kind}`);
  }

  const caption = document.createElement("figcaption");
  window.mathRender.text(caption, `Жишээгээр: ${lesson.example}`);
  figure.replaceChildren(svg, caption);
  figure.hidden = false;
}

function renderWorkedExample(lessonKey) {
  const examples = [window.lessonExamples[lessonKey]];
  const container = document.getElementById("lesson-worked-examples");
  container.replaceChildren();

  examples.forEach((example, index) => {
    const number = index + 2;
    const section = document.createElement("section");
    section.className = "lesson-worked-example";
    section.setAttribute("aria-labelledby", `lesson-worked-example-title-${number}`);

    const heading = document.createElement("div");
    heading.className = "lesson-worked-example-heading";
    const title = document.createElement("h3");
    title.id = `lesson-worked-example-title-${number}`;
    title.textContent = `Жишээ ${number}: хамт бодъё`;
    const label = document.createElement("span");
    label.textContent = "Алхам алхмаар";
    heading.append(title, label);

    const problem = document.createElement("p");
    problem.className = "lesson-worked-problem";
    window.mathRender.text(problem, example.problem);
    const steps = document.createElement("ol");
    example.steps.forEach((step) => {
      const item = document.createElement("li");
      window.mathRender.text(item, step);
      steps.append(item);
    });

    const answer = document.createElement("p");
    answer.className = "lesson-worked-answer";
    window.mathRender.text(answer, example.answer);
    section.append(heading, problem, steps, answer);
    container.append(section);
  });

  container.hidden = false;
}

function renderPracticeProblems(lessonKey) {
  const examples = [window.lessonAdditionalExamples[lessonKey]];
  const check = window.lessonStudyGuides[lessonKey]?.check;
  if (check) {
    examples.unshift({
      problem: check.question,
      steps: [check.explanation],
      answer: check.answer,
    });
  }

  const container = document.getElementById("lesson-practice-problems");
  container.replaceChildren();

  examples.forEach((example, index) => {
    const card = document.createElement("article");
    card.className = "lesson-practice-problem";

    const title = document.createElement("h3");
    title.textContent = `Бодлого ${index + 1}`;

    const problem = document.createElement("p");
    problem.className = "lesson-practice-question";
    window.mathRender.text(problem, example.problem);

    const solution = document.createElement("details");
    solution.className = "lesson-practice-solution";
    const summary = document.createElement("summary");
    summary.textContent = "Бодолт, хариуг харах";

    const steps = document.createElement("ol");
    example.steps.forEach((step) => {
      const item = document.createElement("li");
      window.mathRender.text(item, step);
      steps.append(item);
    });

    const answer = document.createElement("p");
    answer.className = "lesson-practice-answer";
    window.mathRender.text(answer, example.answer);

    solution.append(summary, steps, answer);
    card.append(title, problem, solution);
    container.append(card);
  });

  document.getElementById("lesson-practice").hidden = examples.length === 0;
}

const lessonGameState = {
  interval: null,
  lessonKey: null,
  round: null,
  remaining: 60,
  score: 0,
  selected: [],
  streak: 0,
  active: false,
};

function lessonGameRandomInt(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function lessonGameShuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = lessonGameRandomInt(0, index);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function lessonGameInput(prompt, answer) {
  return { mode: "input", prompt, answer };
}

function lessonGameChoice(prompt, answer, distractors) {
  const choices = [...new Set([String(answer), ...distractors.map(String)])];
  return { mode: "choice", prompt, answer: String(answer), choices: lessonGameShuffle(choices) };
}

function lessonGameSlider(prompt, answer, slider, visual = null) {
  return { mode: "slider", prompt, answer, slider, visual };
}

function lessonGameSort(prompt, orderedValues) {
  const orderedCards = orderedValues.map((label, index) => ({ id: String(index), label: String(label) }));
  return {
    mode: "sort",
    prompt,
    answer: orderedCards.map((card) => card.id),
    cards: lessonGameShuffle(orderedCards),
  };
}

function createTopicGameRound(lessonKey) {
  const n = lessonGameRandomInt;
  switch (lessonKey) {
    case "addition": {
      const a = n(12, 49);
      const b = n(11, 48);
      return lessonGameInput(`${a} + ${b} = ?`, a + b);
    }
    case "subtraction": {
      const a = n(20, 80);
      const b = n(5, a);
      return lessonGameInput(`${a} − ${b} = ?`, a - b);
    }
    case "multiplication": {
      const a = n(3, 12);
      const b = n(3, 12);
      return lessonGameInput(`${a} × ${b} = ?`, a * b);
    }
    case "division": {
      const divisor = n(2, 12);
      const quotient = n(2, 12);
      return lessonGameInput(`${divisor * quotient} ÷ ${divisor} = ?`, quotient);
    }
    case "integers": {
      const negative = -n(1, 15);
      const positive = n(1, 15);
      return lessonGameChoice(`Аль тоо их вэ: ${negative} эсвэл ${positive}?`, positive, [negative, 0]);
    }
    case "integerAddition": {
      const a = n(-15, 15);
      const b = n(-15, 15);
      return lessonGameInput(`${a} + (${b}) = ?`, a + b);
    }
    case "integerMultiplication": {
      const a = n(2, 12);
      return lessonGameChoice(`(${a}) × (−${n(2, 9)}) ямар тэмдэгтэй вэ?`, "Сөрөг", ["Эерэг", "Тэг"]);
    }
    case "fractions": {
      const denominator = n(3, 8);
      const numerator = n(1, denominator - 1);
      return lessonGameSlider(
        "Тэнцүү хуваасан дүрсэнд будсан хэсгийн тоог ол.",
        numerator,
        { min: 0, max: denominator, step: 1, unit: " хэсэг", label: "Хэдэн хэсэг будсан байна?" },
        { type: "fraction", filled: numerator, total: denominator },
      );
    }
    case "decimals": {
      const a = n(11, 49) / 10;
      const b = n(11, 49) / 10;
      return lessonGameInput(`${a.toFixed(1)} + ${b.toFixed(1)} = ?`, Number((a + b).toFixed(1)));
    }
    case "percentages": {
      const percent = [10, 20, 25, 50][n(0, 3)];
      return lessonGameSlider(
        "Зурагт будсан хэсэг нийт талбайн хэдэн хувь вэ?",
        percent,
        { min: 0, max: 100, step: 5, unit: "%", label: "Хувийг тааруулаад шалга." },
        { type: "percent", percent },
      );
    }
    case "orderOfOperations": {
      return lessonGameSort("Үйлдлүүдийг хамгийн түрүүн хийхээс эхлэн эрэмбэл.", [
        "Хаалт",
        "Зэрэг",
        "Үржүүлэх ба хуваах",
        "Нэмэх ба хасах",
      ]);
    }
    case "ratio": {
      const a = n(2, 5);
      const b = n(2, 6);
      const scale = n(2, 5);
      return lessonGameInput(`${a}:${b} харьцааг ${a * scale}:? болгон томруулбал ? хэд вэ?`, b * scale);
    }
    case "proportion": {
      const a = n(2, 6);
      const b = n(2, 7);
      const scale = n(2, 5);
      return lessonGameInput(`${a}/${b} = ?/${b * scale}. Дутуу тоог ол.`, a * scale);
    }
    case "unitConversion": {
      const meters = n(1, 9);
      return lessonGameChoice(`${meters} м хэдэн сантиметртэй тэнцүү вэ?`, `${meters * 100} см`, [
        `${meters * 10} см`,
        `${meters * 1000} см`,
        `${meters + 100} см`,
      ]);
    }
    case "speedDistanceTime": {
      const speed = n(30, 90);
      const hours = n(2, 5);
      return lessonGameInput(`${speed} км/ц хурдтай ${hours} цаг явбал хэдэн км туулах вэ?`, speed * hours);
    }
    case "rounding": {
      const value = n(15, 94);
      const rounded = Math.round(value / 10) * 10;
      return lessonGameChoice(`${value}-ыг аравтаар тоймло.`, rounded, [rounded - 10, rounded + 10]);
    }
    case "variable": {
      const x = n(2, 15);
      const addend = n(2, 12);
      return lessonGameInput(`x + ${addend} = ${x + addend}. x-ийг ол.`, x);
    }
    case "equation": {
      const x = n(2, 10);
      const a = n(2, 6);
      const b = n(1, 15);
      return lessonGameInput(`${a}x + ${b} = ${a * x + b}. x хэд вэ?`, x);
    }
    case "inequality": {
      const boundary = n(2, 12);
      const offset = n(1, 8);
      return lessonGameChoice(`x + ${offset} > ${boundary + offset} тэнцэтгэл бишийн шийд аль вэ?`, `x > ${boundary}`, [
        `x < ${boundary}`,
        `x ≥ ${boundary}`,
      ]);
    }
    case "expressions": {
      const x = n(2, 8);
      const a = n(2, 5);
      const b = n(1, 9);
      return lessonGameInput(`x = ${x} үед ${a}x + ${b} илэрхийллийн утгыг ол.`, a * x + b);
    }
    case "exponents": {
      const base = n(2, 5);
      const exponent = n(2, 4);
      return lessonGameInput(`${base}^${exponent} = ?`, base ** exponent);
    }
    case "factoring": {
      const a = n(1, 5);
      const b = n(2, 6);
      const correct = `(x + ${a})(x + ${b})`;
      return lessonGameChoice(`x² + ${a + b}x + ${a * b}-ийг үржигдэхүүн болгон задал.`, correct, [
        `(x − ${a})(x − ${b})`,
        `(x + ${a + b})(x + ${a * b})`,
        `(x + ${a})(x − ${b})`,
      ]);
    }
    case "logarithms": {
      const exponent = n(2, 5);
      return lessonGameInput(`log₂(${2 ** exponent}) = ?`, exponent);
    }
    case "complexNumbers": {
      const a = n(1, 8);
      const b = n(1, 8);
      const c = n(1, 8);
      const d = n(1, 8);
      const real = a + c;
      const imaginary = b + d;
      const answer = `${real} + ${imaginary}i`;
      return lessonGameChoice(`(${a} + ${b}i) + (${c} + ${d}i) = ?`, answer, [
        `${real + 1} + ${imaginary}i`,
        `${real - 1} + ${imaginary}i`,
        `${real} + ${imaginary + 1}i`,
      ]);
    }
    case "linearFunction": {
      const slope = n(2, 6);
      const intercept = n(1, 9);
      const x = n(2, 8);
      return lessonGameInput(`y = ${slope}x + ${intercept} үед x = ${x} бол y хэд вэ?`, slope * x + intercept);
    }
    case "quadraticEquation": {
      const rootA = n(1, 5);
      const rootB = n(6, 10);
      const sum = rootA + rootB;
      const product = rootA * rootB;
      const answer = `x = ${rootA} эсвэл x = ${rootB}`;
      return lessonGameChoice(`x² − ${sum}x + ${product} = 0 тэгшитгэлийн язгууруудыг ол.`, answer, [
        `x = −${rootA} эсвэл x = −${rootB}`,
        `x = ${rootA + 1} эсвэл x = ${rootB + 1}`,
        `x = ${product} эсвэл x = ${sum}`,
      ]);
    }
    case "polynomials": {
      const x = n(2, 5);
      return lessonGameInput(`P(x) = x² + 2x + 1 үед P(${x}) хэд вэ?`, (x + 1) ** 2);
    }
    case "scientificNotation": {
      const coefficient = n(2, 9);
      const exponent = n(2, 6);
      const answer = `${coefficient} × 10^${exponent}`;
      return lessonGameChoice(`${coefficient * 10 ** exponent}-ийг стандарт хэлбэрт бич.`, answer, [
        `${coefficient} × 10^${exponent - 1}`,
        `${coefficient + 1} × 10^${exponent}`,
        `${coefficient} × 10^${exponent + 1}`,
      ]);
    }
    case "directInverseProportion": {
      const constant = n(4, 12) * 6;
      const x = [2, 3, 6][n(0, 2)];
      return lessonGameInput(`Урвуу хамааралд xy = ${constant}. x = ${x} бол y хэд вэ?`, constant / x);
    }
    case "absoluteValue": {
      const value = n(2, 20);
      return lessonGameChoice(`|−${value}| утгыг ол.`, value, [-value, value + 1]);
    }
    case "perimeter": {
      const length = n(4, 15);
      const width = n(3, 12);
      return lessonGameInput(`${length} см × ${width} см тэгш өнцөгтийн периметр хэд вэ?`, 2 * (length + width));
    }
    case "area": {
      const length = n(4, 15);
      const width = n(3, 12);
      return lessonGameInput(`${length} см × ${width} см тэгш өнцөгтийн талбай хэд вэ?`, length * width);
    }
    case "triangles": {
      const a = n(25, 85);
      const b = n(25, 85);
      return lessonGameInput(`Гурвалжны хоёр өнцөг ${a}° ба ${b}°. Гурав дахь өнцгийг ол.`, 180 - a - b);
    }
    case "circles": {
      const radius = n(2, 9);
      const answer = `${2 * radius}π`;
      return lessonGameChoice(`Радиус ${radius} см тойргийн урт C хэд вэ?`, `${answer} см`, [
        `${radius}π см`,
        `${3 * radius}π см`,
        `${2 * radius + 1}π см`,
      ]);
    }
    case "volume": {
      const a = n(2, 8);
      const b = n(2, 8);
      const c = n(2, 8);
      return lessonGameInput(`${a} × ${b} × ${c} хэмжээтэй хайрцгийн эзлэхүүнийг ол.`, a * b * c);
    }
    case "coordinateGeometry": {
      const x = n(-4, 4);
      const y = n(-4, 4);
      const dx = n(1, 4);
      const dy = n(1, 4);
      const midpoint = `(${x + dx}, ${y + dy})`;
      return lessonGameChoice(`A(${x}, ${y}), B(${x + 2 * dx}, ${y + 2 * dy}) цэгийн дундаж цэгийг ол.`, midpoint, [
        `(${x + 2 * dx}, ${y + 2 * dy})`,
        `(${x + 2 * dx}, ${y})`,
        `(${x}, ${y})`,
      ]);
    }
    case "similarity": {
      const side = n(3, 8);
      const scale = n(2, 4);
      return lessonGameInput(`${side} см талыг ${scale} дахин томруулбал шинэ талын урт хэд вэ?`, side * scale);
    }
    case "transformations": {
      const x = n(-5, 5);
      const y = n(-5, 5);
      const dx = n(-4, 4);
      const dy = dx === 0 ? (n(1, 4) * (Math.random() < 0.5 ? -1 : 1)) : n(-4, 4);
      const answer = `(${x + dx}, ${y + dy})`;
      return lessonGameChoice(`(${x}, ${y}) цэгийг (${dx}, ${dy}) вектороор шилжүүл.`, answer, [
        `(${x - dx}, ${y - dy})`,
        `(${x + dx + 1}, ${y + dy})`,
        `(${x}, ${y})`,
      ]);
    }
    case "surfaceArea": {
      const a = n(2, 7);
      const b = n(2, 7);
      const c = n(2, 7);
      return lessonGameInput(`${a} × ${b} × ${c} хэмжээтэй хайрцгийн гадаргуугийн талбайг ол.`, 2 * (a * b + a * c + b * c));
    }
    case "scaleDrawing": {
      const drawingLength = n(2, 10) / 2;
      return lessonGameInput(`1:200 масштабтай зурагт ${drawingLength} см зай бодит байдалд хэдэн метр вэ?`, drawingLength * 2);
    }
    case "function": {
      const x = n(2, 8);
      const constant = n(1, 9);
      return lessonGameInput(`f(x) = x² + ${constant} үед f(${x}) хэд вэ?`, x ** 2 + constant);
    }
    case "limits": {
      const x = n(2, 8);
      return lessonGameInput(`x → ${x} үед 3x + 2 илэрхийллийн хязгаарыг ол.`, 3 * x + 2);
    }
    case "continuity":
      return lessonGameChoice("f функц x = a цэг дээр тасралтгүй байхын зөв нөхцөл аль вэ?", "limₓ→ₐ f(x) = f(a)", [
        "f(a) = 0",
        "limₓ→ₐ f(x) = 0",
        "f(x) бүх x-д эерэг",
      ]);
    case "derivative": {
      const power = n(2, 4);
      const x = n(2, 5);
      return lessonGameInput(`f(x) = x^${power} бол f'(${x}) хэд вэ?`, power * x ** (power - 1));
    }
    case "derivativeRules": {
      const constant = n(2, 8);
      return lessonGameChoice(`d/dx (x² + ${constant}x) = ?`, `2x + ${constant}`, [
        `x² + ${constant}`,
        `2x`,
        `x + ${constant}`,
      ]);
    }
    case "integral":
      return lessonGameChoice("∫ 2x dx-ийн зөв хариуг сонго.", "x² + C", ["2x² + C", "x + C", "2 + C"]);
    case "definiteIntegral": {
      const upper = n(2, 6);
      return lessonGameInput(`∫₀^${upper} 2x dx = ?`, upper ** 2);
    }
    case "fundamentalTheorem": {
      const upper = n(2, 6);
      return lessonGameInput(`f'(x) = 2x бол f(${upper}) − f(0)-ыг ол.`, upper ** 2);
    }
    case "angles": {
      const angle = [30, 45, 60, 75, 120, 135][n(0, 5)];
      return lessonGameSlider(
        `${angle}°-ын нэмэлт өнцгийг өнцгийн хуваарь дээр тааруул.`,
        180 - angle,
        { min: 0, max: 180, step: 1, unit: "°", label: "Өнцгөө тааруулаад шалга." },
      );
    }
    case "sine":
      return lessonGameChoice("3–4–5 тэгш өнцөгт гурвалжинд 3-ын эсрэг өнцгийн синус хэд вэ?", "3/5", ["4/5", "3/4", "5/3"]);
    case "tangent":
      return lessonGameChoice("Катетууд нь 3 ба 4 бол 3-ын эсрэг өнцгийн тангенс хэд вэ?", "3/4", ["4/3", "3/5", "4/5"]);
    case "trigIdentities":
      return lessonGameChoice("Үндсэн тригонометрийн адилтгалыг сонго.", "sin²x + cos²x = 1", [
        "sin x + cos x = 1",
        "tan x = sin x × cos x",
        "sin²x − cos²x = 1",
      ]);
    case "radians": {
      const conversions = [
        [30, "π/6"],
        [45, "π/4"],
        [60, "π/3"],
        [90, "π/2"],
        [180, "π"],
      ];
      const [degrees, answer] = conversions[n(0, conversions.length - 1)];
      const distractors = lessonGameShuffle(["π/6", "π/4", "π/3", "π/2", "π"].filter((choice) => choice !== answer)).slice(0, 3);
      return lessonGameChoice(`${degrees}°-ыг радианаар илэрхийл.`, answer, distractors);
    }
    case "sineRuleCosineRule": {
      const side = n(2, 8);
      return lessonGameInput(`A = 30°, B = 90°, a = ${side}. Синусын теоремоор b-г ол.`, side * 2);
    }
    case "average": {
      const a = n(2, 12);
      const difference = n(2, 6);
      const values = [a, a + difference, a + 2 * difference];
      return lessonGameInput(`${values.join(", ")} тоонуудын арифметик дунджийг ол.`, a + difference);
    }
    case "median": {
      const values = new Set();
      while (values.size < 5) values.add(n(1, 30));
      const ordered = [...values].sort((a, b) => a - b);
      const scrambled = lessonGameShuffle(ordered);
      return lessonGameSort(`${scrambled.join(", ")}-ыг багаас их рүү эрэмбэл.`, ordered);
    }
    case "spread": {
      const minimum = n(2, 12);
      const maximum = minimum + n(5, 18);
      return lessonGameInput(`${minimum} ба ${maximum} утгатай өгөгдлийн далайцыг ол.`, maximum - minimum);
    }
    case "standardDeviation":
      return lessonGameChoice("2, 2, 4, 4 өгөгдлийн олонлогийн стандарт хазайлт хэд вэ?", "1", ["0", "2", "4"]);
    case "dataCharts":
      return lessonGameChoice("Хүснэгтэд алим 5, лийр 3, жүрж 7 гэж тэмдэглэв. Хамгийн олон нь аль вэ?", "Жүрж", ["Алим", "Лийр"]);
    case "probability":
      return lessonGameChoice("Шударга шоог орхиход 4-өөс их тоо буух магадлал хэд вэ?", "1/3", ["1/2", "1/6", "2/3"]);
    case "quartilesIQR":
      return lessonGameSort("Өгөгдлийг багаас их рүү эрэмбэлж квартиль олоход бэлд.", [2, 4, 6, 8, 10, 12, 14, 16]);
    case "histogram":
      return lessonGameChoice("Өгөгдөл: 12, 14, 16, 19, 21. 10–19 завсарт хэдэн утга байна вэ?", "4", ["2", "3", "5"]);
    case "relativeFrequency":
      return lessonGameInput("20 сурагчийн 6 нь дугуйланд явдаг. Харьцангуй давтамжийг хувиар ол.", 30);
    case "countingRule":
      return lessonGameInput("3 цамц, 4 өмднөөс нэг нэгийг сонговол хэдэн хувцаслалт боломжтой вэ?", 12);
    case "permutations":
      return lessonGameInput("4 өөр номыг нэг эгнээнд хэдэн янзаар өрөх вэ?", 24);
    case "combinations":
      return lessonGameInput("5 сурагчаас 2-ыг сонгох хэдэн боломж байна вэ?", 10);
    case "binomialTheorem":
      return lessonGameChoice("(x + 1)⁴ задлал дахь x²-ын коэффициентийг ол.", "6", ["4", "8", "12"]);
    case "divisibility":
      return lessonGameChoice("3-т хуваагдах тоог сонго.", "123", ["124", "125", "127"]);
    case "primes":
      return lessonGameChoice("Анхны тоог сонго.", "29", ["21", "27", "33"]);
    case "gcdLcm": {
      const a = n(2, 6) * 12;
      const b = n(2, 6) * 18;
      let left = a;
      let right = b;
      while (right !== 0) [left, right] = [right, left % right];
      return lessonGameInput(`ХИЕХ(${a}, ${b})-ийг ол.`, left);
    }
    case "modularArithmetic": {
      const modulus = n(4, 9);
      const value = n(20, 60);
      return lessonGameInput(`${value}-ыг ${modulus}-д хуваахад гарах үлдэгдлийг ол.`, value % modulus);
    }
    case "primeFactorization":
      return lessonGameSort("84-ийн анхны үржигдэхүүнүүдийг багаас их рүү байрлуул.", [2, 2, 3, 7]);
    case "vectors":
      return lessonGameChoice("(2, 3) + (4, −1) векторын нийлбэрийг ол.", "(6, 2)", ["(6, 4)", "(2, 2)", "(−2, 4)"]);
    case "matrices": {
      const a = n(1, 6);
      const b = n(1, 6);
      const c = n(1, 6);
      const d = n(1, 6);
      return lessonGameInput(`[${a} ${b}; ${c} ${d}] матрицын детерминантыг ол.`, a * d - b * c);
    }
    case "linearSystems": {
      const x = n(2, 8);
      const y = n(1, 7);
      return lessonGameChoice(`x + y = ${x + y}, x − y = ${x - y} системийн шийдийг ол.`, `x = ${x}, y = ${y}`, [
        `x = ${x + 1}, y = ${y}`,
        `x = ${x}, y = ${y + 1}`,
        `x = ${x - 1}, y = ${y - 1}`,
      ]);
    }
    case "arithmeticSequence": {
      const first = n(1, 12);
      const difference = n(2, 7);
      return lessonGameInput(`${first}, ${first + difference}, ${first + 2 * difference}, … дарааллын дараагийн гишүүнийг ол.`, first + 3 * difference);
    }
    case "geometricSequence": {
      const first = n(1, 4);
      const ratio = n(2, 4);
      return lessonGameInput(`${first}, ${first * ratio}, ${first * ratio ** 2}, … дарааллын дараагийн гишүүнийг ол.`, first * ratio ** 3);
    }
    case "series": {
      const first = n(1, 8);
      const difference = n(2, 5);
      const count = n(4, 8);
      return lessonGameInput(`${first} + ${first + difference} + … (${count} гишүүнтэй) цувааны нийлбэрийг ол.`, count * (2 * first + (count - 1) * difference) / 2);
    }
    case "geometricSeries":
      return lessonGameInput("2 + 4 + 8 + 16 геометр цувааны нийлбэрийг ол.", 30);
    case "sets":
      return lessonGameChoice("A = {1, 2, 3}, B = {3, 4, 5}. A ∪ B олонлог хэдэн элементтэй вэ?", "5", ["3", "6", "2"]);
    case "logic":
      return lessonGameChoice("p үнэн, q худал үед p ∧ q ямар утгатай вэ?", "Худал", ["Үнэн"]);
    case "simpleInterest": {
      const principal = n(2, 10) * 1000;
      const rate = n(3, 8);
      const years = n(2, 5);
      return lessonGameInput(`${principal}₮-ийг жилийн ${rate}%-ийн энгийн хүүтэй ${years} жил хадгалбал хүү хэд вэ?`, principal * rate * years / 100);
    }
    case "compoundInterest": {
      const principal = n(2, 8) * 1000;
      const years = n(2, 3);
      return lessonGameInput(`${principal}₮-ийг жилийн 10%-ийн нийлмэл хүүтэй ${years} жил хадгалбал эцсийн дүн хэд вэ?`, principal * 1.1 ** years);
    }
    case "discountsAndTax": {
      const price = n(2, 10) * 1000;
      return lessonGameInput(`${price}₮-ийн барааг 20% хямдруулаад, шинэ үнэд 10% татвар нэмэв. Эцсийн үнийг ол.`, price * 0.8 * 1.1);
    }
    default:
      throw new Error(`No topic game configured for lesson "${lessonKey}".`);
  }
}

function updateLessonGameStats() {
  document.getElementById("lesson-game-score").textContent = String(lessonGameState.score);
  document.getElementById("lesson-game-streak").textContent = String(lessonGameState.streak);
  document.getElementById("lesson-game-time").textContent = String(lessonGameState.remaining);
}

function resetLessonGame() {
  window.clearInterval(lessonGameState.interval);
  lessonGameState.interval = null;
  lessonGameState.lessonKey = null;
  lessonGameState.round = null;
  lessonGameState.remaining = 60;
  lessonGameState.score = 0;
  lessonGameState.selected = [];
  lessonGameState.streak = 0;
  lessonGameState.active = false;
  updateLessonGameStats();
  document.getElementById("lesson-game-question").hidden = true;
  const choices = document.getElementById("lesson-game-choices");
  choices.replaceChildren();
  choices.hidden = true;
  const progress = document.getElementById("lesson-game-progress");
  progress.textContent = "";
  progress.hidden = true;
  document.getElementById("lesson-game-slider-wrap").hidden = true;
  document.getElementById("lesson-game-visual").hidden = true;
  document.getElementById("lesson-game-form").hidden = true;
  document.getElementById("lesson-game-answer").value = "";
  document.getElementById("lesson-game-status").textContent = "Тоглоомоо эхлүүлээд бодож эхлээрэй.";
  const startButton = document.getElementById("lesson-game-start");
  startButton.hidden = false;
  startButton.textContent = "Тоглоом эхлүүлэх";
}

function renderLessonGameRound() {
  const round = lessonGameState.round;
  const question = document.getElementById("lesson-game-question");
  question.textContent = round.prompt;
  question.hidden = false;
  document.getElementById("lesson-game-description").textContent = {
    input: "Бодлогыг бодоод хариугаа оруул.",
    choice: "Сэдэвт тохирох зөв хариултыг сонго.",
    sort: "Картуудыг зөв дарааллаар нэг нэгээр нь сонго.",
    slider: "Утгыг тааруулаад батал.",
  }[round.mode];

  const form = document.getElementById("lesson-game-form");
  const choices = document.getElementById("lesson-game-choices");
  const progress = document.getElementById("lesson-game-progress");
  const sliderWrap = document.getElementById("lesson-game-slider-wrap");
  const visual = document.getElementById("lesson-game-visual");
  const answerInput = document.getElementById("lesson-game-answer");
  progress.textContent = "";
  form.hidden = round.mode !== "input";
  choices.replaceChildren();
  choices.hidden = !["choice", "sort"].includes(round.mode);
  progress.hidden = round.mode !== "sort";
  sliderWrap.hidden = round.mode !== "slider";
  visual.replaceChildren();
  visual.hidden = !round.visual;
  if (round.visual) {
    visual.setAttribute("role", "img");
    visual.setAttribute("aria-label", round.visual.type === "fraction"
      ? "Тэнцүү хэсгүүдэд хуваасан дүрслэл."
      : "Будсан хэсэгтэй хувь хэмжээг харуулсан дүрслэл.");
  } else {
    visual.removeAttribute("role");
    visual.removeAttribute("aria-label");
  }
  lessonGameState.selected = [];

  if (round.mode === "input") {
    answerInput.value = "";
    answerInput.focus();
    return;
  }

  if (round.mode === "slider") {
    const slider = document.getElementById("lesson-game-slider");
    const sliderLabel = document.getElementById("lesson-game-slider-label");
    slider.min = String(round.slider.min);
    slider.max = String(round.slider.max);
    slider.step = String(round.slider.step);
    slider.value = String(round.slider.min);
    slider.focus();
    sliderLabel.textContent = round.slider.label;
    updateLessonGameSliderValue();
    if (round.visual?.type === "fraction") {
      const bar = document.createElement("div");
      bar.className = "lesson-game-fraction-bar";
      for (let index = 0; index < round.visual.total; index += 1) {
        const segment = document.createElement("span");
        if (index < round.visual.filled) segment.classList.add("is-filled");
        bar.append(segment);
      }
      visual.append(bar);
    } else if (round.visual?.type === "percent") {
      const grid = document.createElement("div");
      grid.className = "lesson-game-percent-grid";
      for (let index = 0; index < 20; index += 1) {
        const cell = document.createElement("span");
        if (index < round.visual.percent / 5) cell.classList.add("is-filled");
        grid.append(cell);
      }
      visual.append(grid);
    }
    return;
  }

  const options = round.mode === "choice"
    ? round.choices.map((choice) => ({ id: choice, label: choice }))
    : round.cards.filter((card) => !lessonGameState.selected.includes(card.id));
  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lesson-game-choice";
    button.textContent = option.label;
    if (round.mode === "choice") button.dataset.gameChoice = option.id;
    else button.dataset.gameCard = option.id;
    choices.append(button);
  });
  choices.querySelector("button")?.focus();
}

function updateLessonGameSliderValue() {
  const slider = document.getElementById("lesson-game-slider");
  const unit = lessonGameState.round?.slider.unit || "";
  document.getElementById("lesson-game-slider-value").textContent = `${slider.value}${unit}`;
}

function submitLessonGameSlider() {
  const round = lessonGameState.round;
  if (!lessonGameState.active || round?.mode !== "slider") return;

  const value = Number(document.getElementById("lesson-game-slider").value);
  if (value === round.answer) {
    awardLessonGamePoint();
  } else {
    lessonGameState.streak = 0;
    updateLessonGameStats();
    document.getElementById("lesson-game-status").textContent = "Ойрхон байна — хэмжээгээ өөрчлөөд дахин үзээрэй.";
  }
}

function createLessonGameQuestion() {
  lessonGameState.round = createTopicGameRound(lessonGameState.lessonKey);
  renderLessonGameRound();
}

function awardLessonGamePoint() {
  lessonGameState.score += 1;
  lessonGameState.streak += 1;
  updateLessonGameStats();
  document.getElementById("lesson-game-status").textContent = "Зөв! Дараагийн сорил.";
  createLessonGameQuestion();
}

function checkLessonGameChoice(value) {
  const round = lessonGameState.round;
  if (!lessonGameState.active || !round) return;

  if (round.mode === "choice") {
    if (value === round.answer) {
      awardLessonGamePoint();
    } else {
      lessonGameState.streak = 0;
      updateLessonGameStats();
      document.getElementById("lesson-game-status").textContent = "Арай биш ээ — өөр сонголт туршаарай.";
    }
    return;
  }

  const expected = round.answer[lessonGameState.selected.length];
  if (value !== expected) {
    lessonGameState.selected = [];
    lessonGameState.streak = 0;
    updateLessonGameStats();
    document.getElementById("lesson-game-progress").textContent = "Дараалал буруу байна. Дахин эхлүүлээрэй.";
    document.getElementById("lesson-game-status").textContent = "Дарааллыг дахин оролдоорой.";
    renderLessonGameRound();
    return;
  }

  lessonGameState.selected.push(value);
  const cardLabels = new Map(round.cards.map((card) => [card.id, card.label]));
  document.getElementById("lesson-game-progress").textContent =
    lessonGameState.selected.map((id) => cardLabels.get(id)).join(" → ");
  if (lessonGameState.selected.length === round.answer.length) {
    awardLessonGamePoint();
    return;
  }

  document.getElementById("lesson-game-status").textContent = "Зөв! Дараагийн картыг сонго.";
  const choices = document.getElementById("lesson-game-choices");
  choices.replaceChildren();
  round.cards.filter((card) => !lessonGameState.selected.includes(card.id)).forEach((card) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lesson-game-choice";
    button.textContent = card.label;
    button.dataset.gameCard = card.id;
    choices.append(button);
  });
  choices.querySelector("button")?.focus();
}

function finishLessonGame() {
  window.clearInterval(lessonGameState.interval);
  lessonGameState.interval = null;
  lessonGameState.active = false;
  lessonGameState.round = null;
  document.getElementById("lesson-game-question").hidden = true;
  document.getElementById("lesson-game-choices").hidden = true;
  document.getElementById("lesson-game-progress").hidden = true;
  document.getElementById("lesson-game-slider-wrap").hidden = true;
  document.getElementById("lesson-game-visual").hidden = true;
  document.getElementById("lesson-game-form").hidden = true;
  document.getElementById("lesson-game-status").textContent =
    `Цаг дууслаа! ${lessonGameState.score} сорилыг зөв гүйцэтгэлээ. Дахин тоглох уу?`;
  const startButton = document.getElementById("lesson-game-start");
  startButton.hidden = false;
  startButton.textContent = "Дахин тоглох";
}

function startLessonGame() {
  const lessonKey = lessonGameState.lessonKey;
  if (!lessonKey) {
    throw new Error("Cannot start the topic game without an active lesson.");
  }
  resetLessonGame();
  lessonGameState.lessonKey = lessonKey;
  lessonGameState.active = true;
  document.getElementById("lesson-game-start").hidden = true;
  document.getElementById("lesson-game-status").textContent = "Зөв хариулт бүр оноо нэмнэ. Амжилт!";
  createLessonGameQuestion();
  lessonGameState.interval = window.setInterval(() => {
    lessonGameState.remaining -= 1;
    updateLessonGameStats();
    if (lessonGameState.remaining <= 0) finishLessonGame();
  }, 1000);
}

document.getElementById("lesson-game-start").addEventListener("click", startLessonGame);
document.getElementById("lesson-game-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!lessonGameState.active || lessonGameState.round?.mode !== "input") return;

  const answerInput = document.getElementById("lesson-game-answer");
  if (Math.abs(answerInput.valueAsNumber - lessonGameState.round.answer) < 1e-9) {
    awardLessonGamePoint();
  } else {
    lessonGameState.streak = 0;
    updateLessonGameStats();
    document.getElementById("lesson-game-status").textContent = "Арай биш ээ — дахин бодоод үзээрэй.";
  }

  answerInput.value = "";
  answerInput.focus();
});
document.getElementById("lesson-game-choices").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (lessonGameState.round?.mode === "sort") {
    checkLessonGameChoice(button.dataset.gameCard);
  } else {
    checkLessonGameChoice(button.dataset.gameChoice);
  }
});
document.getElementById("lesson-game-slider").addEventListener("input", updateLessonGameSliderValue);
document.getElementById("lesson-game-slider-submit").addEventListener("click", submitLessonGameSlider);

function renderStudyGuide(lessonKey) {
  const guide = window.lessonStudyGuides[lessonKey];
  const section = document.getElementById("lesson-study-guide");
  section.hidden = !guide;
  if (!guide) return;

  window.mathRender.text(document.getElementById("lesson-study-focus"), guide.focus);
  window.mathRender.text(document.getElementById("lesson-study-strategy"), guide.strategy);

  [
    ["lesson-study-objectives", guide.objectives],
    ["lesson-study-pitfalls", guide.pitfalls],
  ].forEach(([elementId, entries]) => {
    const list = document.getElementById(elementId);
    list.replaceChildren();
    entries.forEach((entry) => {
      const item = document.createElement("li");
      window.mathRender.text(item, entry);
      list.append(item);
    });
  });
}

Object.keys(lessons).forEach((lessonKey) => {
  if (!lessonIllustrations[lessonKey]) {
    throw new Error(`Missing lesson illustration: ${lessonKey}`);
  }
  const example = window.lessonExamples[lessonKey];
  if (!example?.problem || !example.steps?.length || !example.answer) {
    throw new Error(`Missing worked example: ${lessonKey}`);
  }
  const additionalExample = window.lessonAdditionalExamples[lessonKey];
  if (!additionalExample?.problem || !additionalExample.steps?.length || !additionalExample.answer) {
    throw new Error(`Missing additional worked example: ${lessonKey}`);
  }
});

Object.entries(window.lessonStudyGuides).forEach(([lessonKey, guide]) => {
  if (!Object.hasOwn(lessons, lessonKey)) {
    throw new Error(`Study guide refers to an unknown lesson: ${lessonKey}`);
  }
  if (!guide.focus || !guide.strategy || !guide.objectives?.length || !guide.pitfalls?.length
    || !guide.check?.question || !guide.check.answer || !guide.check.explanation) {
    throw new Error(`Incomplete study guide: ${lessonKey}`);
  }
});

const root = document.documentElement;
const courseNav = document.getElementById("course-nav");
const introView = document.getElementById("intro-view");
const lessonView = document.getElementById("lesson-view");
const themeButton = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const examCatalog = [
  { provider:"mext", year:"2025", level:"undergraduate", levelLabel:"Бакалавр", title:"Бакалаврын математикийн шалгалт", subjects:["Математика A","Математика B"], fileCount:4, pdf:"./assets/exams/2025-ga-math-a.pdf", extraPdf:"./assets/exams/2025-ga-math-b.pdf", answerPdf:"./assets/exams/2025-ga-math-a-ans.pdf", extraAnswerPdf:"./assets/exams/2025-ga-math-b-ans.pdf" },
  { provider:"mext", year:"2025", level:"college", levelLabel:"Гүрэн коллеж", title:"Гүрэн коллежийн математикийн шалгалт", subjects:["Математика"], fileCount:2, pdf:"./assets/exams/2025-ko-math.pdf", answerPdf:"./assets/exams/2025-ko-math-ans.pdf" },
  { provider:"mext", year:"2025", level:"specialized", levelLabel:"Мэргэжлийн коллеж", title:"Мэргэжлийн коллежийн математикийн шалгалт", subjects:["Математика"], fileCount:2, pdf:"./assets/exams/2025-se-math.pdf", answerPdf:"./assets/exams/2025-se-math-ans.pdf" },
  { provider:"mext", year:"2024", level:"undergraduate", levelLabel:"Бакалавр", title:"Бакалаврын математикийн шалгалт", subjects:["Математика A","Математика B"], fileCount:4, pdf:"./assets/exams/2024-ga-math-a.pdf", extraPdf:"./assets/exams/2024-ga-math-b.pdf", answerPdf:"./assets/exams/2024-ga-math-a-ans.pdf", extraAnswerPdf:"./assets/exams/2024-ga-math-b-ans.pdf" },
  { provider:"mext", year:"2024", level:"college", levelLabel:"Гүрэн коллеж", title:"Гүрэн коллежийн математикийн шалгалт", subjects:["Математика"], fileCount:2, pdf:"./assets/exams/2024-ko-math.pdf", answerPdf:"./assets/exams/2024-ko-math-ans.pdf" },
  { provider:"mext", year:"2024", level:"specialized", levelLabel:"Мэргэжлийн коллеж", title:"Мэргэжлийн коллежийн математикийн шалгалт", subjects:["Математика"], fileCount:2, pdf:"./assets/exams/2024-se-math.pdf", answerPdf:"./assets/exams/2024-se-math-ans.pdf" },
  { provider:"mext", year:"2023", level:"undergraduate", levelLabel:"Бакалавр", title:"Бакалаврын математикийн шалгалт", subjects:["Математика A","Математика B"], fileCount:4, pdf:"./assets/exams/2023-ga-math-a.pdf", extraPdf:"./assets/exams/2023-ga-math-b.pdf", answerPdf:"./assets/exams/2023-ga-math-a-ans.pdf", extraAnswerPdf:"./assets/exams/2023-ga-math-b-ans.pdf" },
  { provider:"mext", year:"2023", level:"college", levelLabel:"Гүрэн коллеж", title:"Гүрэн коллежийн математикийн шалгалт", subjects:["Математика"], fileCount:2, pdf:"./assets/exams/2023-ko-math.pdf", answerPdf:"./assets/exams/2023-ko-math-ans.pdf" },
  { provider:"mext", year:"2023", level:"specialized", levelLabel:"Мэргэжлийн коллеж", title:"Мэргэжлийн коллежийн математикийн шалгалт", subjects:["Математика"], fileCount:2, pdf:"./assets/exams/2023-se-math.pdf", answerPdf:"./assets/exams/2023-se-math-ans.pdf" },

  ...["2025","2024","2023","2022","2021","2020","2019"].map(year => ({
    provider:"korea", year, level:"csat", levelLabel:"CSAT", title:`${year} он — Солонгосын Сорилт` ,
    subjects:["Математика"], fileCount:2,
    sourceUrl:"https://www.suneung.re.kr/main.do?s=suneung",
  })),
  ...["2025","2024","2023","2022","2021","2020"].map(year => ({
    provider:"mongolia", year, level:"eysh", levelLabel:"ЕҮШ / БҮТ", title:`${year} он — Монголын ЕҮШ / БҮТ`,
    subjects:["Математика"], fileCount:1,
    sourceUrl:"https://eec.mn/materials",
  })),
  ...[
    ["2025","18.01SC Single Variable Calculus","https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/"],
    ["2024","18.02SC Multivariable Calculus","https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/"],
    ["2023","18.06SC Linear Algebra","https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/"],
    ["2022","18.03SC Differential Equations","https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/"],
  ].map(([year,title,sourceUrl]) => ({
    provider:"mit", year, level:"course", levelLabel:"MIT OCW", title,
    subjects:["Курсийн шалгалт","Хариу"], fileCount:2, sourceUrl,
  })),
];

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeButton.textContent = dark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", dark ? "Цайвар горим асаах" : "Харанхуй горим асаах");
  themeMeta.content = dark ? "#c995e6" : "#a45fc9";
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
  resetLessonGame();
  lessonView.hidden = true;
  introView.hidden = false;
  document.querySelector(".breadcrumb").innerHTML = "<strong>MEXT</strong> <span aria-hidden=\"true\">·</span> Он жилийн шалгалтууд";
  courseNav.querySelectorAll(".lesson-link").forEach((link) => {
    link.classList.remove("active");
    link.removeAttribute("aria-current");
  });
  history.replaceState(null, "", "#home");
}

function showLesson(lessonKey, categoryKey, activeButton) {
  resetLessonGame();
  lessonGameState.lessonKey = lessonKey;
  const lesson = lessons[lessonKey];
  const category = categories[categoryKey];
  window.mathRender.reset(lessonView);
  document.querySelector(".breadcrumb").innerHTML = "<strong>Математик</strong> <span aria-hidden=\"true\">·</span> Монгол хэлээр";

  document.getElementById("lesson-symbol").textContent = lesson.symbol;
  document.getElementById("lesson-category").textContent = category.title;
  document.getElementById("lesson-title").textContent = lesson.title;
  document.getElementById("lesson-game-title").textContent = `${lesson.title} — тоглоом`;
  document.getElementById("lesson-game-description").textContent = `${lesson.title} сэдвийг тоглоомоор бататгаарай.`;
  document.getElementById("lesson-explanation-symbol").textContent = lesson.symbol;
  window.mathRender.text(document.getElementById("lesson-summary"), lesson.summary);
  window.mathRender.text(document.getElementById("lesson-explanation"), lesson.explanation);
  window.mathRender.text(document.getElementById("lesson-example-text"), lesson.example);
  renderLessonIllustration(lessonKey);
  renderWorkedExample(lessonKey);
  renderPracticeProblems(lessonKey);
  renderStudyGuide(lessonKey);

  const formulaCard = document.getElementById("lesson-formula-card");
  formulaCard.hidden = !lesson.formula;
  window.mathRender.formula(document.getElementById("lesson-formula"), lesson.formula || "");
  const formulaNote = document.getElementById("lesson-formula-note");
  window.mathRender.text(formulaNote, lesson.formulaNote || "");
  formulaNote.hidden = !lesson.formulaNote;

  const detailCard = document.getElementById("lesson-detail-card");
  detailCard.hidden = !lesson.detail && !lesson.points?.length;
  const detailText = document.getElementById("lesson-detail-text");
  window.mathRender.text(detailText, lesson.detail || "");
  detailText.hidden = !lesson.detail;
  const points = document.getElementById("lesson-points");
  points.replaceChildren();
  (lesson.points || []).forEach((point) => {
    const item = document.createElement("li");
    window.mathRender.text(item, point);
    points.append(item);
  });

  introView.hidden = true;
  lessonView.hidden = false;
  window.mathRender.typeset(lessonView);
  courseNav.querySelectorAll(".lesson-link").forEach((link) => {
    link.classList.remove("active");
    link.removeAttribute("aria-current");
  });
  activeButton.closest(".course-group").open = !window.matchMedia("(max-width: 680px)").matches;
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

let examNewestFirst = true;
let activeExamLevel = "all";
let activeExamProvider = "all";

function renderExamCatalog() {
  const yearFilter = document.getElementById("exam-year").value;
  const query = document.getElementById("exam-search").value.trim().toLocaleLowerCase();
  const grid = document.getElementById("exam-grid");
  const empty = document.getElementById("exam-empty");

  const filtered = examCatalog
    .filter((exam) => yearFilter === "all" || exam.year === yearFilter)
    .filter((exam) => activeExamProvider === "all" || exam.provider === activeExamProvider)
    .filter((exam) => activeExamLevel === "all" || exam.level === activeExamLevel)
    .filter((exam) => {
      if (!query) return true;
      const searchable = [exam.year, exam.levelLabel, exam.title, ...exam.subjects].join(" ").toLocaleLowerCase();
      return searchable.includes(query);
    })
    .sort((a, b) => examNewestFirst ? Number(b.year) - Number(a.year) : Number(a.year) - Number(b.year));

  grid.replaceChildren();
  filtered.forEach((exam) => {
    const card = document.createElement("article");
    card.className = "exam-card";

    const top = document.createElement("div");
    top.className = "exam-card-top";

    const year = document.createElement("span");
    year.className = "exam-card-year";
    year.textContent = exam.year;

    const badge = document.createElement("span");
    badge.className = "exam-card-badge";
    badge.textContent = exam.levelLabel;
    top.append(year, badge);

    const title = document.createElement("h2");
    title.textContent = exam.title;

    const meta = document.createElement("p");
    meta.className = "exam-card-meta";
    meta.textContent = exam.subjects.join(" · ");

    const footer = document.createElement("div");
    footer.className = "exam-card-footer";

    const count = document.createElement("span");
    count.className = "exam-card-count";
    count.textContent = `${exam.fileCount} хичээл`;

    const actions = document.createElement("div");
    actions.className = "exam-card-actions";

    if (exam.sourceUrl) {
      const sourceLink = document.createElement("a");
      sourceLink.className = "exam-card-open";
      sourceLink.href = exam.sourceUrl;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener";
      sourceLink.setAttribute("aria-label", `${exam.year} оны ${exam.title} эх сурвалж харах`);
      sourceLink.textContent = "Албан ёсны сан";
      actions.append(sourceLink);
    } else if (exam.pdf) {
      const openQuestion = document.createElement("a");
      openQuestion.className = "exam-card-open";
      openQuestion.href = exam.pdf;
      openQuestion.target = "_blank";
      openQuestion.rel = "noopener";
      openQuestion.setAttribute("aria-label", `${exam.year} оны ${exam.title} асуулт харах`);
      openQuestion.textContent = "Асуулт";
      actions.append(openQuestion);
    }

    if (exam.provider === "mext" && exam.year === "2025") {
      if (exam.level === "undergraduate") {
        [["A", "2025-ga-a"], ["Б", "2025-ga-b"]].forEach(([label, examKey]) => {
          const mongolianLink = document.createElement("a");
          mongolianLink.className = "exam-card-open";
          mongolianLink.href = `./exam-mongolian.html?exam=${examKey}`;
          mongolianLink.target = "_blank";
          mongolianLink.rel = "noopener";
          mongolianLink.textContent = `Мон. ${label}`;
          actions.append(mongolianLink);
        });
      } else {
        const examKey = exam.level === "college" ? "2025-ko" : "2025-se";
        const mongolianLink = document.createElement("a");
        mongolianLink.className = "exam-card-open";
        mongolianLink.href = `./exam-mongolian.html?exam=${examKey}`;
        mongolianLink.target = "_blank";
        mongolianLink.rel = "noopener";
        mongolianLink.textContent = "Монгол";
        actions.append(mongolianLink);
      }
    }

    if (exam.extraPdf) {
      const openExtra = document.createElement("a");
      openExtra.className = "exam-card-open exam-card-open-secondary";
      openExtra.href = exam.extraPdf;
      openExtra.target = "_blank";
      openExtra.rel = "noopener";
      openExtra.setAttribute("aria-label", `${exam.year} оны нэмэлт асуулт харах`);
      openExtra.textContent = "Б";
      actions.append(openExtra);
    }

    if (exam.answerPdf) {
      const openAnswer = document.createElement("a");
      openAnswer.className = "exam-card-open exam-card-open-answer";
      openAnswer.href = exam.answerPdf;
      openAnswer.target = "_blank";
      openAnswer.rel = "noopener";
      openAnswer.setAttribute("aria-label", `${exam.year} оны ${exam.title} хариу харах`);
      openAnswer.textContent = "Хариу";
      actions.append(openAnswer);
    }
    if (exam.extraAnswerPdf) {
      const openExtraAnswer = document.createElement("a");
      openExtraAnswer.className = "exam-card-open exam-card-open-secondary";
      openExtraAnswer.href = exam.extraAnswerPdf;
      openExtraAnswer.target = "_blank";
      openExtraAnswer.rel = "noopener";
      openExtraAnswer.setAttribute("aria-label", `${exam.year} оны нэмэлт хариу харах`);
      openExtraAnswer.textContent = "Х/Б";
      actions.append(openExtraAnswer);
    }

    footer.append(count, actions);
    card.append(top, title, meta, footer);
    grid.append(card);
  });

  document.getElementById("exam-result-count").textContent = String(filtered.length);
  empty.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

renderCourseNavigation();
renderExamCatalog();

document.getElementById("exam-year").addEventListener("change", renderExamCatalog);
document.getElementById("exam-search").addEventListener("input", renderExamCatalog);
document.getElementById("exam-sort").addEventListener("click", (event) => {
  examNewestFirst = !examNewestFirst;
  event.currentTarget.innerHTML = examNewestFirst
    ? 'Шинээс нь <span aria-hidden="true">↓</span>'
    : 'Хуучнаас нь <span aria-hidden="true">↑</span>';
  renderExamCatalog();
});
document.querySelectorAll("#exam-level-tabs .exam-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeExamLevel = tab.dataset.level;
    document.querySelectorAll("#exam-level-tabs .exam-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    renderExamCatalog();
  });
});
document.querySelectorAll("#exam-provider-tabs .exam-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeExamProvider = tab.dataset.provider;
    document.querySelectorAll("#exam-provider-tabs .exam-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    renderExamCatalog();
  });
});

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
