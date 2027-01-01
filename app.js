'use strict';
const app = document.querySelector('#app');
const popup = document.querySelector('#popup');
const header = document.querySelector('#header');
const topics = Object.values(bank);
const questions = topics.flatMap((t) => t.items);
const byKey = Object.fromEntries(questions.map((e) => [e.key, e]));
const route = ['save-0', 'surplus-0', 'market-0', 'profit-0', 'eigen-0', 'parts-0'];
const exams = [
  ['Đề giữa kỳ 2026', 'save-1 profit-0 surplus-0 parts-1 eigen-0 market-0'],
  ['Đề ôn 03', 'save-3 profit-1 willing-0 sub-0 eigen-1 shop-0'],
  ['Đề ôn 04', 'loan-0 elastic-0 surplus-1 taylor-0 rank-0 market-2'],
  ['Đề ôn 05', 'loan-1 stock-0 willing-1 sub-1+parts-2 param-0 income-0'],
  ['Đề ôn 06', 'save-0 profit-2 cost-0 parts-0 power-0 income-1'],
  ['Đề ôn 07', 'save-2 elastic-1 surplus-2 taylor-1 param-1 market-1'],
  ['Đề dự đoán 01', 'save-9 profit-4 surplus-3 parts-6 eigen-4 market-3'],
  ['Đề dự đoán 02', 'loan-2 elastic-3 willing-2 taylor-3 param-3 income-3'],
  ['Đề dự đoán 03', 'save-7 profit-7 surplus-6 improper-8 rank-4 shop-3'],
].map(([name, keys], id) => ({
  id,
  name,
  groups: keys.split(' ').map((k) => k.split('+').map((key) => byKey[key])),
}));
const tabs = [
  ['study', 'BookOpen', 'Ôn theo dạng'],
  ['exams', 'ClipboardList', 'Thi thử'],
  ['sheet', 'NotebookPen', 'Sổ công thức'],
  ['analysis', 'ChartColumn', 'Phân tích đề'],
];
const chapterIcons = ['', 'TrendingUp', 'SquareFunction', 'Sigma', 'Grid2x2'];
const stateKey = 'toankt1-study-v1';
let data = { done: [], saved: [], last: 'save-0', notes: true, fast: false, exam: null };
try {
  Object.assign(data, JSON.parse(localStorage.getItem(stateKey) || '{}'));
} catch {}
let tab = 'study',
  item = byKey[location.hash.slice(1)] || byKey[data.last] || byKey['save-0'];
let showHelp = false,
  showAnswer = false,
  solved = !!byKey[location.hash.slice(1)],
  query = '',
  closed = new Set(),
  drawer = false;
let examID = null;
const svg = (name, size = 18) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[
    name
  ]
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .filter(([k]) => k !== 'key')
          .map(([k, v]) => `${k}="${v}"`)
          .join(' ')}/>`
    )
    .join('')}</svg>`;
const math = (s, display = false) =>
  katex.renderToString(s, { throwOnError: true, strict: false, displayMode: display, output: 'htmlAndMathml' });
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const inline = (s) =>
  s
    .split('$')
    .map((part, i) => (i % 2 ? math(part) : esc(part)))
    .join('');
const format = (s) =>
  s
    .split('|')
    .map((line) =>
      line.startsWith('@') ? `<div class="eq">${math(line.slice(1), true)}</div>` : `<p>${inline(line)}</p>`
    )
    .join('');
const iconBtn = (action, name, label, extra = '', size = 19) =>
  `<button class="iconBtn ${extra}" data-act="${action}" aria-label="${label}" title="${label}">${svg(name, size)}</button>`;
const has = (key, field = 'done') => data[field].includes(key);
const save = () => {
  try {
    localStorage.setItem(stateKey, JSON.stringify(data));
  } catch {
    notify('Trình duyệt đang chặn lưu tiến độ.');
  }
};
const pad = (x) => String(x).padStart(2, '0');
let toastTimer;
function notify(s) {
  const el = document.querySelector('#toast');
  el.textContent = s;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2400);
}
function persistToggle(field, key) {
  const list = data[field],
    idx = list.indexOf(key);
  if (idx < 0) list.push(key);
  else list.splice(idx, 1);
  save();
}
function renderHeader() {
  header.innerHTML = `<div class="frame bar">
    <button class="brand" data-act="tab:study">${logo}<span>Toán Kinh tế <b>1</b></span></button>
    <nav>${tabs.map(([id, icon, text]) => `<button data-act="tab:${id}" class="${id === tab ? 'active' : ''}">${svg(icon)}${text}</button>`).join('')}</nav>
    <button class="saveBtn" data-act="saved">${svg('Bookmark')}Đã lưu <span>${data.saved.length}</span></button>
  </div>`;
}
const clean = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd');
function chapterRows() {
  if (data.fast)
    return `<div class="sprint"><b>6 câu trong 85 phút</b><p>Viết lại một bài mẫu mỗi dạng. Còn 5 phút soát đơn vị và dấu.</p>
  ${route
    .map((key, i) => {
      const e = byKey[key],
        t = bank[e.id];
      return `<button class="route ${item.id === t.id ? 'selected' : ''}" data-act="go:${key}"><span>${has(key) ? svg('Check', 15) : i + 1}</span><div>${t.title}<small>Câu ${t.slot} · ${minutes[t.slot]} phút</small></div></button>`;
    })
    .join('')}</div>`;
  const words = clean(query.trim()).split(/\s+/);
  let html = '';
  for (let c = 1; c <= 4; c++) {
    const rows = topics.filter(
      (t) =>
        t.chapter === c &&
        words.every((w) =>
          clean(
            t.title +
              ' ' +
              t.signal +
              ' ' +
              units[c] +
              ' chương ' +
              c +
              ' ' +
              t.reason +
              ' ' +
              t.items.map((e) => e.src).join(' ') +
              ' ' +
              schoolCues[t.id].flat().join(' ')
          ).includes(w)
        )
    );
    if (!rows.length) continue;
    const open = query || !closed.has(c);
    html += `<section class="chapter c${c}">
      <button class="chapterName" data-act="fold:${c}" aria-expanded="${!!open}"><i>${svg(chapterIcons[c], 17)}</i><span>${c}. ${units[c]}</span>${svg('ChevronDown', 16)}</button>
      ${
        open
          ? rows
              .map((t) => {
                const count = t.items.filter((q) => has(q.key)).length;
                return `<button class="topic ${item.id === t.id ? 'selected' : ''}" data-act="topic:${t.id}"><span class="topicDot ${count === 10 ? 'complete' : ''}">${count === 10 ? svg('Check', 11) : ''}</span><span>${t.title}</span><small>${count}/10</small></button>`;
              })
              .join('')
          : ''
      }
    </section>`;
  }
  return html || `<div class="empty">Không tìm thấy dạng bài.<button data-act="clear">Xóa từ khóa</button></div>`;
}
function sidebar() {
  return `<div id="shade" data-act="closeDrawer"></div><aside id="side">
    <div class="sideHead"><div class="flex"><h2>Nội dung ôn tập</h2>${iconBtn('closeDrawer', 'X', 'Đóng danh mục', 'drawerClose')}
    <span class="count">${data.done.length}/200 câu</span></div>
    <div class="progress"><i style="width:${data.done.length / 2}%"></i></div>
    <label class="search">${svg('Search', 17)}<input id="search" type="search" aria-label="Tìm dạng bài" placeholder="Tìm dạng, từ khóa đề..." value="${esc(query)}"><kbd>/</kbd></label><button class="link cueFind" data-act="finder">${svg('Search', 14)} Tìm theo cách hỏi</button>
    <div class="segments"><button data-act="mode:all" class="${!data.fast ? 'chosen' : ''}">Tất cả</button><button data-act="mode:fast" class="${data.fast ? 'chosen' : ''}">${svg('Zap', 15)}Cấp tốc</button></div>
    </div><div id="chapters">${chapterRows()}</div></aside>`;
}
function hero(t) {
  const hot = core.includes(t.id);
  return `<section class="hero">
    <div class="gridPaper"></div>${drawing(t.chapter)}
    <div class="heroInfo">
      <div class="eyebrow">Chương ${t.chapter}<span>•</span>${units[t.chapter]}</div>
      <h1>${t.title}</h1>
      <div class="heroMeta">
        <button class="priority ${hot ? 'hot' : t.frequency === 0 ? 'light' : ''}" data-act="why" title="Xem căn cứ xếp ưu tiên">${svg(hot ? 'Flame' : t.frequency === 0 ? 'Info' : 'ChartColumn', 15)}${hot ? 'Trọng tâm' : t.frequency === 0 ? 'Dự phòng' : 'Ôn thêm'}</button>
        <span>${svg('FileText', 16)}Câu ${t.slot} · ${number((grading[item.key] || []).reduce((s, a) => s + a[1], 0) || marks[t.slot])} điểm</span>
        <span>${svg('Clock3', 16)}${minutes[t.slot]} phút</span>
      </div>
    </div>
  </section>`;
}
function questionBody(e) {
  return `<div class="problem">${format(e.body)}${e.asks.map((s, i) => `<div class="ask"><b>${'abcd'[i]})</b><div>${format(s)}</div></div>`).join('')}</div>`;
}
function bookmark(key) {
  return iconBtn(
    'bookmark:' + key,
    'Bookmark',
    has(key, 'saved') ? 'Bỏ lưu câu' : 'Lưu câu này',
    has(key, 'saved') ? 'marked' : '',
    21
  );
}
function rubric(e) {
  if (!grading[e.key]) return '';
  return `<div class="rubric"><h4>${svg('ListChecks', 18)} Điểm từng ý</h4><div>${grading[e.key]
    .map(([label, value]) => `<span>${label} <b>${number(value)} đ</b></span>`)
    .join('')}</div></div>`;
}
function solution(e, withNotes = true) {
  const t = bank[e.id];
  return `${methodView(e, withNotes)}
    ${rubric(e)}<div class="pitfall">${svg('TriangleAlert', 18)}<div><b>${e.variant ? 'Nhớ khi đổi đề' : 'Tránh mất điểm'}</b> ${e.variant ? templateText(e.extension || e.help.frame.split('|').at(-1)) : inline(t.trap)}</div></div>`;
}
function tutorial(e) {
  return `<div class="solution" id="solution"><div class="solutionHead"><h3>${svg('BookOpenCheck', 21)}Trình bày bài thi</h3>
    <label class="switch"><input type="checkbox" id="notes" ${data.notes ? 'checked' : ''}><i></i>Giải thích trong ngoặc</label></div>
    ${solution(e, data.notes)}
    <div class="after"><button class="secondary" data-act="done">${svg(has(e.key) ? 'CircleCheck' : 'Circle', 17)}${has(e.key) ? 'Đã làm' : 'Đánh dấu đã làm'}</button>
    <button class="primary" data-act="next">${nextLabel()}${svg('ArrowRight')}</button></div></div>`;
}
function nextLabel() {
  if (data.fast) return item.id === 'parts' ? 'Xem tiến độ' : 'Dạng tiếp theo';
  return item.i === 9 ? (item.id === 'shop' ? 'Xem tiến độ' : 'Dạng tiếp theo') : 'Câu tiếp theo';
}
function studyPanel() {
  const t = bank[item.id];
  return `<div id="focus">
    <section class="exercise panel">
    <div class="pager"><strong>Bài tập</strong><div class="numbers">${t.items.map((e) => `<button aria-label="Bài ${e.i + 1}${has(e.key) ? ', đã làm' : ''}" data-act="select:${e.i}" class="${e.variant ? 'isVariant ' : ''}${e.i === item.i ? 'current' : ''} ${has(e.key) ? 'finished' : ''}" ${e.i === item.i ? 'aria-current="true"' : ''}>${e.i + 1}</button>`).join('')}</div>
    <div class="arrows">${iconBtn('prevItem', 'ChevronLeft', 'Bài trước', item.i === 0 ? 'disabled' : '')}${iconBtn('nextItem', 'ChevronRight', 'Bài sau', item.i === 9 ? 'disabled' : '')}</div></div>
    <div class="qcontent">
      <div class="qhead"><h2>Bài ${pad(item.i + 1)}</h2><span class="source">${item.src}</span>${bookmark(item.key)}</div>
      ${item.variant ? `<p class="variantFrom">Câu dự đoán · Dựa theo ${esc(item.source)}</p>` : ''}
      <h3 class="problemLabel">Đề bài</h3>${traceQuestion(item)}${recognize(item.id)}
      ${showHelp ? `<div class="hint"><h4>Nhận dạng nhanh</h4><p>${item.variant ? templateText(item.extension || item.help.frame.split('|')[0]) : t.signal}</p><p>${item.variant ? '' : recipes[t.id]}</p><b>Dòng đầu tiên nên viết</b>${format(item.steps[0][3].split('|')[0] + '|' + item.steps[0][1].split('|')[0])}</div>` : ''}
      ${showAnswer ? `<div class="result"><h4>${svg('CircleCheck', 18)}Đáp số</h4>${format(item.answer)}</div>` : ''}
      <div class="actions">
        <button class="primary" data-act="solution">${svg('BookOpen', 18)}${solved ? 'Ẩn lời giải' : 'Xem lời giải'}${svg('ChevronDown', 16)}</button>
        <button class="secondary ${showHelp ? 'toggled' : ''}" data-act="hint">${svg('Lightbulb', 18)}Gợi ý</button>
        <button class="textBtn" data-act="answer">${showAnswer ? 'Ẩn đáp số' : 'Đáp số'}</button>
        <button class="done ${has(item.key) ? 'checked' : ''}" data-act="done">${svg(has(item.key) ? 'CircleCheck' : 'Circle', 19)}${has(item.key) ? 'Đã làm' : 'Đánh dấu đã làm'}</button>
      </div>
    </div>
    ${solved ? tutorial(item) : ''}
    </section>
    <div class="tip"><div class="bulb">${svg('Lightbulb', 22)}</div><div><h3>Mẹo nhớ và ví dụ</h3>${format(item.help.memory)}${item.tip ? `<p>${inline(item.tip)}</p>` : ''}</div></div>
    <details class="details panel"><summary>${svg('ChartColumn')}Tần suất và cách nhận dạng<span>${t.frequency}/6 đề</span>${svg('ChevronDown', 16)}</summary><p>${t.reason}</p><p>${t.signal}</p><button class="link" data-act="tab:analysis">Xem bảng phân tích đề ${svg('ArrowRight', 15)}</button></details>
  </div>`;
}
function study() {
  const t = bank[item.id];
  return `<div class="workspace">${sidebar()}<div class="lesson">
  <button data-act="drawer" class="mobileTopics" aria-controls="side" aria-expanded="${drawer}"> <span aria-hidden="true">☰</span> Nội dung ôn tập</button>
  ${hero(t)}${studyPanel()}</div></div>`;
}
function dialog(title, html) {
  popup.innerHTML = `<div class="dialogTitle"><h2>${title}</h2>${iconBtn('close', 'X', 'Đóng')}</div>${html}`;
  popup.showModal();
}
function savedList() {
  const list = data.saved.map((key) => byKey[key]).filter(Boolean);
  dialog(
    'Câu đã lưu',
    list.length
      ? list
          .map(
            (e) =>
              `<div class="savedRow"><button data-act="go:${e.key}"><b>${bank[e.id].title} · Bài ${e.i + 1}</b><small>${e.src}</small></button>${bookmark(e.key)}</div>`
          )
          .join('')
      : `<div class="empty">${svg('Bookmark', 32)}<b>Bạn chưa lưu câu nào</b><p>Nhấn biểu tượng dấu trang ở góc đề bài để xem lại tại đây.</p></div>`
  );
}
function heading(tag, title, description, button = '') {
  return `<div class="pageHeading"><div><div class="eyebrow">${tag}</div><h1>${title}</h1><p>${description}</p></div>${button}</div>`;
}
function analyze() {
  const old = [
    ['TKT1', '1 · Quỹ hưu trí', '2 · Cận biên', '3 · Thu nhập', '6 · Nghịch đảo', '7 · Maclaurin'],
    ['Toan Kinh Tế 1', '1 · Cấp số nhân', '2 · Lợi nhuận', '5 · Thu nhập', '6 · Chéo hóa'],
    ['Toan KT1_', '1 · Tiết kiệm', '2 · Giá bán', '3 · Hệ thuế', '4 · Lũy thừa'],
    ['Toan_KT1_ans', '1 · Co giãn', '2 · Taylor', '3 · Chéo hóa', '4 · Hệ giá'],
    ['toan_KT_1', '1 · Lãi kép', '2 · Chéo hóa', '3 · Chi phí biên', '5 · Hệ tham số'],
    ['ToanKT1_CLC_with_ans', '1 · Trả góp', '2 · Tồn kho', '5 · Hệ giá', '6 · Chéo hóa'],
    ['toanKT1_DT (1)', '1 · Tiết kiệm', '2 · Co giãn', '3 · Doanh thu', '4 · Hạng'],
    ['Toán KT1', '1 · Cận biên', '2 · Khả nghịch', '3 · Chéo hóa'],
    ['Toán KT1 __', '1 · Co giãn', '2 · Lãi kép', '3 · Lũy thừa'],
    ['Toán KT1_CLC', '1 · Tiết kiệm', '2 · Doanh thu', '4 · Hạng', '5 · Hệ giá', '6 · Chéo hóa'],
    ['Toán KT1_DT', '1 · Tiết kiệm', '2 · Co giãn', '4 · Hạng', '5 · Hệ giá', '6 · Chéo hóa'],
  ];
  return `<div class="single">
  ${heading('Định hướng ôn thi', 'Phân tích đề', '5 đề ôn số 03–07 và đề giữa kỳ 2026 cùng có 6 câu tự luận, tổng 10 điểm.', `<button class="primary" data-act="mode:fast">${svg('Zap')}Ôn cấp tốc</button>`)}
  <div class="panel block intro"><h2>Nếu chỉ còn 90 phút</h2><p>Học theo thứ tự dưới đây. Mỗi dạng, đọc lời giải một lần, che lời giải rồi viết lại trên giấy. Dành 5 phút cuối kiểm tra dấu, đơn vị và điều kiện.</p>
  <div class="fastGrid">${route
    .map((k, i) => {
      const t = bank[byKey[k].id];
      return `<button data-act="go:${k}"><span>${i + 1}</span><div>${t.title}<small>${minutes[t.slot]} phút · ${number(marks[t.slot])} điểm</small></div>${svg(has(k) ? 'CircleCheck' : 'ArrowRight', 16)}</button>`;
    })
    .join('')}</div></div>
  <div class="panel block"><h2>Dạng nào xuất hiện nhiều?</h2>
  <p>Mỗi cột là một đề. Bấm vào dấu tích để mở đúng bài. Đếm theo yêu cầu chính từng câu. Câu 4 đề 05 có hai tích phân riêng, mỗi ý được ghi ở một dòng. Tần suất này chỉ mô tả sáu đề mẫu.</p>
  <div class="tablewrap"><table><thead><tr><th>Dạng bài</th><th>Số đề</th>${['GK', '03', '04', '05', '06', '07'].map((n) => `<th>${n}</th>`).join('')}</tr></thead><tbody>
  ${[...topics]
    .sort((a, b) => b.frequency - a.frequency)
    .map(
      (t) =>
        `<tr><td><button data-act="why:${t.id}">${t.title} ${svg('CircleHelp', 14)}</button></td><td><b>${t.frequency}/6</b></td>${exams
          .slice(0, 6)
          .map((ex) => {
            const e = ex.groups.flat().find((e) => e.id === t.id);
            return `<td>${e ? iconBtn('go:' + e.key, 'Check', ex.name + ' · ' + t.title, 'hit', 16) : '–'}</td>`;
          })
          .join('')}</tr>`
    )
    .join('')}</tbody></table></div>
  <p><b>Học trước</b> · Cả 6 đề có dòng tiền, tối ưu một biến, tích phân kinh tế, ma trận và hệ tuyến tính. Câu 4 có 4 đề tính tích phân và 2 đề dùng Taylor. Trong câu 3, có 5 đề tính thặng dư và 1 đề tìm tổng chi phí.</p>
  <p><b>Học sau</b> · Tồn kho, hạng, dãy vectơ, hóa đơn và chi phí từ hàm biên mỗi dạng giữ một vị trí chính trong 1/6 đề. Hai dạng 0/6 là phần dự phòng. Nhấn tên từng dạng để xem lý do.</p></div>
  <div class="panel block"><h2>Đối chiếu 11 đề cũ</h2><p>8 đề có lãi kép, tiết kiệm hoặc trả góp. 9 đề có chéo hóa hoặc lũy thừa qua chéo hóa. Vì vậy, hai nhóm này được ưu tiên cùng với các ứng dụng tích phân của chương trình 2026.</p>
  <p>Đã gộp hai bản Toan_KT1_ans giống nhau, loại sách bài tập và tệp chỉ có đáp án ToanKT1_DT_ans khỏi mẫu đếm. Bảng ghi các câu tiêu biểu còn phù hợp. Các bài đạo hàm riêng, tối ưu và Taylor nhiều biến đã được loại. Dạng toàn phương thuộc đại số ma trận, vẫn có trong đề giữa kỳ 2026.</p>
  <details><summary>Xem từng đề và số câu ${svg('ChevronDown', 16)}</summary>${old.map(([name, ...q]) => `<p><b>${name}</b><br>${q.join(' &nbsp; / &nbsp; ')}</p>`).join('')}</details>
  <p><b>Phạm vi 2026</b> · Đề cương mục 10 và 12, bài giảng chương 1–4.3, đáp án giữa kỳ và hướng dẫn chấm 03–07. Chương 3 có tích phân suy rộng cận vô hạn. Chỉ dùng các câu thuộc phần này của Toán 2. Mỗi dạng có 7 câu theo mẫu và 3 biến tấu ở vị trí 8–10. Các biến tấu không tính vào tần suất. Các câu nguồn được viết lại cho dễ đọc. Những câu đổi bối cảnh, dữ kiện hoặc yêu cầu có nhãn phỏng theo hoặc biên soạn.</p>
  </div></div>`;
}
function formulaSheet() {
  return `<div class="single formulas">
  ${heading('Tra cứu nhanh', 'Sổ công thức', 'Bấm công thức để tra cứu hoặc chọn Xem bài mẫu. Dùng bản in để ôn ở nhà. Đề giữa kỳ 2026 chỉ cho mang một tờ A4 viết tay.', `<button class="primary" data-act="print">${svg('Printer')}In A4</button>`)}
  <div class="formulaGrid">${units
    .slice(1)
    .map(
      (name, i) =>
        `<section class="panel block"><h2>${i + 1}. ${name}</h2>${topics
          .filter((t) => t.chapter === i + 1)
          .map(
            (t) =>
              `<button class="formula" data-act="formulas:${t.items[0].key}:${sheetIds[t.id]}"><b>${t.title} ${svg('BookOpen', 16)}</b><div class="eq">${math(t.formula, true)}</div><small>${t.trick}</small></button><button class="openModel link" data-act="topic:${t.id}">Xem bài mẫu ${svg('ArrowUpRight', 15)}</button>`
          )
          .join('')}</section>`
    )
    .join('')}</div></div>`;
}
function examList() {
  return `<div class="single">${heading('Tự luận · 90 phút', 'Thi thử', 'Mỗi đề có 6 câu, tổng 10 điểm. Làm trên giấy rồi mở đáp án để tự chấm.')}
 ${data.exam ? `<div class="resume panel"><div><h3>${exams[data.exam.id].name}</h3><span id="time">${clockText()}</span></div><button class="primary" data-act="exam:${data.exam.id}">${data.exam.ended ? 'Xem bài' : 'Tiếp tục'} ${svg('ArrowRight')}</button></div>` : ''}
 ${[
   [
     6,
     9,
     'Đề dự đoán',
     'Biên soạn theo cấu trúc 2026. Đề 01 tập trung sáu dạng trọng tâm, đề 02 đổi cách hỏi, đề 03 có tích phân suy rộng. Trong Ôn theo dạng, bài 8–10 là các biến tấu dự đoán.',
   ],
   [0, 6, 'Đề trong tài liệu', 'Câu hỏi được biên tập lại từ Markdown MinerU, giữ dữ kiện và yêu cầu chính.'],
 ]
   .map(
     ([start, end, title, details]) => `<section class="examGroup"><h2>${title}</h2><p>${details}</p>
 <div class="examGrid">${exams
   .slice(start, end)
   .map(
     (ex) =>
       `<button data-act="exam:${ex.id}" class="panel examCard"><span>${svg('FileText', 23)}</span><h3>${ex.name}</h3><div>6 câu · 90 phút</div><b>Mở đề ${svg('ArrowRight', 16)}</b></button>`
   )
   .join('')}</div></section>`
   )
   .join('')}
 </div>`;
}
function clockText() {
  const run = data.exam;
  if (!run) return '90:00';
  const secs = Math.max(0, Math.ceil((run.end - Date.now()) / 1000));
  return run.ended ? 'Đã có lời giải' : pad(Math.floor(secs / 60)) + ':' + pad(secs % 60);
}
function examPage() {
  const ex = exams[examID],
    run = data.exam?.id === examID ? data.exam : null;
  return `<div class="single examPage">
 <button class="link" data-act="tab:exams">${svg('ArrowLeft', 16)}Danh sách đề</button>
 <div class="examTop"><div><h2>${ex.name}</h2><small>6 câu · 10 điểm · 90 phút</small></div>
 ${
   run && !run.ended
     ? `<b class="clock">${svg('Timer')}<span id="time">${clockText()}</span></b><button class="primary" data-act="finish">Kết thúc</button>`
     : `<button class="secondary" data-act="print">${svg('Printer')} In đề</button><button class="primary" data-act="start">${svg('Play', 16)}${run ? 'Làm lại' : 'Bắt đầu'}</button>`
 }</div>
 ${run?.ended ? `<div class="resume panel"><h3>Điểm tự chấm</h3><b id="score">${score()} / 10</b></div>` : ''}
 ${ex.groups
   .map(
     (
       group,
       i
     ) => `<section class="examQ panel"><div class="qhead"><h2>Câu ${i + 1} <span>· ${number(marks[i + 1])} điểm</span></h2><small>${svg('Clock3', 15)} ${minutes[i + 1]} phút</small></div>
 ${group.map((e, j) => `${group.length > 1 ? `<b>Ý ${'ab'[j]}</b>` : ''}${questionBody(e)}`).join('')}
 ${!run || run.ended ? `<details class="examSolution"><summary>${svg('BookOpen')}Lời giải và đáp số ${svg('ChevronDown', 17)}</summary>${group.map((e) => `<div class="examHelp"><label class="switch"><input type="checkbox" class="examNotes" checked><i></i>Giải thích trong ngoặc</label><button data-act="go:${e.key}" class="link">Ôn dạng này · ${bank[e.id].title} ${svg('ArrowRight', 16)}</button>${solution(e)}</div>`).join('')}</details>` : ''}
 ${run?.ended ? `<label class="grade">Điểm câu ${i + 1}<select data-grade="${i}">${Array.from({ length: marks[i + 1] * 4 + 1 }, (_, j) => `<option value="${j / 4}" ${run.grades[i] === j / 4 ? 'selected' : ''}>${number(j / 4)}</option>`).join('')}</select></label>` : ''}
 </section>`
   )
   .join('')}</div>`;
}
function score() {
  return number(data.exam.grades.reduce((sum, v) => sum + v, 0));
}
function render(top = true) {
  renderHeader();
  app.className = 'frame ' + tab;
  app.innerHTML =
    tab === 'study'
      ? study()
      : tab === 'sheet'
        ? formulaSheet()
        : tab === 'analysis'
          ? analyze()
          : examID === null
            ? examList()
            : examPage();
  document.title =
    'Toán Kinh tế 1 · ' + (tab === 'study' ? bank[item.id].title : tabs.find((t) => t[0] === tab)[2]);
  if (top) window.scrollTo(0, 0);
  scrollSidebar();
}
function scrollSidebar() {
  const rows = document.querySelector('#chapters'),
    active = rows?.querySelector('.selected');
  if (rows && active) {
    const delta = active.getBoundingClientRect().bottom - rows.getBoundingClientRect().bottom;
    if (delta > 0) rows.scrollTop += delta + 28;
  }
}
function setDrawer(open) {
  drawer = open;
  document.body.classList.toggle('drawer', open);
  document.querySelector('.mobileTopics')?.setAttribute('aria-expanded', String(open));
  if (open) scrollSidebar();
}
function go(key, stay = false) {
  if (!byKey[key]) return;
  if (location.hash) history.replaceState(null, '', location.href.split('#')[0]);
  item = byKey[key];
  showAnswer = showHelp = solved = false;
  tab = 'study';
  examID = null;
  data.last = key;
  if (!core.includes(item.id)) data.fast = false;
  closed.delete(bank[item.id].chapter);
  setDrawer(false);
  save();
  if (stay && document.querySelector('#focus')) {
    updatePanel();
    document.querySelector('.hero').outerHTML = hero(bank[item.id]);
    if (document.querySelector('#focus').getBoundingClientRect().top < 80)
      document.querySelector('#focus').scrollIntoView();
  } else {
    query = '';
    render();
  }
}
function updatePanel() {
  document.querySelector('#focus').outerHTML = studyPanel();
}
function showWhy(t) {
  dialog(
    t.title,
    `<div class="modalBody"><span class="source">${t.frequency} trong 6 đề mẫu</span><p>${t.reason}</p><h3>Dấu hiệu nhận dạng</h3><p>${t.signal}</p><h3>Mẹo nhớ</h3><p>${t.trick}</p><button class="primary" data-act="topic:${t.id}">Mở dạng bài ${svg('ArrowRight')}</button></div>`
  );
}
function next() {
  if (data.fast) {
    const key = route[route.findIndex((k) => byKey[k].id === item.id) + 1];
    if (key) return go(key);
    const done = route.filter((k) => has(k));
    dialog(
      'Ôn cấp tốc',
      `<div class="modalBody"><p>Đã đánh dấu ${done.length}/6 bài mẫu. Dành 5 phút soát dấu, miền nghiệm, đơn vị và kết luận.</p><button class="primary" data-act="tab:exams">Chọn đề thi thử</button></div>`
    );
  } else if (item.i < 9) go(item.id + '-' + (item.i + 1), true);
  else {
    const nextTopic = topics[topics.indexOf(bank[item.id]) + 1];
    if (nextTopic) go(nextTopic.id + '-0');
    else
      dialog(
        'Tiến độ ôn tập',
        `<div class="modalBody"><p>Bạn đã đánh dấu ${data.done.length}/200 câu.</p><button class="primary" data-act="tab:exams">Chọn đề thi thử</button></div>`
      );
  }
}
function beginExam() {
  data.exam = { id: examID, end: Date.now() + 5400000, ended: false, grades: [0, 0, 0, 0, 0, 0] };
  save();
  render();
}
function finishExam() {
  data.exam.ended = true;
  save();
  render();
  notify('Đã kết thúc. Mở lời giải dưới mỗi câu để tự chấm.');
}
function confirmAction(title, text, act, label) {
  dialog(
    title,
    `<div class="modalBody"><p>${text}</p><div class="flex"><button class="secondary" data-act="close">Quay lại</button><button class="primary" data-act="${act}">${label}</button></div></div>`
  );
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-jump]');
  if (link) {
    traceJump(link, link.dataset.jump);
    return;
  }
  const btn = event.target.closest('[data-act]');
  if (!btn || btn.classList.contains('disabled')) return;
  const [act, arg, ruleId] = btn.dataset.act.split(':');
  const inPopup = popup.open;
  if (act === 'finder') {
    cueFinder();
    return;
  }
  if (act === 'finderSource') {
    for (const b of popup.querySelectorAll('.methodSwitch button'))
      b.setAttribute('aria-pressed', String(b === btn));
    findCues();
    return;
  }
  if (act === 'worked') {
    if (popup.open) popup.close();
    go(arg);
    solved = true;
    updatePanel();
    document.querySelector('#focus').scrollIntoView({ behavior: 'instant' });
    return;
  }
  if (act === 'signals') {
    const box = btn.closest('.cueContent');
    for (const b of box.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === btn));
    box.querySelector('.cueMount').innerHTML = cueCollection(arg, ruleId === 'web');
    return;
  }
  if (act === 'method') {
    const zone = btn.closest('.methodZone');
    if (zone.dataset.view === ruleId) return;
    const on = !zone.querySelector('.steps').classList.contains('noNotes');
    zone.outerHTML = methodView(ruleId === 'web' ? alternatives[arg] : byKey[arg], on);
    return;
  }
  if (act === 'formulas') {
    showLaw(
      arg === 'sample' ? workedExample : btn.closest('[data-view=web]') ? alternatives[arg] : byKey[arg],
      ruleId,
      btn
    );
    return;
  }
  if (inPopup) popup.close();
  switch (act) {
    case 'tab':
      tab = arg;
      examID = null;
      setDrawer(false);
      render();
      break;
    case 'mode':
      data.fast = arg === 'fast';
      query = '';
      save();
      if (data.fast) go(route.find((k) => !has(k)) || route[0]);
      else render();
      break;
    case 'sample':
      showGaussExample();
      break;
    case 'why':
      showWhy(bank[arg || item.id]);
      break;
    case 'go':
      go(arg);
      break;
    case 'topic':
      go(arg + '-0');
      break;
    case 'select':
      go(item.id + '-' + arg, true);
      break;
    case 'prevItem':
      go(item.id + '-' + (item.i - 1), true);
      break;
    case 'nextItem':
      go(item.id + '-' + (item.i + 1), true);
      break;
    case 'next':
      next();
      break;
    case 'saved':
      savedList();
      break;
    case 'bookmark':
      persistToggle('saved', arg);
      renderHeader();
      if (tab === 'study') updatePanel();
      if (inPopup) savedList();
      notify(has(arg, 'saved') ? 'Đã lưu câu này' : 'Đã bỏ lưu');
      break;
    case 'done': {
      const y = window.scrollY;
      persistToggle('done', item.key);
      const scroll = document.querySelector('#chapters').scrollTop;
      render(false);
      document.querySelector('#chapters').scrollTop = scroll;
      window.scrollTo(0, y);
      notify(has(item.key) ? 'Đã ghi nhận tiến độ' : 'Đã bỏ đánh dấu');
      break;
    }
    case 'solution':
      solved = !solved;
      showAnswer = showHelp = false;
      updatePanel();
      if (solved) document.querySelector('#solution').scrollIntoView({ behavior: 'smooth' });
      break;
    case 'hint':
      showHelp = !showHelp;
      showAnswer = false;
      updatePanel();
      break;
    case 'answer':
      showAnswer = !showAnswer;
      showHelp = false;
      updatePanel();
      break;
    case 'fold':
      if (query) {
        query = '';
        document.querySelector('#search').value = '';
      }
      if (closed.has(+arg)) closed.delete(+arg);
      else closed.add(+arg);
      document.querySelector('#chapters').innerHTML = chapterRows();
      break;
    case 'clear':
      query = '';
      document.querySelector('#search').value = '';
      document.querySelector('#chapters').innerHTML = chapterRows();
      break;
    case 'drawer':
      setDrawer(true);
      break;
    case 'closeDrawer':
      setDrawer(false);
      break;
    case 'exam':
      examID = +arg;
      render();
      break;
    case 'start':
      if (data.exam)
        confirmAction(
          'Bắt đầu lượt mới?',
          'Thời gian và điểm tự chấm của lượt trước sẽ được thay bằng lượt này.',
          'begin',
          'Bắt đầu'
        );
      else beginExam();
      break;
    case 'begin':
      beginExam();
      break;
    case 'finish':
      confirmAction(
        'Kết thúc bài thi?',
        'Đồng hồ sẽ dừng và bạn có thể mở lời giải từng câu để đối chiếu.',
        'finishNow',
        'Kết thúc'
      );
      break;
    case 'finishNow':
      finishExam();
      break;
    case 'print':
      window.print();
      break;
  }
});
document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.id === 'search') {
    query = el.value;
    if (data.fast) {
      data.fast = false;
      save();
      document.querySelectorAll('.segments button').forEach((btn, i) => btn.classList.toggle('chosen', i === 0));
    }
    document.querySelector('#chapters').innerHTML = chapterRows();
  }
  if (el.classList.contains('sampleNotes'))
    el.closest('.sampleBody').querySelector('.steps').classList.toggle('noNotes', !el.checked);
  if (el.classList.contains('examNotes'))
    el.closest('.examHelp').querySelector('.steps').classList.toggle('noNotes', !el.checked);
  if (el.id === 'notes') {
    data.notes = el.checked;
    document.querySelector('.steps').classList.toggle('noNotes', !data.notes);
    save();
  }
  if (el.dataset.grade !== undefined) {
    data.exam.grades[+el.dataset.grade] = +el.value;
    save();
    document.querySelector('#score').textContent = score() + ' / 10';
  }
});
document.addEventListener('keydown', (event) => {
  if (popup.open || lawDialog.open) return;
  if ((event.key==='Enter'||event.key===' ') && event.target.matches('.repeatFormula [data-jump]')) {
    event.preventDefault();
    traceJump(event.target,event.target.dataset.jump);
    return;
  }
  if(document.body.classList.contains('finalMode'))return;
  if (event.key === 'Escape') setDrawer(false);
  if (tab !== 'study' || event.target.matches('input,select') || event.ctrlKey || event.metaKey || event.altKey)
    return;
  if (event.key === '/') {
    event.preventDefault();
    setDrawer(true);
    document.querySelector('#search').focus();
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    const index = item.i + (event.key === 'ArrowLeft' ? -1 : 1);
    if (index >= 0 && index < 10) go(item.id + '-' + index, true);
  }
});
popup.addEventListener('click', (event) => {
  if (event.target === popup) popup.close();
});
function tick() {
  if (!data.exam || data.exam.ended) return;
  if (Date.now() >= data.exam.end) {
    if (popup.open) popup.close();
    data.exam.ended = true;
    save();
    if (tab === 'exams') render(false);
    notify('Hết 90 phút. Vào Thi thử để đối chiếu lời giải.');
  } else {
    const clock = document.querySelector('#time');
    if (clock) clock.textContent = clockText();
  }
}
if (!core.includes(item.id)) data.fast = false;
tick();
setInterval(tick, 1000);
render();
