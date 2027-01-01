'use strict';
const marketUnits =
  'Lượng q tính bằng nghìn sản phẩm, giá p tính bằng nghìn đồng/sản phẩm. Chỉ xét lượng và giá không âm.';
function equilibrium(q, b, c, s, demandSquared, src) {
  const p = demandSquared ? s + b * q : s + c * q * q;
  const A = demandSquared ? p + c * q * q : p + b * q;
  const squared = c === 1 ? 'q^2' : T`\frac{q^2}{${1 / c}}`;
  const demand = demandSquared ? T`${A}-${squared}` : T`${A}-${b}q`;
  const supply = demandSquared ? T`${s}+${b}q` : T`${s}+${squared}`;
  const cs = demandSquared ? (2 * c * q ** 3) / 3 : (b * q * q) / 2;
  const ps = demandSquared ? (b * q * q) / 2 : (2 * c * q ** 3) / 3;
  function area(label, top, base, diff, isQuad, val) {
    const sub = isQuad ? squared : T`${b}q`;
    const primitive = isQuad ? T`\frac{q^3}{${3 / c}}` : T`\frac{${b}q^2}{2}`;
    const endpoint = isQuad ? T`\frac{${q}^3}{${3 / c}}` : T`\frac{${b}\cdot ${q}^2}{2}`;
    return T`@${label}=\int_0^{${q}}[${top}-(${base})]\,dq|@=\int_0^{${q}}(${diff}-${sub})\,dq=\left[${diff}q-${primitive}\right]_0^{${q}}|@=\left(${diff}\cdot ${q}-${endpoint}\right)-0=${fraction(Math.round(val * 6), 6)}`;
  }
  exercise(
    'surplus',
    src,
    T`Trên một thị trường cạnh tranh, hàm cầu ngược và cung ngược lần lượt là $p_D(q)=${demand}$ và $p_S(q)=${supply}$. ${marketUnits}`,
    [
      'Tìm lượng và giá cân bằng thị trường.',
      'Dùng tích phân tính thặng dư tiêu dùng CS và thặng dư sản xuất PS (triệu đồng). So sánh hai thặng dư.',
    ],
    [
      [
        'Cho cầu bằng cung',
        T`@${demand}=${supply}|@${squared}+${b}q-${A - s}=0|@q^2+${b / c}q-${(A - s) / c}=0\iff(q-${q})(q+${q + b / c})=0`,
        T`Chuyển vế để hệ số của q² dương.${c === 1 ? '' : ' Nhân cả hai vế với ' + 1 / c + ' để bỏ mẫu.'} Bấm phương trình bậc 2 với ba hệ số 1, ${b / c}, −${(A - s) / c}.`,
      ],
      [
        'Loại nghiệm âm, tính giá',
        T`Loại $q=-${q + b / c}$, nhận $q_*=${q}$.|@p_*=p_D(${q})=${A}-${demandSquared ? T`${q}^2` : T`${b}\cdot ${q}`}=${p}`,
        'Giữ nghiệm không âm. Thay lại vào cung phải ra đúng giá vừa tìm.',
      ],
      [
        'Tính CS',
        area('CS', demand, p, A - p, demandSquared, cs),
        'Cầu trừ giá. Tích phân q thành q²/2, q² thành q³/3. Thế cận trên rồi trừ cận dưới.',
      ],
      [
        'Tính PS',
        area('PS', p, supply, p - s, !demandSquared, ps),
        'Giá trừ cả ngoặc cung. Khi bỏ ngoặc, phần chứa q mang dấu âm.',
      ],
      [
        'So sánh',
        Math.abs(cs - ps) < 1e-8
          ? 'Hai giá trị bằng nhau.'
          : T`$${cs > ps ? 'CS-PS' : 'PS-CS'}=${fraction(Math.round(Math.abs(cs - ps) * 6), 6)}\approx ${n(Math.abs(cs - ps))}$ triệu đồng.`,
        'Lấy số lớn trừ số bé nếu đề hỏi hơn bao nhiêu.',
      ],
    ],
    T`Cân bằng ở ${q} nghìn sản phẩm, giá ${p} nghìn đồng. $CS=${fraction(Math.round(cs * 6), 6)}$, $PS=${fraction(Math.round(ps * 6), 6)}$ triệu đồng. ${cs > ps ? 'CS lớn hơn.' : cs < ps ? 'PS lớn hơn.' : 'Hai bên bằng nhau.'}`
  );
  bank.surplus.items.at(-1).model = { type: 'equilibrium', q, b, c, s, demandSquared, p, A, cs, ps };
}
equilibrium(6, 6, 1, 20, true, source('GK', 3));
equilibrium(5, 5, 1, 10, false, source(4, 3));
equilibrium(20, 2, 0.125, 20, false, source(7, 3));
equilibrium(4, 3, 1, 18, true);
equilibrium(8, 5, 0.5, 15, false);
equilibrium(10, 4, 1, 30, true);
equilibrium(6, 3, 0.25, 12, false);
equilibrium(8, 6, 1, 14, true);
equilibrium(12, 3, 0.125, 22, false);
equilibrium(5, 8, 1, 25, true);

function consumer(A, q, d, src) {
  const exp = !d,
    p = exp ? T`${A}/e` : A - (q * q) / d;
  const curve = exp ? T`${A}e^{-q/${q}}` : T`${A}-\frac{q^2}{${d}}`;
  const W = exp ? A * q * (1 - 1 / Math.E) : A * q - q ** 3 / (3 * d);
  const paid = exp ? (A * q) / Math.E : q * p;
  exercise(
    'willing',
    src,
    T`Hàm cầu ngược của một mặt hàng là $p_D(q)=${curve}$. Thị trường bán với giá cố định $p_0=${p}$ và đáp ứng đủ cầu. ${marketUnits}`,
    [
      'Xác định lượng tiêu thụ.',
      'Dùng tích phân tính tổng mức sẵn lòng chi trả và thặng dư tiêu dùng (triệu đồng).',
    ],
    [
      [
        'Tìm lượng ứng với giá',
        exp
          ? T`@${curve}=\frac{${A}}{e}\iff e^{-q/${q}}=e^{-1}|@-q/${q}=-1\Rightarrow q_0=${q}`
          : T`@${curve}=${p}\iff q^2=${d}(${A}-${p})=${q * q}|Vì $q\ge0$ nên $q_0=${q}$.`,
        exp
          ? 'Chia cả hai vế cho hệ số đứng trước e. Hai vế cùng cơ số thì so số mũ.'
          : 'Chuyển giá qua trái, nhân với mẫu rồi lấy căn dương.',
      ],
      [
        'Tính mức sẵn lòng chi trả',
        exp
          ? T`@W=\int_0^{${q}}${curve}\,dq=[-${A * q}e^{-q/${q}}]_0^{${q}}|@W=-${A * q}e^{-1}-(-${A * q}e^0)=${A * q}(1-1/e)\approx ${n(W)}`
          : T`@W=\int_0^{${q}}\left(${curve}\right)dq=\left[${A}q-\frac{q^3}{${3 * d}}\right]_0^{${q}}|@W=${A}\cdot ${q}-\frac{${q}^3}{${3 * d}}-0=${fraction(Math.round(W * 3 * d), 3 * d)}`,
        exp
          ? 'Lấy nguyên hàm của mũ bằng cách chia cho hệ số của q trong số mũ. Tại cận 0, e mũ 0 bằng 1.'
          : 'Tăng mũ 2 thành 3 rồi chia hệ số cho 3.',
      ],
      [
        'Trừ tiền thực trả',
        T`@p_0q_0=(${p})\cdot ${q}\approx ${n(paid)}|@CS=W-p_0q_0=${exp ? T`${A * q}(1-2/e)` : fraction(Math.round((W - paid) * 3 * d), 3 * d)}\approx ${n(W - paid)}`,
        'Nhân giá bán với số lượng rồi lấy W trừ kết quả đó.',
      ],
    ],
    T`Mua ${q} nghìn sản phẩm. Sẵn lòng chi trả khoảng ${number(W)} triệu đồng, CS khoảng ${number(W - paid)} triệu đồng.`,
    src === source(3, 3)
      ? 'Đề 03 có hệ số bị dính chữ trong bản nhận dạng. Hướng dẫn chấm ghi q²/2 và cho q=6. Thế ngược lại được 90−36/2=72.'
      : ''
  );
  bank.willing.items.at(-1).model = { type: 'consumer', A, q, d, exp, p, W, paid };
}
consumer(90, 6, 2, source(3, 3));
consumer(80, 10, 0, source(5, 3));
consumer(100, 8, 4);
consumer(120, 5, 0);
consumer(150, 12, 3);
consumer(65, 6, 0);
consumer(110, 10, 2);
consumer(90, 15, 0);
consumer(72, 9, 3);
consumer(200, 8, 0);

const costs = [
  [10, 60, 2, 40, 2, 6],
  [12, 50, 5, 80, 5, 15],
  [8, 36, 3, 20, 1, 9],
  [25, 80, 4, 150, 4, 12],
  [5, 45, 1, 75, 2, 8],
  [14, 96, 2, 60, 4, 16],
  [20, 72, 3, 90, 3, 9],
  [7, 100, 5, 55, 3, 11],
  [15, 30, 2, 100, 1, 10],
  [9, 48, 4, 64, 2, 14],
];
costs.forEach(([a, b, c, F, x, y], j) => {
  const v = a * (y - x) + b * Math.log((y + c) / (x + c));
  exercise(
    'cost',
    j === 0 ? source(6, 3) : '',
    T`Một ${['xưởng', 'nhà máy', 'hãng sản xuất', 'cơ sở may', 'nhà in', 'doanh nghiệp', 'xưởng gốm', 'xưởng cơ khí', 'hợp tác xã', 'công ty'][j]} có chi phí biên $MC(q)=${a}+\dfrac{${b}}{q+${c}}$, $q\ge0$. Chi phí cố định ${F} triệu đồng. Sản lượng tính bằng nghìn sản phẩm, chi phí tính bằng triệu đồng.`,
    [
      'Từ chi phí biên, xác định hàm tổng chi phí.',
      T`Tính chính xác và gần đúng mức tăng chi phí khi sản lượng tăng từ ${x} lên ${y} nghìn sản phẩm.`,
    ],
    [
      [
        'Lấy nguyên hàm',
        T`@C(q)=\int\left(${a}+\frac{${b}}{q+${c}}\right)dq|@C(q)=${a}q+${b}\ln(q+${c})+K`,
        'Đạo hàm của mẫu là 1. Nguyên hàm 1/(q+c) là ln(q+c) vì q+c dương.',
      ],
      [
        'Dùng chi phí cố định',
        T`@C(0)=${b}\ln ${c}+K=${F}\Rightarrow K=${F}-${b}\ln ${c}|@C(q)=${F}+${a}q+${b}\ln\frac{q+${c}}{${c}}`,
        'Thế q=0, chuyển vế tìm K. Hiệu hai log là log của thương.',
      ],
      [
        'Lấy mới trừ cũ',
        T`@\Delta C=C(${y})-C(${x})|@=${a}(${y}-${x})+${b}\left(\ln\frac{${y + c}}{${c}}-\ln\frac{${x + c}}{${c}}\right)|@=${a * (y - x)}+${b}\ln\left(${fraction(y + c, x + c)}\right)\approx ${n(v)}`,
        'Hai chi phí cố định triệt tiêu. Bấm phím ln khi tính gần đúng.',
      ],
    ],
    T`Chi phí tăng $${a * (y - x)}+${b}\ln(${fraction(y + c, x + c)})\approx ${n(v)}$ triệu đồng.`
  );
  bank.cost.items.at(-1).model = { type: 'costs', a, b, c, F, x, y, v };
});
