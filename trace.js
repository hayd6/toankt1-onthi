'use strict';

const traceButtons = (points) =>
  points
    .map(
      ([label, target]) =>
        `<button type="button" class="traceLink" data-jump="${target}">${label} <span aria-hidden="true">↗</span></button>`,
    )
    .join(' ');
function tracePanel(body) {
  return '<div class="tracePanel">' + body + '</div>';
}
function traceMath(tex, display = false) {
  return katex.renderToString(tex, {
    throwOnError: true,
    strict: false,
    displayMode: display,
    output: 'htmlAndMathml',
    trust: ({ command, attributes }) =>
      command === '\\htmlData' &&
      attributes &&
      Object.keys(attributes).length === 1 &&
      /^[\w-]+$/.test(attributes['data-trace']),
  });
}
const traceTerm = (id, tex) => T`\htmlData{trace=${id}}{${tex}}`;
const traceNumber = /[+-]?\d+(?:\{,\}\d+|\.\d+)?/g;

function traceChanged(tex, comparison, key) {
  if (!comparison) return { tex, targets: [] };
  const numbers = [...comparison.matchAll(traceNumber)].map((m) => m[0]);
  if (tex.replace(traceNumber, '#') !== comparison.replace(traceNumber, '#')) return { tex, targets: [] };
  const targets = [];
  let i = 0;
  tex = tex.replace(traceNumber, (value, offset) => {
    const changed = value !== numbers[i++];
    if (!changed || /_$|_\{$/.test(tex.slice(0, offset))) return value;
    const id = key + '-' + i;
    const sign = /^[+-]/.test(value) ? value[0] : '';
    targets.push({ id, value: value.slice(sign.length).replace('{,}', ',') });
    return sign + traceTerm(id, value.slice(sign.length));
  });
  return { tex, targets };
}

function traceJump(node, id) {
  const layout = node.closest('.exercise,.sampleBody,.examHelp') || document;
  const candidates = Array.from(layout.querySelectorAll('[data-trace="' + CSS.escape(id) + '"]'));
  const target = candidates.find((el) => el.getClientRects().length);
  if (!target) return;
  for (const el of layout.querySelectorAll('.traceActive')) el.classList.remove('traceActive');
  if (node.closest('.samplePower')) {
    showPowerSource(node, target, id);
    return;
  }
  target.classList.add('traceActive');
  node.classList.add('traceActive');
  const box = target.closest('button,.problem,.tracePanel') || target;
  const bounds = target.getBoundingClientRect();
  if (bounds.top < 145 || bounds.bottom > innerHeight - 42)
    target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
  if (box.matches('button')) box.focus({ preventScroll: true });
}

function tracePower(e) {
  const { a, b, p, q } = e.model;
  const mark = (key, value) => traceTerm('power-' + key, value);
  const matrix = (l) => mat([T`${mark('a-' + l, a)}-${mark('lambda-' + l, l)}`, b], [b, T`${a}-${l}`]);
  return {
    paper: [
      T`Với $\lambda_1=${p}$, ta giải $(A-${p}I_2)X=0$.|@${matrix(p)}${vec('x_1', 'x_2')}=${vec(0, 0)}\Rightarrow -${b}x_1+${b}x_2=0\Rightarrow x_2=x_1|Chọn $x_1=1$, suy ra $x_2=1$. Vậy $v_1=${vec(mark('v1x', '1'), mark('v1y', '1'))}$.`,
      T`Với $\lambda_2=${q}$, ta giải $(A-${q}I_2)X=0$.|@${matrix(q)}${vec('x_1', 'x_2')}=${vec(0, 0)}\Rightarrow ${b}x_1+${b}x_2=0\Rightarrow x_2=-x_1|Chọn $x_1=1$, suy ra $x_2=-1$. Vậy $v_2=${vec(mark('v2x', '1'), mark('v2y', '-1'))}$.`,
      T`@\lVert v_1\rVert=\sqrt{x_1^2+x_2^2}=\sqrt{${mark('norm1x', '1')}^2+${mark('norm1y', '1')}^2}=\sqrt2|@\lVert v_2\rVert=\sqrt{${mark('norm2x', '1')}^2+(${mark('norm2y', '-1')})^2}=\sqrt2|@v_1^Tv_2=1\cdot1+1\cdot(-1)=0|@P=\frac1{\sqrt2}${mat([1, 1], [1, -1])},\quad P^TAP=D=${mat([p, 0], [0, q])}`,
    ].join('|'),
    explain: tracePanel(
      `<ul class="studyList"><li>Ô đầu của A lấy ${traceButtons([[String(a), 'given-a']])}, rồi trừ trị riêng tương ứng. Hai ô ngoài giữ ${traceButtons([[String(b), 'given-b']])}. Trị riêng thứ nhất là ${traceButtons([[String(p), 'power-source-1']])} từ bước trên. Điền vào ô chéo, được ${a} − ${p} = ${-b}. Trị riêng thứ hai là ${traceButtons([[String(q), 'power-source-2']])}. Điền vào ô chéo, được ${a} − ${q} = ${b}.</li><li>Ở hệ đầu, chia phương trình cho ${b} được −x₁ + x₂ = 0. Chọn x₁ = 1 để tránh vectơ 0. Do x₂ = x₁ nên tọa độ dưới cũng là 1. Hệ hai cho x₂ = −x₁ nên khi chọn x₁ = 1 thì tọa độ dưới là −1.</li><li>Trong mẫu ${math(T`\sqrt{x_1^2+x_2^2}`)}, giữ nguyên hai số mũ 2. Với v₁, ${traceButtons([['1 ở hàng trên', 'power-v1x']])} → ${traceButtons([['1 ở hạng thứ nhất dưới căn', 'power-norm1x']])} và ${traceButtons([['1 ở hàng dưới', 'power-v1y']])} → ${traceButtons([['1 ở hạng thứ hai dưới cùng căn', 'power-norm1y']])}. Tính 1² + 1² = 1 + 1 = 2 rồi lấy căn.</li><li>Với v₂, ${traceButtons([['1 ở hàng trên', 'power-v2x']])} → ${traceButtons([['1 trong căn', 'power-norm2x']])} và ${traceButtons([['−1 ở hàng dưới', 'power-v2y']])} → ${traceButtons([['(−1) trong căn', 'power-norm2y']])}. Bọc ngoặc để bình phương cả dấu âm. Kết quả vẫn là căn 2.</li><li>Để tính tích vô hướng, nhân hai tọa độ trên với nhau được 1 × 1, nhân hai tọa độ dưới được 1 × (−1), rồi cộng thành 0. Chia từng cột cho độ dài của nó để lập P. Ghép ${p} với cột 1 và ${q} với cột 2 trong D.</li></ul>`,
    ),
  };
}

function traceMatrix(tex, key, rows) {
  const match = tex.match(
    /(\\begin\{array\}\{r+\})([\s\S]+?)(\\end\{array\}.*?\\begin\{array\}\{r\})([\s\S]+?)(\\end\{array\})/,
  );
  if (!match || !rows) return tex;
  const [, left, coeff, mid, rhs, right] = match;
  const tag = (source, start) =>
    source
      .split('\\\\')
      .map((row, i) =>
        row
          .split('&')
          .map((cell, j) => traceTerm(key + '-r' + i + 'c' + (start + j), cell))
          .join('&'),
      )
      .join('\\\\');
  return tex.replace(match[0], left + tag(coeff, 0) + mid + tag(rhs, rows[0].length - 1) + right);
}

function traceGauss(step, index) {
  if (!step.rowWork || step.rowWork.k === null) return '';
  const { i, j, k, from, pivot, result } = step.rowWork;
  const col = pivot.findIndex((v) => v !== 0);
  const old = (row, c, value) => traceButtons([[String(value), 'line-' + (index - 1) + '-r' + row + 'c' + c]]);
  let multiplier = '';
  if (i !== j && col >= 0) {
    multiplier =
      result[col] === 0
        ? `<p>Để ô cột ${col + 1} của dòng ${i + 1} thành 0, lấy số đối của ô cần xóa ${old(i, col, from[col])} chia ô trụ ${old(j, col, pivot[col])}. Vậy k = ${-from[col]} ÷ (${pivot[col]}) = <b>${k}</b>. Dùng cùng k khi tính từng cột dưới đây.</p>`
        : `<p>Muốn tạo ${result[col]} ở cột ${col + 1}, lấy số đích trừ ô cũ ${old(i, col, from[col])} rồi chia ô cùng cột của dòng được cộng ${old(j, col, pivot[col])}. Tính (${result[col]} − (${from[col]})) ÷ (${pivot[col]}) = <b>${k}</b>.</p>`;
  }
  return tracePanel(
    '<p><strong>Ráp từng ô từ ma trận trước</strong></p>' +
      multiplier +
      '<ul class="studyList">' +
      result
        .map((v, c) => {
          const a = traceButtons([[String(from[c]), 'line-' + (index - 1) + '-r' + i + 'c' + c]]);
          const b = traceButtons([[String(pivot[c]), 'line-' + (index - 1) + '-r' + j + 'c' + c]]);
          const vLink = traceButtons([[String(v), 'line-' + index + '-r' + i + 'c' + c]]);
          return `<li>${c === result.length - 1 ? 'Sau vạch' : 'Cột ' + (c + 1)} · ${i === j ? '' : a + ' + '} (${k}) × (${b}) = ${vLink}. ${i === j ? 'Lấy ô cũ của dòng ' + (i + 1) + '.' : 'Lấy ô cùng cột ở dòng ' + (i + 1) + ' và dòng ' + (j + 1) + ' trước phép đổi.'}</li>`;
        })
        .join('') +
      '</ul>',
  );
}

function traceQuestion(e) {
  if (e.id && e.key !== 'power-0')
    return '<div class="problem tracedProblem">' + routeBook(e).question() + '</div>';
  const hot =
    /\b(?:lớn nhất|nhỏ nhất|chi phí cố định|chi phí biên|hàm cầu ngược|cuối mỗi|đầu mỗi|khả nghịch|chéo hóa|xác định dương|cân bằng|hội tụ|vô nghiệm)\b/giu;
  function marked(text) {
    return text
      .split('|')
      .map((line, index) => {
        const highlight = (tex) => {
          if (e.key === 'power-0' && tex.startsWith('v_0='))
            return 'v_0=' + vec(traceTerm('initial-x', 3), traceTerm('initial-y', 1));
          if (e.key === 'power-0' && tex.startsWith('A='))
            return (
              'A=' +
              mat(
                [traceTerm('given-a', 3), traceTerm('given-b', 1)],
                [traceTerm('given-c', 1), traceTerm('given-d', 3)],
              )
            );
          if (e.id === 'power' && tex.startsWith('A=')) {
            const { a, b } = e.model;
            return 'A=' + mat([traceTerm('given-a', a), traceTerm('given-b', b)], [b, a]);
          }
          const previous = bank[e.id]?.items.find(
            (peer) => peer.key !== e.key && peer.model?.type === e.model?.type,
          );
          const candidates = previous?.body.split('|')[index]?.split('$') || [];
          const match = candidates.find(
            (candidate) =>
              candidate !== tex && candidate.replace(traceNumber, '#') === tex.replace(traceNumber, '#'),
          );
          return traceChanged(tex, match, 'given-' + index).tex;
        };
        if (line.startsWith('@')) return '<div class="eq">' + traceMath(highlight(line.slice(1)), true) + '</div>';
        return (
          '<p>' +
          line
            .split('$')
            .map((part, i) =>
              i % 2
                ? traceMath(highlight(part))
                : esc(part)
                    .replace(hot, '<mark>$&</mark>')
                    .replace(/\d+(?:[,.]\d+)?(?:%)?/g, '<mark>$&</mark>'),
            )
            .join('') +
          '</p>'
        );
      })
      .join('');
  }
  return (
    '<div class="problem tracedProblem">' +
    marked(e.body) +
    e.asks
      .map((ask, i) => '<div class="ask"><b>' + 'abcd'[i] + ')</b><div>' + marked(ask) + '</div></div>')
      .join('') +
    '</div>'
  );
}

function substitutionLinks(e, i, body) {
  if (!e.id || !e.model) return '';
  const worked = [];
  body.split('|').forEach((line, index) => {
    if (!line.startsWith('@')) return;
    for (const point of comparedLine(e, i, index, line.slice(1)).targets) worked.push(point);
  });
  if (!worked.length) return '';
  // Repeated digits can have different roles. Keep them separate unless the note identifies one occurrence.
  const byValue = new Map();
  for (const point of worked) {
    const group = byValue.get(point.value) || [];
    group.push(point.id);
    byValue.set(point.value, group);
  }
  const linkText = (text) =>
    text.replace(/\d+(?:[,.]\d+)?/g, (value, offset) => {
      const sign = text[offset - 1];
      const ids = byValue.get(value);
      if (!ids || ids.length !== 1 || /[_^−-]/.test(sign || '')) return value;
      return traceButtons([[value, ids[0]]]);
    });
  return { linkText, worked };
}

function comparedLine(e, i, line, tex) {
  if (!e.id || !e.model || (e.id === 'power' && i === 0 && tex.includes('lambda_1='))) return { tex, targets: [] };
  if (markEigenVector(e, i, tex) !== tex) return { tex, targets: [] };
  const peer = bank[e.id].items.find(
    (p) =>
      p.key !== e.key &&
      p.model?.type === e.model.type &&
      p.model?.kind === e.model.kind &&
      p.model?.exp === e.model.exp &&
      p.steps[i]?.[5] === e.steps[i][5],
  );
  const other = (e.online && peer ? alternatives[peer.key] : peer)?.steps[i]?.[1].split('|')[line];
  return traceChanged(tex, other?.startsWith('@') ? other.slice(1) : undefined, 'sub-' + i + '-' + line);
}

function traceEigenNorm(e, body) {
  const { x, y, norm } = e.model;
  const coords = [
    [x, y],
    [-y, x],
  ];
  const mark = (i, j) => traceTerm('eigen-norm-' + i + '-' + j, String(coords[i][j]));
  const norms = coords.map(
    (pair, i) =>
      T`@\lVert v_${i + 1}\rVert=\sqrt{(${mark(i, 0)})^2+(${mark(i, 1)})^2}=\sqrt{${pair[0] ** 2}+${pair[1] ** 2}}=\sqrt{${norm}}`,
  );
  return {
    paper: body.replace(/@\s*\\lVert v_1\\rVert=[^|]*/, norms.join('|')),
    explain: tracePanel(
      '<ul class="studyList">' +
        coords
          .map(
            (pair, i) =>
              '<li>Với vectơ ' +
              (i + 1) +
              ', lấy số ở hàng trên ' +
              traceButtons([[String(pair[0]), 'eigen-v-' + i + '-0']]) +
              ' → ' +
              traceButtons([['ô thứ nhất dưới căn', 'eigen-norm-' + i + '-0']]) +
              '. Lấy số ở hàng dưới ' +
              traceButtons([[String(pair[1]), 'eigen-v-' + i + '-1']]) +
              ' → ' +
              traceButtons([['ô thứ hai dưới căn', 'eigen-norm-' + i + '-1']]) +
              '. Bình phương lần lượt được ' +
              pair[0] ** 2 +
              ' và ' +
              pair[1] ** 2 +
              ', cộng bằng ' +
              norm +
              ' rồi lấy căn.</li>',
          )
          .join('') +
        '</ul>',
    ),
  };
}
function markEigenVector(e, i, tex) {
  if (e.id !== 'eigen' || !e.model || !tex.includes('\\begin{pmatrix}')) return tex;
  const ids = e.steps.map((s, j) => (s[5] === 'vector' ? j : -1)).filter((j) => j >= 0);
  const which = ids.indexOf(i);
  if (which < 0 || which > 1) return tex;
  const { x, y } = e.model;
  const pair = which === 0 ? [x, y] : [-y, x];
  const source = vec(...pair);
  if (tex !== source && !tex.includes('=' + source)) return tex;
  return tex.replace(
    source,
    vec(...pair.map((value, j) => traceTerm('eigen-v-' + which + '-' + j, String(value)))),
  );
}
