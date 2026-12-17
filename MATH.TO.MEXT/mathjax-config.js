window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"], ["$", "$"]],
    displayMath: [
      ["\\[", "\\]"],
      ["$$", "$$"],
      ["\\begin{equation}", "\\end{equation}"],
      ["\\begin{equation*}", "\\end{equation*}"],
    ],
    processEscapes: true,
    processEnvironments: true,
  },
  options: {
    skipHtmlTags: ["script", "noscript", "style", "textarea", "pre", "code"],
  },
  startup: {
    typeset: false,
  },
};
