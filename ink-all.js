'use strict';
function inkRuleFor(s) {
  const rules = [
    [/Đọc hệ số/, T`(Ae^u)'=A\,u'e^u`],
    [/Đạo hàm theo giá/, T`(P^n)'=nP^{n-1},\quad\eta=Q'\frac P Q`],
    [/co giãn/, T`\eta(P_0)=Q'(P_0)\frac{P_0}{Q(P_0)}`],
    [/Giải ngược/, T`\eta(P)=c\iff P Q'(P)=cQ(P)\quad(Q>0)`],
    [/Đổi phần/, T`\Delta P=P_0\frac{r}{100},\quad\Delta Q\approx Q'(P_0)\Delta P`],
    [/doanh thu/, T`R=PQ,\quad R'=Q+PQ'`],
    [/Xét dấu và kết/, T`R'>0\Rightarrow R\nearrow,\quad R'<0\Rightarrow R\searrow`],
    [/Tìm đúng góc/, T`h=x-a,\quad f(a)=\sin(ka)`],
    [/Tính đủ/, T`(\sin u)'=u'\cos u,\quad(\cos u)'=-u'\sin u`],
    [/Thế tâm/, T`f^{(j)}(a)=\left.f^{(j)}(x)\right|_{x=a}`],
    [/Chia cho|Lập đa thức|Tìm x trước/, T`T_n(x)=\sum_{j=0}^n\frac{f^{(j)}(a)}{j!}(x-a)^j`],
    [/Đổi căn/, T`\sqrt[3]{u}=u^{1/3}`],
    [/Đạo hàm và|Lấy đạo hàm/, T`(u^\alpha)'=\alpha u^{\alpha-1}u'`],
    [/Đọc hệ số để lập/, T`ax_1^2+2bx_1x_2+dx_2^2\longleftrightarrow\begin{pmatrix}a&b\\b&d\end{pmatrix}`],
    [/Xét m/, T`\det A=ad-bc,\quad r(A)=2\iff\det A\ne0`],
    [/Tìm X/, T`AX=B\Rightarrow X=A^{-1}B,\quad A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`],
    [/Thay tham/, T`A(m_0)=\left.A(m)\right|_{m=m_0}`],
    [/Tìm hai trị/, T`\det(A-\lambda I)=(a-\lambda)(d-\lambda)-b^2=0`],
    [/Tìm vectơ/, T`(A-\lambda_i I)v_i=0,\quad v_i\ne0`],
    [/Chuẩn hóa/, T`e_i=\frac{v_i}{\sqrt{x_1^2+x_2^2}},\quad P=(e_1\ e_2)`],
    [/Nâng lũy/, T`A^n=PD^nP^T,\quad D^n=\operatorname{diag}(\lambda_1^n,\lambda_2^n)`],
    [/Định thức của/, T`\det(A^n)=(\lambda_1\lambda_2)^n`],
    [/Kết luận hạng/, T`r(A)=\#\{i:\lambda_i\ne0\}`],
    [/Ghép cung/, T`Q_{S_i}=Q_{D_i}`],
    [/Viết hệ/, T`AP=B,\quad P=(P_1,P_2,P_3)^T`],
    [/Lập ma trận/, T`AP=B\longrightarrow(A\mid B)`],
    [/Khử ô/, T`d_i:=d_i-\frac{a_{ij}}{a_{jj}}d_j\quad(a_{jj}\ne0)`],
    [/Đọc ma trận/, T`r(A)=r(A\mid B)=n\Rightarrow\text{nghiệm duy nhất}`],
    [/Thế ngược/, T`P_i=\frac{b_i-\sum_{j>i}a_{ij}P_j}{a_{ii}}`],
    [/Tính lượng/, T`Q_i^*=Q_{S_i}(P^*)=Q_{D_i}(P^*)`],
    [/Tính định thức|Thay cột/, T`\det A=a(ei-fh)-b(di-fg)+c(dh-eg)`],
    [/Chia cho định/, T`P_i=\frac{\det A_i}{\det A}`],
    [/Cho cung/, T`S(Q_0)=D(Q_0),\quad Q_0\ge0`],
    [/Giải phương/, T`\Delta=b^2-4ac,\quad Q=\frac{-b\pm\sqrt{\Delta}}{2a}`],
    [/Tìm giá tương/, T`P_0=D(Q_0)=S(Q_0)`],
    [/Thặng dư/, T`\int_0^{Q_0}Q^n\,dQ=\left[\frac{Q^{n+1}}{n+1}\right]_0^{Q_0}\quad(n\ne-1)`],
    [/Nhận ra/, T`1/e^u=e^{-u},\quad\cos(-u)=\cos u`],
    [/Thay vô/, T`\int_0^\infty f(x)dx=\lim_{t\to\infty}\int_0^t f(x)dx`],
    [/Từng phần/, T`\int_0^t u\,dv=[uv]_0^t-\int_0^t v\,du`],
    [/Thế J/, T`I_t=A-cJ_t,\ J_t=B+cI_t\Rightarrow (1+c^2)I_t=A-cB`],
    [/Lấy giới/, T`\lim_{t\to\infty}e^{-at}=0\quad(a>0),\quad|\sin bt|,|\cos bt|\le1`],
  ];
  return (
    s.startsWith('Đọc hệ số để lập')
      ? rules.find((r) => r[0].source === 'Đọc hệ số để lập')
      : rules.find((r) => r[0].test(s))
  )?.[1];
}
function inkCoach(e, j, copy, meta, ns) {
  const { name } = e.steps[j];
  const value = (k) => e.vals[k]?.[0],
    v = (k) => Number(value(k)?.replace('{,}', '.'));
  const num = (x) => number(x, 6);

  const diagrams = copy
    .split('<div class="eq">')
    .slice(1)
    .map((line) => {
      const ids = [...line.matchAll(/data-jump="([^"]+)"/g)].map((m) => m[1]);
      if (!ids.length) return '<div class="repeatFormula"><div class="eq">' + line + '</div>';
      if (name.startsWith('Xét dấu')) {
        const z = v('z');
        return (
          '<div class="inkSheet liveSign"><div class="inkLabels north"><div data-pin="+">Thử ' +
          num(z - 1) +
          ' → ghi +</div><div data-pin="0">' +
          traceButtons([['Nghiệm ' + num(z), ids[0]]]) +
          '</div><div data-pin="−">Thử ' +
          num(z + 1) +
          ' → ghi −</div></div><div class="repeatFormula inkFormula"><div class="eq">' +
          line +
          '</div><div class="inkLabels south"><div data-pin="↗">R tăng</div><div data-pin="2">Thay ' +
          num(z) +
          ' vào R</div><div data-pin="↘">R giảm</div></div><svg class="inkLines" aria-hidden="true"></svg></div>'
        );
      }
      const labels = (side, idx) =>
        '<div class="inkLabels ' +
        side +
        '">' +
        idx
          .map((n) => {
            const { key, from } = meta[ids[n]],
              pair = e.vals[key];
            return (
              '<div data-pin="' + n + '">' + esc(pair[1]) + '<br>' + traceButtons([[from, ids[n]]]) + '</div>'
            );
          })
          .join('') +
        '</div>';
      line = line.replace(
        /data-jump="([^"]+)"/g,
        (_, id) =>
          'data-jump="' +
          id +
          '" data-caption="' +
          esc(e.vals[meta[id].key][1]) +
          '" data-origin="' +
          meta[id].from +
          '"',
      );
      const indices = ids.map((_, n) => n);
      const show = indices.filter((n) => ids.findIndex((id) => meta[id].key === meta[ids[n]].key) === n);
      const a = show.length > 4 ? [show[0], show[1], show.at(-2), show.at(-1)] : show;
      return (
        '<div class="inkScroll"><div class="inkSheet liveInk">' +
        labels(
          'north',
          a.filter((_, n) => n % 2 === 0),
        ) +
        '<div class="repeatFormula inkFormula"><div class="eq">' +
        line +
        '</div>' +
        labels(
          'south',
          a.filter((_, n) => n % 2),
        ) +
        '<svg class="inkLines" aria-hidden="true"></svg></div></div>'
      );
    })
    .join('');
  let calc = '',
    how = '';
  if (e.g === 1) {
    if (name.includes('Xét dấu')) {
      const p = v('z'),
        k = v('k');
      calc = [-1, 1]
        .map(
          (d) =>
            `<p>${d < 0 ? 'Trái' : 'Phải'} mốc ${num(p)} · <kbd>1 − ${k} × ${p + d} =</kbd> → ${num(-d * k)}. Điền ${d < 0 ? '+ bên trái 0 ở hàng R′, vẽ ↗' : '− bên phải 0 ở hàng R′, vẽ ↘'} ở hàng R.</p>`,
        )
        .join('');
      how =
        'Đặt giá vừa tìm ở giữa hàng P, ngay dưới ghi 0 vì R′ = 0. Hàng R bắt đầu ở 0, thay giá này vào P để tính đỉnh, kết thúc ở 0 với mẫu mũ giảm.';
    } else if (name.includes('doanh thu') && value('z'))
      calc = `1 ÷ ${v('k')} = ${num(v('z'))}. Ghi vào P ở dòng R′ = 0, chuyển sang mốc giữa bảng.`;
    else if (name.includes('co giãn') && value('p'))
      calc = `(−) ${v('k')} × ${v('p')} = ${num(v('v'))}. Ghi cả dấu vào η. Khi diễn giải mức giảm chỉ đọc độ lớn.`;
    else if (name.includes('Đổi phần'))
      calc = `${v('p')} × ${v('r')} ÷ 100 = ${num(v('h'))}. Điền vào ΔP. P₀ là giá cũ, r là số trước %.`;
    else if (name.includes('Giải ngược'))
      calc = Number.isFinite(v('a'))
        ? 'Nhập ' +
          (e.i === 9 || e.i === 13 ? '√' : '') +
          '(' +
          v('a') +
          ' ÷ (' +
          v('d') +
          ' × ' +
          v('b') +
          ')) = ' +
          num((v('a') / (v('d') * v('b'))) ** ([9, 13].includes(e.i) ? 0.5 : 1)) +
          '. Điền vào P.'
        : 'Đề cho a và b bằng chữ. Giữ nguyên biểu thức của P, thay lại vào η để khớp mức đề yêu cầu.';
  }
  if (e.g === 2) {
    if (j === 0 && value('s'))
      calc =
        'SHIFT → MENU → Đơn vị góc → Radian. Nhập sin và cos của ' +
        math(value('t')) +
        ' → ' +
        v('s') +
        ' và ' +
        v('c') +
        '. Dùng lần lượt cho dòng chứa sin và cos.';
    if (name.includes('Chia cho'))
      calc = [2, 3, 4]
        .map(
          (m) =>
            `Bậc ${m} · ${v('v' + m)} ÷ ${[0, 1, 2, 6, 24][m]} = ${num(v('v' + m) / [0, 1, 2, 6, 24][m])}. Ghi trước h mũ ${m}.`,
        )
        .join('<br>');
    if (value('x') && j === e.steps.length - 1)
      calc = value('h')
        ? `${v('x')} − ${v('a')} = ${num(v('h'))}. Điền cùng kết quả vào cả ba hạng có h.`
        : `( ${v('t')} − 1 ) ÷ ${v('k')} = ${num(v('x'))}. Thay vào x và x².`;
  }
  if (e.g === 3) {
    if (name.includes('hai trị'))
      calc = `Phương trình/Hàm số → Đa thức → bậc 2. Nhập 1 = ${-(v('a') + v('d'))} = ${v('t')} =. Hai nghiệm ${v('u')} và ${v('v')} đi vào D theo thứ tự các cột P, máy có thể trả ngược.`;
    if (name.includes('Chuẩn'))
      calc = `√( ${v('x1')} x² + (${v('y1')}) x² ) = ${math('\\sqrt{' + v('l') + '}')}. Ghi dưới mẫu của cột đầu. Lặp với tọa độ cột sau.`;
  }
  if (e.g === 4) {
    const { A, B, dets, detA } = e.audit;
    if (name.includes('Viết hệ'))
      calc =
        'Phương trình/Hàm số → Hệ phương trình → 3 ẩn. Nhấn = sau mỗi ô.<br>' +
        A.map((r, i) => `Dòng ${i + 1} · ${[...r, B[i]].join(' = ')} =`).join('<br>') +
        '<br>' +
        dets.map((d, i) => 'xyz'[i] + ' → P' + (i + 1) + ' = ' + num(d / detA)).join(' · ') +
        '. Giữ phân số trên máy để thế vào cung.';
    if ((name.includes('định thức hệ số') && name.startsWith('Tính')) || name.startsWith('Thay cột'))
      how =
        'Đọc theo hàng từ trái sang phải. Ba hàng lần lượt là (a,b,c), (d,e,f), (g,h,i). Nếu thay cột, lấy số sau khi thay.';
    if (name.startsWith('Khử'))
      how = 'Nếu hệ số nhân là phân số, nhân cả dòng mới với mẫu khác 0 để khử mẫu. Tính từng ô kể cả vế phải.';
  }
  if (e.g === 5) {
    if (j === 1)
      calc = `Phương trình/Hàm số → Đa thức → bậc 2. Nhập ${v('l')} = ${v('t')} = (−) ${v('r')} =. Chọn ${v('q')} làm Q₀, bỏ nghiệm âm.`;
    if (j === 2)
      calc = `${e.audit.h4} ÷ 4 − ${e.audit.d} ÷ 4 × ${v('q')} x² = ${num(e.audit.p4 / 4)}. Ghi vào P₀.`;
    if (j >= 3)
      calc =
        'Phím ∫ → nhập ' +
        (name.includes('sản xuất') ? 'giá trừ cả ngoặc cung' : 'cầu trừ giá') +
        ' với X thay Q. Cận 0 và ' +
        v('q') +
        '. Nhấn = → ' +
        math(value(name.includes('sản xuất') ? 'u' : 'v')) +
        '. Ghi vào ' +
        (name.includes('sản xuất') ? 'PS' : 'CS') +
        '.';
  }
  if (e.g === 6 && name.includes('giới hạn'))
    calc = `${v('k')} × ${v('a')} ÷ ( ${v('a')} x² + ${v('b')} x² ) = ${math(value('r'))}. Đối chiếu giá trị I sau khi lấy giới hạn.`;
  return (
    '<div class="penBook"><b>' +
    name +
    '</b>' +
    (how ? '<p>' + how + '</p>' : '') +
    diagrams +
    '<details class="fwhy" open><summary>Cách ráp số · Không chép vào bài thi</summary><ul class="studyList">' +
    ns +
    '</ul></details>' +
    (calc
      ? '<details class="fwhy" open><summary>fx-580VN X · Không ghi vào bài thi</summary><div class="pressSign">MENU → ' +
        (/Phương trình/.test(calc) ? '' : 'Tính toán · ') +
        calc +
        '</div></details>'
      : '') +
    '</div>'
  );
}
