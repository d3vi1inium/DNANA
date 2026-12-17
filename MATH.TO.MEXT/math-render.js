(function () {
  const superscriptCharacters = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼";
  const subscriptCharacters = "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜ";
  const superscriptValues = {
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
    "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
    "⁺": "+", "⁻": "-", "⁼": "=",
  };
  const subscriptValues = {
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
    "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
    "₊": "+", "₋": "-", "₌": "=", "₍": "(", "₎": ")",
    "ₐ": "a", "ₑ": "e", "ₕ": "h", "ᵢ": "i", "ⱼ": "j",
    "ₖ": "k", "ₗ": "l", "ₘ": "m", "ₙ": "n", "ₒ": "o",
    "ₚ": "p", "ᵣ": "r", "ₛ": "s", "ₜ": "t",
  };
  const identifier = String.raw`[A-Za-z][A-Za-z0-9_'′${superscriptCharacters}${subscriptCharacters}]*`;
  const root = String.raw`(?:[0-9]+)?(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?√(?:\([^()\n]+\)|[A-Za-z0-9]+)`;
  const mathFunction = String.raw`(?:sin|cos|tan|cot|log|ln|lim|exp|min|max)`;
  const functionAtom = String.raw`${mathFunction}(?:[${subscriptCharacters}]+)?\s*(?:\([^()\n]*\)|[A-Za-z0-9]+°?)`;
  const absolute = String.raw`\|[^|\n]+\|`;
  const grouped = String.raw`\([^()\n]+\)`;
  const coefficient = String.raw`[0-9]+(?:[.,][0-9]+)*(?:[A-Za-z][A-Za-z0-9_'′${superscriptCharacters}${subscriptCharacters}]*|[πθλμαβγΔΣΩ∞])?`;
  const atom = String.raw`(?:${absolute}|${grouped}|${functionAtom}|(?:${identifier}|${coefficient}|[πθλμαβγΔΣΩ∞]|${root})(?:\([^()\n]*\))?)`;
  const operator = String.raw`(?:=|≤|≥|<|>|≈|≠|[+−×÷*/^]|→|↔|⇔|∈|∉|∪|∩|∧|∨)`;
  const functionCombination = String.raw`${functionAtom}(?:\s*${operator}\s*${functionAtom}|${functionAtom})+`;
  const standalone = String.raw`(?:${functionCombination}|${functionAtom}|${identifier}\([^()\n]*\)|${identifier}[${superscriptCharacters}${subscriptCharacters}]+|${root}|[0-9]+%)`;
  const expression = new RegExp(
    String.raw`(^|[^A-Za-z0-9])([-+−]?(?:${atom}(?:\s*${operator}\s*[-+−]?${atom})+|${standalone}))(?![A-Za-z0-9])`,
    "gu",
  );
  const explicitMath = /(?:\\\(|\\\[|\\begin\{(?:equation|align)\*?\}|\$\$?)/;
  const displayMath = /(?:\\\[|\$\$|\\begin\{equation\*?\})/;
  let warnedMissingRenderer = false;

  function texify(value) {
    let tex = String(value).replaceAll("{", "\uE000").replaceAll("}", "\uE001");
    tex = tex
      .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)√\s*(\([^()]+\)|[A-Za-z0-9]+)/gu, (_, index, radicand) => {
        const order = [...index].map((character) => superscriptValues[character]).join("");
        return `\\sqrt[${order}]{${radicand}}`;
      })
      .replace(/√\s*(\([^()]+\)|[A-Za-z0-9]+)/gu, "\\sqrt{$1}")
      .replace(/(\([^()]+\)|[A-Za-z0-9πθλμαβγ][A-Za-z0-9πθλμαβγ⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]*|\d+)\s*\/\s*(\([^()]+\)|[A-Za-z0-9πθλμαβγ][A-Za-z0-9πθλμαβγ⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]*|\d+)/gu, "\\frac{$1}{$2}")
      .replace(/\b(sin|cos|tan|cot|log|ln|lim|exp|min|max)\b/gu, (_, name) => `\\${name}`)
      .replace(/\|([^|\n]+)\|/gu, "\\left|$1\\right|")
      .replace(/([A-Za-z0-9)\]])([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼]+)/gu, (_, base, power) => {
        const exponent = [...power].map((character) => superscriptValues[character]).join("");
        return `${base}^{${exponent}}`;
      })
      .replace(/([A-Za-z0-9)\]])([₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜ]+)/gu, (_, base, index) => {
        const subscript = [...index].map((character) => subscriptValues[character]).join("");
        return `${base}_{${subscript}}`;
      })
      .replace(/×|·/gu, "\\times ")
      .replace(/÷/gu, "\\div ")
      .replace(/≤/gu, "\\le ")
      .replace(/≥/gu, "\\ge ")
      .replace(/≠/gu, "\\ne ")
      .replace(/≈/gu, "\\approx ")
      .replace(/⇔/gu, "\\iff ")
      .replace(/⟹/gu, "\\implies ")
      .replace(/→/gu, "\\to ")
      .replace(/↔/gu, "\\leftrightarrow ")
      .replace(/∈/gu, "\\in ")
      .replace(/∉/gu, "\\notin ")
      .replace(/∪/gu, "\\cup ")
      .replace(/∩/gu, "\\cap ")
      .replace(/∧/gu, "\\land ")
      .replace(/∨/gu, "\\lor ")
      .replace(/∫/gu, "\\int ")
      .replace(/∑|Σ/gu, "\\sum ")
      .replace(/Π/gu, "\\prod ")
      .replace(/π/gu, "\\pi ")
      .replace(/θ/gu, "\\theta ")
      .replace(/λ/gu, "\\lambda ")
      .replace(/μ/gu, "\\mu ")
      .replace(/α/gu, "\\alpha ")
      .replace(/β/gu, "\\beta ")
      .replace(/γ/gu, "\\gamma ")
      .replace(/∞/gu, "\\infty ")
      .replace(/ℤ/gu, "\\mathbb{Z}")
      .replace(/ℕ/gu, "\\mathbb{N}")
      .replace(/ℚ/gu, "\\mathbb{Q}")
      .replace(/ℝ/gu, "\\mathbb{R}")
      .replace(/ℂ/gu, "\\mathbb{C}")
      .replace(/%/gu, "\\%")
      .replace(/°/gu, "^{\\circ}")
      .replace(/−/gu, "-")
      .replace(/…|⋯/gu, "\\ldots ")
      .replace(/[А-ЯӨҮЁа-яөүё]+(?:\s+[А-ЯӨҮЁа-яөүё]+)*/gu, (text) => `\\text{${text}}`);
    return tex.replaceAll("\uE000", "\\{").replaceAll("\uE001", "\\}");
  }

  function mathjaxAvailable() {
    return typeof window.MathJax?.typesetPromise === "function";
  }

  function reset(element) {
    window.MathJax?.typesetClear?.([element]);
  }

  function clear(element) {
    reset(element);
    element.replaceChildren();
  }

  function normalizeAlign(value) {
    if (displayMath.test(value)) return value;
    return value.replace(
      /\\begin\{align\*?\}([\s\S]*?)\\end\{align\*?\}/gu,
      (_, body) => `\\[\\begin{aligned}${body}\\end{aligned}\\]`,
    );
  }

  function text(element, value) {
    let source = String(value ?? "");
    clear(element);
    if (!mathjaxAvailable()) {
      element.textContent = source;
      return;
    }

    source = normalizeAlign(source);
    if (explicitMath.test(source)) {
      element.textContent = source;
      return;
    }

    expression.lastIndex = 0;
    let cursor = 0;
    let match;
    while ((match = expression.exec(source)) !== null) {
      const start = match.index + match[1].length;
      if (start > cursor) element.append(document.createTextNode(source.slice(cursor, start)));
      const math = document.createElement("span");
      math.className = "math-inline";
      math.textContent = `\\(${texify(match[2])}\\)`;
      element.append(math);
      cursor = start + match[2].length;
    }
    if (cursor < source.length) element.append(document.createTextNode(source.slice(cursor)));
  }

  function formula(element, value) {
    let source = String(value ?? "");
    clear(element);
    if (!mathjaxAvailable()) {
      element.textContent = source;
      return;
    }

    source = normalizeAlign(source);
    if (explicitMath.test(source)) {
      element.textContent = source;
      return;
    }

    source.split(/\r?\n/u).filter(Boolean).forEach((line) => {
      const row = document.createElement("div");
      row.className = "formula-line";
      row.textContent = `\\[${texify(line)}\\]`;
      element.append(row);
    });
  }

  function typeset(element) {
    if (!mathjaxAvailable()) {
      if (!warnedMissingRenderer) {
        console.warn("MathJax is unavailable; equations are shown as plain text.");
        warnedMissingRenderer = true;
      }
      return;
    }
    window.MathJax.typesetPromise([element]).catch((error) => {
      console.error("Could not typeset mathematical content.", error);
    });
  }

  window.mathRender = { clear, formula, reset, text, typeset };
}());
