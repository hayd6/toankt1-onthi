'use strict';
function templateText(s) {
  return s
    .split('$')
    .map((part, i) => (i % 2 ? math(part) : esc(part).replace(/\[([^\]]+)\]/g, '<mark>[$1]</mark>')))
    .join('');
}
function studyTools(e) {
  const h = e.help;
  // Prefer the same sub-type, for example a different square root in Taylor.
  const peers = bank[e.id].items
    .map((q) => (e.online ? alternatives[q.key] : q))
    .filter((q) => q.key !== e.key && q.help.frame === h.frame);
  const same = peers.filter(
    (q) =>
      q.model?.kind === e.model?.kind &&
      q.model?.exp === e.model?.exp &&
      q.model?.type === e.model?.type &&
      q.model?.demandSquared === e.model?.demandSquared,
  );
  const choices = same.length ? same : peers;
  const other = choices.find((q) => q.i > e.i) || choices[0];
  const pair = other
    ? `<div class="values"><b>Đổi sang bài ${pad(other.i + 1)} cùng khung</b>${format(other.help.values)}<button class="link" data-act="go:${other.key}">Thử bài ${pad(other.i + 1)} ${svg('ArrowRight', 15)}</button></div>`
    : h.variant
      ? `<div class="values"><b>${e.variant ? 'Cách áp dụng' : 'Ví dụ đổi số'}</b>${format(h.variant)}</div>`
      : '';

  const entries = [
    [
      'Khung thay số',
      'NotebookPen',
      `<b>Thay các chỗ trong ngoặc vuông theo đề mới</b>${h.frame
        .split('|')
        .map((s) => '<p>' + templateText(s) + '</p>')
        .join('')}<div class="values"><b>Áp vào bài ${pad(e.i + 1)}</b>${format(h.values)}</div>${pair}`,
    ],
    [
      'Công thức liên quan',
      'BookOpen',
      previewRules(e) +
        `<small>${esc(e.online ? 'Tham khảo trên mạng · ' + handbookNames[sources[e.id][4]] : refsFor(e)[0][3])}</small>`,
    ],
    ['Mẹo nhớ và ví dụ', 'Lightbulb', format(h.memory)],
  ];
  return `<div class="studyTools">${entries.map(([name, icon, body]) => `<details class="aid"><summary>${svg(icon, 17)}${name}${svg('ChevronDown', 16)}</summary><div class="aidText">${body}</div></details>`).join('')}</div>`;
}
function formulaList(e, active, selected = '') {
  const keys = [
    ...new Set(
      [
        active,
        ...(linked[ruleFor(e, active).id] || linked[active] || '').split(' '),
        ...e.steps.map((s) => s[5]),
      ].filter(Boolean),
    ),
  ];
  return keys
    .filter((id, i) => keys.findIndex((key) => ruleFor(e, key).id === ruleFor(e, id).id) === i)
    .map((id, i) => {
      const r = ruleFor(e, id);
      if (!r) throw Error('Unknown rule ' + id);
      const content = `<div class="eq">${math(r.tex, true)}</div>`;
      return `${i === 1 ? '<h4 class="also">Công thức liên quan</h4>' : ''}<section class="lawCard ${i === 0 ? 'lawActive' : ''}"><b>${i === 0 ? 'Đang dùng · ' : ''}${r.title}</b>${content}${i === 0 && selected && selected !== r.tex ? `<div class="applied"><small>Dòng bạn vừa chọn</small><div class="eq">${math(selected, true)}</div></div>` : ''}<p>${r.why}</p><small>${e.online ? 'Tham khảo trên mạng · ' + handbookNames[sources[e.id][4]] : r.ref}</small></section>`;
    })
    .join('');
}
function previewRules(e) {
  const ids = [...new Set(e.steps.map((s) => s[5]))];
  return ids
    .map(
      (id) =>
        `<button class="referenceLine" data-act="formulas:${e.key}:${id}"><b>${ruleFor(e, id).title}</b><span class="eq">${math(ruleFor(e, id).tex, true)}</span></button>`,
    )
    .join('');
}
function studyList(text, className = '', linkText) {
  const items = text.split('|').flatMap((part) => {
    if (part.startsWith('@')) return [part];
    // A sentence boundary outside inline math. Keep decimal points and the dots in abbreviations.
    const segments = part.split('$');
    const lines = [''];
    for (let i = 0; i < segments.length; i++) {
      if (i % 2) {
        lines[lines.length - 1] += '$' + segments[i] + '$';
        continue;
      }
      const pieces = segments[i].replaceAll('{,}', ',').split(/(?<=[.!?])\s+(?=[\p{Lu}“])/u);
      lines[lines.length - 1] += pieces[0];
      lines.push(...pieces.slice(1));
    }
    return lines.map((line) => line.trim()).filter(Boolean);
  });
  return (
    '<ul class="studyList ' +
    className +
    '">' +
    items
      .map(
        (line) =>
          '<li>' +
          (linkText && !line.startsWith('@')
            ? '<p>' +
              line
                .split('$')
                .map((part, i) => (i % 2 ? math(part) : linkText(part)))
                .join('') +
              '</p>'
            : format(line)) +
          '</li>',
      )
      .join('') +
    '</ul>'
  );
}
function noteText(text, linkText = fractionText) {
  return studyList(text, 'inBrackets', linkText);
}
function stepAction(e, i) {
  return 'formulas:' + e.key + (i ? ':' + e.steps[i][5] : '');
}
function rowNotation(tex) {
  return tex.replace(/(d_\{?\d+\}?)\\leftarrow/g, '$1\\mathrel{:=}');
}
function paperMath(e, i, line, tex, display, css) {
  if (css === 'general') return math(tex, display);
  if (display && e.id === 'power' && i === 0) {
    const { p, q } = e.model;
    for (const [index, value] of [
      [1, p],
      [2, q],
    ]) {
      const pattern = new RegExp('\\\\lambda_\\{?' + index + '\\}?=' + value + '(?!\\d)');
      tex = tex.replace(
        pattern,
        (match) => match.slice(0, match.indexOf('=') + 1) + traceTerm('power-source-' + index, String(value)),
      );
    }
  }
  tex = markEigenVector(e, i, tex);
  if (display && e.steps[i].traceRows) tex = traceMatrix(tex, 'line-' + i, e.steps[i].traceRows);
  if (!tex.includes('\\htmlData') && !css && e.id) {
    if (display) tex = comparedLine(e, i, line, tex).tex;
  }
  return traceMath(rowNotation(tex), display);
}
function formulaBlock(e, i, body, css = '', draw) {
  const rule = ruleFor(e, e.steps[i][5]);
  const action = stepAction(e, i);
  return body
    .split('|')
    .map((s, line) =>
      s.startsWith('@')
        ? '<button type="button" class="eq tapMath ' +
          css +
          '" data-act="' +
          action +
          '" title="' +
          rule.title +
          ' · Xem công thức">' +
          (draw ? draw(line, 0, s.slice(1), true) : paperMath(e, i, line, s.slice(1), true, css)) +
          '</button>'
        : '<p>' +
          s
            .split('$')
            .map((part, j) =>
              j % 2
                ? '<button type="button" class="tapInline" data-act="' +
                  action +
                  '" title="' +
                  rule.title +
                  ' · Xem công thức">' +
                  (draw ? draw(line, j, part, false) : paperMath(e, i, line, part, false, css)) +
                  '</button>'
                : esc(part),
            )
            .join('') +
          '</p>',
    )
    .join('');
}
function headingForStep(e, i) {
  return `<h4>${e.steps[i][0]}<button class="lookup" data-act="${stepAction(e, i)}">${svg('BookOpen', 14)} Tra công thức</button></h4>`;
}
function isChain(s) {
  return s?.[1].startsWith('@(A\\mid B)=') || s?.[1].startsWith('@\\xrightarrow');
}
function chainView(e, start, end, count, coach) {
  const ops = e.steps.slice(start, end);
  const group = ops
    .map(
      (s, index) =>
        `<div class="step chainItem"><div class="paper"><div data-trace="paper-step-${start + index}">${formulaBlock(e, start + index, s[1])}</div></div></div>`,
    )
    .join('');
  const guide = ops
    .map(
      (s, index) =>
        '<section class="explain">' +
        headingForStep(e, start + index) +
        mirrored(formulaBlock(e, start + index, s[1])) +
        (index === 1
          ? '<p><b>:= nghĩa là cập nhật dòng.</b> Tính vế phải bằng các dòng cũ, rồi ghi đè dòng bên trái. Ví dụ d₂ := d₁ + d₂ thì chỉ dòng 2 đổi. Mũi tên dài giữa hai ma trận vẫn chỉ thứ tự bài làm.</p>'
          : '') +
        traceGauss(s, start + index) +
        noteText(s[4]) +
        coach.at(start + index) +
        '</section>',
    )
    .join('');
  return `<section class="matrixRun samplePower"><div class="stepNo">${count}</div><div class="stepContent"><div class="matrixLead">${inline(ops[0][3])}</div>
 <div class="chainRules">${[...new Set(ops.map((s) => s[5]))].map((id) => `<button data-act="formulas:${e.key}:${id}">${math(ruleFor(e, id).tex)}</button>`).join('')}</div>
 <div class="stepColumns pair"><div class="matrixChain">${group}</div><div class="matrixGuide">${guide}</div></div></div></section>`;
}
function paperSteps(e, withNotes, inside = false) {
  const coach = beginner(e);
  const book = e.id && !inside && e.key !== 'power-0' ? routeBook(e) : null;
  if (book) book.question();
  let rows = '',
    count = 0;
  const used = new Set();
  for (let i = 0; i < e.steps.length; i++) {
    const [title, body, , lead, detail, id] = e.steps[i];
    if (e.key === 'power-0' && !e.online && !inside && !e.exam) {
      if (i === 0)
        rows +=
          '<div class="exampleKey"><b>Mẫu cố định</b><strong>Số thay vào hoặc tính được</strong><span>Nhấn số màu cam bên phải để tìm ô tương ứng bên trái.</span></div>';
      rows += powerExample(e, i, coach);
      continue;
    }
    const mapped =
      id === 'normal' && e.id === 'power'
        ? tracePower(e)
        : id === 'normal' && e.id === 'eigen' && /@\\lVert v_1\\rVert=/.test(body)
          ? traceEigenNorm(e, body)
          : null;
    const links = mapped || book ? null : substitutionLinks(e, i, body);
    const jumpLinks = links?.worked?.length
      ? '<details class="stepValues"><summary>Số đang thế trong dòng này</summary>' +
        traceButtons(links.worked.map((point) => [point.value, point.id])) +
        '</details>'
      : '';
    count++;
    if (isChain(e.steps[i])) {
      let end = i + 1;
      while (end < e.steps.length && e.steps[end][1].startsWith('@\\xrightarrow')) end++;
      rows += chainView(e, i, end, count, coach);
      i = end - 1;
      continue;
    }
    const rule = ruleFor(e, id);
    const show = onPaper(e, e.steps[i], used);
    used.add(id);
    if (book) {
      rows += lessonRow(e, i, book, mapped, coach, lead, show, rule, count);
      continue;
    }
    rows += `<div class="step"><div class="stepNo">${count}</div><div class="stepContent">${headingForStep(e, i)}
 <div class="stepColumns"><div class="paper" data-trace="paper-step-${i}">${format(lead)}${show ? formulaBlock(e, i, '@' + rule.tex, 'general') : ''}${formulaBlock(e, i, mapped?.paper || body)}</div>
 <div class="explain">${traceButtons([['Dòng trình bày tương ứng', 'paper-step-' + i]])}${mapped?.explain || ''}${noteText(detail, links?.linkText)}${jumpLinks}${coach.at(i)}</div></div></div></div>`;
  }
  const gauss = e.steps.some(isChain);
  return `<div class="worked">${inside ? '' : studyTools(e)}
 ${gauss && !inside ? `<button class="sampleLink" data-act="sample">${svg('BookOpen', 16)} Xem ví dụ Gauss 04.01.1.074 ${svg('ArrowRight', 14)}</button>` : ''}
 <div class="copyInfo"><b>Trình bày thi</b><span>Giải thích và chỗ lấy số</span></div><div class="steps ${withNotes ? '' : 'noNotes'}">${book ? '<div class="exampleKey"><b>Khung cố định</b><strong>Số thay vào hoặc tính được</strong><span>Nhấn số màu cam bên phải để phóng to đúng vị trí.</span></div>' + changedTask(e) + firstSubstitution(e) + (specialRead[e.key] && !e.online ? '<aside class="readProblem"><b>Chỗ dễ nhầm ở câu này</b>' + studyList(specialRead[e.key]) + '</aside>' : '') : ''}${coach.html}${rows}</div>
 <div class="result"><h4>${svg('CircleCheck', 19)}Kết luận</h4>${format(e.answer.trim())}</div></div>`;
}
const sheetIds = {
  save: 'save',
  loan: 'growth',
  profit: 'profit',
  elastic: 'elastic',
  stock: 'inventory',
  margin: 'diff',
  taylor: 'taylor',
  surplus: 'cs',
  willing: 'wtp',
  cost: 'total',
  sub: 'sub',
  parts: 'parts',
  improper: 'imp',
  eigen: 'eig',
  power: 'power',
  param: 'minor',
  rank: 'invert',
  market: 'market',
  income: 'income',
  shop: 'bill',
};
const workedExample = {
  key: 'sample',
  steps: exampleSteps,
  answer: T`Hệ có nghiệm duy nhất $(x_1,x_2,x_3)=(3,-2,1)$.`,
};
function showGaussExample() {
  dialog(
    'Ví dụ Gauss · 04.01.1.074',
    `<div class="sampleBody"><p>Giải hệ bằng phương pháp Gauss.</p><div class="eq">${math(asSystem(exampleRows, exampleNames), true)}</div>
 <label class="switch"><input type="checkbox" class="sampleNotes" checked><i></i>Giải thích trong ngoặc</label>${paperSteps(workedExample, true, true)}</div>`,
  );
  popup.scrollTop = 0;
}
const lawDialog = document.createElement('dialog');
lawDialog.id = 'lawDialog';
document.body.append(lawDialog);
function showLaw(e, id, origin) {
  const rule = id || e.steps[0][5];
  const target = origin.closest('.paper,.explain,.chainRules')?.querySelector('.general') || origin;
  const selected = (origin.querySelector('annotation')?.textContent || '').replace(
    /\\htmlData\{trace=[\w-]+\}\{((?:[^{}]|\{,\})*)\}/g,
    '$1',
  );
  origin.classList.add('currentFormula');
  target.classList.add('currentFormula');
  lawDialog.innerHTML = `<div class="dialogTitle"><h2>Tra công thức</h2><button class="iconBtn" aria-label="Đóng" autofocus>${svg('X')}</button></div><div class="lawBody">${formulaList(e, rule, selected)}</div>`;
  lawDialog.querySelector('button').onclick = () => lawDialog.close();
  lawDialog.showModal();
  lawDialog.scrollTop = 0;
  lawDialog.onclose = () => {
    target.classList.remove('currentFormula');
    origin.classList.remove('currentFormula');
  };
}
lawDialog.addEventListener('click', (ev) => {
  if (ev.target === lawDialog) lawDialog.close();
});
