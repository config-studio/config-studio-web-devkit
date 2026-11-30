var ConfigStudioWebDevKitPlugin = (() => {
  // src/dictionaries/html5.js
  var VOID_ELEMENTS = /* @__PURE__ */ new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
    "!doctype"
  ]);
  var HTML5_TAGS = [
    // Root & Metadata
    { tag: "html", doc: "\u041A\u043E\u0440\u043D\u0435\u0432\u043E\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 HTML-\u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430", void: false },
    { tag: "head", doc: "\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440 \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 (title, meta, link, script)", void: false },
    { tag: "title", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0432\u0435\u0431-\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0432\u043E \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430", void: false },
    { tag: "base", doc: "\u0411\u0430\u0437\u043E\u0432\u044B\u0439 URL \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u0441\u044B\u043B\u043E\u043A", void: true },
    { tag: "link", doc: "\u0421\u0432\u044F\u0437\u044C \u0441 \u0432\u043D\u0435\u0448\u043D\u0438\u043C\u0438 \u0440\u0435\u0441\u0443\u0440\u0441\u0430\u043C\u0438 (CSS, favicon, preload)", void: true, snippet: '<link rel="${1:stylesheet}" href="${2:style.css}" />' },
    { tag: "meta", doc: "\u041C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 (charset, viewport, SEO)", void: true, snippet: '<meta name="${1:viewport}" content="${2:width=device-width, initial-scale=1.0}" />' },
    { tag: "style", doc: "\u0412\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0435 CSS-\u0441\u0442\u0438\u043B\u0438", void: false, snippet: "<style>\n  ${0}\n</style>" },
    // Sections
    { tag: "body", doc: "\u0422\u0435\u043B\u043E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u0441\u043E \u0432\u0441\u0435\u043C \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u043C\u044B\u043C \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u044B\u043C", void: false },
    { tag: "article", doc: "\u0421\u0430\u043C\u043E\u0441\u0442\u043E\u044F\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0431\u043B\u043E\u043A \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E (\u0441\u0442\u0430\u0442\u044C\u044F, \u043F\u043E\u0441\u0442, \u043D\u043E\u0432\u043E\u0441\u0442\u044C)", void: false },
    { tag: "section", doc: "\u0422\u0435\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0437\u0434\u0435\u043B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430", void: false },
    { tag: "nav", doc: "\u0420\u0430\u0437\u0434\u0435\u043B \u0441 \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u043C\u0438 \u0441\u0441\u044B\u043B\u043A\u0430\u043C\u0438", void: false },
    { tag: "aside", doc: "\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u0438\u043B\u0438 \u0431\u043B\u043E\u043A \u043A\u043E\u0441\u0432\u0435\u043D\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0430", void: false },
    { tag: "h1", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A 1-\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F (\u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B)", void: false, snippet: "<h1>${1:\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A}</h1>" },
    { tag: "h2", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A 2-\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F", void: false, snippet: "<h2>${1:\u041F\u043E\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A}</h2>" },
    { tag: "h3", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A 3-\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F", void: false, snippet: "<h3>${1:\u0420\u0430\u0437\u0434\u0435\u043B}</h3>" },
    { tag: "h4", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A 4-\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F", void: false, snippet: "<h4>${1:\u041F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B}</h4>" },
    { tag: "h5", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A 5-\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F", void: false, snippet: "<h5>${1:\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A 5}</h5>" },
    { tag: "h6", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A 6-\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F", void: false, snippet: "<h6>${1:\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A 6}</h6>" },
    { tag: "header", doc: "\u0412\u0432\u043E\u0434\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0438\u043B\u0438 \u0448\u0430\u043F\u043A\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B/\u0440\u0430\u0437\u0434\u0435\u043B\u0430", void: false },
    { tag: "footer", doc: "\u041F\u043E\u0434\u0432\u0430\u043B \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0438\u043B\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u0430 (\u043A\u043E\u043F\u0438\u0440\u0430\u0439\u0442, \u0441\u0441\u044B\u043B\u043A\u0438)", void: false },
    { tag: "address", doc: "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0430\u0432\u0442\u043E\u0440\u0430 \u0438\u043B\u0438 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438", void: false },
    { tag: "main", doc: "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0435 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B", void: false },
    // Grouping
    { tag: "p", doc: "\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u0430\u0433\u0440\u0430\u0444 (\u0430\u0431\u0437\u0430\u0446)", void: false, snippet: "<p>${1:\u0422\u0435\u043A\u0441\u0442}</p>" },
    { tag: "hr", doc: "\u0422\u0435\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u044C (\u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F)", void: true, snippet: '<hr class="${1:my-4 border-gray-700}" />' },
    { tag: "pre", doc: "\u0411\u043B\u043E\u043A \u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043E\u0442\u0444\u043E\u0440\u043C\u0430\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u0430", void: false },
    { tag: "blockquote", doc: "\u0426\u0438\u0442\u0430\u0442\u0430 \u0438\u0437 \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430", void: false, snippet: '<blockquote cite="${1}">\n  ${0}\n</blockquote>' },
    { tag: "ol", doc: "\u041D\u0443\u043C\u0435\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A", void: false, snippet: '<ol class="${1}">\n  <li>${0}</li>\n</ol>' },
    { tag: "ul", doc: "\u041C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A", void: false, snippet: '<ul class="${1}">\n  <li>${0}</li>\n</ul>' },
    { tag: "menu", doc: "\u0421\u043F\u0438\u0441\u043E\u043A \u043A\u043E\u043C\u0430\u043D\u0434 \u043C\u0435\u043D\u044E \u0438\u043B\u0438 \u0442\u0443\u043B\u0431\u0430\u0440\u0430", void: false },
    { tag: "li", doc: "\u042D\u043B\u0435\u043C\u0435\u043D\u0442 \u0441\u043F\u0438\u0441\u043A\u0430", void: false, snippet: "<li>${0}</li>" },
    { tag: "dl", doc: "\u0421\u043F\u0438\u0441\u043E\u043A \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0439/\u0442\u0435\u0440\u043C\u0438\u043D\u043E\u0432", void: false },
    { tag: "dt", doc: "\u0422\u0435\u0440\u043C\u0438\u043D \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0439", void: false },
    { tag: "dd", doc: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0442\u0435\u0440\u043C\u0438\u043D\u0430 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0439", void: false },
    { tag: "figure", doc: "\u0410\u0432\u0442\u043E\u043D\u043E\u043C\u043D\u044B\u0439 \u043C\u0435\u0434\u0438\u0430-\u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0441 \u043F\u043E\u0434\u043F\u0438\u0441\u044C\u044E", void: false },
    { tag: "figcaption", doc: "\u041F\u043E\u0434\u043F\u0438\u0441\u044C \u043A \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0443 <figure>", void: false },
    { tag: "div", doc: "\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B\u0439 \u0431\u043B\u043E\u0447\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440", void: false, snippet: '<div class="${1}">${0}</div>' },
    // Text-level Semantics
    { tag: "a", doc: "\u0413\u0438\u043F\u0435\u0440\u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443, \u044F\u043A\u043E\u0440\u044C \u0438\u043B\u0438 \u0440\u0435\u0441\u0443\u0440\u0441", void: false, snippet: '<a href="${1:#}" class="${2}">${0:\u0421\u0441\u044B\u043B\u043A\u0430}</a>' },
    { tag: "em", doc: "\u041B\u043E\u0433\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0443\u0434\u0430\u0440\u0435\u043D\u0438\u0435 / \u0430\u043A\u0446\u0435\u043D\u0442 (\u043A\u0443\u0440\u0441\u0438\u0432)", void: false },
    { tag: "strong", doc: "\u0412\u0430\u0436\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 (\u043F\u043E\u043B\u0443\u0436\u0438\u0440\u043D\u044B\u0439)", void: false },
    { tag: "small", doc: "\u0412\u0442\u043E\u0440\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 / \u043C\u0435\u043B\u043A\u0438\u0439 \u0448\u0440\u0438\u0444\u0442", void: false },
    { tag: "s", doc: "\u0417\u0430\u0447\u0451\u0440\u043A\u043D\u0443\u0442\u044B\u0439 \u043D\u0435\u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442", void: false },
    { tag: "cite", doc: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0434\u0435\u043D\u0438\u044F/\u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430", void: false },
    { tag: "q", doc: "\u041A\u0440\u0430\u0442\u043A\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043D\u0430\u044F \u0446\u0438\u0442\u0430\u0442\u0430", void: false },
    { tag: "dfn", doc: "\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u043C\u044B\u0439 \u0442\u0435\u0440\u043C\u0438\u043D", void: false },
    { tag: "abbr", doc: "\u0410\u0431\u0431\u0440\u0435\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u0438\u043B\u0438 \u0430\u043A\u0440\u043E\u043D\u0438\u043C", void: false, snippet: '<abbr title="${1:\u0420\u0430\u0441\u0448\u0438\u0444\u0440\u043E\u0432\u043A\u0430}">${2:\u0410\u0411\u0411\u0420}</abbr>' },
    { tag: "ruby", doc: "\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440 \u0434\u043B\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0430\u0437\u0438\u0430\u0442\u0441\u043A\u0438\u0445 \u0430\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u0439 \u0440\u0443\u0431\u0438", void: false },
    { tag: "rt", doc: "\u0422\u0435\u043A\u0441\u0442 \u0430\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u0438 \u0440\u0443\u0431\u0438", void: false },
    { tag: "rp", doc: "\u0421\u043A\u043E\u0431\u043A\u0438 \u0434\u043B\u044F \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043E\u0432 \u0431\u0435\u0437 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438 ruby", void: false },
    { tag: "data", doc: "\u041C\u0430\u0448\u0438\u043D\u043E\u0447\u0438\u0442\u0430\u0435\u043C\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u0442\u0435\u043A\u0441\u0442\u0430", void: false, snippet: '<data value="${1}">${2}</data>' },
    { tag: "time", doc: "\u0414\u0430\u0442\u0430 \u0438\u043B\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0430\u0448\u0438\u043D\u043E\u0447\u0438\u0442\u0430\u0435\u043C\u043E\u043C \u0444\u043E\u0440\u043C\u0430\u0442\u0435", void: false, snippet: '<time datetime="${1}">${2}</time>' },
    { tag: "code", doc: "\u0424\u0440\u0430\u0433\u043C\u0435\u043D\u0442 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u043E\u0433\u043E \u043A\u043E\u0434\u0430", void: false, snippet: "<code>${1}</code>" },
    { tag: "var", doc: "\u041F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u0432 \u043C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0435 \u0438\u043B\u0438 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0438", void: false },
    { tag: "samp", doc: "\u041F\u0440\u0438\u043C\u0435\u0440 \u0432\u044B\u0432\u043E\u0434\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B", void: false },
    { tag: "kbd", doc: "\u0412\u0432\u043E\u0434 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u043C", void: false, snippet: "<kbd>${1:Ctrl}</kbd>" },
    { tag: "sub", doc: "\u041D\u0438\u0436\u043D\u0438\u0439 \u0438\u043D\u0434\u0435\u043A\u0441", void: false },
    { tag: "sup", doc: "\u0412\u0435\u0440\u0445\u043D\u0438\u0439 \u0438\u043D\u0434\u0435\u043A\u0441 / \u0441\u0442\u0435\u043F\u0435\u043D\u044C", void: false },
    { tag: "i", doc: "\u041A\u0443\u0440\u0441\u0438\u0432 / \u0438\u043A\u043E\u043D\u043A\u0430", void: false },
    { tag: "b", doc: "\u041F\u043E\u043B\u0443\u0436\u0438\u0440\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442", void: false },
    { tag: "u", doc: "\u041F\u043E\u0434\u0447\u0451\u0440\u043A\u043D\u0443\u0442\u044B\u0439 \u0442\u0435\u043A\u0441\u0442", void: false },
    { tag: "mark", doc: "\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u0439 / \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442", void: false },
    { tag: "bdi", doc: "\u0418\u0437\u043E\u043B\u044F\u0446\u0438\u044F \u0434\u0432\u0443\u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u043E\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u0430 (LTR/RTL)", void: false },
    { tag: "bdo", doc: "\u042F\u0432\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0442\u0435\u043A\u0441\u0442\u0430", void: false },
    { tag: "span", doc: "\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0442\u0440\u043E\u0447\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440", void: false, snippet: '<span class="${1}">${0}</span>' },
    { tag: "br", doc: "\u041F\u0435\u0440\u0435\u043D\u043E\u0441 \u0441\u0442\u0440\u043E\u043A\u0438", void: true, snippet: "<br />" },
    { tag: "wbr", doc: "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u0430\u044F \u0442\u043E\u0447\u043A\u0430 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0430 \u0434\u043B\u0438\u043D\u043D\u043E\u0433\u043E \u0441\u043B\u043E\u0432\u0430", void: true },
    // Edits
    { tag: "ins", doc: "\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 (\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435)", void: false },
    { tag: "del", doc: "\u0423\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 (\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435)", void: false },
    // Embedded Content
    { tag: "picture", doc: "\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440 \u0430\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u044B\u0445 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439 (<source> + <img>)", void: false },
    { tag: "source", doc: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043C\u0435\u0434\u0438\u0430 \u0434\u043B\u044F <picture>, <video> \u0438\u043B\u0438 <audio>", void: true, snippet: '<source srcset="${1}" type="${2}" />' },
    { tag: "img", doc: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435", void: true, snippet: '<img src="${1}" alt="${2}" class="${3}" />' },
    { tag: "iframe", doc: "\u0412\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0444\u0440\u0435\u0439\u043C \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u0435\u0431-\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B", void: false, snippet: '<iframe src="${1}" title="${2}" class="w-full h-64 border-0"></iframe>' },
    { tag: "embed", doc: "\u0418\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044F \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u043F\u043B\u0430\u0433\u0438\u043D\u0430 \u0438\u043B\u0438 \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0430", void: true },
    { tag: "object", doc: "\u0412\u043D\u0435\u0448\u043D\u0438\u0439 \u043E\u0431\u044A\u0435\u043A\u0442 (PDF, Flash, SVG)", void: false },
    { tag: "param", doc: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 \u043E\u0431\u044A\u0435\u043A\u0442\u0430 <object>", void: true },
    { tag: "video", doc: "\u0412\u0438\u0434\u0435\u043E\u043F\u0440\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u0442\u0435\u043B\u044C", void: false, snippet: '<video src="${1}" controls class="${2}"></video>' },
    { tag: "audio", doc: "\u0410\u0443\u0434\u0438\u043E\u043F\u0440\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u0442\u0435\u043B\u044C", void: false, snippet: '<audio src="${1}" controls></audio>' },
    { tag: "track", doc: "\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430 (\u0441\u0443\u0431\u0442\u0438\u0442\u0440\u044B, \u043F\u043E\u0434\u043F\u0438\u0441\u0438)", void: true, snippet: '<track kind="${1:subtitles}" src="${2}" srclang="${3:ru}" label="${4:\u0420\u0443\u0441\u0441\u043A\u0438\u0439}" />' },
    { tag: "map", doc: "\u041A\u0430\u0440\u0442\u0430 \u043A\u043B\u0438\u0435\u043D\u0442\u0441\u043A\u0438\u0445 \u0441\u0441\u044B\u043B\u043E\u043A \u043D\u0430 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0438", void: false },
    { tag: "area", doc: "\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435 <map>", void: true },
    // Tabular Data
    { tag: "table", doc: "HTML \u0442\u0430\u0431\u043B\u0438\u0446\u0430 \u0434\u0430\u043D\u043D\u044B\u0445", void: false, snippet: '<table class="min-w-full divide-y divide-gray-700">\n  <thead>\n    <tr>\n      <th>${1:\u041A\u043E\u043B\u043E\u043D\u043A\u0430}</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>${0}</td>\n    </tr>\n  </tbody>\n</table>' },
    { tag: "caption", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0442\u0430\u0431\u043B\u0438\u0446\u044B", void: false },
    { tag: "colgroup", doc: "\u0413\u0440\u0443\u043F\u043F\u0430 \u043A\u043E\u043B\u043E\u043D\u043E\u043A \u0442\u0430\u0431\u043B\u0438\u0446\u044B \u0434\u043B\u044F \u0441\u0442\u0438\u043B\u0438\u0437\u0430\u0446\u0438\u0438", void: false },
    { tag: "col", doc: "\u041A\u043E\u043B\u043E\u043D\u043A\u0430 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0435", void: true },
    { tag: "tbody", doc: "\u0422\u0435\u043B\u043E \u0442\u0430\u0431\u043B\u0438\u0446\u044B", void: false },
    { tag: "thead", doc: "\u0428\u0430\u043F\u043A\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044B", void: false },
    { tag: "tfoot", doc: "\u041F\u043E\u0434\u0432\u0430\u043B \u0442\u0430\u0431\u043B\u0438\u0446\u044B", void: false },
    { tag: "tr", doc: "\u0421\u0442\u0440\u043E\u043A\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044B", void: false, snippet: "<tr>\n  <td>${0}</td>\n</tr>" },
    { tag: "td", doc: "\u042F\u0447\u0435\u0439\u043A\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044B", void: false, snippet: "<td>${0}</td>" },
    { tag: "th", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u0447\u043D\u0430\u044F \u044F\u0447\u0435\u0439\u043A\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044B", void: false, snippet: "<th>${0}</th>" },
    // Forms
    { tag: "form", doc: "\u0424\u043E\u0440\u043C\u0430 \u0434\u043B\u044F \u0432\u0432\u043E\u0434\u0430 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445", void: false, snippet: '<form action="${1}" method="${2:POST}" class="${3:space-y-4}">\n  ${0}\n</form>' },
    { tag: "label", doc: "\u041F\u043E\u0434\u043F\u0438\u0441\u044C \u043A \u043F\u043E\u043B\u044E \u0444\u043E\u0440\u043C\u044B", void: false, snippet: '<label for="${1}" class="block text-sm font-medium mb-1">${2:\u041F\u043E\u0434\u043F\u0438\u0441\u044C}</label>' },
    { tag: "input", doc: "\u041F\u043E\u043B\u0435 \u0432\u0432\u043E\u0434\u0430 \u0444\u043E\u0440\u043C\u044B", void: true, snippet: '<input type="${1:text}" id="${2}" name="${3:$2}" placeholder="${4}" class="w-full px-3 py-2 border rounded-lg bg-gray-800 text-white border-gray-700" />' },
    { tag: "button", doc: "\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430", void: false, snippet: '<button type="${1:button}" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition ${2}">${0:\u041A\u043D\u043E\u043F\u043A\u0430}</button>' },
    { tag: "select", doc: "\u0412\u044B\u043F\u0430\u0434\u0430\u044E\u0449\u0438\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432", void: false, snippet: '<select name="${1}" class="px-3 py-2 border rounded-lg bg-gray-800 text-white border-gray-700">\n  <option value="${2}">${3:\u0412\u0430\u0440\u0438\u0430\u043D\u0442}</option>\n</select>' },
    { tag: "datalist", doc: "\u041D\u0430\u0431\u043E\u0440 \u043F\u0440\u0435\u0434\u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044B\u0445 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432 \u0434\u043B\u044F <input>", void: false },
    { tag: "optgroup", doc: "\u0413\u0440\u0443\u043F\u043F\u0430 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432 \u0432\u043D\u0443\u0442\u0440\u0438 <select>", void: false },
    { tag: "option", doc: "\u0412\u0430\u0440\u0438\u0430\u043D\u0442 \u0432\u044B\u0431\u043E\u0440\u0430 \u0432\u043D\u0443\u0442\u0440\u0438 <select> \u0438\u043B\u0438 <datalist>", void: false, snippet: '<option value="${1}">${2:\u0422\u0435\u043A\u0441\u0442}</option>' },
    { tag: "textarea", doc: "\u041C\u043D\u043E\u0433\u043E\u0441\u0442\u0440\u043E\u0447\u043D\u043E\u0435 \u043F\u043E\u043B\u0435 \u0432\u0432\u043E\u0434\u0430 \u0442\u0435\u043A\u0441\u0442\u0430", void: false, snippet: '<textarea name="${1}" rows="${2:4}" class="w-full px-3 py-2 border rounded-lg bg-gray-800 text-white border-gray-700" placeholder="${3}"></textarea>' },
    { tag: "output", doc: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0432\u044B\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F", void: false },
    { tag: "progress", doc: "\u0418\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u0437\u0430\u0434\u0430\u0447\u0438", void: false, snippet: '<progress value="${1:50}" max="100"></progress>' },
    { tag: "meter", doc: "\u0421\u043A\u0430\u043B\u044F\u0440\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0435 \u0432 \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E\u043C \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0435", void: false },
    { tag: "fieldset", doc: "\u0413\u0440\u0443\u043F\u043F\u0430 \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u043F\u043E\u043B\u0435\u0439 \u0444\u043E\u0440\u043C\u044B", void: false },
    { tag: "legend", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0433\u0440\u0443\u043F\u043F\u044B \u043F\u043E\u043B\u0435\u0439 <fieldset>", void: false },
    // Interactive
    { tag: "details", doc: "\u0420\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0439\u0441\u044F \u0431\u043B\u043E\u043A \u0434\u0435\u0442\u0430\u043B\u0435\u0439", void: false, snippet: '<details class="p-3 border rounded-lg">\n  <summary class="font-medium cursor-pointer">${1:\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435}</summary>\n  <p class="mt-2 text-sm text-gray-400">${0}</p>\n</details>' },
    { tag: "summary", doc: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0431\u043B\u043E\u043A\u0430 <details>", void: false },
    { tag: "dialog", doc: "\u041C\u043E\u0434\u0430\u043B\u044C\u043D\u043E\u0435 \u0438\u043B\u0438 \u043D\u0435\u043C\u043E\u0434\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0438\u0430\u043B\u043E\u0433\u043E\u0432\u043E\u0435 \u043E\u043A\u043D\u043E", void: false, snippet: '<dialog class="p-6 rounded-2xl bg-gray-800 text-white border border-gray-700 shadow-2xl">\n  <h3 class="text-lg font-bold mb-2">${1:\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A}</h3>\n  <p class="mb-4">${2:\u0422\u0435\u043A\u0441\u0442 \u0434\u0438\u0430\u043B\u043E\u0433\u0430}</p>\n  <button onclick="this.closest(\'dialog\').close()" class="px-4 py-2 bg-gray-700 rounded-lg">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button>\n</dialog>' },
    // Scripting & Components
    { tag: "script", doc: "\u041A\u043B\u0438\u0435\u043D\u0442\u0441\u043A\u0438\u0439 JavaScript \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0439", void: false, snippet: "<script>\n  ${0}\n<\/script>" },
    { tag: "noscript", doc: "\u041A\u043E\u043D\u0442\u0435\u043D\u0442 \u0434\u043B\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439 \u0441 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u043D\u044B\u043C JS", void: false },
    { tag: "template", doc: "\u0428\u0430\u0431\u043B\u043E\u043D HTML, \u043D\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u043C\u044B\u0439 \u0434\u043E \u0438\u043D\u0441\u0442\u0430\u043D\u0446\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F JS", void: false },
    { tag: "slot", doc: "\u0422\u043E\u0447\u043A\u0430 \u0432\u0441\u0442\u0430\u0432\u043A\u0438 \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0430 \u0432 Shadow DOM \u0432\u0435\u0431-\u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430", void: false },
    { tag: "canvas", doc: "\u0425\u043E\u043B\u0441\u0442 \u0434\u043B\u044F \u043E\u0442\u0440\u0438\u0441\u043E\u0432\u043A\u0438 \u0433\u0440\u0430\u0444\u0438\u043A\u0438 \u0438 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0439 \u0447\u0435\u0440\u0435\u0437 JS", void: false, snippet: '<canvas width="${1:400}" height="${2:300}" class="${3}"></canvas>' },
    { tag: "svg", doc: "\u041C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0435\u043C\u0430\u044F \u0432\u0435\u043A\u0442\u043E\u0440\u043D\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430 SVG", void: false, snippet: '<svg width="${1:24}" height="${2:24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n  ${0}\n</svg>' },
    { tag: "math", doc: "\u041C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0430 MathML", void: false }
  ];
  var COMMON_ATTRIBUTES = [
    // Global
    { name: "id", doc: "\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0432 DOM" },
    { name: "class", doc: "\u0421\u043F\u0438\u0441\u043E\u043A CSS-\u043A\u043B\u0430\u0441\u0441\u043E\u0432 \u0447\u0435\u0440\u0435\u0437 \u043F\u0440\u043E\u0431\u0435\u043B" },
    { name: "style", doc: "\u0412\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0435 CSS-\u0441\u0442\u0438\u043B\u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430" },
    { name: "title", doc: "\u0412\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u043F\u0440\u0438 \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0438" },
    { name: "lang", doc: '\u042F\u0437\u044B\u043A \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, "ru", "en")' },
    { name: "dir", doc: '\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0441\u0442\u0430 ("ltr", "rtl", "auto")' },
    { name: "hidden", doc: "\u0421\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0441\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" },
    { name: "tabindex", doc: "\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0444\u043E\u043A\u0443\u0441\u0430 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B (-1, 0, 1...)" },
    { name: "contenteditable", doc: "\u0414\u0435\u043B\u0430\u0435\u0442 \u0442\u0435\u043A\u0441\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u0443\u0435\u043C\u044B\u043C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u043C" },
    { name: "spellcheck", doc: "\u0412\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0438\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043F\u0440\u0430\u0432\u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044F" },
    { name: "draggable", doc: "\u0420\u0430\u0437\u0440\u0435\u0448\u0430\u0435\u0442 \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u043C\u044B\u0448\u044C\u044E" },
    { name: "role", doc: "ARIA-\u0440\u043E\u043B\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438 (\u043A\u043D\u043E\u043F\u043A\u0430, \u0434\u0438\u0430\u043B\u043E\u0433 \u0438 \u0442.\u0434.)" },
    { name: "aria-label", doc: "\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u0430\u044F \u043C\u0435\u0442\u043A\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u0441\u043A\u0440\u0438\u043D\u0440\u0438\u0434\u0435\u0440\u043E\u0432" },
    { name: "aria-hidden", doc: '\u0421\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u043E\u0442 \u0441\u043A\u0440\u0438\u043D\u0440\u0438\u0434\u0435\u0440\u043E\u0432 ("true", "false")' },
    { name: "aria-expanded", doc: "\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u044F \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0431\u043B\u043E\u043A\u0430" },
    { name: "aria-live", doc: '\u041F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442 \u043E\u0437\u0432\u0443\u0447\u0438\u0432\u0430\u043D\u0438\u044F \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0439 ("polite", "assertive")' },
    { name: "aria-describedby", doc: "ID \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0441 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435\u043C \u0434\u043B\u044F \u0441\u043A\u0440\u0438\u043D\u0440\u0438\u0434\u0435\u0440\u0430" },
    // Forms / Controls
    { name: "type", doc: "\u0422\u0438\u043F \u043F\u043E\u043B\u044F \u0432\u0432\u043E\u0434\u0430 / \u043A\u043D\u043E\u043F\u043A\u0438 (text, email, password, submit, button \u0438 \u0434\u0440.)" },
    { name: "name", doc: "\u0418\u043C\u044F \u043F\u043E\u043B\u044F \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0444\u043E\u0440\u043C\u044B" },
    { name: "value", doc: "\u0422\u0435\u043A\u0443\u0449\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u043B\u044F \u0432\u0432\u043E\u0434\u0430" },
    { name: "placeholder", doc: "\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0443\u0441\u0442\u043E\u0433\u043E \u043F\u043E\u043B\u044F \u0432\u0432\u043E\u0434\u0430" },
    { name: "required", doc: "\u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0434\u043B\u044F \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u0435" },
    { name: "disabled", doc: "\u0411\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0438 \u0437\u0430\u043F\u0440\u0435\u0449\u0430\u0435\u0442 \u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435" },
    { name: "readonly", doc: "\u0417\u0430\u043F\u0440\u0435\u0449\u0430\u0435\u0442 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435, \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044F \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435" },
    { name: "checked", doc: "\u0424\u043B\u0430\u0433 \u0432\u044B\u0431\u043E\u0440\u0430 \u0434\u043B\u044F checkbox \u0438\u043B\u0438 radio" },
    { name: "selected", doc: "\u0424\u043B\u0430\u0433 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u043F\u0443\u043D\u043A\u0442\u0430 <option>" },
    { name: "action", doc: "URL \u0430\u0434\u0440\u0435\u0441 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u0430 \u0444\u043E\u0440\u043C\u044B" },
    { name: "method", doc: 'HTTP \u043C\u0435\u0442\u043E\u0434 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u0444\u043E\u0440\u043C\u044B ("POST", "GET")' },
    { name: "enctype", doc: "\u0422\u0438\u043F \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0444\u043E\u0440\u043C\u044B (multipart/form-data, application/x-www-form-urlencoded)" },
    { name: "autocomplete", doc: '\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0430\u0432\u0442\u043E\u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 ("on", "off", "current-password")' },
    { name: "autofocus", doc: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0444\u043E\u043A\u0443\u0441 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" },
    { name: "pattern", doc: "\u0420\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u043E\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u0432\u0430\u043B\u0438\u0434\u0430\u0446\u0438\u0438 \u043F\u043E\u043B\u044F" },
    { name: "min", doc: "\u041C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E\u0432\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0434\u0430\u0442\u0430" },
    { name: "max", doc: "\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E\u0432\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0434\u0430\u0442\u0430" },
    { name: "step", doc: "\u0428\u0430\u0433 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0447\u0438\u0441\u043B\u043E\u0432\u043E\u0433\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F" },
    { name: "for", doc: "ID \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u044F \u0432\u0432\u043E\u0434\u0430 \u0434\u043B\u044F <label>" },
    { name: "rows", doc: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u0438\u0434\u0438\u043C\u044B\u0445 \u0441\u0442\u0440\u043E\u043A \u0432 <textarea>" },
    { name: "cols", doc: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043A\u043E\u043B\u043E\u043D\u043E\u043A \u0432 <textarea>" },
    // Links & Media
    { name: "href", doc: "\u0426\u0435\u043B\u0435\u0432\u043E\u0439 URL \u0441\u0441\u044B\u043B\u043A\u0438 \u0438\u043B\u0438 \u0440\u0435\u0441\u0443\u0440\u0441\u0430" },
    { name: "src", doc: "URL \u043C\u0435\u0434\u0438\u0430-\u0444\u0430\u0439\u043B\u0430 \u0438\u043B\u0438 \u0441\u043A\u0440\u0438\u043F\u0442\u0430" },
    { name: "alt", doc: "\u0410\u043B\u044C\u0442\u0435\u0440\u043D\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438" },
    { name: "target", doc: '\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0441\u044B\u043B\u043A\u0438 ("_blank", "_self", "_parent")' },
    { name: "rel", doc: '\u0421\u0432\u044F\u0437\u044C \u0441\u0441\u044B\u043B\u043A\u0438 ("noopener noreferrer", "stylesheet", "icon")' },
    { name: "width", doc: "\u0428\u0438\u0440\u0438\u043D\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0432 \u043F\u0438\u043A\u0441\u0435\u043B\u044F\u0445" },
    { name: "height", doc: "\u0412\u044B\u0441\u043E\u0442\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0432 \u043F\u0438\u043A\u0441\u0435\u043B\u044F\u0445" },
    { name: "loading", doc: '\u041B\u0435\u043D\u0438\u0432\u0430\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0440\u0435\u0441\u0443\u0440\u0441\u043E\u0432 ("lazy", "eager")' },
    { name: "srcset", doc: "\u0421\u043F\u0438\u0441\u043E\u043A \u0430\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u044B\u0445 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439 \u043F\u043E\u0434 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u044D\u043A\u0440\u0430\u043D\u0430" },
    { name: "sizes", doc: "\u0420\u0430\u0437\u043C\u0435\u0440\u044B \u043C\u0435\u0434\u0438\u0430 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430 \u0438\u0437 srcset" },
    { name: "poster", doc: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435-\u0437\u0430\u0441\u0442\u0430\u0432\u043A\u0430 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043F\u0443\u0441\u043A\u043E\u043C \u0432\u0438\u0434\u0435\u043E" },
    { name: "controls", doc: "\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u0442 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u043C\u0435\u0434\u0438\u0430" },
    { name: "autoplay", doc: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u043C\u0435\u0434\u0438\u0430" },
    { name: "loop", doc: "\u0417\u0430\u0446\u0438\u043A\u043B\u0435\u043D\u043D\u043E\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0434\u0435\u043D\u0438\u0435" },
    { name: "muted", doc: "\u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0437\u0432\u0443\u043A\u0430 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E" },
    { name: "charset", doc: '\u041A\u043E\u0434\u0438\u0440\u043E\u0432\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 (\u043E\u0431\u044B\u0447\u043D\u043E "UTF-8")' }
  ];
  var HTML_SNIPPETS = [
    {
      label: "html5",
      documentation: "\u041F\u043E\u043B\u043D\u043E\u0446\u0435\u043D\u043D\u044B\u0439 HTML5 \u0448\u0430\u0431\u043B\u043E\u043D \u0441 Tailwind CSS CDN \u0438 \u043C\u0435\u0442\u0430-\u0442\u0435\u0433\u0430\u043C\u0438",
      insertText: '<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${1:Document}</title>\n  <script src="https://cdn.tailwindcss.com"><\/script>\n</head>\n<body class="bg-gray-900 text-white min-h-screen p-8">\n  <header class="max-w-4xl mx-auto mb-8">\n    <h1 class="text-3xl font-bold mb-2">${2:\u041F\u0440\u0438\u0432\u0435\u0442, \u043C\u0438\u0440!}</h1>\n    <p class="text-gray-400">${3:\u0421\u043E\u0437\u0434\u0430\u043D\u043E \u0432 Config Studio Web DevKit}</p>\n  </header>\n  <main class="max-w-4xl mx-auto">\n    ${0}\n  </main>\n</body>\n</html>'
    },
    {
      label: "form-post",
      documentation: "HTML \u0444\u043E\u0440\u043C\u0430 \u0441 \u043C\u0435\u0442\u043E\u0434\u043E\u043C POST, \u043F\u043E\u043B\u044F\u043C\u0438 \u0438 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438",
      insertText: '<form action="${1:/api/submit}" method="POST" class="space-y-4 max-w-md">\n  <div>\n    <label for="${2:email}" class="block text-sm font-medium mb-1">${3:Email}</label>\n    <input type="email" id="${2:email}" name="${2:email}" required class="w-full px-3 py-2 border rounded-lg bg-gray-800 text-white border-gray-700" placeholder="user@example.com" />\n  </div>\n  <button type="submit" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition shadow-lg">\n    ${4:\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C}\n  </button>\n</form>'
    },
    {
      label: "card-tailwind",
      documentation: "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0441 \u0442\u0435\u043D\u044C\u044E, \u0441\u043A\u0440\u0443\u0433\u043B\u0435\u043D\u0438\u0435\u043C \u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u043C \u043D\u0430 Tailwind",
      insertText: '<div class="p-6 bg-gray-800/80 border border-gray-700/60 rounded-2xl shadow-xl backdrop-blur-sm">\n  <h3 class="text-lg font-bold text-white mb-2">${1:\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438}</h3>\n  <p class="text-gray-300 text-sm mb-4">${2:\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438...}</p>\n  <div class="flex items-center gap-3">\n    ${0}\n  </div>\n</div>'
    },
    {
      label: "nav-bar",
      documentation: "\u0410\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u0430\u044F \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u043E\u043D\u043D\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C (Navbar)",
      insertText: '<nav class="flex items-center justify-between px-6 py-4 bg-gray-800/90 border-b border-gray-700">\n  <div class="text-lg font-bold text-white flex items-center gap-2">\n    <span>\u{1F680}</span>\n    <span>${1:\u041B\u043E\u0433\u043E\u0442\u0438\u043F}</span>\n  </div>\n  <div class="flex items-center gap-4 text-sm text-gray-300">\n    <a href="${2:#}" class="hover:text-white transition">\u0413\u043B\u0430\u0432\u043D\u0430\u044F</a>\n    <a href="${3:#}" class="hover:text-white transition">\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438</a>\n    <a href="${4:#}" class="hover:text-white transition">\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B</a>\n  </div>\n</nav>'
    }
  ];
  function createHtmlCompletionProvider() {
    return {
      triggerCharacters: ["<", "!", " ", ".", ":", "-"],
      provideCompletionItems: function(model, position) {
        const monaco = window.ConfigStudio ? window.ConfigStudio.getMonaco() : null;
        const snippetKind = monaco ? monaco.languages.CompletionItemKind.Snippet : 27;
        const propertyKind = monaco ? monaco.languages.CompletionItemKind.Property : 10;
        const tagKind = monaco ? monaco.languages.CompletionItemKind.Keyword : 14;
        const lineContent = model.getLineContent(position.lineNumber);
        const textUntilPosition = lineContent.substring(0, position.column - 1);
        const suggestions = [];
        for (const s of HTML_SNIPPETS) {
          suggestions.push({
            label: s.label,
            kind: snippetKind,
            insertText: s.insertText,
            insertTextRules: 4,
            // InsertAsSnippet
            documentation: s.documentation
          });
        }
        const insideTagMatch = textUntilPosition.match(/<([a-zA-Z0-9\-]+)([^>]*)$/);
        if (insideTagMatch) {
          const afterTag = insideTagMatch[2];
          const isTypingAttr = /\s+[a-zA-Z0-9\-]*$/.test(afterTag);
          if (isTypingAttr) {
            for (const attr of COMMON_ATTRIBUTES) {
              suggestions.push({
                label: attr.name,
                kind: propertyKind,
                insertText: `${attr.name}="\${1}"`,
                insertTextRules: 4,
                documentation: attr.doc
              });
            }
            return { suggestions };
          }
        }
        for (const item of HTML5_TAGS) {
          const snippetText = item.snippet ? item.snippet : item.void ? `<${item.tag} />` : `<${item.tag}>\${0}</${item.tag}>`;
          suggestions.push({
            label: item.tag,
            kind: tagKind,
            insertText: snippetText,
            insertTextRules: 4,
            documentation: `${item.doc}${item.void ? " (\u043F\u0443\u0441\u0442\u043E\u0439 \u0441\u0430\u043C\u043E\u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0439\u0441\u044F \u0442\u0435\u0433)" : ""}`
          });
          suggestions.push({
            label: `<${item.tag}>`,
            kind: tagKind,
            insertText: snippetText,
            insertTextRules: 4,
            documentation: item.doc
          });
        }
        return { suggestions };
      }
    };
  }

  // src/dictionaries/php.js
  var PHP_SUPERGLOBALS = [
    {
      name: "$_GET",
      doc: "\u0410\u0441\u0441\u043E\u0446\u0438\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u043E\u0432, \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043D\u044B\u0445 \u0432 \u0441\u043A\u0440\u0438\u043F\u0442 \u0447\u0435\u0440\u0435\u0437 URL (query string). \u041F\u0440\u0438\u043C\u0435\u0440: $id = $_GET['id'] ?? null;"
    },
    {
      name: "$_POST",
      doc: "\u0410\u0441\u0441\u043E\u0446\u0438\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u0434\u0430\u043D\u043D\u044B\u0445, \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043D\u044B\u0445 \u0432 \u0441\u043A\u0440\u0438\u043F\u0442 \u0447\u0435\u0440\u0435\u0437 HTTP POST \u0437\u0430\u043F\u0440\u043E\u0441 (\u0444\u043E\u0440\u043C\u044B \u0438\u043B\u0438 application/x-www-form-urlencoded)."
    },
    {
      name: "$_SERVER",
      doc: "\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E \u0441\u0435\u0440\u0432\u0435\u0440\u0435, \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0430\u0445 \u0438 \u0441\u0440\u0435\u0434\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F (REQUEST_METHOD, HTTP_HOST, REQUEST_URI, REMOTE_ADDR, SCRIPT_FILENAME \u0438 \u0434\u0440.)."
    },
    {
      name: "$_SESSION",
      doc: "\u0410\u0441\u0441\u043E\u0446\u0438\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0441\u0435\u0441\u0441\u0438\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F. \u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0432\u044B\u0437\u043E\u0432\u0430 session_start(); \u043F\u0435\u0440\u0435\u0434 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435\u043C."
    },
    {
      name: "$_COOKIE",
      doc: "\u0410\u0441\u0441\u043E\u0446\u0438\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 HTTP Cookies, \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043D\u044B\u0445 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u043C \u0442\u0435\u043A\u0443\u0449\u0435\u043C\u0443 \u0441\u043A\u0440\u0438\u043F\u0442\u0443."
    },
    {
      name: "$_FILES",
      doc: "\u0410\u0441\u0441\u043E\u0446\u0438\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u0445 \u0444\u0430\u0439\u043B\u043E\u0432 \u0447\u0435\u0440\u0435\u0437 multipart/form-data (name, type, tmp_name, error, size)."
    },
    {
      name: "$_ENV",
      doc: "\u041F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u044F \u0441\u0440\u0435\u0434\u044B \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u0442\u0435\u043A\u0443\u0449\u0435\u0433\u043E \u0441\u043A\u0440\u0438\u043F\u0442\u0430."
    },
    {
      name: "$_REQUEST",
      doc: "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u0451\u043D\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u0434\u0430\u043D\u043D\u044B\u0445 \u0438\u0437 $_GET, $_POST \u0438 $_COOKIE."
    },
    {
      name: "$GLOBALS",
      doc: "\u0410\u0441\u0441\u043E\u0446\u0438\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u0432\u0441\u0435\u0445 \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445, \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u0445 \u0432 \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u0432\u0438\u0434\u0438\u043C\u043E\u0441\u0442\u0438 \u0441\u043A\u0440\u0438\u043F\u0442\u0430."
    }
  ];
  var PHP_FUNCTIONS = [
    // Strings
    { name: "strlen", sig: "strlen(string $string): int", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0434\u043B\u0438\u043D\u0443 \u0441\u0442\u0440\u043E\u043A\u0438 \u0432 \u0431\u0430\u0439\u0442\u0430\u0445" },
    { name: "strpos", sig: "strpos(string $haystack, string $needle, int $offset = 0): int|false", doc: "\u041D\u0430\u0445\u043E\u0434\u0438\u0442 \u043F\u043E\u0437\u0438\u0446\u0438\u044E \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0432\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u043F\u043E\u0434\u0441\u0442\u0440\u043E\u043A\u0438" },
    { name: "str_replace", sig: "str_replace(array|string $search, array|string $replace, array|string $subject): string|array", doc: "\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0432\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u0441\u0442\u0440\u043E\u043A\u0438 \u043F\u043E\u0438\u0441\u043A\u0430 \u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0443 \u0437\u0430\u043C\u0435\u043D\u044B" },
    { name: "substr", sig: "substr(string $string, int $offset, ?int $length = null): string", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043F\u043E\u0434\u0441\u0442\u0440\u043E\u043A\u0443 \u0441 \u0437\u0430\u0434\u0430\u043D\u043D\u043E\u0439 \u043F\u043E\u0437\u0438\u0446\u0438\u0438" },
    { name: "trim", sig: 'trim(string $string, string $characters = " \\n\\r\\t\\v\\x00"): string', doc: "\u0423\u0434\u0430\u043B\u044F\u0435\u0442 \u043F\u0440\u043E\u0431\u0435\u043B\u044B (\u0438\u043B\u0438 \u0434\u0440\u0443\u0433\u0438\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u044B) \u0438\u0437 \u043D\u0430\u0447\u0430\u043B\u0430 \u0438 \u043A\u043E\u043D\u0446\u0430 \u0441\u0442\u0440\u043E\u043A\u0438" },
    { name: "strtolower", sig: "strtolower(string $string): string", doc: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0435\u0442 \u0441\u0442\u0440\u043E\u043A\u0443 \u0432 \u043D\u0438\u0436\u043D\u0438\u0439 \u0440\u0435\u0433\u0438\u0441\u0442\u0440" },
    { name: "strtoupper", sig: "strtoupper(string $string): string", doc: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0435\u0442 \u0441\u0442\u0440\u043E\u043A\u0443 \u0432 \u0432\u0435\u0440\u0445\u043D\u0438\u0439 \u0440\u0435\u0433\u0438\u0441\u0442\u0440" },
    { name: "explode", sig: "explode(string $separator, string $string, int $limit = PHP_INT_MAX): array", doc: "\u0420\u0430\u0437\u0431\u0438\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u043E\u043A\u0443 \u043D\u0430 \u043C\u0430\u0441\u0441\u0438\u0432 \u043F\u043E \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u043C\u0443 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u044E" },
    { name: "implode", sig: "implode(string $separator, array $array): string", doc: "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u043C\u0430\u0441\u0441\u0438\u0432\u0430 \u0432 \u0441\u0442\u0440\u043E\u043A\u0443 \u0441 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u0435\u043C" },
    { name: "sprintf", sig: "sprintf(string $format, mixed ...$values): string", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043E\u0442\u0444\u043E\u0440\u043C\u0430\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0443\u044E \u0441\u0442\u0440\u043E\u043A\u0443 \u043F\u043E \u0441\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u0430\u043C \u0444\u043E\u0440\u043C\u0430\u0442\u0430" },
    { name: "preg_match", sig: "preg_match(string $pattern, string $subject, array &$matches = null): int|false", doc: "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043D\u0430 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0440\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u043E\u043C\u0443 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u044E" },
    { name: "preg_replace", sig: "preg_replace(string|array $pattern, string|array $replacement, string|array $subject): string|array|null", doc: "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u043F\u043E\u0438\u0441\u043A \u0438 \u0437\u0430\u043C\u0435\u043D\u0443 \u043F\u043E \u0440\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u043E\u043C\u0443 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u044E" },
    { name: "htmlspecialchars", sig: "htmlspecialchars(string $string, int $flags = ENT_QUOTES | ENT_SUBSTITUTE, ?string $encoding = null): string", doc: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0435\u0442 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u044B \u0432 HTML-\u0441\u0443\u0449\u043D\u043E\u0441\u0442\u0438 (\u0437\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 XSS)" },
    { name: "strip_tags", sig: "strip_tags(string $string, array|string|null $allowed_tags = null): string", doc: "\u0423\u0434\u0430\u043B\u044F\u0435\u0442 HTML \u0438 PHP \u0442\u0435\u0433\u0438 \u0438\u0437 \u0441\u0442\u0440\u043E\u043A\u0438" },
    { name: "str_contains", sig: "str_contains(string $haystack, string $needle): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u043B\u0438 \u0441\u0442\u0440\u043E\u043A\u0430 \u043F\u043E\u0434\u0441\u0442\u0440\u043E\u043A\u0443 (PHP 8+)" },
    { name: "str_starts_with", sig: "str_starts_with(string $haystack, string $needle): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u043B\u0438 \u0441\u0442\u0440\u043E\u043A\u0430 \u0441 \u043F\u043E\u0434\u0441\u0442\u0440\u043E\u043A\u0438 (PHP 8+)" },
    { name: "str_ends_with", sig: "str_ends_with(string $haystack, string $needle): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043B\u0438 \u0441\u0442\u0440\u043E\u043A\u0430 \u043F\u043E\u0434\u0441\u0442\u0440\u043E\u043A\u043E\u0439 (PHP 8+)" },
    { name: "hash", sig: "hash(string $algo, string $data, bool $binary = false): string", doc: "\u0413\u0435\u043D\u0435\u0440\u0438\u0440\u0443\u0435\u0442 \u0445\u0435\u0448-\u043A\u043E\u0434 \u043F\u043E \u0437\u0430\u0434\u0430\u043D\u043D\u043E\u043C\u0443 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0443 (sha256, md5...)" },
    { name: "password_hash", sig: "password_hash(string $password, string|int|null $algo, array $options = []): string", doc: "\u0421\u043E\u0437\u0434\u0430\u0435\u0442 \u043A\u0440\u0438\u043F\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0438 \u0441\u0442\u043E\u0439\u043A\u0438\u0439 \u0445\u0435\u0448 \u043F\u0430\u0440\u043E\u043B\u044F (PASSWORD_BCRYPT, PASSWORD_DEFAULT)" },
    { name: "password_verify", sig: "password_verify(string $password, string $hash): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u043F\u0430\u0440\u043E\u043B\u044F \u0440\u0430\u043D\u0435\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u043D\u043E\u043C\u0443 \u0445\u0435\u0448\u0443" },
    { name: "bin2hex", sig: "bin2hex(string $string): string", doc: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0435\u0442 \u0431\u0438\u043D\u0430\u0440\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 \u0448\u0435\u0441\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u0435\u0440\u0438\u0447\u043D\u043E\u0435 \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u0435" },
    { name: "random_bytes", sig: "random_bytes(int $length): string", doc: "\u0413\u0435\u043D\u0435\u0440\u0438\u0440\u0443\u0435\u0442 \u043A\u0440\u0438\u043F\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0438 \u0441\u0442\u043E\u0439\u043A\u0438\u0435 \u043F\u0441\u0435\u0432\u0434\u043E\u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 \u0431\u0430\u0439\u0442\u044B" },
    // Arrays
    { name: "count", sig: "count(Countable|array $value, int $mode = COUNT_NORMAL): int", doc: "\u041F\u043E\u0434\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0432 \u043C\u0430\u0441\u0441\u0438\u0432\u0435 \u0438\u043B\u0438 \u043E\u0431\u044A\u0435\u043A\u0442\u0435" },
    { name: "in_array", sig: "in_array(mixed $needle, array $haystack, bool $strict = false): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u043F\u0440\u0438\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043B\u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 \u043C\u0430\u0441\u0441\u0438\u0432\u0435" },
    { name: "array_merge", sig: "array_merge(array ...$arrays): array", doc: "\u0421\u043B\u0438\u0432\u0430\u0435\u0442 \u043E\u0434\u0438\u043D \u0438\u043B\u0438 \u0431\u043E\u043B\u044C\u0448\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043C\u0430\u0441\u0441\u0438\u0432\u043E\u0432" },
    { name: "array_push", sig: "array_push(array &$array, mixed ...$values): int", doc: "\u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u043E\u0434\u0438\u043D \u0438\u043B\u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0432 \u043A\u043E\u043D\u0435\u0446 \u043C\u0430\u0441\u0441\u0438\u0432\u0430" },
    { name: "array_pop", sig: "array_pop(array &$array): mixed", doc: "\u0418\u0437\u0432\u043B\u0435\u043A\u0430\u0435\u0442 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0438\u0437 \u043C\u0430\u0441\u0441\u0438\u0432\u0430" },
    { name: "array_shift", sig: "array_shift(array &$array): mixed", doc: "\u0418\u0437\u0432\u043B\u0435\u043A\u0430\u0435\u0442 \u043F\u0435\u0440\u0432\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0438\u0437 \u043C\u0430\u0441\u0441\u0438\u0432\u0430" },
    { name: "array_unshift", sig: "array_unshift(array &$array, mixed ...$values): int", doc: "\u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u043E\u0434\u0438\u043D \u0438\u043B\u0438 \u0431\u043E\u043B\u0435\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0432 \u043D\u0430\u0447\u0430\u043B\u043E \u043C\u0430\u0441\u0441\u0438\u0432\u0430" },
    { name: "array_keys", sig: "array_keys(array $array): array", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u0441\u0435 \u043A\u043B\u044E\u0447\u0438 \u0438\u043B\u0438 \u043F\u043E\u0434\u043C\u043D\u043E\u0436\u0435\u0441\u0442\u0432\u043E \u043A\u043B\u044E\u0447\u0435\u0439 \u043C\u0430\u0441\u0441\u0438\u0432\u0430" },
    { name: "array_values", sig: "array_values(array $array): array", doc: "\u0412\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0432\u0441\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043C\u0430\u0441\u0441\u0438\u0432\u0430 \u0441\u043E \u0441\u0431\u0440\u043E\u0441\u043E\u043C \u043A\u043B\u044E\u0447\u0435\u0439 \u0432 \u0447\u0438\u0441\u043B\u043E\u0432\u044B\u0435" },
    { name: "array_map", sig: "array_map(?callable $callback, array $array, array ...$arrays): array", doc: "\u041F\u0440\u0438\u043C\u0435\u043D\u044F\u0435\u0442 callback-\u0444\u0443\u043D\u043A\u0446\u0438\u044E \u043A\u043E \u0432\u0441\u0435\u043C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u043C \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0445 \u043C\u0430\u0441\u0441\u0438\u0432\u043E\u0432" },
    { name: "array_filter", sig: "array_filter(array $array, ?callable $callback = null, int $mode = 0): array", doc: "\u0424\u0438\u043B\u044C\u0442\u0440\u0443\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u043C\u0430\u0441\u0441\u0438\u0432\u0430 \u0441 \u043F\u043E\u043C\u043E\u0449\u044C\u044E callback-\u0444\u0443\u043D\u043A\u0446\u0438\u0438" },
    { name: "array_reduce", sig: "array_reduce(array $array, callable $callback, mixed $initial = null): mixed", doc: "\u0418\u0442\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E \u0441\u0432\u043E\u0434\u0438\u0442 \u043C\u0430\u0441\u0441\u0438\u0432 \u043A \u0435\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u043C\u0443 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044E \u0447\u0435\u0440\u0435\u0437 callback" },
    { name: "array_key_exists", sig: "array_key_exists(string|int $key, array $array): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u043F\u0440\u0438\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043B\u0438 \u0432 \u043C\u0430\u0441\u0441\u0438\u0432\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0438\u043B\u0438 \u0438\u043D\u0434\u0435\u043A\u0441" },
    { name: "array_unique", sig: "array_unique(array $array, int $flags = SORT_STRING): array", doc: "\u0423\u0431\u0438\u0440\u0430\u0435\u0442 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u044E\u0449\u0438\u0435\u0441\u044F \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0438\u0437 \u043C\u0430\u0441\u0441\u0438\u0432\u0430" },
    { name: "array_search", sig: "array_search(mixed $needle, array $haystack, bool $strict = false): mixed", doc: "\u0418\u0449\u0435\u0442 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 \u043C\u0430\u0441\u0441\u0438\u0432\u0435 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043A\u043B\u044E\u0447 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043D\u0430\u0439\u0434\u0435\u043D\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430" },
    { name: "array_column", sig: "array_column(array $array, int|string|null $column_key, int|string|null $index_key = null): array", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043C\u0430\u0441\u0441\u0438\u0432 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 \u043E\u0434\u043D\u043E\u0439 \u043A\u043E\u043B\u043E\u043D\u043A\u0438 \u043C\u043D\u043E\u0433\u043E\u043C\u0435\u0440\u043D\u043E\u0433\u043E \u043C\u0430\u0441\u0441\u0438\u0432\u0430" },
    { name: "array_slice", sig: "array_slice(array $array, int $offset, ?int $length = null, bool $preserve_keys = false): array", doc: "\u0412\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u0440\u0435\u0437 \u043C\u0430\u0441\u0441\u0438\u0432\u0430" },
    { name: "sort", sig: "sort(array &$array, int $flags = SORT_REGULAR): bool", doc: "\u0421\u043E\u0440\u0442\u0438\u0440\u0443\u0435\u0442 \u043C\u0430\u0441\u0441\u0438\u0432 \u043F\u043E \u0432\u043E\u0437\u0440\u0430\u0441\u0442\u0430\u043D\u0438\u044E" },
    { name: "rsort", sig: "rsort(array &$array, int $flags = SORT_REGULAR): bool", doc: "\u0421\u043E\u0440\u0442\u0438\u0440\u0443\u0435\u0442 \u043C\u0430\u0441\u0441\u0438\u0432 \u043F\u043E \u0443\u0431\u044B\u0432\u0430\u043D\u0438\u044E" },
    { name: "asort", sig: "asort(array &$array, int $flags = SORT_REGULAR): bool", doc: "\u0421\u043E\u0440\u0442\u0438\u0440\u0443\u0435\u0442 \u043C\u0430\u0441\u0441\u0438\u0432 \u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u043C \u0430\u0441\u0441\u043E\u0446\u0438\u0430\u0446\u0438\u0439 \u043A\u043B\u044E\u0447\u0435\u0439" },
    { name: "ksort", sig: "ksort(array &$array, int $flags = SORT_REGULAR): bool", doc: "\u0421\u043E\u0440\u0442\u0438\u0440\u0443\u0435\u0442 \u043C\u0430\u0441\u0441\u0438\u0432 \u043F\u043E \u043A\u043B\u044E\u0447\u0430\u043C" },
    // JSON & Serialization
    { name: "json_encode", sig: "json_encode(mixed $value, int $flags = 0, int $depth = 512): string|false", doc: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0435\u0442 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442 JSON (JSON_UNESCAPED_UNICODE, JSON_PRETTY_PRINT)" },
    { name: "json_decode", sig: "json_decode(string $json, ?bool $associative = null, int $depth = 512, int $flags = 0): mixed", doc: "\u0414\u0435\u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442 \u0441\u0442\u0440\u043E\u043A\u0443 JSON \u0432 \u0430\u0441\u0441\u043E\u0446\u0438\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u0438\u043B\u0438 \u043E\u0431\u044A\u0435\u043A\u0442" },
    { name: "serialize", sig: "serialize(mixed $value): string", doc: "\u0413\u0435\u043D\u0435\u0440\u0438\u0440\u0443\u0435\u0442 \u043F\u0440\u0438\u0433\u043E\u0434\u043D\u043E\u0435 \u0434\u043B\u044F \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F" },
    { name: "unserialize", sig: "unserialize(string $data, array $options = []): mixed", doc: "\u0421\u043E\u0437\u0434\u0430\u0435\u0442 PHP-\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0438\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043D\u043E\u0433\u043E \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u044F" },
    // Date & Time
    { name: "date", sig: "date(string $format, ?int $timestamp = null): string", doc: '\u0424\u043E\u0440\u043C\u0430\u0442\u0438\u0440\u0443\u0435\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043C\u0435\u0442\u043A\u0443 Unix (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: date("Y-m-d H:i:s"))' },
    { name: "time", sig: "time(): int", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043C\u0435\u0442\u043A\u0443 Unix \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0430\u0445" },
    { name: "strtotime", sig: "strtotime(string $datetime, ?int $baseTimestamp = null): int|false", doc: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0435\u0442 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u043E\u0435 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0434\u0430\u0442\u044B/\u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043D\u0430 \u0430\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u043E\u043C \u0432 \u043C\u0435\u0442\u043A\u0443 Unix" },
    { name: "microtime", sig: "microtime(bool $as_float = false): string|float", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043C\u0435\u0442\u043A\u0443 Unix \u0441 \u043C\u0438\u043A\u0440\u043E\u0441\u0435\u043A\u0443\u043D\u0434\u0430\u043C\u0438" },
    { name: "date_default_timezone_set", sig: "date_default_timezone_set(string $timezoneId): bool", doc: '\u0423\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u0447\u0430\u0441\u043E\u0432\u043E\u0439 \u043F\u043E\u044F\u0441 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 "Europe/Moscow")' },
    // HTTP & Headers
    { name: "header", sig: "header(string $header, bool $replace = true, int $response_code = 0): void", doc: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043D\u0435\u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043D\u044B\u0439 HTTP-\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u043A\u043B\u0438\u0435\u043D\u0442\u0443" },
    { name: "http_response_code", sig: "http_response_code(int $response_code = 0): int|bool", doc: "\u041F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0438\u043B\u0438 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u043A\u043E\u0434 \u043E\u0442\u0432\u0435\u0442\u0430 HTTP (200, 404, 500...)" },
    { name: "setcookie", sig: 'setcookie(string $name, string $value = "", array|int $expires_or_options = 0): bool', doc: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 cookie \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440" },
    { name: "session_start", sig: "session_start(array $options = []): bool", doc: "\u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u043D\u043E\u0432\u043E\u0439 \u0438\u043B\u0438 \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0443\u044E \u0441\u0435\u0441\u0441\u0438\u044E" },
    { name: "session_destroy", sig: "session_destroy(): bool", doc: "\u0423\u043D\u0438\u0447\u0442\u043E\u0436\u0430\u0435\u0442 \u0432\u0441\u0435 \u0434\u0430\u043D\u043D\u044B\u0435, \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0434\u043B\u044F \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0441\u0435\u0441\u0441\u0438\u0438" },
    { name: "headers_sent", sig: "headers_sent(string &$filename = null, int &$line = null): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u0431\u044B\u043B\u0438 \u043B\u0438 \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u044B HTTP-\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438" },
    // Filesystem
    { name: "file_get_contents", sig: "file_get_contents(string $filename): string|false", doc: "\u0427\u0438\u0442\u0430\u0435\u0442 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0444\u0430\u0439\u043B\u0430 \u0446\u0435\u043B\u0438\u043A\u043E\u043C \u0432 \u0441\u0442\u0440\u043E\u043A\u0443" },
    { name: "file_put_contents", sig: "file_put_contents(string $filename, mixed $data, int $flags = 0): int|false", doc: "\u0417\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 \u0444\u0430\u0439\u043B (\u0444\u043B\u0430\u0433\u0438: FILE_APPEND, LOCK_EX)" },
    { name: "file_exists", sig: "file_exists(string $filename): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043E\u0432\u0430\u043D\u0438\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430 \u0438\u043B\u0438 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430" },
    { name: "is_file", sig: "is_file(string $filename): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u043F\u0443\u0442\u044C \u043E\u0431\u044B\u0447\u043D\u044B\u043C \u0444\u0430\u0439\u043B\u043E\u043C" },
    { name: "is_dir", sig: "is_dir(string $filename): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u043F\u0443\u0442\u044C \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u043E\u043C" },
    { name: "unlink", sig: "unlink(string $filename): bool", doc: "\u0423\u0434\u0430\u043B\u044F\u0435\u0442 \u0444\u0430\u0439\u043B" },
    { name: "mkdir", sig: "mkdir(string $directory, int $permissions = 0777, bool $recursive = false): bool", doc: "\u0421\u043E\u0437\u0434\u0430\u0451\u0442 \u043A\u0430\u0442\u0430\u043B\u043E\u0433" },
    { name: "scandir", sig: "scandir(string $directory, int $sorting_order = SCANDIR_SORT_ASCENDING): array|false", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0441\u043F\u0438\u0441\u043E\u043A \u0444\u0430\u0439\u043B\u043E\u0432 \u0438 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u043E\u0432 \u0432\u043D\u0443\u0442\u0440\u0438 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u043F\u0443\u0442\u0438" },
    { name: "glob", sig: "glob(string $pattern, int $flags = 0): array|false", doc: "\u041D\u0430\u0445\u043E\u0434\u0438\u0442 \u0444\u0430\u0439\u043B\u043E\u0432\u044B\u0435 \u043F\u0443\u0442\u0438, \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u044E\u0449\u0438\u0435 \u0441 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u043C" },
    { name: "basename", sig: 'basename(string $path, string $suffix = ""): string', doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u0438\u0437 \u043F\u0443\u0442\u0438" },
    { name: "dirname", sig: "dirname(string $path, int $levels = 1): string", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043F\u0443\u0442\u044C \u043A \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u043C\u0443 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0443" },
    // cURL & Network
    { name: "curl_init", sig: "curl_init(?string $url = null): CurlHandle|false", doc: "\u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u0441\u0435\u0430\u043D\u0441 cURL" },
    { name: "curl_setopt", sig: "curl_setopt(CurlHandle $handle, int $option, mixed $value): bool", doc: "\u0423\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 \u0434\u043B\u044F \u0441\u0435\u0430\u043D\u0441\u0430 cURL (CURLOPT_RETURNTRANSFER, CURLOPT_POST...)" },
    { name: "curl_exec", sig: "curl_exec(CurlHandle $handle): string|bool", doc: "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u0437\u0430\u043F\u0440\u043E\u0441 cURL" },
    { name: "curl_close", sig: "curl_close(CurlHandle $handle): void", doc: "\u0417\u0430\u0432\u0435\u0440\u0448\u0430\u0435\u0442 \u0441\u0435\u0430\u043D\u0441 cURL \u0438 \u043E\u0441\u0432\u043E\u0431\u043E\u0436\u0434\u0430\u0435\u0442 \u0432\u0441\u0435 \u0440\u0435\u0441\u0443\u0440\u0441\u044B" },
    { name: "curl_errno", sig: "curl_errno(CurlHandle $handle): int", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043A\u043E\u0434 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u043E\u0448\u0438\u0431\u043A\u0438 cURL" },
    { name: "curl_error", sig: "curl_error(CurlHandle $handle): string", doc: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u043E\u0448\u0438\u0431\u043A\u0438 cURL" },
    { name: "filter_var", sig: "filter_var(mixed $value, int $filter = FILTER_DEFAULT, array|int $options = 0): mixed", doc: "\u0424\u0438\u043B\u044C\u0442\u0440\u0443\u0435\u0442 \u0438 \u0432\u0430\u043B\u0438\u0434\u0438\u0440\u0443\u0435\u0442 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E (FILTER_VALIDATE_EMAIL, FILTER_VALIDATE_IP)" },
    // Utilities & Inspection
    { name: "isset", sig: "isset(mixed $var, mixed ...$vars): bool", doc: "\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442, \u0431\u044B\u043B\u0430 \u043B\u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u0438 \u043E\u0442\u043B\u0438\u0447\u043D\u0430 \u043B\u0438 \u043E\u043D\u0430 \u043E\u0442 null" },
    { name: "empty", sig: "empty(mixed $var): bool", doc: '\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u043F\u0443\u0441\u0442\u0430 \u043B\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F (null, 0, "", false, [])' },
    { name: "is_null", sig: "is_null(mixed $value): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u0440\u0430\u0432\u043D\u043E \u043B\u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0439 null" },
    { name: "is_array", sig: "is_array(mixed $value): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u043C\u0430\u0441\u0441\u0438\u0432\u043E\u043C" },
    { name: "is_string", sig: "is_string(mixed $value): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u043E\u0439" },
    { name: "is_numeric", sig: "is_numeric(mixed $value): bool", doc: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u0447\u0438\u0441\u043B\u043E\u043C \u0438\u043B\u0438 \u0447\u0438\u0441\u043B\u043E\u0432\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u043E\u0439" },
    { name: "var_dump", sig: "var_dump(mixed $value, mixed ...$values): void", doc: "\u0412\u044B\u0432\u043E\u0434\u0438\u0442 \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u0443\u044E \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0443\u044E \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044E \u043E \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0439 (\u0442\u0438\u043F \u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435)" },
    { name: "print_r", sig: "print_r(mixed $value, bool $return = false): string|bool", doc: "\u0412\u044B\u0432\u043E\u0434\u0438\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u0447\u0438\u0442\u0430\u0435\u043C\u0443\u044E \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044E \u043E \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0439" },
    { name: "die", sig: "die(string|int $status = 0): void", doc: "\u042D\u043A\u0432\u0438\u0432\u0430\u043B\u0435\u043D\u0442 exit \u2014 \u0432\u044B\u0432\u043E\u0434\u0438\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0438 \u043F\u0440\u0435\u043A\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0441\u043A\u0440\u0438\u043F\u0442\u0430" },
    { name: "exit", sig: "exit(string|int $status = 0): void", doc: "\u041F\u0440\u0435\u043A\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0443\u0449\u0435\u0433\u043E \u0441\u043A\u0440\u0438\u043F\u0442\u0430" }
  ];
  var PHP_SNIPPETS = [
    {
      label: "<?php",
      documentation: "\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0442\u0435\u0433 PHP \u0441\u043A\u0440\u0438\u043F\u0442\u0430",
      insertText: "<?php\n\n${0}\n"
    },
    {
      label: "<?= ?>",
      documentation: "\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0442\u0435\u0433 \u0434\u043B\u044F \u0432\u044B\u0432\u043E\u0434\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0439 \u0432 HTML",
      insertText: "<?= ${1:\\$var} ?>"
    },
    {
      label: "try-catch",
      documentation: "\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0438\u0441\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0439 try / catch (Throwable)",
      insertText: "try {\n    ${1:// \u043A\u043E\u0434}\n} catch (\\Throwable $e) {\n    error_log($e->getMessage());\n    ${2}\n}"
    },
    {
      label: "foreach",
      documentation: "\u0426\u0438\u043A\u043B \u043E\u0431\u0445\u043E\u0434\u0430 \u043C\u0430\u0441\u0441\u0438\u0432\u0430 foreach ($items as $item)",
      insertText: "foreach (${1:\\$items} as ${2:\\$item}) {\n    ${0}\n}"
    },
    {
      label: "foreach-key",
      documentation: "\u0426\u0438\u043A\u043B foreach \u0441 \u043A\u043B\u044E\u0447\u043E\u043C \u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435\u043C",
      insertText: "foreach (${1:\\$items} as ${2:\\$key} => ${3:\\$value}) {\n    ${0}\n}"
    },
    {
      label: "pdo-connect",
      documentation: "\u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043A \u0431\u0430\u0437\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0447\u0435\u0440\u0435\u0437 PDO \u0441 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u043E\u0439 \u043E\u0448\u0438\u0431\u043E\u043A",
      insertText: '$dsn = "${1:mysql}:host=${2:127.0.0.1};dbname=${3:test};charset=utf8mb4";\n$pdo = new \\PDO($dsn, "${4:root}", "${5:secret}", [\n    \\PDO::ATTR_ERRMODE => \\PDO::ERRMODE_EXCEPTION,\n    \\PDO::ATTR_DEFAULT_FETCH_MODE => \\PDO::FETCH_ASSOC,\n]);\n'
    },
    {
      label: "json-api-response",
      documentation: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 JSON API \u043E\u0442\u0432\u0435\u0442\u0430 \u0441 HTTP \u043A\u043E\u0434\u043E\u043C \u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u043C Content-Type",
      insertText: 'header("Content-Type: application/json; charset=utf-8");\nhttp_response_code(${1:200});\necho json_encode([\n    "status" => "${2:success}",\n    "data" => ${3:\\$data}\n], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);\nexit;\n'
    }
  ];
  function createPhpCompletionProvider() {
    return {
      triggerCharacters: ["$", ">", ":", " ", "_", "\\"],
      provideCompletionItems: function(model, position) {
        const monaco = window.ConfigStudio ? window.ConfigStudio.getMonaco() : null;
        const snippetKind = monaco ? monaco.languages.CompletionItemKind.Snippet : 27;
        const funcKind = monaco ? monaco.languages.CompletionItemKind.Function : 1;
        const varKind = monaco ? monaco.languages.CompletionItemKind.Variable : 4;
        const suggestions = [];
        for (const s of PHP_SNIPPETS) {
          suggestions.push({
            label: s.label,
            kind: snippetKind,
            insertText: s.insertText,
            insertTextRules: 4,
            documentation: s.documentation
          });
        }
        for (const sg of PHP_SUPERGLOBALS) {
          suggestions.push({
            label: sg.name,
            kind: varKind,
            insertText: sg.name,
            documentation: sg.doc
          });
        }
        for (const f of PHP_FUNCTIONS) {
          suggestions.push({
            label: f.name,
            kind: funcKind,
            insertText: `${f.name}(\${1})`,
            insertTextRules: 4,
            detail: f.sig,
            documentation: `${f.doc}

\u0421\u0438\u0433\u043D\u0430\u0442\u0443\u0440\u0430:
${f.sig}`
          });
        }
        return { suggestions };
      }
    };
  }

  // src/features/autoclose.js
  var isAutoclosing = false;
  function registerAutoClosingTags(editor) {
    if (!editor || typeof editor.onDidChangeModelContent !== "function") return null;
    return editor.onDidChangeModelContent((event) => {
      if (isAutoclosing) return;
      const changes = event.changes;
      if (!changes || changes.length !== 1) return;
      const change = changes[0];
      if (change.text !== ">") return;
      const model = editor.getModel();
      if (!model) return;
      const lang = model.getLanguageId ? model.getLanguageId().toLowerCase() : "";
      const isWebLang = ["html", "htm", "php", "phtml", "svg", "vue", "blade"].includes(lang);
      if (!isWebLang && lang) {
        const uri = model.uri ? model.uri.toString().toLowerCase() : "";
        const hasWebExt = /\.(html|htm|php|phtml|svg)$/.test(uri);
        if (!hasWebExt) return;
      }
      const pos = editor.getPosition();
      if (!pos) return;
      const lineContent = model.getLineContent(pos.lineNumber);
      const textBefore = lineContent.substring(0, pos.column - 1);
      const tagMatch = textBefore.match(/<([a-zA-Z0-9\-]+)([^>]*)>$/);
      if (!tagMatch) return;
      const rawTag = tagMatch[1];
      const attrsPart = tagMatch[2] || "";
      const tagLower = rawTag.toLowerCase();
      if (textBefore.endsWith(`</${rawTag}>`)) return;
      if (attrsPart.trim().endsWith("/")) return;
      if (rawTag.startsWith("!") || rawTag.startsWith("?")) return;
      if (VOID_ELEMENTS.has(tagLower)) return;
      const textAfter = lineContent.substring(pos.column - 1);
      const expectedClosing = `</${rawTag}>`;
      if (textAfter.startsWith(expectedClosing)) return;
      try {
        isAutoclosing = true;
        const monaco = window.ConfigStudio ? window.ConfigStudio.getMonaco() : null;
        if (!monaco) {
          isAutoclosing = false;
          return;
        }
        const range = new monaco.Range(pos.lineNumber, pos.column, pos.lineNumber, pos.column);
        editor.executeEdits("web-devkit-autoclose", [
          {
            range,
            text: expectedClosing,
            forceMoveMarkers: false
          }
        ]);
        editor.setPosition(pos);
      } catch (err) {
        console.warn("[WebDevKit] Auto-closing tag error:", err);
      } finally {
        isAutoclosing = false;
      }
    });
  }

  // src/features/linter.js
  function buildLineOffsets(text) {
    const offsets = [0];
    for (let i = 0; i < text.length; i++) {
      if (text[i] === "\n") {
        offsets.push(i + 1);
      }
    }
    return offsets;
  }
  function getPositionFromIndex(offsets, index) {
    let low = 0;
    let high = offsets.length - 1;
    let line = 1;
    while (low <= high) {
      const mid = low + high >> 1;
      if (offsets[mid] <= index) {
        line = mid + 1;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    const column = index - offsets[line - 1] + 1;
    return { line, column };
  }
  function validateDomStructure(content) {
    if (!content || typeof content !== "string") return [];
    const markers = [];
    const lineOffsets = buildLineOffsets(content);
    let masked = content.replace(/<!--[\s\S]*?-->/g, (m) => " ".repeat(m.length)).replace(/<\?(?:php)?[\s\S]*?\?>/gi, (m) => " ".repeat(m.length)).replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gi, (m, body, offset) => {
      const startTagEnd = m.indexOf(">") + 1;
      const endTagStart = m.lastIndexOf("<\/script>");
      return m.slice(0, startTagEnd) + " ".repeat(endTagStart - startTagEnd) + m.slice(endTagStart);
    }).replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (m, body, offset) => {
      const startTagEnd = m.indexOf(">") + 1;
      const endTagStart = m.lastIndexOf("</style>");
      return m.slice(0, startTagEnd) + " ".repeat(endTagStart - startTagEnd) + m.slice(endTagStart);
    });
    const tagRegex = /<(\/)?([a-zA-Z0-9\-]+)((?:\s+[^>]*?)?)(\/?)>/g;
    const stack = [];
    let match;
    while ((match = tagRegex.exec(masked)) !== null) {
      const fullMatch = match[0];
      const isClosing = match[1] === "/";
      const rawTag = match[2];
      const tag = rawTag.toLowerCase();
      const attrsPart = match[3] || "";
      const isSelfClosing = match[4] === "/" || attrsPart.trim().endsWith("/");
      const matchIndex = match.index;
      const matchLength = fullMatch.length;
      if (tag.startsWith("!") || tag.startsWith("?")) continue;
      if (VOID_ELEMENTS.has(tag)) {
        if (isClosing) {
          const pos = getPositionFromIndex(lineOffsets, matchIndex);
          markers.push({
            startLineNumber: pos.line,
            startColumn: pos.column,
            endLineNumber: pos.line,
            endColumn: pos.column + matchLength,
            message: `\u0422\u0435\u0433 <${tag}> \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043F\u0443\u0441\u0442\u044B\u043C (void) \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u043C \u0438 \u043D\u0435 \u0434\u043E\u043B\u0436\u0435\u043D \u0438\u043C\u0435\u0442\u044C \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0435\u0433\u043E \u0442\u0435\u0433\u0430 </${tag}>`,
            severity: "warning"
          });
        }
        continue;
      }
      if (isClosing) {
        if (stack.length === 0) {
          const pos = getPositionFromIndex(lineOffsets, matchIndex);
          markers.push({
            startLineNumber: pos.line,
            startColumn: pos.column,
            endLineNumber: pos.line,
            endColumn: pos.column + matchLength,
            message: `\u041B\u0438\u0448\u043D\u0438\u0439 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0442\u0435\u0433 </${rawTag}> \u0431\u0435\u0437 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0433\u043E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0435\u0433\u043E \u0442\u0435\u0433\u0430`,
            severity: "warning"
          });
          continue;
        }
        const top = stack[stack.length - 1];
        if (top.tag === tag) {
          stack.pop();
        } else {
          let foundIndex = -1;
          for (let i = stack.length - 1; i >= 0; i--) {
            if (stack[i].tag === tag) {
              foundIndex = i;
              break;
            }
          }
          const pos = getPositionFromIndex(lineOffsets, matchIndex);
          if (foundIndex !== -1) {
            const skippedTags = stack.slice(foundIndex + 1).map((s) => `<${s.rawTag}>`).join(", ");
            markers.push({
              startLineNumber: pos.line,
              startColumn: pos.column,
              endLineNumber: pos.line,
              endColumn: pos.column + matchLength,
              message: `\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u0438: \u0437\u0430\u043A\u0440\u044B\u0442 </${rawTag}>, \u043E\u0434\u043D\u0430\u043A\u043E \u0442\u0435\u0433\u0438 ${skippedTags} \u043D\u0435 \u0431\u044B\u043B\u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u044B`,
              severity: "warning"
            });
            stack.length = foundIndex;
          } else {
            markers.push({
              startLineNumber: pos.line,
              startColumn: pos.column,
              endLineNumber: pos.line,
              endColumn: pos.column + matchLength,
              message: `\u041D\u0435\u043E\u0436\u0438\u0434\u0430\u043D\u043D\u044B\u0439 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0442\u0435\u0433 </${rawTag}>: \u043E\u0436\u0438\u0434\u0430\u043B\u0441\u044F \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0442\u0435\u0433 </${top.rawTag}> (\u043E\u0442\u043A\u0440\u044B\u0442 \u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0435 ${top.line})`,
              severity: "warning"
            });
          }
        }
      } else {
        if (!isSelfClosing) {
          const pos = getPositionFromIndex(lineOffsets, matchIndex);
          stack.push({
            tag,
            rawTag,
            line: pos.line,
            column: pos.column,
            index: matchIndex,
            length: matchLength
          });
        }
      }
    }
    for (const item of stack) {
      markers.push({
        startLineNumber: item.line,
        startColumn: item.column,
        endLineNumber: item.line,
        endColumn: item.column + item.length,
        message: `\u041D\u0435 \u0437\u0430\u043A\u0440\u044B\u0442 \u043F\u0430\u0440\u043D\u044B\u0439 \u0442\u0435\u0433 <${item.rawTag}> (\u0441\u0442\u0440\u043E\u043A\u0430 ${item.line})`,
        severity: "warning"
      });
    }
    return markers;
  }
  function registerDomLinter(editor) {
    if (!editor) return null;
    let debounceTimer = null;
    const performLint = () => {
      const model = editor.getModel();
      if (!model) return;
      const monaco = window.ConfigStudio ? window.ConfigStudio.getMonaco() : null;
      if (!monaco || !monaco.editor || typeof monaco.editor.setModelMarkers !== "function") return;
      const content = model.getValue();
      const uri = model.uri ? model.uri.toString().toLowerCase() : "";
      const lang = model.getLanguageId ? model.getLanguageId().toLowerCase() : "";
      const isWeb = ["html", "htm", "xhtml", "php", "phtml", "svg"].includes(lang) || /\.(html|htm|xhtml|php|phtml|svg)$/i.test(uri);
      if (!isWeb) {
        monaco.editor.setModelMarkers(model, "web-devkit-dom-linter", []);
        return;
      }
      const rawMarkers = validateDomStructure(content);
      const monacoMarkers = rawMarkers.map((m) => ({
        startLineNumber: m.startLineNumber,
        startColumn: m.startColumn,
        endLineNumber: m.endLineNumber,
        endColumn: m.endColumn,
        message: m.message,
        severity: monaco.MarkerSeverity ? monaco.MarkerSeverity.Warning : 4
      }));
      monaco.editor.setModelMarkers(model, "web-devkit-dom-linter", monacoMarkers);
    };
    const listener = editor.onDidChangeModelContent(() => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(performLint, 300);
    });
    performLint();
    return {
      dispose: () => {
        if (debounceTimer) clearTimeout(debounceTimer);
        if (listener && typeof listener.dispose === "function") listener.dispose();
        const model = editor.getModel();
        const monaco = window.ConfigStudio ? window.ConfigStudio.getMonaco() : null;
        if (model && monaco && monaco.editor) {
          monaco.editor.setModelMarkers(model, "web-devkit-dom-linter", []);
        }
      }
    };
  }

  // src/dictionaries/blueprints.js
  var WEB_BLUEPRINTS = [
    {
      id: "tailwind-landing",
      name: "Tailwind Landing Page",
      category: "HTML / Landing",
      description: "\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043E\u0442\u0437\u044B\u0432\u0447\u0438\u0432\u044B\u0439 \u043B\u0435\u043D\u0434\u0438\u043D\u0433: Hero-\u0441\u0435\u043A\u0446\u0438\u044F, \u0441\u0435\u0442\u043A\u0430 \u043F\u0440\u0435\u0438\u043C\u0443\u0449\u0435\u0441\u0442\u0432, \u043F\u0440\u0438\u0437\u044B\u0432 \u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044E (CTA), \u0430\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u044B\u0439 \u043D\u0430\u0432\u0431\u0430\u0440 \u0438 \u0444\u0443\u0442\u0435\u0440 \u043D\u0430 Tailwind CSS.",
      filename: "index.html",
      badge: "Tailwind CDN",
      icon: "layout",
      content: `<!DOCTYPE html>
<html lang="ru" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u041C\u043E\u0439 \u041F\u0440\u043E\u0434\u0443\u043A\u0442 \u2014 \u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u041B\u0435\u043D\u0434\u0438\u043D\u0433</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">

  <!-- \u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F -->
  <header class="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <span class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20">\u26A1</span>
        <span class="font-bold text-lg tracking-tight">NovaLaunch</span>
      </div>
      <nav class="hidden md:flex items-center space-x-8 text-sm text-slate-300 font-medium">
        <a href="#features" class="hover:text-cyan-400 transition">\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438</a>
        <a href="#metrics" class="hover:text-cyan-400 transition">\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438</a>
        <a href="#pricing" class="hover:text-cyan-400 transition">\u0422\u0430\u0440\u0438\u0444\u044B</a>
      </nav>
      <div class="flex items-center space-x-4">
        <a href="#cta" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition shadow-lg shadow-cyan-500/25">\u041D\u0430\u0447\u0430\u0442\u044C \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E</a>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <main class="flex-1">
    <section class="relative pt-24 pb-20 px-6 overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.15),rgba(255,255,255,0))]"></div>
      <div class="max-w-4xl mx-auto text-center relative z-10">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-8">
          <span>\u2728 \u0420\u0435\u043B\u0438\u0437 v2.0 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D</span>
        </div>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          \u0420\u0430\u0437\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0439\u0442\u0435 \u0432\u0435\u0431-\u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0441\u043E \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C\u044E \u043C\u044B\u0441\u043B\u0438
        </h1>
        <p class="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          \u0416\u0438\u0432\u043E\u0439 \u0440\u0435\u043D\u0434\u0435\u0440\u0438\u043D\u0433 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u0432\u043E\u0434, \u0441\u0438\u043C\u0443\u043B\u044F\u0446\u0438\u044F \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 Chrome, \u0430\u0432\u0442\u043E\u0434\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0432 \u043E\u0434\u043D\u043E\u043C \u043B\u0435\u0433\u043A\u043E\u0432\u0435\u0441\u043D\u043E\u043C \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0438.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition shadow-xl shadow-cyan-500/20">
            \u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441
          </button>
          <button class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 font-semibold transition text-slate-300">
            \u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u044F \u2192
          </button>
        </div>
      </div>
    </section>

    <!-- \u0421\u0435\u0442\u043A\u0430 \u043F\u0440\u0435\u0438\u043C\u0443\u0449\u0435\u0441\u0442\u0432 -->
    <section id="features" class="py-20 px-6 border-t border-slate-800/80 bg-slate-900/40">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight mb-3">\u0412\u0441\u0451 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E\u0435 \u043F\u043E\u0434 \u0440\u0443\u043A\u043E\u0439</h2>
          <p class="text-slate-400 text-sm max-w-md mx-auto">\u041A\u0430\u0436\u0434\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u044C \u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u0434\u043B\u044F \u0431\u044B\u0441\u0442\u0440\u043E\u0433\u043E \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition">
            <div class="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-xl mb-6">\u26A1</div>
            <h3 class="text-lg font-bold mb-2">Real-Time \u0420\u0435\u043D\u0434\u0435\u0440\u0438\u043D\u0433</h3>
            <p class="text-slate-400 text-sm leading-relaxed">\u041C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u043F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043B\u044E\u0431\u043E\u0439 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u043A\u043B\u0430\u0434\u043A\u0438.</p>
          </div>
          <div class="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition">
            <div class="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-xl mb-6">\u{1F418}</div>
            <h3 class="text-lg font-bold mb-2">PHP \u0421\u0435\u0440\u0432\u0435\u0440 \u0432 1 \u043A\u043B\u0438\u043A</h3>
            <p class="text-slate-400 text-sm leading-relaxed">\u0412\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0435\u0440 \u0441 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u043E\u0439 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u043A\u0440\u0438\u043F\u0442\u043E\u0432 \u0438 \u0432\u044B\u0432\u043E\u0434\u043E\u043C \u043B\u043E\u0433\u043E\u0432.</p>
          </div>
          <div class="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition">
            <div class="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xl mb-6">\u{1F6E1}\uFE0F</div>
            <h3 class="text-lg font-bold mb-2">DOM Linter & Autoclose</h3>
            <p class="text-slate-400 text-sm leading-relaxed">\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u0442\u0435\u0433\u043E\u0432 \u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439 \u0432 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430.</p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- \u041F\u043E\u0434\u0432\u0430\u043B -->
  <footer class="py-10 px-6 border-t border-slate-800 bg-slate-950 text-center text-xs text-slate-500">
    <p>\xA9 2026 NovaLaunch. \u0421\u043E\u0437\u0434\u0430\u043D\u043E \u0441 \u043F\u043E\u043C\u043E\u0449\u044C\u044E Config Studio Web DevKit.</p>
  </footer>
</body>
</html>`
    },
    {
      id: "auth-screen",
      name: "Auth Screen (\u0412\u0445\u043E\u0434 \u0438 \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F)",
      category: "Forms & Auth",
      description: '\u0413\u043E\u0442\u043E\u0432\u0430\u044F \u0444\u043E\u0440\u043C\u0430 \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438 \u0441 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u043C \u043B\u043E\u0433\u0438\u043D/\u043F\u0430\u0440\u043E\u043B\u044C, \u0447\u0435\u043A\u0431\u043E\u043A\u0441\u043E\u043C "\u0417\u0430\u043F\u043E\u043C\u043D\u0438\u0442\u044C \u043C\u0435\u043D\u044F", \u0432\u0430\u043B\u0438\u0434\u0430\u0446\u0438\u0435\u0439 \u0438 \u0441\u0442\u0438\u043B\u044C\u043D\u044B\u043C \u0442\u0435\u043C\u043D\u044B\u043C \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435\u043C.',
      filename: "login.html",
      badge: "Interactive Form",
      icon: "lock",
      content: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u0412\u0445\u043E\u0434 \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex items-center justify-center p-6">
  <div class="w-full max-w-md p-8 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-xl">
    <div class="text-center mb-8">
      <div class="inline-flex w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 items-center justify-center text-2xl mb-3">
        \u{1F510}
      </div>
      <h1 class="text-2xl font-bold text-white tracking-tight">\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C</h1>
      <p class="text-sm text-slate-400 mt-1">\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0443\u0447\u0435\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u043B\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u043F\u0430\u043D\u0435\u043B\u0438</p>
    </div>

    <form action="/login" method="POST" class="space-y-4" onsubmit="event.preventDefault(); alert('\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430!');">
      <div>
        <label for="email" class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u043F\u043E\u0447\u0442\u0430</label>
        <input type="email" id="email" name="email" required placeholder="admin@domain.com"
          class="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-600 transition outline-none" />
      </div>

      <div>
        <div class="flex items-center justify-between mb-1.5">
          <label for="password" class="block text-xs font-semibold text-slate-300 uppercase tracking-wider">\u041F\u0430\u0440\u043E\u043B\u044C</label>
          <a href="#" class="text-xs text-cyan-400 hover:text-cyan-300 transition">\u0417\u0430\u0431\u044B\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C?</a>
        </div>
        <input type="password" id="password" name="password" required placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
          class="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-600 transition outline-none" />
      </div>

      <div class="flex items-center">
        <input type="checkbox" id="remember" name="remember" class="w-4 h-4 rounded bg-slate-950 border-slate-800 text-cyan-500 focus:ring-cyan-500" />
        <label for="remember" class="ml-2.5 text-xs text-slate-400 cursor-pointer">\u0417\u0430\u043F\u043E\u043C\u043D\u0438\u0442\u044C \u043C\u0435\u043D\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435</label>
      </div>

      <button type="submit" class="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/25 mt-2">
        \u0412\u043E\u0439\u0442\u0438 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0443
      </button>
    </form>

    <div class="mt-6 pt-6 border-t border-slate-800 text-center text-xs text-slate-400">
      \u041D\u0435\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430? <a href="#" class="text-cyan-400 hover:underline font-semibold">\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F</a>
    </div>
  </div>
</body>
</html>`
    },
    {
      id: "dashboard-layout",
      name: "Admin Dashboard Layout",
      category: "Application / UI",
      description: "\u041C\u0430\u043A\u0435\u0442 \u043F\u0430\u043D\u0435\u043B\u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F: \u0431\u043E\u043A\u043E\u0432\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u0441 \u043C\u0435\u043D\u044E, \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0441\u0442\u0440\u043E\u043A\u0430 \u0441\u043E \u0441\u0442\u0440\u043E\u043A\u043E\u0439 \u043F\u043E\u0438\u0441\u043A\u0430 \u0438 \u0430\u0432\u0430\u0442\u0430\u0440\u043E\u043C, \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0441\u043E \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u043E\u0439 \u0438 \u0442\u0430\u0431\u043B\u0438\u0446\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0441\u043E\u0431\u044B\u0442\u0438\u0439.",
      filename: "dashboard.html",
      badge: "Admin Template",
      icon: "grid",
      content: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u041F\u0430\u043D\u0435\u043B\u044C \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u2014 Dashboard</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex">

  <!-- \u0411\u043E\u043A\u043E\u0432\u043E\u0435 \u043C\u0435\u043D\u044E (Sidebar) -->
  <aside class="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
    <div class="h-16 flex items-center px-6 border-b border-slate-800 gap-3">
      <span class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">\u{1F4CA}</span>
      <span class="font-bold text-base tracking-tight">StudioAdmin</span>
    </div>
    <nav class="flex-1 p-4 space-y-1.5 text-sm">
      <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 font-semibold">
        <span>\u{1F4C8}</span> \u0421\u0432\u043E\u0434\u043A\u0430
      </a>
      <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition">
        <span>\u{1F465}</span> \u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438
      </a>
      <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition">
        <span>\u2699\uFE0F</span> \u0421\u0435\u0440\u0432\u0438\u0441\u044B
      </a>
      <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition">
        <span>\u{1F4CB}</span> \u0416\u0443\u0440\u043D\u0430\u043B \u0441\u043E\u0431\u044B\u0442\u0438\u0439
      </a>
    </nav>
    <div class="p-4 border-t border-slate-800 text-xs text-slate-500">
      Node v20 \u2022 PHP 8.2 \u2022 Live Mode
    </div>
  </aside>

  <!-- \u041E\u0441\u043D\u043E\u0432\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C (Main Area) -->
  <div class="flex-1 flex flex-col min-w-0 overflow-y-auto">
    <!-- \u0412\u0435\u0440\u0445\u043D\u0438\u0439 \u0431\u0430\u0440 -->
    <header class="h-16 bg-slate-900/60 backdrop-blur-md border-b border-slate-800 px-8 flex items-center justify-between sticky top-0 z-20">
      <div class="text-sm font-semibold text-slate-200">\u041E\u0431\u0437\u043E\u0440 \u043C\u0435\u0442\u0440\u0438\u043A \u0441\u0438\u0441\u0442\u0435\u043C\u044B</div>
      <div class="flex items-center gap-3">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">All Systems Operational</span>
      </div>
    </header>

    <!-- \u0412\u0438\u0434\u0436\u0435\u0442\u044B \u043C\u0435\u0442\u0440\u0438\u043A -->
    <main class="p-8 space-y-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438</div>
          <div class="text-3xl font-extrabold text-white">1,482</div>
          <div class="text-xs text-emerald-400 mt-2 font-medium">\u2191 +14.2% \u0437\u0430 \u043D\u0435\u0434\u0435\u043B\u044E</div>
        </div>
        <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">\u0417\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u043A API</div>
          <div class="text-3xl font-extrabold text-white">284.5k</div>
          <div class="text-xs text-emerald-400 mt-2 font-medium">99.98% \u0443\u0441\u043F\u0435\u0448\u043D\u044B\u0445</div>
        </div>
        <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 CPU</div>
          <div class="text-3xl font-extrabold text-white">18.4%</div>
          <div class="text-xs text-slate-400 mt-2 font-medium">\u041E\u0417\u0423: 2.1 GB / 8 GB</div>
        </div>
      </div>

      <!-- \u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0434\u0430\u043D\u043D\u044B\u0445 -->
      <div class="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-800 font-bold text-sm text-slate-200">
          \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 \u0438 \u0441\u043E\u0431\u044B\u0442\u0438\u044F
        </div>
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/50 text-slate-400 uppercase tracking-wider font-semibold">
            <tr>
              <th class="px-6 py-3">ID</th>
              <th class="px-6 py-3">\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C</th>
              <th class="px-6 py-3">\u0421\u0442\u0430\u0442\u0443\u0441</th>
              <th class="px-6 py-3">\u0412\u0440\u0435\u043C\u044F</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800 text-slate-300">
            <tr>
              <td class="px-6 py-3.5 font-mono text-cyan-400">#TRX-9482</td>
              <td class="px-6 py-3.5 font-medium text-white">alex.developer@test.io</td>
              <td class="px-6 py-3.5"><span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E</span></td>
              <td class="px-6 py-3.5 text-slate-500">2 \u043C\u0438\u043D \u043D\u0430\u0437\u0430\u0434</td>
            </tr>
            <tr>
              <td class="px-6 py-3.5 font-mono text-cyan-400">#TRX-9481</td>
              <td class="px-6 py-3.5 font-medium text-white">maria.qa@company.org</td>
              <td class="px-6 py-3.5"><span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E</span></td>
              <td class="px-6 py-3.5 text-slate-500">8 \u043C\u0438\u043D \u043D\u0430\u0437\u0430\u0434</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</body>
</html>`
    },
    {
      id: "php-rest-api",
      name: "PHP REST API Endpoint",
      category: "PHP / Backend",
      description: "\u0427\u0438\u0441\u0442\u044B\u0439 PHP REST API \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A: CORS \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438, \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0438\u0437\u0430\u0446\u0438\u044F GET/POST/PUT/DELETE, \u0440\u0430\u0437\u0431\u043E\u0440 JSON payload \u0438 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442.",
      filename: "api.php",
      badge: "PHP 8.x Backend",
      icon: "server",
      content: `<?php
/**
 * Config Studio Web DevKit \u2014 REST API Endpoint
 * Handles GET, POST, PUT, DELETE with JSON payloads and error handling.
 */

declare(strict_types=1);

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// \u041E\u0442\u0432\u0435\u0442 \u043D\u0430 Preflight OPTIONS \u0437\u0430\u043F\u0440\u043E\u0441
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function sendResponse(int $statusCode, array $payload): void {
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

try {
    switch ($method) {
        case 'GET':
            $items = [
                ['id' => 1, 'title' => 'Web DevKit v1.5.0', 'status' => 'active'],
                ['id' => 2, 'title' => 'DOM Linter & Autoclose', 'status' => 'ready'],
                ['id' => 3, 'title' => 'HTML5 & PHP Dictionaries', 'status' => 'completed'],
            ];
            sendResponse(200, [
                'status' => 'success',
                'count' => count($items),
                'timestamp' => date('Y-m-d H:i:s'),
                'data' => $items,
            ]);
            break;

        case 'POST':
            $rawInput = file_get_contents('php://input');
            $data = json_decode($rawInput, true);

            if (!is_array($data)) {
                sendResponse(400, [
                    'status' => 'error',
                    'message' => '\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u044B\u0439 JSON \u0432 \u0442\u0435\u043B\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u0430'
                ]);
            }

            sendResponse(201, [
                'status' => 'created',
                'message' => '\u042D\u043B\u0435\u043C\u0435\u043D\u0442 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D',
                'received' => $data,
            ]);
            break;

        default:
            sendResponse(405, [
                'status' => 'error',
                'message' => "\u041C\u0435\u0442\u043E\u0434 {$method} \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F"
            ]);
    }
} catch (\\Throwable $e) {
    sendResponse(500, [
        'status' => 'error',
        'message' => '\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ' . $e->getMessage()
    ]);
}
`
    },
    {
      id: "html5-semantic-article",
      name: "HTML5 Semantic Article",
      category: "HTML / Content",
      description: "\u0421\u0435\u043C\u0430\u043D\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F \u0431\u043B\u043E\u0433\u0430: W3C \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0430 <article>, <header>, <time>, <figure>, \u0446\u0438\u0442\u0430\u0442\u044B \u0438 \u0431\u043B\u043E\u043A \u0430\u0432\u0442\u043E\u0440\u0430 \u0434\u043B\u044F \u0438\u0434\u0435\u0430\u043B\u044C\u043D\u043E\u0433\u043E SEO \u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438.",
      filename: "article.html",
      badge: "Semantic HTML5",
      icon: "file-text",
      content: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0439 \u2014 \u0421\u0442\u0430\u0442\u044C\u044F</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="bg-slate-950 text-slate-200 min-h-screen py-12 px-6 font-sans">
  <article class="max-w-3xl mx-auto bg-slate-900/60 p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-2xl">
    <header class="mb-10 pb-8 border-b border-slate-800">
      <div class="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-4">
        <span>\u{1F680} \u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430</span> \u2022 <span>5 \u043C\u0438\u043D \u0447\u0442\u0435\u043D\u0438\u044F</span>
      </div>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
        \u041F\u0440\u0438\u043D\u0446\u0438\u043F\u044B \u043F\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F \u0440\u0430\u0441\u0448\u0438\u0440\u044F\u0435\u043C\u044B\u0445 \u043F\u043B\u0430\u0433\u0438\u043D\u043E\u0432 \u0432 \u044D\u043A\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0435 Config Studio
      </h1>
      <div class="flex items-center gap-3 text-sm text-slate-400">
        <div class="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center">
          ED
        </div>
        <div>
          <div class="text-slate-200 font-medium">\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438</div>
          <time datetime="2026-11-29" class="text-xs text-slate-500">29 \u043D\u043E\u044F\u0431\u0440\u044F 2026</time>
        </div>
      </div>
    </header>

    <div class="space-y-6 text-slate-300 leading-relaxed text-base">
      <p>
        \u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043C\u043E\u0434\u0443\u043B\u044C\u043D\u044B\u0445 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0439 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0441\u043E\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0441\u0442\u0440\u043E\u0433\u0438\u0445 \u0438\u043D\u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432: \u043C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043D\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u044F\u0434\u0440\u0430 (Zero-Lag Keystrokes) \u0438 \u043F\u043E\u043B\u043D\u043E\u0439 \u0438\u0437\u043E\u043B\u044F\u0446\u0438\u0438 \u0441\u0442\u0438\u043B\u0435\u0439.
      </p>

      <blockquote class="p-4 border-l-4 border-cyan-500 bg-slate-950/60 rounded-r-xl italic text-slate-300 my-6">
        \xAB\u0418\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043D\u0430\u0441\u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u0437\u044B\u0432\u0447\u0438\u0432\u044B\u043C, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u0447\u0443\u0432\u0441\u0442\u0432\u043E\u0432\u0430\u043B \u043C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u0443\u044E \u043E\u0431\u0440\u0430\u0442\u043D\u0443\u044E \u0441\u0432\u044F\u0437\u044C \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u0432\u0435\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0438\u043C\u0432\u043E\u043B.\xBB
      </blockquote>

      <h2 class="text-2xl font-bold text-white tracking-tight pt-4">\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u0440\u0435\u0438\u043C\u0443\u0449\u0435\u0441\u0442\u0432\u0430 v1.5.0</h2>
      <ul class="list-disc list-inside space-y-2 text-slate-300">
        <li>\u0421\u043B\u043E\u0432\u0430\u0440\u0438 \u0438\u0437 \u0431\u043E\u043B\u0435\u0435 \u0447\u0435\u043C 110 HTML5-\u0442\u0435\u0433\u043E\u0432 \u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 PHP;</li>
        <li>\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u043D\u0435-void \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432;</li>
        <li>\u041A\u043B\u0438\u0435\u043D\u0442\u0441\u043A\u0438\u0439 DOM-\u043B\u0438\u043D\u0442\u0435\u0440 \u0441\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C Warning \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0435 Monaco;</li>
        <li>\u0412\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u0430\u044F \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432 (Blueprints).</li>
      </ul>
    </div>
  </article>
</body>
</html>`
    }
  ];

  // src/features/blueprintsModal.js
  var activeModalEl = null;
  function openBlueprintsModal() {
    closeBlueprintsModal();
    const overlay = document.createElement("div");
    overlay.id = "web-devkit-blueprints-modal";
    overlay.className = "fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in";
    const modal = document.createElement("div");
    modal.className = "web-devkit-card max-w-4xl w-full max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-base-border";
    const header = document.createElement("div");
    header.className = "px-6 py-4 border-b border-base-border flex items-center justify-between bg-base-surface/80 shrink-0";
    header.innerHTML = `
    <div class="flex items-center space-x-3">
      <span class="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center text-lg shrink-0">
        \u{1F4D0}
      </span>
      <div>
        <h2 class="text-base font-bold text-base-primary leading-tight">\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0432\u0435\u0431-\u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432 (Blueprints)</h2>
        <p class="text-xs text-base-muted">\u0413\u043E\u0442\u043E\u0432\u044B\u0435 \u0430\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u044B\u0435 \u0448\u0430\u0431\u043B\u043E\u043D\u044B HTML5, Tailwind CSS \u0438 PHP \u0434\u043B\u044F \u043C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u043E\u0433\u043E \u0441\u0442\u0430\u0440\u0442\u0430</p>
      </div>
    </div>
    <button id="web-devkit-modal-close" class="p-1.5 rounded-lg text-base-muted hover:text-base-primary hover:bg-base-surface-hover transition cursor-pointer" title="\u0417\u0430\u043A\u0440\u044B\u0442\u044C (Esc)">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
  `;
    modal.appendChild(header);
    const body = document.createElement("div");
    body.className = "p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 bg-base-surface";
    for (const bp of WEB_BLUEPRINTS) {
      const card = document.createElement("div");
      card.className = "p-5 rounded-xl border border-base-border bg-base-default/60 hover:border-accent/50 hover:bg-base-surface-hover/80 transition flex flex-col justify-between group";
      card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="text-lg">${bp.icon === "server" ? "\u{1F418}" : bp.icon === "lock" ? "\u{1F510}" : bp.icon === "grid" ? "\u{1F4CA}" : bp.icon === "file-text" ? "\u{1F4DD}" : "\u26A1"}</span>
            <h3 class="text-sm font-bold text-base-primary group-hover:text-accent transition">${bp.name}</h3>
          </div>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30 shrink-0">
            ${bp.badge}
          </span>
        </div>
        <p class="text-xs text-base-muted leading-relaxed mb-4">${bp.description}</p>
      </div>
      <div class="pt-3 border-t border-base-border/60 flex items-center justify-between gap-2">
        <span class="text-[11px] font-mono text-base-muted truncate">\u0424\u0430\u0439\u043B: ${bp.filename}</span>
        <div class="flex items-center gap-2 shrink-0">
          <button data-action="insert" data-id="${bp.id}" class="px-3 py-1.5 rounded-lg bg-base-surface hover:bg-base-surface-hover text-base-primary text-xs font-medium border border-base-border transition cursor-pointer" title="\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0432 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u043C \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0435">
            \u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C
          </button>
          <button data-action="create" data-id="${bp.id}" class="px-3 py-1.5 rounded-lg bg-accent text-slate-950 hover:bg-accent/90 text-xs font-bold transition shadow-sm cursor-pointer" title="\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0444\u0430\u0439\u043B ${bp.filename}">
            \u0421\u043E\u0437\u0434\u0430\u0442\u044C ${bp.filename}
          </button>
        </div>
      </div>
    `;
      body.appendChild(card);
    }
    modal.appendChild(body);
    overlay.appendChild(modal);
    const closeBtn = header.querySelector("#web-devkit-modal-close");
    if (closeBtn) closeBtn.onclick = closeBlueprintsModal;
    overlay.onclick = (e) => {
      if (e.target === overlay) closeBlueprintsModal();
    };
    const keydownListener = (e) => {
      if (e.key === "Escape") closeBlueprintsModal();
    };
    window.addEventListener("keydown", keydownListener);
    overlay._keydownListener = keydownListener;
    body.onclick = async (e) => {
      const target = e.target.closest("button[data-action]");
      if (!target) return;
      const action = target.getAttribute("data-action");
      const id = target.getAttribute("data-id");
      const bp = WEB_BLUEPRINTS.find((b) => b.id === id);
      if (!bp) return;
      if (action === "insert") {
        try {
          const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
          if (editor && typeof editor.setValue === "function") {
            editor.setValue(bp.content);
            if (window.ConfigStudio.showNotification) {
              window.ConfigStudio.showNotification(`\u0428\u0430\u0431\u043B\u043E\u043D \xAB${bp.name}\xBB \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440`, "success");
            }
            closeBlueprintsModal();
          } else {
            if (window.ConfigStudio.showNotification) {
              window.ConfigStudio.showNotification("\u0420\u0435\u0434\u0430\u043A\u0442\u043E\u0440 \u043D\u0435 \u0430\u043A\u0442\u0438\u0432\u0435\u043D. \u0421\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u0444\u0430\u0439\u043B.", "warning");
            }
          }
        } catch (err) {
          console.error("[WebDevKit] Error inserting blueprint:", err);
        }
      } else if (action === "create") {
        try {
          if (typeof window.ConfigStudio.createFile === "function") {
            await window.ConfigStudio.createFile(bp.filename, bp.content);
            if (window.ConfigStudio.showNotification) {
              window.ConfigStudio.showNotification(`\u0424\u0430\u0439\u043B ${bp.filename} \u0441\u043E\u0437\u0434\u0430\u043D \u0441 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u043C \xAB${bp.name}\xBB!`, "success");
            }
            closeBlueprintsModal();
          } else {
            const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
            if (editor && typeof editor.setValue === "function") {
              editor.setValue(bp.content);
              if (window.ConfigStudio.showNotification) {
                window.ConfigStudio.showNotification(`\u0428\u0430\u0431\u043B\u043E\u043D \xAB${bp.name}\xBB \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u0432 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0444\u0430\u0439\u043B.`, "info");
              }
              closeBlueprintsModal();
            }
          }
        } catch (err) {
          console.error("[WebDevKit] Error creating file for blueprint:", err);
          if (window.ConfigStudio.showNotification) {
            window.ConfigStudio.showNotification(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0444\u0430\u0439\u043B\u0430: ${err.message || err}`, "error");
          }
        }
      }
    };
    document.body.appendChild(overlay);
    activeModalEl = overlay;
  }
  function closeBlueprintsModal() {
    if (activeModalEl) {
      if (activeModalEl._keydownListener) {
        window.removeEventListener("keydown", activeModalEl._keydownListener);
      }
      activeModalEl.remove();
      activeModalEl = null;
    }
  }

  // src/index.js
  (function() {
    const pluginId = "web-devkit";
    if (!window.ConfigStudio) {
      console.warn("[WebDevKit] ConfigStudio API not found.");
      return;
    }
    let previewActive = false;
    let serverProcess = null;
    let serverPort = 8085;
    let deviceMode = "responsive";
    let realtimeEnabled = true;
    let realtimeDebounceTimer = null;
    let activeModelListener = null;
    let activeAutocloseListener = null;
    let activeLinterInstance = null;
    let editorModelChangeBound = false;
    const WEB_EXTENSIONS = [".html", ".htm", ".xhtml", ".php", ".phtml", ".svg", ".vue"];
    const isWebFile = (file) => {
      if (!file) return false;
      const name = typeof file === "string" ? file : file.name || file.path || "";
      if (!name) return false;
      const lower = name.toLowerCase();
      return WEB_EXTENSIONS.some((ext) => lower.endsWith(ext));
    };
    function buildLineOffsets2(content) {
      const offsets = [0];
      for (let i = 0; i < content.length; i++) {
        if (content[i] === "\n") {
          offsets.push(i + 1);
        }
      }
      return offsets;
    }
    function getLineNumber(offsets, pos) {
      let low = 0;
      let high = offsets.length - 1;
      while (low <= high) {
        const mid = low + high >> 1;
        if (offsets[mid] <= pos) {
          if (mid === offsets.length - 1 || offsets[mid + 1] > pos) {
            return mid + 1;
          }
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }
      return 1;
    }
    function parseHtmlOutline(content, filename) {
      const lineOffsets = buildLineOffsets2(content);
      const outline = [];
      let idCounter = 0;
      const stack = [];
      const tagRegex = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9\-:]+)\s*>|<(!?[a-zA-Z0-9\-:]+)((?:\s+[^>]*?)?)(\/?)>/g;
      let match;
      while ((match = tagRegex.exec(content)) !== null) {
        const fullMatch = match[0];
        const matchIndex = match.index;
        const lineNumber = getLineNumber(lineOffsets, matchIndex);
        if (fullMatch.startsWith("<!--")) continue;
        if (match[1]) {
          const closeTag = match[1].toLowerCase();
          for (let i = stack.length - 1; i >= 0; i--) {
            if (stack[i].tag === closeTag) {
              stack.length = i;
              break;
            }
          }
          continue;
        }
        const rawTag = match[2];
        if (!rawTag) continue;
        const tag = rawTag.toLowerCase();
        const attrsStr = match[3] || "";
        const isSelfClosing = match[4] === "/" || VOID_ELEMENTS.has(tag);
        const idMatch = attrsStr.match(/\bid\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const idVal = idMatch ? idMatch[1] ?? idMatch[2] ?? idMatch[3] : "";
        const classMatch = attrsStr.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const classVal = classMatch ? classMatch[1] ?? classMatch[2] ?? classMatch[3] : "";
        const isHeading = /^h[1-6]$/.test(tag);
        const isLandmark = /^(header|nav|main|section|article|aside|footer|form)$/.test(tag);
        const isRoot = /^(html|head|body)$/.test(tag);
        const isImportantControl = /^(button|input|select|textarea|table|dialog|template)$/.test(tag);
        const isScriptOrStyle = /^(script|style|title)$/.test(tag);
        const isCustomTag = tag.includes("-");
        const shouldInclude = isRoot || isLandmark || isHeading || Boolean(idVal) || isImportantControl || isScriptOrStyle || isCustomTag || tag === "div" && (Boolean(idVal) || Boolean(classVal));
        if (!shouldInclude) continue;
        let label = `<${tag}>`;
        if (isHeading) {
          const afterTag = content.slice(matchIndex + fullMatch.length, matchIndex + fullMatch.length + 80);
          const textMatch = afterTag.match(/^([^<]+)/);
          const headingText = textMatch ? textMatch[1].trim() : "";
          label = `${tag.toUpperCase()}: ${headingText ? headingText.length > 20 ? headingText.slice(0, 20) + "\u2026" : headingText : tag}`;
        } else if (tag === "title") {
          const afterTag = content.slice(matchIndex + fullMatch.length, matchIndex + fullMatch.length + 80);
          const textMatch = afterTag.match(/^([^<]+)/);
          const titleText = textMatch ? textMatch[1].trim() : "";
          label = `<title>: ${titleText ? titleText.length > 18 ? titleText.slice(0, 18) + "\u2026" : titleText : "Document"}`;
        } else if (idVal) {
          label = `<${tag}#${idVal}>`;
        } else if (classVal) {
          const firstClass = classVal.split(/\s+/).filter(Boolean)[0] || "";
          label = `<${tag}.${firstClass}>`;
        }
        const node = {
          id: `html_${idCounter++}`,
          label,
          name: label,
          type: isHeading || isLandmark ? "section" : isImportantControl ? "string" : "object",
          kind: isHeading || isLandmark ? "section" : isImportantControl ? "string" : "object",
          line: lineNumber,
          children: isSelfClosing ? void 0 : []
        };
        if (stack.length > 0) {
          const parent = stack[stack.length - 1].node;
          if (!parent.children) parent.children = [];
          parent.children.push(node);
        } else {
          outline.push(node);
        }
        if (!isSelfClosing) {
          stack.push({ tag, node });
        }
      }
      return outline;
    }
    function parsePhpOutline(content, filename) {
      const outline = [];
      let idCounter = 0;
      const lines = content.split("\n");
      let currentClassNode = null;
      let inClassBraceDepth = 0;
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();
        const lineNum = i + 1;
        const nsMatch = trimmed.match(/^namespace\s+([^;{]+)/);
        if (nsMatch) {
          outline.push({
            id: `php_${idCounter++}`,
            label: `namespace ${nsMatch[1].trim()}`,
            name: `namespace ${nsMatch[1].trim()}`,
            type: "section",
            kind: "section",
            line: lineNum
          });
          continue;
        }
        const classMatch = trimmed.match(/^(?:(?:abstract|final|readonly)\s+)*(class|interface|trait)\s+([a-zA-Z0-9_]+)/i);
        if (classMatch) {
          const kind = classMatch[1].toLowerCase();
          const name = classMatch[2];
          currentClassNode = {
            id: `php_${idCounter++}`,
            label: `${kind} ${name}`,
            name: `${kind} ${name}`,
            type: "section",
            kind: "class",
            line: lineNum,
            children: []
          };
          outline.push(currentClassNode);
          inClassBraceDepth = 0;
          continue;
        }
        if (currentClassNode) {
          const openCount = (line.match(/{/g) || []).length;
          const closeCount = (line.match(/}/g) || []).length;
          inClassBraceDepth += openCount - closeCount;
          const methodMatch = trimmed.match(/^(?:(public|protected|private)\s+)?(?:(static)\s+)?function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/i);
          if (methodMatch) {
            const methodName = methodMatch[3];
            const params = methodMatch[4].trim();
            currentClassNode.children.push({
              id: `php_${idCounter++}`,
              label: `${methodName}(${params.length > 15 ? params.slice(0, 15) + "\u2026" : params})`,
              name: `${methodName}(${params.length > 15 ? params.slice(0, 15) + "\u2026" : params})`,
              type: "section",
              kind: "function",
              line: lineNum
            });
            continue;
          }
          if (inClassBraceDepth <= 0 && i > currentClassNode.line - 1) {
            currentClassNode = null;
          }
        } else {
          const funcMatch = trimmed.match(/^function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/i);
          if (funcMatch) {
            outline.push({
              id: `php_${idCounter++}`,
              label: `function ${funcMatch[1]}()`,
              name: `function ${funcMatch[1]}()`,
              type: "section",
              kind: "function",
              line: lineNum
            });
          }
        }
      }
      if (content.includes("<html") || content.includes("<body") || content.includes("<div")) {
        const htmlNodes = parseHtmlOutline(content, filename);
        if (htmlNodes.length > 0) {
          if (outline.length > 0) {
            return [
              {
                id: `php_symbols_${idCounter++}`,
                label: "\u{1F418} PHP \u0421\u0438\u043C\u0432\u043E\u043B\u044B",
                name: "\u{1F418} PHP \u0421\u0438\u043C\u0432\u043E\u043B\u044B",
                type: "section",
                kind: "section",
                line: outline[0].line,
                children: outline
              },
              ...htmlNodes
            ];
          }
          return htmlNodes;
        }
      }
      return outline;
    }
    try {
      if (typeof window.ConfigStudio.registerOutlineProvider === "function") {
        window.ConfigStudio.registerOutlineProvider({ language: "html", parse: parseHtmlOutline });
        window.ConfigStudio.registerOutlineProvider({ language: "htm", parse: parseHtmlOutline });
        window.ConfigStudio.registerOutlineProvider({ language: "php", parse: parsePhpOutline });
        window.ConfigStudio.registerOutlineProvider({ language: "phtml", parse: parsePhpOutline });
        window.ConfigStudio.registerOutlineProvider({ language: "svg", parse: parseHtmlOutline });
      }
    } catch (e) {
      console.warn("[WebDevKit] registerOutlineProvider error:", e);
    }
    try {
      if (typeof window.ConfigStudio.registerCompletionProvider === "function") {
        const htmlProvider = createHtmlCompletionProvider();
        const phpProvider = createPhpCompletionProvider();
        window.ConfigStudio.registerCompletionProvider("html", htmlProvider);
        window.ConfigStudio.registerCompletionProvider("htm", htmlProvider);
        window.ConfigStudio.registerCompletionProvider("php", phpProvider);
        window.ConfigStudio.registerCompletionProvider("phtml", phpProvider);
      }
    } catch (err) {
      console.warn("[WebDevKit] Error setting up completions:", err);
    }
    window.ConfigStudio.registerToolbarButton({
      id: "web-devkit-preview-btn",
      pluginId,
      label: "Live Preview",
      title: "Web DevKit \u2014 \u0416\u0438\u0432\u043E\u0439 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 HTML/PHP \u0441 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043D\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u043E\u0439 Chrome",
      icon: "globe",
      onClick: () => togglePreview()
    });
    window.ConfigStudio.registerCommand({
      id: "web-devkit.togglePreview",
      title: "Web DevKit: \u041E\u0442\u043A\u0440\u044B\u0442\u044C/\u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0436\u0438\u0432\u043E\u0439 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 (Live Preview)",
      handler: () => togglePreview()
    });
    window.ConfigStudio.registerContextMenu({
      id: "web-devkit-open-preview",
      label: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 Live Preview (Web DevKit)",
      icon: "globe",
      when: (target) => {
        const filename = target ? target.name || target.path || "" : "";
        return isWebFile(filename);
      },
      action: (target) => {
        if (!previewActive) togglePreview();
      }
    });
    function togglePreview() {
      previewActive = !previewActive;
      if (previewActive) {
        bindEditorRealtimeListener();
      }
      window.ConfigStudio.toggleSplitPanel({
        id: "web-devkit-preview-panel",
        pluginId,
        title: "Web DevKit \u2014 \u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440",
        open: previewActive,
        render: (container) => renderPreviewUI(container)
      });
      if (previewActive) {
        scheduleRealtimeUpdate();
      }
    }
    function escapeHtml(str) {
      if (!str) return "";
      return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }
    function extractPageMeta(content) {
      if (!content) return { title: "Document", favicon: null };
      const titleMatch = content.match(/<title[^>]*>([^<]+)<\/title>/i);
      const title = titleMatch ? escapeHtml(titleMatch[1].trim()) : "Document";
      const favMatch = content.match(/<link[^>]+rel=["']?(?:shortcut )?icon["']?[^>]+href=["']?([^"'>\s]+)["']?/i);
      const rawFav = favMatch ? favMatch[1].trim() : null;
      const favicon = rawFav && /^https?:\/\//i.test(rawFav) ? encodeURI(rawFav) : null;
      return { title, favicon };
    }
    function renderPreviewUI(container) {
      container.innerHTML = "";
      const wrapper = document.createElement("div");
      wrapper.className = "web-devkit-container flex flex-col h-full w-full bg-base-surface text-xs select-none";
      const file = window.ConfigStudio.getActiveFile();
      const hasWebFile = file && isWebFile(file.path);
      const meta = extractPageMeta(file ? file.content : "");
      const browserBar = document.createElement("div");
      browserBar.className = "web-devkit-chrome-bar flex flex-col";
      const tabStrip = document.createElement("div");
      tabStrip.className = "web-devkit-tab-strip flex items-center justify-between px-3 pt-2";
      const tab = document.createElement("div");
      tab.className = "web-devkit-tab flex items-center gap-2 px-3 py-1.5 rounded-t-lg max-w-[240px] truncate text-xs shadow-sm font-medium";
      tab.innerHTML = `
      <span class="text-sm shrink-0" id="web-devkit-tab-icon">${meta.favicon ? `<img src="${meta.favicon}" class="w-3.5 h-3.5 inline-block" onerror="this.outerHTML='<svg width=\\'12\\' height=\\'12\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\'><circle cx=\\'12\\' cy=\\'12\\' r=\\'10\\'/><path d=\\'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20\\'/></svg>'"/>` : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="inline"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/></svg>'}</span>
      <span class="truncate" id="web-devkit-tab-title">${meta.title}</span>
    `;
      tabStrip.appendChild(tab);
      const deviceControls = document.createElement("div");
      deviceControls.className = "flex items-center gap-1 pb-1";
      const realtimeToggleBtn = document.createElement("button");
      realtimeToggleBtn.className = "px-1.5 py-0.5 rounded text-[10px] transition font-medium flex items-center gap-1 cursor-pointer " + (realtimeEnabled ? "bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30" : "bg-base-surface text-base-muted hover:text-base-primary");
      realtimeToggleBtn.innerHTML = realtimeEnabled ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> \u26A1 Real-Time' : "\u26A1 Real-Time: OFF";
      realtimeToggleBtn.title = "\u0420\u0435\u043D\u0434\u0435\u0440\u0438\u043D\u0433 \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043F\u0440\u0438 \u0432\u0432\u043E\u0434\u0435 \u0432 Monaco Editor (Real-Time Keystroke Rendering)";
      realtimeToggleBtn.onclick = () => {
        realtimeEnabled = !realtimeEnabled;
        if (realtimeEnabled) {
          scheduleRealtimeUpdate();
        }
        renderPreviewUI(container);
      };
      deviceControls.appendChild(realtimeToggleBtn);
      const createDeviceBtn = (mode, label, title) => {
        const btn = document.createElement("button");
        btn.className = "px-1.5 py-0.5 rounded text-[10px] transition font-medium cursor-pointer " + (deviceMode === mode ? "bg-accent text-gray-900 font-bold" : "hover:bg-base-surface text-base-muted");
        btn.textContent = label;
        btn.title = title;
        btn.onclick = () => {
          deviceMode = mode;
          updateFrameSize();
          renderPreviewUI(container);
        };
        return btn;
      };
      deviceControls.appendChild(createDeviceBtn("responsive", "Full", "\u041F\u043E\u043B\u043D\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430"));
      deviceControls.appendChild(createDeviceBtn("desktop", "1280", "Desktop (1280px)"));
      deviceControls.appendChild(createDeviceBtn("tablet", "768", "Tablet (768px)"));
      deviceControls.appendChild(createDeviceBtn("mobile", "375", "Mobile (375px)"));
      tabStrip.appendChild(deviceControls);
      browserBar.appendChild(tabStrip);
      const navBar = document.createElement("div");
      navBar.className = "web-devkit-nav-bar flex items-center gap-2 px-3 py-1.5";
      const navBtns = document.createElement("div");
      navBtns.className = "flex items-center gap-1 text-base-muted";
      navBtns.innerHTML = `
      <button class="p-1 hover:text-base-primary rounded hover:bg-base-surface cursor-pointer" title="\u041D\u0430\u0437\u0430\u0434">\u2190</button>
      <button class="p-1 hover:text-base-primary rounded hover:bg-base-surface cursor-pointer" title="\u0412\u043F\u0435\u0440\u0435\u0434">\u2192</button>
    `;
      const reloadBtn = document.createElement("button");
      reloadBtn.className = "p-1 hover:text-base-primary rounded hover:bg-base-surface text-accent transition flex items-center justify-center cursor-pointer";
      reloadBtn.title = "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443";
      reloadBtn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/></svg>';
      reloadBtn.onclick = () => refreshPreview();
      navBtns.appendChild(reloadBtn);
      navBar.appendChild(navBtns);
      const addressBox = document.createElement("div");
      addressBox.className = "web-devkit-address-box flex-1 flex items-center gap-2 px-2.5 py-1 rounded-lg font-mono text-[11px] truncate shadow-inner";
      const serverActive = Boolean(serverProcess);
      const hostUrl = serverActive ? `http://${window.location.hostname || "localhost"}:${serverPort}/${file ? file.name : ""}` : `preview://local/${file ? file.name : "index.html"}`;
      const statusBadgeHtml = serverActive ? '<span class="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold font-sans flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> 200 OK (:8085)</span>' : realtimeEnabled ? '<span class="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold font-sans flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> \u26A1 Real-Time</span>' : '<span class="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-base-surface text-base-muted font-sans">Static</span>';
      addressBox.innerHTML = `
      <span class="text-xs text-accent flex items-center">${serverActive ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>'}</span>
      <span class="truncate">${hostUrl}</span>
      ${statusBadgeHtml}
    `;
      navBar.appendChild(addressBox);
      const blueprintsBtn = document.createElement("button");
      blueprintsBtn.id = "web-devkit-blueprints-btn";
      blueprintsBtn.className = "px-2 py-1 rounded text-[11px] transition font-medium flex items-center gap-1.5 bg-base-surface hover:bg-base-surface-hover text-base-primary border border-base-border cursor-pointer shadow-sm";
      blueprintsBtn.title = "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0432\u0435\u0431-\u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432 (Blueprints): Tailwind Landing, Auth, Dashboard, PHP API";
      blueprintsBtn.innerHTML = '<span class="text-xs">\u{1F4D0}</span> \u0428\u0430\u0431\u043B\u043E\u043D\u044B';
      blueprintsBtn.onclick = () => openBlueprintsModal();
      navBar.appendChild(blueprintsBtn);
      const serverBtn = document.createElement("button");
      serverBtn.className = "px-2 py-1 rounded text-[11px] transition font-medium flex items-center gap-1.5 cursor-pointer " + (serverActive ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-base-surface hover:bg-base-surface-hover text-base-primary border border-base-border");
      serverBtn.innerHTML = serverActive ? '<span class="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span> :8085' : '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" class="inline"><polygon points="5 3 19 12 5 21 5 3"/></svg> \u0421\u0435\u0440\u0432\u0435\u0440 :8085';
      serverBtn.onclick = async () => {
        if (serverActive) {
          await stopServer();
        } else {
          await startServer();
        }
        renderPreviewUI(container);
      };
      navBar.appendChild(serverBtn);
      if (serverActive) {
        const openExternalBtn = document.createElement("button");
        openExternalBtn.className = "p-1 hover:bg-base-surface rounded text-base-muted hover:text-base-primary transition flex items-center justify-center cursor-pointer";
        openExternalBtn.title = "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430";
        openExternalBtn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M10 14L21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
        openExternalBtn.onclick = () => {
          window.open(hostUrl, "_blank");
        };
        navBar.appendChild(openExternalBtn);
      }
      browserBar.appendChild(navBar);
      wrapper.appendChild(browserBar);
      if (hasWebFile) {
        const frameContainer = document.createElement("div");
        frameContainer.className = "web-devkit-viewport flex-1 overflow-auto flex items-center justify-center p-2";
        const iframe = document.createElement("iframe");
        iframe.id = "web-devkit-frame";
        iframe.className = "h-full bg-white transition-all duration-200 rounded shadow-2xl border border-base-border";
        iframe.sandbox = "allow-scripts allow-forms allow-modals";
        if (deviceMode === "desktop") iframe.style.width = "1280px";
        else if (deviceMode === "tablet") iframe.style.width = "768px";
        else if (deviceMode === "mobile") iframe.style.width = "375px";
        else iframe.style.width = "100%";
        frameContainer.appendChild(iframe);
        wrapper.appendChild(frameContainer);
        container.appendChild(wrapper);
        loadIframeContent(iframe);
      } else {
        const launchpad = document.createElement("div");
        launchpad.className = "web-devkit-viewport flex-1 flex flex-col items-center justify-center p-6 text-center overflow-auto";
        launchpad.innerHTML = `
        <div class="web-devkit-card max-w-md p-6 rounded-2xl shadow-2xl text-left">
          <div class="flex items-center space-x-3 mb-4">
            <span class="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/></svg>
            </span>
            <div>
              <h3 class="text-base font-bold text-base-primary">Web DevKit v1.5.0</h3>
              <p class="text-xs text-base-muted">\u0416\u0438\u0432\u043E\u0439 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440, Chrome-\u0441\u0438\u043C\u0443\u043B\u044F\u0446\u0438\u044F, DOM-\u043B\u0438\u043D\u0442\u0435\u0440 \u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u044B</p>
            </div>
          </div>
          <div class="p-3 mb-4 rounded-xl bg-base-default border border-base-border text-xs text-base-secondary">
            <span class="text-base-muted">\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0444\u0430\u0439\u043B:</span> 
            <span class="font-mono text-accent font-semibold">${file ? file.name : "\u0444\u0430\u0439\u043B \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442"}</span>
            <div class="mt-1 text-[11px] text-base-muted">
              ${file ? "\u0424\u0430\u0439\u043B \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0432\u0435\u0431-\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435\u0439. \u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D:" : "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 HTML/PHP \u0444\u0430\u0439\u043B."}
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2.5 mb-4">
            <button id="devkit-create-html" class="p-3 rounded-xl bg-accent/15 border border-accent/30 hover:bg-accent/25 text-accent font-semibold text-xs flex flex-col items-center text-center transition cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mb-1"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
              <span>\u0421\u043E\u0437\u0434\u0430\u0442\u044C index.html</span>
              <span class="text-[10px] text-base-muted font-normal mt-0.5">HTML5 + Tailwind CDN</span>
            </button>
            <button id="devkit-create-php" class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/30 hover:bg-purple-500/25 text-purple-300 font-semibold text-xs flex flex-col items-center text-center transition cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mb-1"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10M6 10h10"/></svg>
              <span>\u0421\u043E\u0437\u0434\u0430\u0442\u044C index.php</span>
              <span class="text-[10px] text-base-muted font-normal mt-0.5">PHP \u0441\u043A\u0440\u0438\u043F\u0442 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C</span>
            </button>
          </div>
          <button id="devkit-open-blueprints" class="w-full py-2 px-3 rounded-xl bg-base-surface hover:bg-base-surface-hover border border-base-border text-base-primary font-medium text-xs flex items-center justify-center gap-2 transition cursor-pointer">
            <span>\u{1F4D0}</span> \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432 (Blueprints)
          </button>
        </div>
      `;
        wrapper.appendChild(launchpad);
        container.appendChild(wrapper);
        const htmlBtn = wrapper.querySelector("#devkit-create-html");
        if (htmlBtn) {
          htmlBtn.onclick = async () => {
            const starterHtml = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\u041C\u043E\u0439 \u0441\u0430\u0439\u0442 \u2014 Web DevKit</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="bg-gray-900 text-gray-100 min-h-screen flex items-center justify-center p-6">
  <div class="max-w-md w-full p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 text-center">
    <div class="text-5xl mb-4">\u{1F680}</div>
    <h1 class="text-2xl font-bold text-white mb-2">Web DevKit \u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442!</h1>
    <p class="text-gray-400 text-sm mb-6">\u0416\u0438\u0432\u043E\u0439 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 HTML & CSS \u043F\u0440\u044F\u043C\u043E \u0432\u043D\u0443\u0442\u0440\u0438 Config Studio.</p>
    <button class="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-gray-900 font-bold rounded-xl shadow-lg transition" onclick="alert('\u041A\u043D\u043E\u043F\u043A\u0430 \u043D\u0430\u0436\u0430\u0442\u0430!')">
      \u041D\u0430\u0436\u043C\u0438 \u043C\u0435\u043D\u044F!
    </button>
  </div>
</body>
</html>`;
            await window.ConfigStudio.createFile("index.html", starterHtml);
            window.ConfigStudio.showNotification("\u0424\u0430\u0439\u043B index.html \u0441\u043E\u0437\u0434\u0430\u043D!", "success");
          };
        }
        const phpBtn = wrapper.querySelector("#devkit-create-php");
        if (phpBtn) {
          phpBtn.onclick = async () => {
            const starterPhp = '<?php\nheader("Content-Type: text/html; charset=utf-8");\n$time = date("H:i:s d.m.Y");\n$phpVersion = phpversion();\n?>\n<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <title>PHP \u0421\u0435\u0440\u0432\u0435\u0440 \u2014 Web DevKit</title>\n  <script src="https://cdn.tailwindcss.com"><\/script>\n</head>\n<body class="bg-slate-900 text-white min-h-screen flex items-center justify-center p-6">\n  <div class="max-w-md p-6 bg-slate-800 rounded-2xl border border-slate-700 shadow-xl text-center">\n    <div class="text-4xl mb-3">\u{1F418}</div>\n    <h2 class="text-xl font-bold mb-2">PHP \u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435</h2>\n    <p class="text-sm text-slate-300 mb-4">\u0412\u0440\u0435\u043C\u044F \u0441\u0435\u0440\u0432\u0435\u0440\u0430: <span class="font-mono text-emerald-400"><?= $time ?></span></p>\n    <p class="text-xs text-slate-400">\u0412\u0435\u0440\u0441\u0438\u044F PHP: <?= $phpVersion ?></p>\n  </div>\n</body>\n</html>';
            await window.ConfigStudio.createFile("index.php", starterPhp);
            window.ConfigStudio.showNotification("\u0424\u0430\u0439\u043B index.php \u0441\u043E\u0437\u0434\u0430\u043D! \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0432\u044B\u0448\u0435 \u0434\u043B\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F PHP.", "info");
          };
        }
        const blueprintsLaunchpadBtn = wrapper.querySelector("#devkit-open-blueprints");
        if (blueprintsLaunchpadBtn) {
          blueprintsLaunchpadBtn.onclick = () => openBlueprintsModal();
        }
      }
    }
    function updateFrameSize() {
      const iframe = document.getElementById("web-devkit-frame");
      if (!iframe) return;
      if (deviceMode === "desktop") iframe.style.width = "1280px";
      else if (deviceMode === "tablet") iframe.style.width = "768px";
      else if (deviceMode === "mobile") iframe.style.width = "375px";
      else iframe.style.width = "100%";
    }
    function getCurrentEditorContent() {
      try {
        const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
        if (editor && typeof editor.getValue === "function") {
          const val = editor.getValue();
          if (typeof val === "string") return val;
        }
      } catch (_) {
      }
      if (typeof window.ConfigStudio.getActiveContent === "function") {
        try {
          const val = window.ConfigStudio.getActiveContent();
          if (typeof val === "string") return val;
        } catch (_) {
        }
      }
      const file = window.ConfigStudio.getActiveFile ? window.ConfigStudio.getActiveFile() : null;
      return file ? file.content || "" : "";
    }
    function applyContentToIframe(iframe, htmlContent) {
      if (!iframe) return;
      let scrollX = 0;
      let scrollY = 0;
      try {
        if (iframe.contentWindow) {
          scrollX = iframe.contentWindow.scrollX || iframe.contentWindow.pageXOffset || 0;
          scrollY = iframe.contentWindow.scrollY || iframe.contentWindow.pageYOffset || 0;
        }
      } catch (_) {
      }
      iframe.srcdoc = htmlContent;
      const restoreScroll = () => {
        try {
          if (iframe.contentWindow) {
            iframe.contentWindow.scrollTo(scrollX, scrollY);
          }
        } catch (_) {
        }
      };
      iframe.onload = restoreScroll;
      setTimeout(restoreScroll, 40);
    }
    function loadIframeContent(iframe, overrideContent) {
      const file = window.ConfigStudio.getActiveFile();
      if (!file) return;
      const lower = (file.path || file.name || "").toLowerCase();
      const isPhp = lower.endsWith(".php") || lower.endsWith(".phtml");
      if (serverProcess) {
        const filename = file.name;
        iframe.src = "http://" + (window.location.hostname || "localhost") + ":" + serverPort + "/" + filename;
      } else {
        if (isPhp) {
          iframe.srcdoc = `
          <!DOCTYPE html>
          <html>
          <head><meta charset="utf-8"><script src="https://cdn.tailwindcss.com"><\/script></head>
          <body class="bg-gray-900 text-white flex flex-col items-center justify-center h-screen p-6 text-center font-sans">
            <div class="max-w-sm p-6 bg-gray-800 rounded-2xl border border-gray-700 shadow-xl">
              <div class="text-4xl mb-3">\u{1F418}</div>
              <h3 class="text-base font-bold mb-2">\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043F\u0443\u0441\u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0430</h3>
              <p class="text-xs text-gray-400 mb-4">\u0414\u043B\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F PHP \u0441\u043A\u0440\u0438\u043F\u0442\u043E\u0432 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0435\u0440 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0432 \u043F\u0430\u043D\u0435\u043B\u0438 \u0441\u0432\u0435\u0440\u0445\u0443.</p>
              <div class="text-[11px] font-mono text-emerald-400 bg-gray-900 p-2 rounded">php -S 127.0.0.1:8085</div>
            </div>
          </body>
          </html>
        `;
        } else {
          const content = typeof overrideContent === "string" ? overrideContent : getCurrentEditorContent() || file.content || "";
          applyContentToIframe(iframe, content);
        }
      }
    }
    function refreshPreview() {
      const iframe = document.getElementById("web-devkit-frame");
      if (iframe) loadIframeContent(iframe);
    }
    function scheduleRealtimeUpdate() {
      if (!previewActive || !realtimeEnabled) return;
      if (realtimeDebounceTimer) {
        clearTimeout(realtimeDebounceTimer);
      }
      realtimeDebounceTimer = setTimeout(() => {
        performRealtimeUpdate();
      }, 75);
    }
    function performRealtimeUpdate() {
      const iframe = document.getElementById("web-devkit-frame");
      if (!iframe) return;
      const file = window.ConfigStudio.getActiveFile();
      if (!file || !isWebFile(file)) return;
      const lower = (file.path || file.name || "").toLowerCase();
      const isPhp = lower.endsWith(".php") || lower.endsWith(".phtml");
      if (serverProcess && isPhp) return;
      const content = getCurrentEditorContent();
      const meta = extractPageMeta(content);
      const tabTitleEl = document.getElementById("web-devkit-tab-title");
      if (tabTitleEl && meta.title) {
        tabTitleEl.textContent = meta.title;
      }
      if (!isPhp) {
        applyContentToIframe(iframe, content);
      }
    }
    function bindEditorRealtimeListener() {
      const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
      if (!editor) return false;
      if (activeModelListener && typeof activeModelListener.dispose === "function") {
        try {
          activeModelListener.dispose();
        } catch (_) {
        }
        activeModelListener = null;
      }
      if (activeAutocloseListener && typeof activeAutocloseListener.dispose === "function") {
        try {
          activeAutocloseListener.dispose();
        } catch (_) {
        }
        activeAutocloseListener = null;
      }
      if (activeLinterInstance && typeof activeLinterInstance.dispose === "function") {
        try {
          activeLinterInstance.dispose();
        } catch (_) {
        }
        activeLinterInstance = null;
      }
      const model = typeof editor.getModel === "function" ? editor.getModel() : null;
      if (model && typeof model.onDidChangeContent === "function") {
        activeModelListener = model.onDidChangeContent(() => {
          scheduleRealtimeUpdate();
        });
      } else if (typeof editor.onDidChangeModelContent === "function") {
        activeModelListener = editor.onDidChangeModelContent(() => {
          scheduleRealtimeUpdate();
        });
      }
      activeAutocloseListener = registerAutoClosingTags(editor);
      activeLinterInstance = registerDomLinter(editor);
      if (typeof editor.onDidChangeModel === "function" && !editorModelChangeBound) {
        editorModelChangeBound = true;
        editor.onDidChangeModel(() => {
          bindEditorRealtimeListener();
          if (previewActive) {
            const container = document.getElementById("web-devkit-preview-panel");
            if (container) renderPreviewUI(container);
          }
        });
      }
      return Boolean(activeModelListener);
    }
    function initEditorRealtime() {
      if (!bindEditorRealtimeListener()) {
        let attempts = 0;
        const timer = setInterval(() => {
          attempts++;
          if (bindEditorRealtimeListener() || attempts >= 20) {
            clearInterval(timer);
          }
        }, 350);
      }
    }
    async function startServer() {
      try {
        window.ConfigStudio.showNotification("\u0417\u0430\u043F\u0443\u0441\u043A PHP/Web \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043D\u0430 \u043F\u043E\u0440\u0442\u0443 8085...", "info");
        const proc = await window.ConfigStudio.startProcess({
          pluginId,
          command: "php",
          args: ["-S", "127.0.0.1:" + serverPort],
          port: serverPort
        });
        serverProcess = proc;
        window.ConfigStudio.showNotification("\u0421\u0435\u0440\u0432\u0435\u0440 PHP \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u043F\u0443\u0449\u0435\u043D \u043D\u0430 \u043F\u043E\u0440\u0442\u0443 " + serverPort, "success");
        refreshPreview();
      } catch (err) {
        try {
          const proc = await window.ConfigStudio.startProcess({
            pluginId,
            command: "python",
            args: ["-m", "http.server", String(serverPort), "--bind", "127.0.0.1"],
            port: serverPort
          });
          serverProcess = proc;
          window.ConfigStudio.showNotification("\u0421\u0435\u0440\u0432\u0435\u0440 Python \u0437\u0430\u043F\u0443\u0449\u0435\u043D \u043D\u0430 \u043F\u043E\u0440\u0442\u0443 " + serverPort, "success");
          refreshPreview();
        } catch (err2) {
          window.ConfigStudio.showNotification("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0435\u0440\u0432\u0435\u0440: " + (err.message || err), "error");
        }
      }
    }
    async function stopServer() {
      if (serverProcess && serverProcess.id) {
        await window.ConfigStudio.stopProcess(serverProcess.id);
        serverProcess = null;
        window.ConfigStudio.showNotification("\u0421\u0435\u0440\u0432\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D", "info");
        refreshPreview();
      }
    }
    window.ConfigStudio.onFileSave((file) => {
      if (previewActive) refreshPreview();
    });
    window.ConfigStudio.onFileOpen((file) => {
      bindEditorRealtimeListener();
      if (previewActive) {
        const container = document.getElementById("web-devkit-preview-panel");
        if (container) renderPreviewUI(container);
      }
    });
    initEditorRealtime();
    console.log("[WebDevKit v1.5.0] Plugin loaded with Real-Time Keystroke Rendering, Chrome Browser Preview, HTML5/PHP Dictionaries, Auto-Closing Tags, DOM Linter, and Blueprints.");
  })();
})();
