'use strict';
const handbookURLs = {
  row: 'https://textbooks.math.gatech.edu/ila/row-reduction.html',
  eig: 'https://textbooks.math.gatech.edu/ila/diagonalization.html',
  fv: 'https://ecampusontario.pressbooks.pub/businessmathtextbook/chapter/11-2-future-value-of-annuities/',
  pv: 'https://ecampusontario.pressbooks.pub/businessmathtextbook/chapter/11-3-present-value-of-annuities/',
  opt: 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Calculus_with_Excel_%28May_and_Bart%29/03%3A_Rate_of_Change_and_Derivatives/3.04%3A_Optimization',
  eco: 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Calculus_with_Excel_%28May_and_Bart%29/07%3A_Integration/7.08%3A_Economics_Applications_of_the_Integral',
  elas: 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Calculus_with_Excel_%28May_and_Bart%29/05%3A_Differentiation_Techniques_and_Applications/5.03%3A_Elasticity',
  diff: 'https://math.libretexts.org/Bookshelves/Calculus/Calculus_%28Guichard%29/06%3A_Applications_of_the_Derivative/6.04%3A_Linear_Approximations',
  tay: 'https://tutorial.math.lamar.edu/Classes/CalcII/TaylorSeries.aspx',
  imp: 'https://tutorial.math.lamar.edu/classes/calcii/improperintegrals.aspx',
  parts: 'https://tutorial.math.lamar.edu/classes/calcii/integrationbyparts.aspx',
  sub: 'https://tutorial.math.lamar.edu/solutions/calci/substitutionruledefinite/prob1.aspx',
  cost: 'https://math.libretexts.org/Workbench/Business_Calculus_V3/03%3A_The_Integral/3.05%3A_Substitution_%28Updated%29',
};
const sources = {
  save: [1, 1382, 1418, 'Mục 1.5 · Gửi tiết kiệm, ví dụ 35', 'fv', 'Quy về ngày nhận tiền'],
  loan: [1, 1422, 1458, 'Mục 1.5 · Trả góp, ví dụ 36', 'pv', 'Chiết khấu về đầu kỳ'],
  profit: [2, 774, 798, 'Ví dụ 18 · Doanh thu, chi phí và lợi nhuận', 'opt', 'Tìm điểm dừng và kiểm tra cực đại'],
  elastic: [2, 654, 682, 'Định nghĩa 2.7 · Ví dụ 14', 'elas', 'Độ thay đổi tương đối'],
  stock: [2, 748, 770, 'Ví dụ 17 · Tối thiểu hóa chi phí', 'opt', 'Kiểm tra cực tiểu bằng đạo hàm cấp hai'],
  margin: [2, 564, 580, 'Định nghĩa 2.6 · Giá trị cận biên', 'diff', 'Xấp xỉ tuyến tính tại lượng ban đầu'],
  taylor: [2, 802, 856, 'Định nghĩa 2.8–2.9 · Ví dụ 19', 'tay', 'Lập bảng hệ số theo bậc'],
  surplus: [3, 947, 992, 'Ví dụ 25–26 · Cân bằng, PS và CS', 'eco', 'Tích phân phần chênh lệch giá'],
  willing: [3, 977, 1012, 'Ví dụ 26–27 · Giá cho trước', 'eco', 'Tính tiền mua và phần chênh lệch'],
  cost: [3, 653, 675, 'Mục 3.4 · Tìm hàm tổng từ cận biên', 'cost', 'Tính mức tăng từ một mốc đã biết'],
  sub: [3, 391, 409, 'Ví dụ 14–15 · Đặt t và đổi cận', 'sub', 'Đặt u, đổi hai đầu mút'],
  parts: [3, 415, 439, 'Ví dụ 16 · Tích phân từng phần', 'parts', 'Tách hai hạng của tích phân từng phần'],
  improper: [3, 459, 477, 'Định nghĩa 3.4 · Cận trên vô hạn', 'imp', 'Tính trên đoạn hữu hạn rồi lấy giới hạn'],
  eigen: [6, 477, 529, 'Mục 4.4 · Chéo hóa trực giao', 'eig', 'Kiểm tra từng cột của ma trận riêng'],
  power: [6, 207, 223, 'Mục 4.2 · Thuật toán chéo hóa', 'eig', 'Tính trong cơ sở riêng'],
  param: [6, 663, 690, 'Định lý 4.4 và các định thức con', 'eig', 'Xét dấu theo hai trị riêng'],
  rank: [5, 161, 185, 'Mục 4.3 · Kronecker–Capelli', 'row', 'Khử dòng và đọc các cột trụ'],
  market: [5, 393, 453, 'Mô hình cân bằng thị trường', 'row', 'Khử đến dạng rút gọn'],
  income: [5, 455, 518, 'Thu nhập quốc dân · Ví dụ 6', 'row', 'Khử trực tiếp các phương trình'],
  shop: [5, 89, 125, 'Mục 4.2 · Phương pháp Gauss', 'row', 'Khử đến dạng rút gọn'],
};
const handbookNames = {
  fv: 'Business Math 11.2',
  pv: 'Business Math 11.3',
  opt: 'LibreTexts 3.4',
  eco: 'LibreTexts 7.8',
  elas: 'LibreTexts 5.3',
  diff: 'LibreTexts 6.4',
  cost: 'LibreTexts 3.5',
  tay: 'Lamar · Taylor Series',
  sub: 'Lamar · Substitution',
  imp: 'Lamar · Improper Integrals',
  parts: 'Lamar · Integration by Parts',
  row: 'Georgia Tech · Row Reduction',
  eig: 'Georgia Tech · Diagonalization',
};
function refsFor(e) {
  const list = [sources[e.id]];
  const add = (...row) => list.push(row);
  if (e.id === 'loan' && e.model?.type === 'rent') list[0] = [1, 1328, 1339, 'Giá trị hiện tại'];
  if (['save', 'loan'].includes(e.id)) add(1, 283, 296, 'Định lý 1.2 · Cấp số nhân');
  if (['stock', 'margin', 'profit'].includes(e.id) && e.steps.some((s) => s[5] === 'elastic'))
    add(2, 654, 680, 'Hệ số co dãn');
  if (e.id === 'profit' && e.model.type === 'producer') add(3, 653, 672, 'Từ cận biên đến hàm tổng');
  if (e.id === 'elastic') add(2, 684, 708, 'Bảng biến thiên');
  if (e.id === 'sub' && e.model?.kind === 'log') add(3, 415, 420, 'Từng phần');
  if (e.id === 'improper') add(3, 499, 518, 'Ví dụ 17–18');
  if (['market', 'shop', 'rank'].includes(e.id)) {
    if (e.id !== 'shop') add(5, 89, 107, 'Khử Gauss');
    if (e.id !== 'rank') add(5, 167, 185, 'Điều kiện nghiệm');
    add(4, 293, 307, 'Ba phép đổi dòng');
  }
  if (e.id === 'eigen') add(6, 663, 671, 'Dấu của dạng toàn phương');
  return list;
}
const alternatives = {};
function readableRule(key, title, tex, why, ref) {
  rules[key] = { id: key, title, tex, why, ref };
}
defineRules(
  'Chương 1 · Định lý 1.2 và mục 1.5',
  T`
sumQ::Tổng cấp số nhân::S_n=u_1\frac{1-q^n}{1-q}\quad(q\ne1)::q là công bội, lấy số hạng sau chia số hạng trước. Nếu q bằng 1 thì tổng bằng n lần số hạng đầu.
amount::Lãi kép::B=A(1+r)^n::A là tiền ở đầu khoảng, r là lãi một kỳ dạng thập phân, B là tiền sau n kỳ.
present::Giá trị hiện tại::A_B=B(1+r)^{-n}::B ở tương lai. Đưa về hiện tại bằng cách chia cho (1+r) mũ n.
firstPay::Gửi đầu kỳ::T=\frac{m(1+r)[(1+r)^n-1]}r::Đầu mỗi kỳ gửi m, tính đến cuối kỳ thứ n, r khác 0. Xem ví dụ 35.
debt::Dư nợ sau n kỳ::T(1+r)^n-\frac mr[(1+r)^n-1]::T là vốn vay, m trả cuối mỗi kỳ, r khác 0. Muốn hết nợ thì đặt biểu thức bằng 0.
payment::Trả đều cuối kỳ::m=\frac{Tr(1+r)^n}{(1+r)^n-1}::T là vốn vay. Kỳ đầu trả sau đúng một kỳ tính lãi, r khác 0. Xem ví dụ 36.
`
);
defineRules(
  'Chương 2 · Định nghĩa 2.6, 2.7 và ví dụ 14–18',
  T`
co::Hệ số co dãn::\varepsilon_{yx}=f'(x_0)\frac{x_0}{f(x_0)}::Biến phụ thuộc đứng trước, biến thay đổi đứng sau. Giữ dấu để biết tăng hay giảm. Mẫu phải khác 0.
tr::Doanh thu::TR=P\cdot Q::Lấy giá nhân lượng bán, thống nhất đơn vị.
piQ::Lợi nhuận::\pi=TR-TC::Lấy doanh thu trừ toàn bộ chi phí.
`
);
defineRules(
  'Chương 3 · Mục 3.2–3.4',
  T`
putT::Đổi biến::t=g(x),\quad dt=g'(x)\,dx::Tính t tại từng cận của x. Khi đổi cả hai cận, giữ biến t đến dòng cuối.
uv::Tích phân từng phần::\int_a^b u\,dv=\left.uv\right\vert_a^b-\int_a^b v\,du::Đạo hàm u để có du. Lấy nguyên hàm dv để có v.
tc::Tổng chi phí::TC(Q)=\int MC(Q)\,dQ::Viết thêm hằng số C khi tính nguyên hàm. Tìm C bằng dữ kiện chi phí đã biết.
eq0::Cân bằng::D^{-1}(Q_0)=S^{-1}(Q_0)=P_0::Hai hàm ngược cùng cho giá theo lượng. Chọn nghiệm phù hợp miền kinh tế.
cs0::Thặng dư tiêu dùng::CS=\int_0^{Q_0}D^{-1}(Q)\,dQ-P_0Q_0::Tổng sẵn lòng trả trừ tiền mua thực tế ở giá chung.
ps0::Thặng dư sản xuất::PS=P_0Q_0-\int_0^{Q_0}S^{-1}(Q)\,dQ::Tiền bán trừ diện tích dưới đường cung.
`
);
defineRules(
  'Chương 4.2 · Mục 4.3',
  T`
ranks::Hai hạng của hệ::r_1=r(A),\quad r_2=r(A\mid B)::Chỉ đếm dòng khác 0 sau khi đưa về dạng bậc thang. Đếm riêng phần hệ số rồi đếm cả ma trận bổ sung.
noSol::Vô nghiệm::r_1<r_2::Có hàng bên trái toàn 0, vế phải khác 0.
oneSol::Nghiệm duy nhất::r_1=r_2=n::n là số ẩn, mỗi ẩn đều có trụ.
freeSol::Vô số nghiệm::r_1=r_2<n::Đặt n trừ r₁ ẩn tự do làm tham số.
`
);
for (const id of ['ranks', 'noSol', 'oneSol', 'freeSol']) linked[id] = 'ranks noSol oneSol freeSol matrix elim';
Object.assign(linked, {
  sumQ: 'amount present firstPay',
  amount: 'present sumQ firstPay',
  payment: 'debt present sumQ',
  debt: 'payment amount',
  present: 'sumQ payment',
  firstPay: 'amount sumQ',
  co: 'percent diff tr',
  piQ: 'tr tc co',
  tr: 'piQ co',
  tc: 'intPow intLog intExp delta',
  putT: 'intLog intPow intExp eval',
  uv: 'intExp intPow sin cos eval',
  eq0: 'cs0 ps0 quadratic',
  cs0: 'eq0 ps0 eval intPow',
  ps0: 'eq0 cs0 eval intPow',
});
// Translate mathematical tokens only. A change of variable must not change a TeX command.
function symbolMap(e) {
  const id = e.id,
    mode = e.model?.mode;
  if (id === 'save') return { a: mode === 'target' ? 'm_1' : 'm', i: 'r', S: 'T', F: 'B', r: 'q' };
  if (id === 'loan') return { a: 'm', P: 'T', i: 'r', r: 'q', PV: 'A_B' };
  if (id === 'sub') return { u: 't' };
  if (id === 'market') return { p: 'P' };
  if (['profit', 'stock', 'margin', 'cost', 'surplus', 'willing', 'elastic'].includes(id))
    return {
      p: 'P',
      q: 'Q',
      C: 'TC',
      R: 'TR',
      K: id === 'cost' || id === 'profit' ? 'C' : 'K',
      E: id === 'stock' || id === 'margin' ? T`\varepsilon_{TC,Q}` : T`\varepsilon_{Q,P}`,
    };
  return {};
}
function notation(e, s) {
  const dict = symbolMap(e);
  const change = (m) => {
    if (e.id === 'margin') m = m.replaceAll('dC', 'dTC');
    if (e.id === 'profit') m = m.replaceAll('\\Pi', '\\pi');
    if (e.id === 'sub') m = m.replaceAll('du', 'dt').replaceAll('1u', '1t');
    if (['willing', 'surplus', 'cost', 'profit'].includes(e.id))
      m = m.replaceAll('dq', 'dQ').replaceAll('aq', 'aQ');
    if (e.id === 'market') m = m.replace(/p_([123])/g, 'P_$1');
    if (['profit', 'elastic', 'surplus', 'willing', 'margin', 'cost', 'stock'].includes(e.id))
      m = m.replaceAll('pQ', 'PQ').replaceAll('pq', 'PQ').replaceAll('TCQ', 'TCQ');
    return m.replace(/\\[a-zA-Z]+|[a-zA-Z]+/g, (t) => dict[t] ?? t);
  };
  return s
    .split('|')
    .map((l) =>
      l.startsWith('@')
        ? change(l)
        : l
            .split('$')
            .map((part, j) =>
              j % 2
                ? change(part)
                : part.replace(/(?<![\p{L}])(?:PV|[a-zA-Z])(?![\p{L}]|\))/gu, (v) =>
                    dict[v]?.startsWith('\\') ? '$' + dict[v] + '$' : (dict[v] ?? v)
                  )
            )
            .join('$')
    )
    .join('|');
}
function prepareNotation(e) {
  for (const s of e.steps) for (let i of [0, 1, 3, 4]) s[i] = notation(e, s[i]);
  for (const k of ['frame', 'values', 'memory', 'variant']) if (e.help[k]) e.help[k] = notation(e, e.help[k]);
  e.answer = notation(e, e.answer);
  e.tip = '';
}
function financeLecture(e) {
  const a = e.model || {},
    s = e.steps;
  if (a.type === 'deposit') {
    const { k, i, mode, target } = a,
      r = n(i, 6),
      q = a.r,
      m = n(a.a),
      t = mode === 'target' ? 'm_1' : 'm',
      early = mode === 'start';
    s[0] = step(
      'amount',
      mode === 'target'
        ? 'a) Gọi m₁ là khoản gửi thêm mỗi kỳ (triệu đồng).'
        : 'a) Gọi m là số tiền gửi mỗi kỳ (triệu đồng).',
      T`@${t}=${m},\quad n=${k}|@r=${n(i * 100)}\%=\frac{${n(i * 100)}}{100}=${r}|@1+r=1+${r}=${q}`,
      T`Đơn vị tiền là triệu đồng, kỳ tính lãi là ${a.unit}. ${mode === 'target' ? 'Đề đã gọi khoản gửi hôm nay là m. Để không nhầm, gọi mỗi khoản gửi thêm là m₁.' : 'Đếm số lần gửi bằng số kỳ của đề.'}`,
      'Ghi số tiền, lãi suất và số kỳ'
    );
    const total = T`@T=${m}\cdot\frac{1-${q}^{${k}}}{1-${q}}|@=${m}\cdot\frac{${q}^{${k}}-1}{${r}}\approx ${n(a.S, 6)}`;
    if (early) {
      s[1] = step(
        'firstPay',
        'Gửi đầu mỗi kỳ, ta có',
        T`@T=${m}(${q}+${q}^2+\cdots+${q}^{${k}})|@u_1=${m}\cdot ${q},\quad q=${q}|@T=\frac{${m}\cdot ${q}(${q}^{${k}}-1)}{${r}}\approx ${n(a.early, 6)}`,
        T`Gửi ngay đầu kỳ 1 nên khoản đầu có ${k} kỳ lãi. Khoản cuối còn 1 kỳ lãi. Viết từ khoản cuối về đầu để số mũ tăng từ 1 đến ${k}.`
      );
      s.splice(2, 1);
    } else {
      s[1] = step(
        'sumQ',
        mode === 'both' ? 'Với phương án B, gửi cuối kỳ,' : 'Tổng các khoản gửi cuối kỳ là',
        T`@T=${m}(1+${q}+${q}^2+\cdots+${q}^{${k - 1}})|@u_1=${m},\quad q=\frac{${m}\cdot ${q}}{${m}}=${q},\quad n=${k}|${total}`,
        T`Viết từ lần gửi cuối trở về lần đầu. Khoản cuối vừa nộp có mũ 0, khoản đầu có ${k}−1=${k - 1} kỳ lãi. Có ${k} số hạng nên trong công thức tổng phải dùng mũ ${k}.|@1-${q}=-${r},\quad ${q}^{${k}}\approx ${n(a.f, 8)}|Đổi dấu cả tử và mẫu rồi nhân với ${m}. Giữ kết quả trên máy cho bước sau.`
      );
    }
    if (mode === 'target') {
      const F = target - a.S;
      s[2] = step(
        'amount',
        'b) Khoản gửi hôm nay sinh lãi đủ n kỳ.',
        T`@B=m(1+r)^n+T|@B\ge ${target}\iff m\cdot ${q}^{${k}}+T\ge ${target}|@\iff m\cdot ${q}^{${k}}\ge ${target}-T\approx ${n(F, 7)}|@\iff m\ge\frac{${target}-T}{${q}^{${k}}}\approx ${n(F / a.f, 6)}`,
        T`Khoản gửi hôm nay ở ngoài tổng. Trừ T ở cả hai vế rồi chia hai vế cho $${q}^{${k}}>0$, giữ nguyên chiều. Dùng T chưa làm tròn.`,
        'Tìm mức gửi ban đầu'
      );
      s[3][1] =
        T`@B(${n(Math.floor((F / a.f) * 100) / 100)})=${n(Math.floor((F / a.f) * 100) / 100)}\cdot ${q}^{${k}}+T|@B(${n(Math.ceil((F / a.f) * 100) / 100)})=${n(Math.ceil((F / a.f) * 100) / 100)}\cdot ${q}^{${k}}+T|` +
        s[3][1];
    } else if (mode === 'both') {
      s[2][5] = 'firstPay';
      s[2][1] = T`@T_A=${m}(${q}+\cdots+${q}^{${k}})|` + s[2][1];
    } else {
      s.at(-1)[1] =
        T`@L=T-${k}\cdot ${m}|@\approx ${n(early ? a.early : a.S, 6)}-${n(k * a.a)}\approx ${n((early ? a.early : a.S) - k * a.a, 5)}`;
    }
    e.help.frame = T`a) Ta có $${t}=$ [tiền mỗi kỳ], $r=$ [lãi suất chia 100], $n=$ [số kỳ]. Chọn [ngày nhận tiền]. Khi đó $u_1=$ [khoản cuối tính đến ngày nhận], $q=1+r$. Áp dụng tổng cấp số nhân được [số dư].|b) ${mode === 'target' ? 'Giải [tiền đầu nhân hệ số lãi cộng tổng] ≥ [mục tiêu]. Thử hai nấc liền kề.' : mode === 'both' ? 'Tính [số dư đầu kỳ] trừ [số dư cuối kỳ].' : 'Lấy [số dư] trừ [số lần gửi nhân tiền mỗi lần].'}`;
  } else if (a.type === 'annuity') {
    const { P, k, i, r: q } = a,
      r = n(i, 7);
    e.steps = [
      step(
        'present',
        'a) Gọi m là số tiền trả mỗi kỳ (triệu đồng).',
        T`@T=${P},\quad n=${k},\quad r=${n(100 * i, 5)}\%=${r}|@1+r=${q}|@${P}=\frac{m}{${q}}+\frac{m}{${q}^2}+\cdots+\frac{m}{${q}^{${k}}}`,
        T`${[2, 6].includes(e.i) ? 'Ký hiệu m trong bài giảng chính là a mà đề hỏi. ' : ''}Cuối kỳ 1 mới trả lần đầu. Chia khoản thứ nhất cho ${q} một lần, khoản thứ hai hai lần, khoản cuối ${k} lần. Tổng hiện giá bằng tiền vay.`
      ),
      step(
        'sumQ',
        'Tổng trên là tổng cấp số nhân với',
        T`@u_1=\frac m{${q}},\quad q=\frac{m/${q}^2}{m/${q}}=\frac1{${q}}|@${P}=\frac m{${q}}\cdot\frac{1-(1/${q})^{${k}}}{1-1/${q}}`,
        T`Số sau chia số trước. Hai chữ m triệt tiêu, mẫu còn đúng một thừa số ${q}.`
      ),
      step(
        'payment',
        'b) Áp dụng công thức trả góp cuối kỳ,',
        T`@m=\frac{${P}\cdot ${r}\cdot ${q}^{${k}}}{${q}^{${k}}-1}|@=\frac{${n(P * i, 6)}\cdot ${q}^{${k}}}{${q}^{${k}}-1}\approx ${n(a.a, 7)}`,
        T`Thay vốn vay vào T, lãi một kỳ vào r và số lần trả vào n. Tính lũy thừa trước.|@${q}^{${k}}\approx ${n((1 + i) ** k, 9)}|Trừ 1 ở mẫu. Giữ m chưa làm tròn để tính lãi.`
      ),
      step(
        'interest',
        'Tổng tiền lãi là',
        T`@L=nm-T=${k}m-${P}|@\approx ${n(k * a.a, 6)}-${P}\approx ${n(k * a.a - P)}`,
        T`${k} khoản thực trả gồm cả vốn và lãi. Trừ vốn vay một lần.`
      ),
    ];
    e.help.frame =
      'a) Gọi m là [khoản trả mỗi kỳ]. Ta có T = [vốn vay], r = [lãi một kỳ], n = [số lần]. Quy từng khoản về [ngày vay], ghi số đầu và công bội.|b) Áp dụng công thức trả góp để tìm m. Lấy [n lần m] trừ [T] để tính lãi.';
  } else if (a.type === 'rent') {
    s[0][5] = 'present';
    s[0][1] = T`@r=${n(a.i)},\quad n=${a.k},\quad 1+r=${n(1 + a.i)}|` + s[0][1];
    s[1][5] = s[2][5] = 'sumQ';
    s[1][1] =
      T`@u_1=\frac{${a.a}}{${n(1 + a.i)}},\quad u_2=\frac{${a.a}\cdot ${n(1 + a.g)}}{${n(1 + a.i)}^2}|@q=\frac{u_2}{u_1}=\frac{${a.a}\cdot ${n(1 + a.g)}}{${n(1 + a.i)}^2}\cdot\frac{${n(1 + a.i)}}{${a.a}}|` +
      s[1][1];
  } else {
    for (let st of s)
      st[5] =
        {
          save: 'sumQ',
          early: 'firstPay',
          gs: 'sumQ',
          fv: 'amount',
          pv: 'present',
          loan: 'debt',
          repay: 'payment',
          growth: 'sumQ',
        }[st[5]] || st[5];
    if (e.key === 'loan-7') {
      s[1][1] = T`@T=110,\quad r=0{,}1,\quad n=3|@110\cdot1{,}1^3-\frac{m}{0{,}1}(1{,}1^3-1)=0`;
      s[2][1] = T`@m=\frac{110\cdot0{,}1\cdot1{,}1^3}{1{,}1^3-1}=\frac{14{,}641}{0{,}331}\approx44{,}23263|@L=3m-100\approx32{,}70`;
    }
    if (e.key === 'loan-9') {
      s[1][5] = 'present';
      s[1][1] = T`@T=60-12-V=48-V|@T=\frac{m}{1{,}08}+\frac{m}{1{,}08^2}+\frac{m}{1{,}08^3}`;
      s[2][1] = T`@m=\frac{(48-V)\cdot0{,}08\cdot1{,}08^3}{1{,}08^3-1}\approx16{,}16134`;
    }
  }
}
function variations(v, f, middle, lo, hi, min = false, value = '') {
  return T`@\begin{array}{cccccc}${v}&${lo}&&${middle}&&${hi}\\\hline ${f}'&&${min ? '-' : '+'}&0&${min ? '+' : '-'}&\\\hline ${f}&&${min ? '\\searrow' : '\\nearrow'}&${value || f + '(' + middle + ')'}&${min ? '\\nearrow' : '\\searrow'}&\end{array}`;
}
function optimization(e) {
  const { model: m, steps: s } = e;
  if (!m) return;
  const { type } = m;
  if (['producer', 'ads', 'retailer', 'stocks', 'exponential', 'trend'].includes(type)) {
    const ads = type === 'ads',
      ret = type === 'retailer',
      stock = type === 'stocks',
      exp = type === 'exponential',
      trend = type === 'trend',
      rev = trend || exp;
    const v = ads ? 'x' : trend ? 't' : ret || exp ? 'P' : 'Q',
      f = stock ? 'TC' : rev ? 'TR' : '\\pi';
    const x = n(ads ? m.x : ret ? m.p : stock || exp ? m.z : trend ? m.t : m.q);
    const right = ads ? m.limit : ret ? n(m.A / m.b) : stock || rev ? '+\\infty' : n(m.A / m.b);
    const i = ads || stock ? 1 : exp ? 3 : 2;
    const st = s[i];
    const a = ads ? m.d : ret ? m.B : exp ? 1 : trend ? m.h - m.k * m.B : m.d;
    const b = ads ? 2 * m.h : ret ? 2 * m.b : exp ? m.k : trend ? m.k * m.h : 2 * m.B;
    const coeff = stock ? '' : n(b, 6);
    const sign = stock
      ? T`TC'=\frac{${m.B}Q^2-${m.A}}{Q^2}=\frac{${m.B}(Q-${x})(Q+${x})}{Q^2}`
      : T`${n(a, 6)}-${coeff}${v}=${coeff}(${x}-${v})`;
    let work = st[1]
      .split('|')
      .filter((l) => l.startsWith('@'))
      .join('|');
    if (!rev && !stock) {
      work = T`@\pi'=${n(a)}-${coeff}${v}|@\pi'=0\iff ${coeff}${v}=${n(a)}\iff ${v}=\frac{${n(a)}}{${coeff}}=${x}`;
      if (ret) {
        s[1][1] = T`@TR=P(${m.A}-${m.b}P)|@TC=${m.c}(${m.A}-${m.b}P)+${m.F * 1000}|` + s[1][1];
      }
      if (ads)
        s[0][1] = s[0][1].replace('|@', T`|@\pi=${n(m.A / 10)}+${n(m.b / 10)}x-${n(m.c / 10)}x^2-x-${m.F}|@`);
    }
    if (stock)
      work = T`@TC'=0\iff-\frac{${m.A}}{Q^2}+${m.B}=0|@\iff ${m.B}Q^2=${m.A}\iff Q^2=\frac{${m.A}}{${m.B}}=${m.z * m.z}|@Q>0\Rightarrow Q=${x}`;
    if (rev)
      work = T`@TR'=0\iff ${n(a, 6)}-${coeff}${v}=0|@\iff ${coeff}${v}=${n(a, 6)}\iff ${v}=\frac{${n(a, 6)}}{${coeff}}=${x}`;
    st[1] = work + '|@' + sign;
    st[3] =
      (st[3].startsWith('b)') ? 'b) ' : '') +
      (stock ? 'Vì Q dương,' : rev ? 'Vì thừa số mũ luôn dương,' : 'Đạo hàm của lợi nhuận là');
    st[4] = stock
      ? T`Nhân hai vế với $Q^2>0$, chuyển ${m.A} sang phải rồi chia cho ${m.B}. Hai căn là $-${x}$ và $${x}$, chỉ nhận nghiệm dương. Phân tích hiệu hai bình phương để xét dấu.`
      : T`${rev ? 'Tích bằng 0 và thừa số mũ khác 0 nên chỉ cần giải phần trong ngoặc.' : 'Lấy đạo hàm từng hạng. Hạng bậc hai nhân hệ số với 2, hạng bậc nhất giữ hệ số, số đứng riêng thành 0.'} Cộng $${coeff}${v}$ vào hai vế rồi chia cho $${coeff}$. Nghiệm $${x}$ thuộc miền đang xét.`;
    st[0] = 'Giải phương trình đạo hàm bằng 0';
    const table = step(
      stock ? 'decreasing' : 'sign',
      'Bảng biến thiên',
      variations(v, f, x, stock ? '0^+' : '0', right, stock) +
        T`|Vậy $${f}$ đạt giá trị ${stock ? 'nhỏ' : 'lớn'} nhất tại $${v}=${x}$.`,
      stock
        ? T`Do $Q^2>0$ và $Q+${x}>0$, dấu đạo hàm theo $Q-${x}$. Bên trái ${x} ghi dấu trừ và mũi tên xuống. Bên phải ghi dấu cộng và mũi tên lên.`
        : T`Với $${v}<${x}$ thì $${x}-${v}>0$ nên hàm tăng. Tại ${x} đạo hàm bằng 0. Sau ${x} dấu đổi sang âm nên hàm giảm. Điểm nối hai mũi tên là nơi đạt giá trị lớn nhất.`,
      'Lập bảng biến thiên'
    );
    table[5] = stock ? 'minSign' : 'sign';
    s.splice(i + 1, 0, table);
    if (e.key === 'profit-8')
      s.at(-1)[1] =
        T`@\pi_T'=160-10Q=0\iff Q=160/10=16|${variations('Q', '\\pi_T', 16, 0, 50)}|@P=200-4\cdot16=136`;
    if (exp) {
      const z = n(m.k, 6),
        p = m.p0;
      s[0][1] = T`@Q_D(P)=${m.A}e^{-${z}P}|@Q_D'(P)=${m.A}(-${z})e^{-${z}P}=-${n(m.A * m.k, 6)}e^{-${z}P}`;
      s[1][1] = T`@Q_D(${p})=${m.A}e^{-${n(m.k * p, 6)}}|@Q_D'(${p})=-${n(m.A * m.k, 6)}e^{-${n(m.k * p, 6)}}|@\varepsilon_{Q,P}=Q_D'(${p})\frac{${p}}{Q_D(${p})}|@=-${n(m.A * m.k, 6)}e^{-${n(m.k * p, 6)}}\cdot\frac{${p}}{${m.A}e^{-${n(m.k * p, 6)}}}|@=-${z}\cdot ${p}=-${n(m.k * p, 6)}|Giá tăng 1% thì lượng cầu giảm xấp xỉ ${number(m.k * p, 5)}%.`;
      s[2][1] = T`@TR=P\cdot Q_D(P)=${m.A}Pe^{-${z}P}|@TR'=Q_D(P)+P Q_D'(P)|@=${m.A}e^{-${z}P}-${n(m.A * m.k, 6)}Pe^{-${z}P}|@=${m.A}e^{-${z}P}(1-${z}P)`;
      s[5][1] = T`@\varepsilon_{Q,P}=(-${z})\cdot ${x}=-1|` + s[5][1].split('|').slice(1).join('|');
    }
    if (!rev)
      e.help.frame = e.help.frame
        .replace(/đạo hàm cấp hai/g, 'bảng biến thiên')
        .replace('dấu bảng biến thiên', 'bảng biến thiên');
  }
  if (type === 'margins' || type === 'stocks') {
    const st = s.find((l) => l[5] === 'elastic');
    if (st)
      st[1] = st[1].replace(
        '|@\\varepsilon',
        T`|@\varepsilon_{TC,Q}=TC'(${m.q})\cdot\frac{${m.q}}{TC(${m.q})}|@\varepsilon`
      );
  }
  if (type === 'taylor') {
    const k = m.k;
    s[4][3] = 'Áp dụng công thức Maclaurin đến bậc ' + k + ', ta có';
    s[4][4] =
      T`$0!=1$, $1!=1$, $2!=1\cdot2=2$${k === 3 ? ' và $3!=1\\cdot2\\cdot3=6$' : ''}. Ghép lần lượt các giá trị ở bước trên với cùng bậc của x.|` +
      s[4][4];
  }
}
readableRule(
  'minSign',
  'Dấu đạo hàm tại điểm cực tiểu',
  T`f':\quad -\quad0\quad +`,
  'Trên toàn miền đang xét, giảm rồi tăng cho giá trị nhỏ nhất.',
  'Chương 2 · Ví dụ 17'
);
function integrationLecture(e) {
  const { steps: s, model: m, id } = e;
  if (id === 'surplus') {
    const { q, p, b, c, A, s: h, demandSquared: u } = m;
    const bill = p * q;
    const area = (consumer) => {
      const C = consumer ? 'CS' : 'PS',
        v = consumer ? A : h,
        sg = consumer ? '-' : '+',
        pow = consumer === u ? 2 : 1,
        k = pow === 2 ? c : b;
      const term = k === 1 ? '' : k < 1 ? T`\frac1{${1 / k}}` : n(k);
      const d = pow + 1,
        base = v * q,
        other = k * q ** d;
      const F = consumer ? 'D' : 'S';
      const integral = T`\int_0^{${q}}\left(${v}${sg}${term}Q^{${pow}}\right)dQ`;
      const wrap = (r) => (consumer ? T`${r}-${bill}` : T`${bill}-\left(${r}\right)`);
      const answer = consumer ? fraction((base - bill) * d - other, d) : fraction((bill - base) * d - other, d);
      return step(
        consumer ? 'cs0' : 'ps0',
        (consumer ? 'b) Thặng dư tiêu dùng' : 'Thặng dư sản xuất') + ' là',
        T`@${C}=${wrap(integral)}|@=${wrap(T`\left[${v}Q${sg}${term || 1}\cdot\frac{Q^{${d}}}{${d}}\right]_0^{${q}}`)}|@=${wrap(T`${v}\cdot${q}${sg}${term || 1}\cdot\frac{${q}^{${d}}}{${d}}-0`)}|@=${wrap(T`${base}${sg}\frac{${other}}{${d}}`)}=${answer}`,
        T`Dùng $${F}^{-1}(Q)$ vì đang tính phần của ${consumer ? 'người mua' : 'người bán'}. Tăng mũ ${pow} lên ${d}, chia cho ${d}. Ở cận 0 mọi hạng đều chứa Q nên bằng 0.|@${q}^{${d}}=${q ** d},\quad ${n(k)}\cdot ${q ** d}=${other}|${consumer ? 'Trừ tiền đã trả sau khi tính diện tích.' : 'Có dấu trừ trước ngoặc nên phải trừ cả hai hạng.'} Quy đồng phần nguyên với mẫu ${d}, được $\frac{${Math.abs(base - bill) * d}-${other}}{${d}}$.`
      );
    };
    s[1][1] += T`|@(P_0,Q_0)=(${p},${q})|@P_0Q_0=${p}\cdot ${q}=${bill}`;
    s[0][1] = s[0][1].replaceAll('Q_1', 'Q^{(1)}').replaceAll('Q_2', 'Q^{(2)}');
    s[1][1] = s[1][1].replaceAll('_*', '_0').replace('P_D', 'D^{-1}');
    s.splice(2, 2, area(true), area(false));
    e.help.frame =
      'a) Giải $D^{-1}(Q)=S^{-1}(Q)$. Loại [nghiệm âm], nhận [Q₀]. Thay lại để có [P₀]. Tính [P₀ nhân Q₀].|b) Tính tích phân cầu từ 0 đến [Q₀], trừ [tiền mua]. Lấy [tiền bán] trừ tích phân cung cùng cận. So sánh [CS và PS].' +
      (e.extension ? '|c) ' + e.extension : '');
  }
  if (id === 'willing') {
    s[0][1] = '@D^{-1}(Q_0)=P_0|' + s[0][1];
    s[2][5] = 'cs0';
  }
  if (id === 'cost' && m) {
    const { a, b, c, x, y } = m;
    s[1][1] = s[1][1].replace('|@TC(Q)=', T`|@TC(Q)=${a}Q+${b}\ln(Q+${c})+${m.F}-${b}\ln ${c}|@TC(Q)=`);
    s[2][1] = s[2][1].replace(
      '|@=',
      T`|@=${m.F}+${a}\cdot ${y}+${b}\ln\frac{${y + c}}{${c}}|@\quad-\left(${m.F}+${a}\cdot ${x}+${b}\ln\frac{${x + c}}{${c}}\right)|@=`
    );
  }
  if (id === 'sub') {
    const [x0, x1, t0, t1] = m
      ? [0, m.b, m.a, m.end]
      : [
          [1, 'e^2', 0, 2],
          [0, '\\pi/2', 2, 1],
          [0, 1, 1, 2],
        ][e.i - 7];
    const st = e.i === 9 ? s[0] : s[1];
    st[1] += T`|@\begin{array}{ccc}x&${x0}&${x1}\\\hline t&${t0}&${t1}\end{array}`;
    st[4] += T`|Cột thứ nhất là cận dưới $x=${x0}$ cho $t=${t0}$. Cột thứ hai là cận trên $x=${x1}$ cho $t=${t1}$. Mỗi khi đổi tên biến phải đổi cả vi phân và hai cận.`;
    if (m) s[0][1] = T`@t=${m.a}+x^2|@dt=(0+2x)dx=2x\,dx|@\frac{dt}{2}=x\,dx`;
  }
  if (id === 'parts' && m) {
    const i = m.R ? 1 : 0,
      st = s[i],
      x = m.x || 'x',
      fn = m.func || T`e^{${m.m}}`,
      v = m.v || T`${m.factor}e^{${m.m}}`;
    st[1] = T`@u=${x}\Rightarrow du=1\cdot d${x}=d${x}|@dv=${fn}\,d${x}\Rightarrow v=\int ${fn}\,d${x}=${v}`;
    st[3] = 'Đặt';
    s[i + 1][1] = s[i + 1][1].split('|').slice(1).join('|');
    s[i + 1][3] = 'Áp dụng công thức tích phân từng phần, ta có';
    if (m.type === 'byParts') {
      const l = s[i + 1][1].split('|');
      l.splice(
        1,
        0,
        T`@I=\left.${m.factor}${x} e^{${m.m}}\right\vert_0^{${m.b}}-${m.factor}\left[${v}\right]_0^{${m.b}}`
      );
      s[i + 1][1] = l.join('|');
    }
  }
  if (id === 'improper') {
    if (e.i === 3)
      s[1][1] = s[1][1].replace('x\\,dx=-du/2', 'du=-2x\\,dx,\\\\ x\\,dx=-du/2').replace('\\\\ x', '\\quad x');
    if (e.i < 7)
      e.steps.at(-1)[1] += e.answer.includes('phân kỳ') ? '|Vậy tích phân phân kỳ.' : '|Vậy tích phân hội tụ.';
  }
}
function matrixLecture(e) {
  const { id, steps: s, model: m } = e;
  if (id === 'income') {
    let { k, C0, I0, G, t, a, b, h } = m;
    const rhs =
      m.type === 'national'
        ? T`C+${I0}+${G}\\ C=${C0}+${n(k)}Y_d\\Y_d=Y-${n(t)}Y`
        : T`C+I+${G}\\C=${a}+${n(k)}Y\\I=${b}+${n(h)}Y`;
    s[0][3] = 'a) Tại cân bằng, Y = E. Xét hệ phương trình';
    s[0][1] = T`@\begin{cases}Y=${rhs}\end{cases}|` + s[0][1];
    if (m.type === 'national') {
      s[2][1] = T`@Y_d=${n(1 - t)}\cdot ${n(m.Y, 6)}\approx ${n(m.d, 6)}|@C=${C0}+${n(k)}\cdot ${n(m.d, 6)}\approx ${n(m.C, 6)}`;
    }
  }
  if (id === 'eigen' || id === 'power' || (id === 'param' && m.match)) {
    s[0][1] = s[0][1].replace('@\\det', '@P_A(\\lambda)=\\det');
  }
  if (id === 'eigen') {
    for (let i = 0; i < 2; i++) {
      const j = i + 1,
        x = i ? -m.y : m.x,
        y = i ? m.x : m.y,
        l = i ? m.hi : m.lo;
      s[i + 2][1] =
        T`@(A-${l}I_2)X=0|` + s[i + 2][1] + T`|@E_{${l}}=\operatorname{span}\left\{${vec(x, y)}\right\}`;
      s[i + 2][4] +=
        T`|Thử lại ở hàng 2 được $${par(m.b)}\cdot ${par(x)}+${par(m.d - l)}\cdot ${par(y)}=${m.b * x}+ (${(m.d - l) * y})=0$. Vectơ khác 0 nên chọn làm cơ sở.`;
    }
    s[4][1] = s[4][1]
      .replace(/u_([12])/g, 'e_$1')
      .replace('|@P=', T`|@e_1=${vec(m.x, m.y)}/\sqrt{${m.norm}},\quad e_2=${vec(-m.y, m.x)}/\sqrt{${m.norm}}|@P=`);
  }
  if (id === 'param') {
    const line = s.find((st) => st[5] === 'minor');
    line[1] = line[1].replaceAll('\\Delta', '\\Delta_2');
    line[1] = T`@\Delta_1=${m.a}>0,\quad\Delta_2=\begin{vmatrix}${m.a}&m\\m&${m.d}\end{vmatrix}|` + line[1];
    line[4] += T`|$\Delta_2>0\iff m^2<${m.a * m.d}\iff -${m.root}<m<${m.root}$. Khi bằng 0, tích hai trị riêng bằng 0 và tổng bằng ${m.a + m.d} nên một trị riêng bằng 0, một trị riêng dương.`;
  }
  for (const st of s) {
    if (['unique', 'none', 'many'].includes(st[5]) && st[1].includes('r(A)')) {
      st[1] = st[1].replaceAll('r(A)', 'r_1=r(A)').replaceAll('r(A\\mid B)', 'r_2=r(A\\mid B)');
      if (st[1].includes('r_1=r(A)=r_2')) st[1] = st[1].replace('r_1=r(A)=r_2=r(A\\mid B)', 'r_1=r_2');
    }
  }
}
function reducedRows(info) {
  const rows = info.rows.map((r) => r.slice()),
    out = [],
    N = info.names.length;
  for (let j = N - 1; j >= 0; j--) {
    const a = rows[j][j],
      r = rows[j];
    if (a !== 1) {
      const last = r[N];
      rows[j] = r.map((v) => v / a);
      out.push(
        step(
          'scale',
          'Chuẩn hóa trụ.',
          T`@\xrightarrow{d_${j + 1}\leftarrow \frac1{${a}}d_${j + 1}}${augmented(rows)}`,
          T`Chia cả dòng ${j + 1} cho ${a}. Trụ thành $${a}/${par(a)}=1$, vế phải thành $${last}/${par(a)}=${rows[j][N]}$. Những số 0 giữ nguyên.`
        )
      );
    }
    for (let i = j - 1; i >= 0; i--) {
      const c = rows[i][j];
      if (!c) continue;
      const old = rows[i][N];
      rows[i] = rows[i].map((v, l) => v - c * rows[j][l]);
      out.push(
        step(
          'elim',
          'Khử phía trên trụ.',
          T`@\xrightarrow{d_${i + 1}\leftarrow d_${i + 1}${c < 0 ? '+' : '-'}${Math.abs(c) === 1 ? '' : Math.abs(c)}d_${j + 1}}${augmented(rows)}`,
          T`Trụ bằng 1 nên lấy ${-c} nhân dòng ${j + 1} rồi cộng vào dòng ${i + 1}. Hệ số mới $${c}+(${-c})\cdot1=0$. Các cột hệ số khác giữ nguyên vì dòng trụ có số 0 ở các cột đó. Vế phải $${old}-${par(c)}\cdot${par(rows[j][N])}=${rows[i][N]}$.`
        )
      );
    }
  }
  out.push(
    step(
      'unique',
      'Ma trận hệ số đã về dạng đơn vị.',
      T`@${asSystem(rows, info.names)}`,
      T`Mỗi dòng có một hệ số 1 trên đường chéo, các hệ số khác đều bằng 0. Đọc lần lượt cột bên phải theo thứ tự $${info.names.join(',')}$.`
    )
  );
  return out;
}
function comparison(e) {
  const { id, steps: s, model: m } = e;
  for (let j = s.length - 1; j >= 0; j--) {
    const info = s[j].echelon;
    if (!info) continue;
    if (info.unique) {
      const add = reducedRows(info);
      add.at(-1).echelon = info;
      s.splice(j, 1 + info.names.length, ...add);
      e.help.frame = e.help.frame.replaceAll(
        'Viết hệ tương đương rồi thế ngược từ hàng cuối.',
        'Chia mỗi dòng cho [trụ], khử phía trên từ dưới lên và đọc [cột cuối].'
      );
    } else
      s[j][1] =
        T`@${asSystem(info.rows, info.names)}|` +
        (s[j][5] === 'none' ? 'Dòng cuối đòi 0 bằng 1. Hệ vô nghiệm.' : 'Hai cột đầu có trụ. Cột thứ ba tự do.') +
        '|' +
        s[j][1].split('|')[1];
  }
  if (e.key === 'rank-9') {
    s[3][1] = T`@m(m-1)=0\iff m=0\ \lor\ m=1|` + s[3][1];
    s[3][3] = 'Điều kiện để dòng cuối không mâu thuẫn là';
    s[3][1] = s[3][1].replace('|@m(m', '|Ngoài hai giá trị này,|@m(m');
  }
  if (id === 'income') {
    const r = m.type === 'national',
      k = n(m.k),
      extra = r ? m.I0 : m.b,
      f = r ? n(m.k * (1 - m.t), 6) : n(m.k + m.h, 6);
    s[1][3] = 'Khử các ẩn phụ khỏi phương trình đầu.';
    s[1][1] =
      T`@Y-C${r ? '' : '-I'}=${r ? m.I0 + m.G : m.G}|@C-${k}${r ? 'Y_d' : 'Y'}=${r ? m.C0 : m.a}|` +
      (r
        ? T`@Y_d-${n(1 - m.t)}Y=0|@Y-${k}Y_d=${m.B}|@Y-${f}Y=${m.B}`
        : T`@I-${n(m.h)}Y=${m.b}|@Y-${k}Y-I=${m.G + m.a}|@Y-${f}Y=${m.base}`) +
      T`|@${n(1 - Number(f.replace('{,}', '.')), 6)}Y=${r ? m.B : m.base}\Rightarrow Y\approx ${n(r ? m.Y : m.y, 6)}`;
    s[1][4] =
      'Cộng dòng hai vào dòng một để khử C. ' +
      (r
        ? 'Nhân dòng ba với ' + k.replace('{,}', ',') + ' rồi cộng vào dòng mới để khử thu nhập khả dụng.'
        : 'Cộng tiếp dòng ba để khử I.') +
      ' Chia hai vế cho hệ số còn lại trước Y.';
  }
  if (id === 'taylor') {
    const j = m ? 4 : 1;
    const vals = m
      ? { sqrt: ['1', '1/2', '-1/4'], exp: ['1', '1', '1', '1'], ln: ['0', '1', '-1', '2'] }[m.kind]
      : [
          ['2', '1/4', '-1/32'],
          ['1', '-2', '4', '-8'],
          ['0', '1', '2', '3'],
        ][e.i - 7];
    const a = e.i === 7 ? 4 : 0;
    const table = T`@\begin{array}{c${'c'.repeat(vals.length)}}j&${vals.map((v, i) => i).join('&')}\\\hline f^{(j)}(${a})&${vals.join('&')}\\ j!&${[1, 1, 2, 6].slice(0, vals.length).join('&')}\\ f^{(j)}(${a})/j!&${vals.map((v, i) => (i < 2 ? v : T`\frac{${v}}{${i === 2 ? 2 : 6}}`)).join('&')}\end{array}`;
    if (!m && e.i === 9) s[0][1] += '|' + s[1][1].split('|')[0];
    s.splice(
      j,
      0,
      step(
        'taylor',
        'Chia từng đạo hàm tại tâm cho giai thừa tương ứng.',
        table,
        'Đọc từng cột từ trên xuống. Hàng cuối là hệ số của lũy thừa cùng số thứ tự. Cột 0 giữ nguyên giá trị hàm.'
      )
    );
  }
  if (id === 'param' && m.match) {
    const j = s.findIndex((st) => st[5] === 'minor');
    s[j][1] =
      T`@\lambda_1=${m.a}+m,\quad\lambda_2=${m.a}-m|@\lambda_1>0\iff m>-${m.a},\quad\lambda_2>0\iff m<${m.a}|Vậy Q xác định dương khi $-${m.a}<m<${m.a}$.|Tại $m=\pm ${m.a}$, hai trị riêng là 0 và ${2 * m.a}, nên Q bán xác định dương. Ngoài đoạn này, hai trị riêng trái dấu nên Q không xác định.`;
    s[j][5] = 'quad';
    s[j][4] = 'Muốn cả hai trị riêng dương phải lấy giao hai khoảng. Ở mỗi đầu mút có một trị riêng bằng 0.';
  } else if (id === 'param') {
    const { a, d } = m;
    s[0][1] =
      T`@\lambda^2-${a + d}\lambda+${a * d}-m^2=0|@\lambda_1+\lambda_2=${a + d}>0|@\lambda_1\lambda_2=${a * d}-m^2|` +
      s[0][1];
    s[0][4] =
      'Ma trận đối xứng có trị riêng thực. Tổng dương nên tích dương cho hai số dương. Tích âm cho hai dấu trái nhau. Tích bằng 0 cho một số 0 và một số dương.';
  }
  if (id === 'eigen') {
    const { a, b, d, x, y, lo, hi } = m;
    const check = (X, Y, l, j) =>
      T`@Av_${j}=${vec(T`${a}\cdot${par(X)}+${par(b)}\cdot${par(Y)}`, T`${par(b)}\cdot${par(X)}+${d}\cdot${par(Y)}`)}=${vec(a * X + b * Y, b * X + d * Y)}=${l}v_${j}`;
    s.splice(
      4,
      0,
      step(
        'vector',
        'Kiểm tra hai cột trước khi chuẩn hóa.',
        check(x, y, lo, 1) + '|' + check(-y, x, hi, 2),
        'Nhân từng hàng của A với cột đang kiểm tra. Cột nào ứng với trị riêng nào thì giữ đúng thứ tự đó khi lập D.'
      )
    );
  }
  if (id === 'power') {
    const { p, q, k } = m;
    s[2][1] =
      T`@AP=P${mat([p, 0], [0, q])}|@D^{${k}}=${mat([p + '^{' + k + '}', 0], [0, q + '^{' + k + '}'])}|` + s[2][1];
  }
  if (id === 'margin') {
    const { q, d, C, m: v } = m;
    s[2][1] =
      T`@L(q)=C(${q})+C'(${q})(q-${q})|@L(${n(q + d)})=${n(C, 6)}+${n(v, 6)}\cdot${n(d, 6)}|@\Delta C\approx L(${n(q + d)})-C(${q})|` +
      s[2][1];
  }
  if (id === 'cost' && m) {
    const { a, b, c, x, y } = m;
    s[2][1] =
      T`@\Delta C=\int_{${x}}^{${y}}\left(${a}+\frac{${b}}{q+${c}}\right)dq|@=\left[${a}q+${b}\ln(q+${c})\right]_{${x}}^{${y}}|@=${a}\cdot ${y}+${b}\ln ${y + c}-(${a}\cdot ${x}+${b}\ln ${x + c})|` +
      s[2][1].split('|').at(-1);
    s[2][4] =
      'Dùng hai mức sản lượng làm hai cận. Tại mỗi cận, thay q vào cả hai hạng. Tách hiệu hai logarit thành logarit của thương.';
  }
  if (id === 'improper')
    s[0][4] +=
      '|Kiểm tra trước khi tính. Nếu có nhiều hạng cùng tiến tới vô cực, dùng chung một cận hữu hạn. Nếu đề chỉ hỏi hội tụ thì chỉ cần kết luận giới hạn có hữu hạn hay không.';
  if (id === 'parts')
    s[0][4] +=
      '|Kiểm tra cách đặt bằng cách nhân u với dv. Phải thu lại biểu thức ban đầu sau khi đã đưa hệ số hằng ra ngoài.';
}
const lectureIds = {
  profit: 'piQ',
  elastic: 'co',
  equil: 'eq0',
  cs: 'cs0',
  ps: 'ps0',
  total: 'tc',
  revenue: 'tr',
  parts: 'uv',
  none: 'noSol',
  many: 'freeSol',
  unique: 'oneSol',
  rank: 'ranks',
};
function ruleFor(e, id) {
  const rule = rules[id];
  if (!e.lecture) return rule;
  const key = (id === 'sub' && e.id === 'sub' ? 'putT' : lectureIds[id]) || id;
  if (key !== id) return rules[key];
  if (
    [
      'payment',
      'present',
      'sumQ',
      'amount',
      'firstPay',
      'debt',
      'uv',
      'putT',
      'co',
      'piQ',
      'tc',
      'eq0',
      'cs0',
      'ps0',
      'tr',
      'ranks',
      'noSol',
      'oneSol',
      'freeSol',
    ].includes(key)
  )
    return rule;
  const tex =
    {
      rate: T`r=p/100\quad(p\%)`,
      matrix: T`AX=B\Rightarrow(A\mid B)`,
      elim: T`d_i:=d_i+\beta d_k,\quad i\ne k`,
      scale: T`d_i:=\alpha d_i,\quad\alpha\ne0`,
      eig: T`P_A(\lambda)=\det(A-\lambda I_n)`,
      vector: T`(A-\lambda I_n)X=0,\quad X\ne0`,
      normal: T`e_i=\frac{v_i}{\lVert v_i\rVert}`,
      minor: T`\Delta_1=a_{11},\quad\Delta_2=a_{11}a_{22}-a_{12}a_{21}`,
      income: T`Y=E=C+I+G,\quad Y_d=Y-tY`,
      market: T`Q_{S_i}=Q_{D_i},\quad i=1,\ldots,n`,
      taylor:
        e.i === 7
          ? T`P_2(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2`
          : T`P_n(x)=f(0)+f'(0)x+\cdots+\frac{f^{(n)}(0)}{n!}x^n`,
      interest: e.id === 'loan' ? 'L=nm-T' : T`L=T-\sum_j m_j`,
      quantity: 'D^{-1}(Q_0)=P_0',
      wtp: T`W(Q_0)=\int_0^{Q_0}D^{-1}(Q)\,dQ`,
      paid: 'CS=W(Q_0)-P_0Q_0',
      inventory: 'TC(Q)=A/Q+BQ+F',
      percent: T`\frac{\Delta y}{y}\approx\varepsilon_{yx}\frac{\Delta x}{x}`,
      target: T`B=m(1+r)^n+T`,
      average: 'AC=TC(Q)/Q',
      tax: 'D^{-1}(Q)-S^{-1}(Q)=t',
    }[id] || rule.tex;
  return {
    ...rule,
    tex,
    why:
      {
        rate: 'p là số đứng trước dấu phần trăm cho một kỳ lãi.',
        interest: 'Tính tổng khoản thực trả trừ vốn vay, hoặc lấy số dư trừ vốn đã gửi.',
        elim: 'Chọn dòng k có trụ khác 0. Lấy số đối của ô cần xóa chia cho trụ để tìm β. Cộng bội dòng k vào dòng i, kể cả cột cuối.',
        inventory: 'Thế lượng đã chọn vào từng khoản rồi cộng lại.',
        target: 'm là tiền gửi ban đầu theo đề. T là tổng tích lũy của phần gửi thêm.',
      }[id] || rule.why,
  };
}
// A short, explicit allowlist keeps auxiliary identities out of the exam copy.
const paperRules = new Set(
  'sumQ amount present firstPay debt payment co piQ tr tc eq0 cs0 ps0 putT uv diff imp intLog intPow intExp sin cos atan eval inv vector diag normal power sequence minor interest loan save early parts sub cs ps profit elastic total pv fv repay delta gs growth tax ptest limitRatio'.split(
    ' '
  )
);
function onPaper(e, st, seen) {
  const id = st[5],
    key = e.lecture ? lectureIds[id] || id : id;
  if (seen.has(id) || !paperRules.has(key) || st[1].includes(ruleFor(e, id).tex)) return false;

  if (e.lecture && ['amount', 'sumQ'].includes(id) && e.id === 'save' && st === e.steps[0] && e.model) return false;
  if (key === 'interest' && e.id === 'loan' && !e.model) return false;
  if (key === 'uv' && e.id === 'parts' && e.i === 8 && st === e.steps[0]) return true;
  if (['intPow', 'intExp', 'sin', 'cos', 'intLog', 'eval'].includes(key) && e.lecture) return false;
  return true;
}
function symbolNote(e) {
  if (e.key === 'save-8') return 'mⱼ là khoản gửi năm j, q là công bội của dãy giá trị quy về cuối năm 4.';
  if (e.key === 'save-3') return 'A và B là hai người gửi. Chỉ số dưới là năm tính số dư.';
  if (e.key === 'save-9') return 'Gọi m là khoản gửi a trong đề. T₃ và T₅ là số dư ở cuối năm 3 và năm 5.';
  if (e.id === 'save')
    return e.model?.mode === 'target'
      ? 'Giữ m là tiền gửi hôm nay theo đề. Gọi m₁ là khoản gửi đều. r là lãi mỗi kỳ, q = 1 + r.'
      : 'm là tiền gửi mỗi kỳ, r là lãi dạng thập phân, q là công bội. T là số dư.';
  if (e.id === 'loan')
    return e.model?.type === 'rent'
      ? 'A là hiện giá, r là lãi suất, q là công bội sau chiết khấu.'
      : 'T là số tiền vay tại mốc tính, m là khoản trả đều (a nếu đề gọi a), r là lãi mỗi kỳ.';
  return (
    {
      profit: 'P, Q tương ứng với p, q trong đề. TR là doanh thu, TC là tổng chi phí, π là lợi nhuận.',
      elastic: 'P là giá, Q là lượng, TR là doanh thu. Hệ số co dãn giữ nguyên dấu.',
      margin: 'Q là q trong đề. TC là hàm chi phí C.',
      stock: 'Q là lượng tồn kho q. TC là hàm chi phí C.',
      surplus: 'D⁻¹ và S⁻¹ là hai hàm giá theo lượng mà đề gọi là pᴅ và pₛ. P₀ là giá, Q₀ là lượng cân bằng.',
      willing: 'D⁻¹ là hàm giá theo lượng trong đề. P₀ là giá bán, Q₀ là lượng mua.',
      cost: 'TC là hàm tổng chi phí C của đề, Q là sản lượng q. C đứng riêng là hằng số tích phân.',
      market: 'Pᵢ là giá pᵢ của hàng i. Giữ nguyên thứ tự các hàng hóa khi lập hệ.',
      eigen: 'Giữ x, y và Q theo đề. P gồm các cột riêng trực chuẩn e₁ và e₂.',
      rank: 'r₁ là hạng ma trận hệ số, r₂ là hạng ma trận bổ sung, n là số ẩn.',
    }[e.id] || ''
  );
}
for (const topic of Object.values(bank))
  for (const e of topic.items) {
    const alt = { ...e, help: { ...e.help }, steps: e.steps.map((st) => Object.assign([...st], st)), online: true };
    alternatives[e.key] = alt;
    comparison(alt);
    e.lecture = true;
    prepareNotation(e);
    if (['save', 'loan'].includes(e.id)) financeLecture(e);
    if (['profit', 'stock', 'margin', 'elastic', 'taylor'].includes(e.id)) optimization(e);
    if (['sub', 'parts', 'cost', 'surplus', 'willing', 'improper'].includes(e.id)) integrationLecture(e);
    if (['rank', 'shop', 'eigen', 'param', 'market', 'income', 'power'].includes(e.id)) matrixLecture(e);
    for (const q of [e, alt]) {
      if (!q.help.variant) q.help.variant = q.steps[1][1] + '|' + q.steps[1][4];
    }
  }
// Extra intermediate calculations for the less common prompts.
bank.save.items[3].steps[3][1] = T`@A_5-B_5=28{,}874378-25{,}7192|@=3{,}155178\approx 3{,}16`;
bank.loan.items[8].steps = [
  step(
    'debt',
    'Gọi T là vốn vay, m là khoản trả mỗi tháng.',
    T`@T=80,\quad r=1\%=0{,}01,\quad m=10,\quad n=3`,
    'Xét thời điểm vừa trả xong khoản thứ ba. Đã có ba lần nhập lãi và ba lần trả tiền.'
  ),
  step(
    'debt',
    'Dư nợ ngay sau lần trả thứ ba là',
    T`@80(1{,}01)^3-\frac{10}{0{,}01}[(1{,}01)^3-1]|@=80\cdot1{,}030301-1000\cdot0{,}030301`,
    'Tính 1,01 mũ 3 trước. Trong ngoặc cuối lấy kết quả đó trừ 1. Sau đó nhân với 10 chia 0,01.'
  ),
  step(
    'debt',
    'Suy ra số tiền cần trả thêm là',
    T`@82{,}42408-30{,}301=52{,}12308`,
    'Các khoản đã trả đã nằm trong số trừ, không trừ thêm 10 triệu.'
  ),
];
bank.parts.items[7].steps[0][1] = T`@u=\ln x\Rightarrow du=\frac1x\,dx|@dv=x\,dx\Rightarrow v=\int x\,dx=\frac{x^2}2`;
bank.parts.items[8].steps[1][1] = T`@J=\int_0^1 xe^x\,dx|@u=x\Rightarrow du=dx|@dv=e^x\,dx\Rightarrow v=e^x|@J=\left.xe^x\right\vert_0^1-\int_0^1 e^x\,dx|@=(1\cdot e-0\cdot1)-(e^1-e^0)`;
bank.parts.items[9].steps[1][1] = T`@u=t\Rightarrow du=dt|@dv=e^{-t}\,dt\Rightarrow v=\frac{e^{-t}}{-1}=-e^{-t}|@I=\left.-te^{-t}\right\vert_0^2-\int_0^2(-e^{-t})dt|@=-2e^{-2}+0+\int_0^2 e^{-t}dt`;
bank.improper.items[7].steps[1][1] = T`@\frac{f(x)}{g(x)}=\frac{(x^2+1)\sqrt x}{\sqrt{4x^5+1}}|@=\frac{x^{5/2}(1+1/x^2)}{x^{5/2}\sqrt{4+1/x^5}}|@=\frac{1+1/x^2}{\sqrt{4+1/x^5}}\to\frac{1+0}{\sqrt{4+0}}=\frac12`;
bank.improper.items[8].steps[1][1] += T`|@\begin{array}{ccc}x&e&b\\\hline u&1&\ln b\end{array}`;
bank.improper.items[9].steps[1][1] =
  T`@\int\frac{dx}{x+1}=\ln(x+1)+C_1|@\int\frac{dx}{x+3}=\ln(x+3)+C_2|` + bank.improper.items[9].steps[1][1];
for (const e of bank.stock.items)
  e.help.frame = e.help.frame.replace('Vì TC″ dương trên miền', 'Vì TC′ đổi dấu từ âm sang dương');
for (const e of bank.elastic.items) e.help.frame = e.help.frame.replace('TR = pQ', 'TR = PQ');
for (const e of bank.profit.items.filter((q) => q.model.type === 'producer')) {
  const m = e.model,
    st = e.steps[2];
  st[1] = T`@\pi'=${m.d}-${n(m.B)}\cdot2Q-0|` + st[1];
}
for (const e of bank.improper.items.slice(0, 6)) {
  const bounds = [
    ['0', '1', '1+b^2'],
    ['2', '\\ln 2', '\\ln b'],
    ['0', '3', 'e^{2b}+2'],
    ['0', '1', '1-b^2'],
    ['0', '1', 'e^b'],
    ['e^2', '2', '\\ln b'],
  ][e.i];
  e.steps[1][1] += T`|@\begin{array}{ccc}x&${bounds[0]}&b\\\hline u&${bounds[1]}&${bounds[2]}\end{array}`;
}

bank.loan.items[9].steps[2][4] =
  'Sau khi trừ 12 và V, số vốn tương đương còn 48 − V. Thay vào T, dùng r = 0,08 và n = 3. Tính lũy thừa 1,08³ trước khi chia.';
for (const e of bank.surplus.items) e.help.values = e.help.values.replaceAll('_*', '_0');

readableRule(
  'termQ',
  'Số hạng thứ j',
  T`u_j=u_1q^{j-1}`,
  'Tìm số đầu rồi nhân công bội đúng j trừ 1 lần.',
  'Chương 1 · Định lý 1.2'
);
linked.termQ = 'sumQ amount';
paperRules.add('termQ');
bank.save.items[8].steps[0][5] = 'termQ';
for (const e of bank.save.items.filter((e) => e.model)) {
  e.steps[0][5] = 'rate';
  e.steps[0][0] = 'Ghi số tiền, lãi suất và số kỳ';
}
for (const e of bank.surplus.items) {
  e.steps[4][1] = e.steps[4][1].replace(/=(\d+)\\approx \1\$/, '=$1$');
}
for (const e of bank.willing.items) {
  if (!e.model.exp) {
    const { q, p, W } = e.model;
    const row = e.steps[2];
    row[1] = T`@P_0Q_0=${p}\cdot ${q}=${n(p * q, 6)}|@CS=${fraction(Math.round(3 * W), 3)}-${n(p * q, 6)}=${fraction(Math.round(3 * (W - p * q)), 3)}`;
  }
}
for (const e of bank.margin.items) e.steps[1][1] = e.steps[1][1].replace(/-1Q/g, '-Q').replace(/-1\\cdot /g, '-');
for (const e of bank.loan.items.filter((e) => e.model?.type === 'annuity')) {
  e.steps[0][3] =
    e.i === 2 || e.i === 6
      ? 'a) Gọi m = a là số tiền trả mỗi kỳ (triệu đồng).'
      : 'a) Gọi m là số tiền trả mỗi kỳ (triệu đồng).';
}
