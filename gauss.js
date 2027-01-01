'use strict';
const rnum = (x) => (typeof x === 'string' ? x : n(x, 7));
const par = (x) => (x < 0 ? '(' + rnum(x) + ')' : rnum(x));
function augmented(rows) {
  const left = rows.map((row) => row.slice(0, -1).map(rnum).join('&')).join('\\\\');
  const right = rows.map((row) => rnum(row.at(-1))).join('\\\\');
  return T`\left(\begin{array}{${'r'.repeat(rows[0].length - 1)}}${left}\end{array}\,\middle\vert\,\begin{array}{r}${right}\end{array}\right)`;
}
function linear(row, names) {
  let out = '';
  names.forEach((v, i) => {
    const a = row[i];
    if (!a) return;
    out += (a < 0 ? '-' : out ? '+' : '') + (Math.abs(a) === 1 ? '' : rnum(Math.abs(a))) + v;
  });
  return (out || '0') + '=' + rnum(row.at(-1));
}
function asSystem(rows, names) {
  return T`\begin{cases}${rows.map((row) => linear(row, names)).join('\\\\')}\end{cases}`;
}
const gaussTip = T`Chọn dòng trụ có hệ số khác 0, ưu tiên 1 hoặc −1. Tính k bằng số đối của ô cần xóa chia cho trụ. Ví dụ trụ ở dòng 3 bằng −1, ô dòng 2 bằng 2, ta có $k=-2/(-1)=2$. Dùng $d_2\leftarrow d_2+2d_3$ vì $2+2(-1)=0$. Muốn giữ số nguyên khi trụ là 3 và ô dưới là 2, nhân dòng dưới với 3 trước rồi trừ 2 lần dòng trụ.`;
const gaussFrame = T`Theo thứ tự [các ẩn], ma trận bổ sung là [A ghép B]. Biến đổi sơ cấp [ghi phép đổi dòng trên từng mũi tên]. Dạng bậc thang có [hạng A] và [hạng ma trận bổ sung]. So với [số ẩn], suy ra [loại nghiệm]. Viết hệ tương đương rồi thế ngược từ hàng cuối. Kết luận [nghiệm và đơn vị].`;
// Work on the full augmented row, including the right hand side. No rounding in elimination.
function gauss(input, names, lead = 'Lập ma trận bổ sung.', plan = null) {
  const rows = input.map((row) => row.slice()),
    N = names.length;
  const steps = [
    step(
      'matrix',
      lead,
      T`@(A\mid B)=${augmented(rows)}`,
      T`Xếp các cột theo $${names.join(',')}$. Cột cuối là vế phải. Đọc dòng đầu thành $${linear(rows[0], names)}$. Giữ nguyên dấu của từng hệ số.`
    ),
  ];
  steps[0].traceRows = input.map(row=>row.slice());
  const arr = (row) => T`(${row.slice(0, -1).join(',')}\mid ${row.at(-1)})`;
  function change(i, j, k, reason = '') {
    const I = i + 1,
      J = j + 1,
      from = rows[i].slice(),
      pivot = rows[j].slice();
    let op, rule, title, note;
    if (k === null) {
      rule = 'swap';
      op = T`d_${I}\leftrightarrow d_${J}`;
      title = T`Đổi dòng ${I} và ${J}`;
      note = T`${reason} Chuyển cả dòng $${arr(pivot)}$ lên vị trí ${I} và đưa dòng $${arr(from)}$ xuống vị trí ${J}. Hai số ở vế phải cũng đổi chỗ.`;
      [rows[i], rows[j]] = [rows[j], rows[i]];
    } else {
      const scale = i === j;
      const c = scale ? i : pivot.findIndex((v) => v !== 0);
      rule = scale ? 'scale' : 'elim';
      const factor = (k > 0 ? '+' : '-') + (Math.abs(k) === 1 ? '' : Math.abs(k));
      op = scale ? T`d_${I}\leftarrow ${k}d_${I}` : T`d_${I}\leftarrow d_${I}${factor}d_${J}`;
      title = scale ? T`Nhân dòng ${I} với ${k}` : T`Biến ô (${I}, ${c + 1}) thành 0`;
      const def = T`Ở cột ${c + 1}, trụ dòng ${J} là ${pivot[c]}, ô dòng ${I} cần xóa là ${from[c]}. Tìm k để số mới bằng 0.|@${from[c]}+k\cdot ${par(pivot[c])}=0\Rightarrow k=\frac{${-from[c]}}{${pivot[c]}}=${k}`;
      rows[i] = from.map((v, col) => (scale ? 0 : v) + k * pivot[col]);
      if (!scale && rows[i][c] !== 0) {
        rule = 'addRow';
        title = T`Tạo số ${rows[i][c]} ở cột ${c + 1}`;
        reason += T`|Hệ số cộng thêm bằng (số muốn tạo trừ số cũ) chia cho ô tương ứng của dòng được cộng.|@k=\frac{${rows[i][c]}-${par(from[c])}}{${pivot[c]}}=${k}`;
      }
      const calc = from
        .map(
          (v, col) =>
            T`${col === N ? 'b' : 'a_{' + I + (col + 1) + '}'}'&=${scale ? '' : rnum(v) + '+'} (${k})\cdot ${par(pivot[col])}=${rows[i][col]}`
        )
        .join('\\\\');
      note =
        (reason || def) +
        T`|Tính lần lượt từ trái qua phải, b là vế phải. Chỉ dòng ${I} thay đổi.|@\begin{aligned}${calc}\end{aligned}|Dòng mới là $${arr(rows[i])}$.`;
    }
    const body = T`@\xrightarrow{${op}}${augmented(rows)}`;
    steps.push(step(rule, 'Biến đổi dòng.', body, note, title));
    steps.at(-1).rowWork = {i,j,k,from,pivot,result:rows[i].slice()};
    steps.at(-1).traceRows = rows.map(row=>row.slice());
  }
  if (plan) plan(change);
  else {
    let j = 0;
    for (let col = 0; col < N && j < rows.length; col++) {
      const choices = rows
        .map((r, i) => i)
        .filter((i) => i >= j && rows[i][col] !== 0)
        .sort((a, b) => Math.abs(rows[a][col]) - Math.abs(rows[b][col]));
      if (!choices.length) continue;
      const pivot = choices[0];
      if (pivot !== j)
        change(
          j,
          pivot,
          null,
          T`Ở cột ${col + 1}, chọn ${rows[pivot][col]} làm trụ vì ${Math.abs(rows[pivot][col]) === 1 ? 'chia cho 1 hoặc −1 không sinh phân số' : 'đây là số khác 0 có trị tuyệt đối nhỏ nhất trong các hàng đang xét'}.`
        );
      const p = rows[j][col];
      for (let i = j + 1; i < rows.length; i++) {
        const u = rows[i][col];
        if (!u) continue;
        const mult = Math.abs(p) / gcd(u, p);
        if (mult !== 1)
          change(
            i,
            i,
            mult,
            T`Trụ bằng ${p}. Ô ${u} chưa chia hết cho trụ. Nhân cả dòng với ${mult} để được $${u}\cdot ${mult}=${u * mult}$ chia hết cho ${p}.`
          );
        change(i, j, -rows[i][col] / p);
      }
      j++;
    }
  }
  const rank = rows.filter((r) => r.slice(0, -1).some(Boolean)).length,
    full = rows.filter((r) => r.some(Boolean)).length;
  const unique = rank === full && rank === N;
  steps.push(
    step(
      rank < full ? 'none' : unique ? 'unique' : 'many',
      'Xét hệ sau khi khử.',
      T`@${asSystem(rows, names)}|@r(A)=${rank},\quad r(A\mid B)=${full},\quad n=${N}|${rank < full ? 'Hệ vô nghiệm.' : unique ? 'Hệ có nghiệm duy nhất.' : 'Hệ có vô số nghiệm với ' + (N - rank) + ' tham số tự do.'}`,
      T`Chỉ đếm các dòng có ít nhất một số khác 0. Bỏ cột sau vạch có ${rank} dòng, tính cả cột đó có ${full} dòng. ${rank < full ? 'Dòng hệ số toàn 0 nhưng vế phải khác 0 đòi hỏi một đẳng thức không thể xảy ra.' : unique ? 'Hai hạng bằng số ẩn. Đọc hệ từ dưới lên.' : 'Hai hạng bằng nhau nhưng nhỏ hơn số ẩn. Số ẩn tự do bằng ' + N + ' − ' + rank + '.'}`,
      'Đọc hạng và kết luận'
    )
  );
  steps.at(-1).echelon = { input:input.map(r=>r.slice()), rows:rows.map(r=>r.slice()), names:names.slice(), unique };
  if (!unique) return steps;
  const sol = Array(N);
  for (let i = N - 1; i >= 0; i--) {
    const row = rows[i],
      rhs = row[N],
      a = row[i];
    let terms = '',
      num = rhs;
    for (let j = i + 1; j < N; j++)
      if (row[j]) {
        terms += T`-(${row[j]})\cdot ${par(sol[j])}`;
        num -= row[j] * sol[j];
      }
    sol[i] = num / a;
    if (!Number.isInteger(sol[i])) throw Error('Noninteger back substitution ' + JSON.stringify(input));
    const x = names[i];
    steps.push(
      step(
        'back',
        T`Từ dòng ${i + 1},`,
        T`@${linear(row, names)}` +
          (terms ? T`|@${a === 1 ? '' : a === -1 ? '-' : a}${x}=${rhs}${terms}=${num}` : '') +
          (a === 1 ? '' : T`|@${x}=\frac{${num}}{${a}}=${sol[i]}`),
        T`${terms ? 'Thế các ẩn đã biết vào dòng này. Chuyển từng tích sang phải bằng phép trừ, giữ ngoặc khi hệ số âm.' : 'Dòng này chỉ còn một ẩn.'} ${a === 1 ? 'Hệ số bằng 1 nên đọc ngay kết quả.' : T`Hệ số của $${x}$ là ${a}, nên chia cả hai vế cho ${a}.`} ${a < 0 ? 'Chia cho số âm làm đổi dấu.' : ''}`,
        'Thế ngược ở dòng ' + (i + 1)
      )
    );
  }
  if (input.some((r) => r.slice(0, -1).reduce((s, v, i) => s + v * sol[i], 0) !== r[N])) throw Error('Gauss check');
  return steps;
}
const exampleRows = [
  [2, 1, -3, 1],
  [5, 2, -6, 5],
  [3, -1, -4, 7],
];
const exampleNames = ['x_1', 'x_2', 'x_3'];
const exampleSteps = gauss(exampleRows, exampleNames, 'Ta có', (op) => {
  op(0, 2, -1, 'Chưa có trụ ±1 ở cột đầu. Lấy 2−3=−1 để tạo trụ nhỏ, tránh chia cho 2.');
  op(1, 2, -2, 'Tạo thêm −1 bằng 5−2×3=−1 để dòng 2 trừ dòng 1 ngay sau đó.');
  op(1, 0, -1);
  op(2, 0, 3);
  op(2, 1, -2, 'Ở cột 2, lấy 5−2×2=1. Ta tạo trụ 1 thay vì dùng hệ số −5/2.');
  op(1, 2, null, 'Đưa số 1 vừa tạo lên vị trí trụ cột 2.');
  op(2, 1, -2);
});
function gaussInContext(e) {
  const m = e.model,
    old = e.steps;
  if (!m) return;
  const { p, q, r, h, a, b, c, L, M, N, x, y, z, s, A, B, C } = m;
  const eqStep = (rule, i, lead) => step(rule, lead, old[i][1], old[i][4], old[i][0]);
  if (m.type === 'prices') {
    e.steps = [
      eqStep('market', 0, 'a) Điều kiện cân bằng là'),
      eqStep('matrix', 1, 'Viết dưới dạng ma trận, ta có'),
      ...gauss(
        [
          [3, -1, 0, L],
          [-1, h, -1, M],
          [0, -1, 3, N],
        ],
        ['p_1', 'p_2', 'p_3'],
        'b) Khử Gauss.'
      ),
      eqStep('market', 4, 'Thế vào các hàm cung, ta được'),
    ];
  } else if (m.type === 'twoPrices') {
    const run = (P, Q, l, lead) => [
      ...gauss(
        [
          [3, -1, l],
          [-1, 3, M],
        ],
        ['p_1', 'p_2'],
        lead
      ),
      step(
        'market',
        'Lượng cân bằng là',
        T`@Q_1=2\cdot ${P}-${a}=${2 * P - a},\quad Q_2=${Q}-${b}=${Q - b}`,
        T`Dùng giá vừa giải. Kiểm tra cầu 1 bằng $${l - a}-${P}+${Q}=${2 * P - a}$ và cầu 2 bằng $${M - b}+${P}-2\cdot ${Q}=${Q - b}$.`
      ),
    ];
    e.steps = [
      eqStep('market', 0, 'a) Tại cân bằng, ta có'),
      ...run(x, y, L, 'Khử Gauss.'),
      step('market', 'b) Khi cầu 1 tăng,', T`@3p_1-p_2=${L - a + 8 * h}+${a}=${L + 8 * h}`, old[2][4]),
      ...run(m.newX, m.newY, L + 8 * h, 'Xét hệ mới.'),
      eqStep('compare', 3, 'So với ban đầu,'),
    ];
  } else if (m.type === 'invoice') {
    e.steps = [
      eqStep('matrix', 0, 'a) Gọi x, y, z là ba đơn giá (nghìn đồng).'),
      ...gauss(
        [
          [2, 1, 1, A],
          [1, 2, 1, B],
          [1, 1, 2, C],
        ],
        ['x', 'y', 'z']
      ),
      eqStep('bill', 3, 'b) Doanh thu và tiền giảm (nghìn đồng) là'),
    ];
  } else if (m.type === 'systems') {
    const t = m.m;
    const mat0 = mat([1, a, 0], [0, 1, b], [1, a + 1, 'm']);
    e.steps = [
      step(
        'elim',
        'a) Ta có',
        T`@A_m=${mat0}|@\xrightarrow{d_3\leftarrow d_3-d_1}${mat([1, a, 0], [0, 1, b], [0, 1, 'm'])}|@\xrightarrow{d_3\leftarrow d_3-d_2}${mat([1, a, 0], [0, 1, b], [0, 0, 'm-' + b])}`,
        T`Ở cả hai cột, ô cần xóa và trụ đều bằng 1 nên $k=-1/1=-1$. ${old[0][4]}`
      ),
      eqStep('tri', 1, 'Do hai phép cộng dòng không đổi định thức,'),
      ...gauss(
        [
          [1, a, 0, p],
          [0, 1, b, q],
          [1, a + 1, t, s],
        ],
        ['x', 'y', 'z'],
        T`b) Với $m=${t}$, ta có`
      ),
    ];
  } else return;
  e.help.memory = gaussTip;
  e.help.frame =
    m.type === 'systems'
      ? 'a) Khử [ma trận hệ số]. Tính [định thức] và hạng ở giá trị đặc biệt.|b) ' + gaussFrame
      : 'a) Lập hệ theo [thứ tự các ẩn]. ' +
        gaussFrame +
        '|b) Thế [nghiệm đã tìm] vào [công thức kinh tế] rồi kết luận kèm đơn vị.';
  if (m.type === 'twoPrices') e.help.frame += ' Khi thay đổi cầu, lập lại vế phải và giải hệ mới.';
  if (m.type === 'prices')
    e.help.frame =
      'a) Cho cung bằng cầu từng mặt hàng và lập [hệ ma trận].|b) ' +
      gaussFrame +
      ' Thế giá vào [cung] để tính lượng.';
}
