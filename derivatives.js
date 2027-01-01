'use strict';
function producer(A, b, c, h, F, story, src) {
  const B = b + h / 2,
    d = A - c,
    q = d / (2 * B),
    p = A - b * q,
    l = d * q - B * q * q - F,
    E = -p / (b * q);
  exercise(
    'profit',
    src,
    T`${story} Hàm cầu ngược $p=${A}-${b}q$, chi phí biên $MC=${c}+${h === 1 ? '' : h}q$ và chi phí cố định ${F} triệu đồng. Lượng q tính bằng nghìn sản phẩm, giá p tính bằng nghìn đồng, $0\le q\le ${n(A / b)}$.`,
    [
      'Xác định tổng chi phí và hàm lợi nhuận.',
      'Tìm sản lượng, giá bán tối ưu và lợi nhuận lớn nhất.',
      'Tính hệ số co giãn của cầu theo giá tại mức tối ưu và giải thích.',
    ],
    [
      [
        'Từ chi phí biên tìm chi phí',
        T`@C'(q)=${c}+${h === 1 ? '' : h}q|@C(q)=${c}q+${n(h / 2)}q^2+K|$C(0)=${F}$ nên $K=${F}$. Vậy $C(q)=${c}q+${n(h / 2)}q^2+${F}$.`,
        'Lấy nguyên hàm từng hạng. Tích phân của q là q²/2. Dùng chi phí cố định để tìm K.',
      ],
      [
        'Lấy doanh thu trừ chi phí',
        T`@R(q)=q(${A}-${b}q)=${A}q-${b}q^2|@\Pi(q)=${A}q-${b}q^2-(${c}q+${n(h / 2)}q^2+${F})|@\Pi(q)=${d}q-${n(B)}q^2-${F}`,
        'Đổi dấu tất cả các hạng trong ngoặc chi phí khi bỏ ngoặc.',
      ],
      [
        'Tìm điểm lớn nhất',
        T`@\Pi'=${d}-${2 * B}q=0\Rightarrow q_*=\frac{${d}}{${2 * B}}=${n(q)}|Nghiệm thuộc miền đã cho và $\Pi''=-${2 * B}<0$ trên cả miền nên đây là điểm cực đại toàn cục.`,
        'Nhân hệ số của q² với 2 khi lấy đạo hàm. Nhớ viết dòng kiểm tra dấu.',
      ],
      [
        'Thế lại vào giá và lãi',
        T`@p(q)=${A}-${b}q|@p(${n(q)})=${A}-${b}\cdot ${n(q)}=${n(p)}|@\Pi(${n(q)})=${d}\cdot ${n(q)}-${n(B)}\cdot ${n(q)}^2-${F}=${n(l)}`,
        T`Lấy sản lượng $q=${n(q)}$ từ phương trình $\Pi'(q)=0$, rồi thế vào hàm cầu ngược và hàm lợi nhuận.`,
      ],
      [
        'Đảo hàm cầu rồi tính co giãn',
        T`@q(p)=\frac{${A}-p}{${b}},\qquad q'(p)=-\frac{1}{${b}}|@E(p)=q'(p)\frac{p}{q(p)}|@E(${n(p)})=-\frac{1}{${b}}\cdot\frac{${n(p)}}{${n(q)}}\approx ${n(E, 4)}|Khi giá tăng 1% quanh mức này, lượng cầu giảm xấp xỉ ${number(-E)}%, các yếu tố khác giữ nguyên.`,
        'Đề cho giá theo lượng, còn công thức cần lượng theo giá. Giải ra q trước.',
      ],
    ],
    T`Bán ${number(q)} nghìn sản phẩm ở giá ${number(p)} nghìn đồng. Lãi tối đa ${number(l)} triệu đồng, $E\approx ${n(E, 4)}$.`
  );
  bank.profit.items.at(-1).model = { type: 'producer', A, b, c, h, F, B, d, q, p, l };
}
function retailer(p0, q0, step, gain, c, F, story, src) {
  const b = gain / step,
    A = q0 + b * p0,
    B = A + b * c,
    K = A * c + F * 1000,
    p = B / (2 * b),
    q = A - b * p,
    l = (p - c) * q - F * 1000;
  exercise(
    'profit',
    src,
    T`${story} Giá ${p0} nghìn đồng/chiếc thì bán được ${q0} chiếc/tháng. Mỗi lần giảm ${step} nghìn đồng thì lượng bán tăng ${gain} chiếc. Cầu tuyến tính, chi phí mỗi chiếc ${c} nghìn đồng và chi phí cố định ${F} triệu đồng/tháng.`,
    [
      'Lập hàm cầu theo giá p (nghìn đồng).',
      'Tìm giá bán và lượng bán tối đa hóa lợi nhuận. Tính lãi tối đa theo triệu đồng.',
      'Tính co giãn của cầu tại giá này và giải thích.',
    ],
    [
      [
        'Viết hàm cầu',
        T`@\frac{\Delta q}{\Delta p}=\frac{${gain}}{-${step}}=-${b}|@q-${q0}=-${b}(p-${p0})\Rightarrow q=${A}-${b}p`,
        'Giảm giá nên phần thay đổi giá mang dấu âm. Thử thay giá cũ để thu lại lượng cũ.',
      ],
      [
        'Lập lợi nhuận theo nghìn đồng',
        T`@\Pi=(p-${c})(${A}-${b}p)-${F * 1000}|@\Pi=-${b}p^2+(${A}+${b * c})p-${A * c}-${F * 1000}|@\Pi=-${b}p^2+${B}p-${K}`,
        'Lãi mỗi chiếc nhân số chiếc rồi trừ chi phí cố định. Một triệu bằng 1.000 nghìn.',
      ],
      [
        'Đạo hàm theo p',
        T`@\Pi'=${B}-${2 * b}p=0\Rightarrow p=\frac{${B}}{${2 * b}}=${n(p)}|$0\le ${n(p)}\le ${n(A / b)}$ và $\Pi''=-${2 * b}<0$ nên lợi nhuận lớn nhất tại $p=${n(p)}$.`,
        'Chỉ xét giá không âm và lượng bán không âm.',
      ],
      [
        'Tính lượng và lãi',
        T`@q_*=${A}-${b}\cdot ${n(p)}=${q}|@\Pi_*=(${n(p)}-${c})\cdot ${q}-${F * 1000}=${l}|Chia ${l} cho 1.000 được ${number(l / 1000, 4)} triệu đồng.`,
        'Kiểm tra đơn vị trước khi kết luận.',
      ],
      [
        'Viết ý nghĩa co giãn',
        T`@q'=-${b},\quad E=-${b}\cdot\frac{${n(p)}}{${q}}\approx -${n((b * p) / q, 4)}|Giữ các yếu tố khác cố định, giá tăng 1% thì lượng cầu giảm khoảng ${number((b * p) / q)}%.`,
        'Dấu âm cho biết hai đại lượng thay đổi ngược chiều.',
      ],
    ],
    T`Giá ${number(p)} nghìn đồng, bán ${q} chiếc, lãi ${number(l / 1000, 4)} triệu đồng/tháng. Co giãn xấp xỉ −${number((b * p) / q, 4)}.`
  );
  bank.profit.items.at(-1).model = { type: 'retailer', p0, q0, step, gain, c, F, b, A, B, K, p, q, l };
}
function ads(A, b, c, F, limit, src) {
  const d = round(0.1 * b - 1),
    h = 0.1 * c,
    k = 0.1 * A - F,
    x = round(d / (2 * h)),
    l = d * x - h * x * x + k;
  exercise(
    'profit',
    src,
    T`Mỗi tháng một doanh nghiệp chi $x$ triệu cho quảng cáo và bán được $q(x)=${A}+${b}x-${c}x^2$ sản phẩm, $0\le x\le ${limit}$. Mỗi sản phẩm đem lại 0,1 triệu đồng lãi gộp. Chi phí cố định khác là ${F} triệu đồng.`,
    [
      'Lập hàm lợi nhuận theo x.',
      'Tìm ngân sách quảng cáo tối ưu và lợi nhuận lớn nhất.',
      'Tính lợi nhuận biên tại x=0 và giải thích.',
    ],
    [
      [
        'Trừ cả tiền quảng cáo',
        T`@\Pi=0{,}1(${A}+${b}x-${c}x^2)-x-${F}|@\Pi=${n(k)}+${n(d)}x-${n(h)}x^2`,
        'Lãi gộp chưa trừ khoản quảng cáo x và chi phí cố định.',
      ],
      [
        'Tìm nghiệm đạo hàm',
        T`@\Pi'=${n(d)}-${n(2 * h)}x=0\Rightarrow x_*=\frac{${n(d)}}{${n(2 * h)}}=${n(x)}|$x_*$ nằm trong đoạn đã cho. Vì $\Pi''=-${n(2 * h)}<0$ trên đoạn nên lợi nhuận lớn nhất tại đây.`,
        'Kiểm tra điều kiện ngân sách sau khi chia.',
      ],
      [
        'Tính giá trị và giải thích',
        T`@\Pi(${n(x)})=${n(k)}+${n(d)}\cdot ${n(x)}-${n(h)}\cdot ${n(x)}^2=${n(l, 4)}|c) Lợi nhuận biên tại mức quảng cáo bằng 0 là $\Pi'(0)=${n(d)}$. Gần 0, tăng chi một lượng nhỏ $\Delta x$ triệu làm lãi tăng xấp xỉ $${n(d)}\Delta x$ triệu đồng.`,
        'Để trả lời câu hỏi cận biên, thay 0 vào đạo hàm.',
      ],
    ],
    T`Chi ${number(x)} triệu đồng, lãi lớn nhất ${number(l, 4)} triệu đồng/tháng. Lợi nhuận biên ban đầu là ${number(d)}.`
  );
  bank.profit.items.at(-1).model = { type: 'ads', A, b, c, F, limit, d, h, k, x, l };
}
producer(120, 2, 20, 1, 200, 'Một doanh nghiệp độc quyền bán một loại hàng.', source('GK', 2));
retailer(150, 300, 10, 50, 60, 12, 'Một cửa hàng khảo sát thị trường.', source(3, 2));
ads(400, 40, 2, 20, 20, source(6, 2));
retailer(150, 200, 10, 20, 40, 2, 'Một cơ sở bán đồ lưu niệm.', 'Phỏng theo Toan KT1_ · Câu 2');
producer(180, 3, 20, 2, 250, 'Một hãng cần lập kế hoạch sản xuất.');
producer(160, 2, 40, 2, 300, 'Một xưởng nhận đơn hàng theo giá thị trường.');
retailer(100, 240, 5, 20, 20, 5, 'Một nhà sách điều chỉnh giá bán.');
ads(600, 50, 2, 30, 20);
producer(200, 4, 20, 2, 400, 'Một nhà cung ứng muốn chọn mức bán tối ưu.');
retailer(200, 400, 10, 40, 80, 14, 'Một cửa hàng điện máy bán phụ kiện.');

function exponential(A, k, p0, kind, src) {
  const z = 1 / k,
    E = -k * p0;
  exercise(
    'elastic',
    src,
    T`Lượng cầu của ${kind} là $Q(p)=${A}e^{-${n(k, 4)}p}$ lượt/tháng. Giá p tính bằng nghìn đồng/lượt, $p\ge0$.`,
    [
      T`Tính hệ số co giãn theo giá tại $p=${p0}$ và giải thích.`,
      'Lập hàm doanh thu, xác định giá bán để doanh thu lớn nhất.',
      'Tính co giãn tại giá tối ưu, nêu nhận xét.',
    ],
    [
      [
        'Tính đạo hàm của cầu',
        T`@Q'(p)=${A}e^{-${n(k, 4)}p}(-${n(k, 4)})=-${n(A * k)}e^{-${n(k, 4)}p}`,
        'Giữ nguyên hàm mũ, nhân thêm đạo hàm của số mũ.',
      ],
      [
        'Rút gọn co giãn',
        T`@E=\frac{pQ'(p)}{Q(p)}=\frac{-${n(A * k)}p e^{-${n(k, 4)}p}}{${A}e^{-${n(k, 4)}p}}=-${n(k, 4)}p|$E(${p0})=-${n(k, 4)}\cdot ${p0}=${n(E, 4)}$. Giá tăng 1% thì cầu giảm khoảng ${number(-E, 4)}%.`,
        'Hai hàm mũ giống nhau ở tử và mẫu nên triệt tiêu.',
      ],
      [
        'Lập và đạo hàm doanh thu',
        T`@R=pQ=${A}pe^{-${n(k, 4)}p}|@R'=Q+pQ'=${A}e^{-${n(k, 4)}p}(1-${n(k, 4)}p)`,
        'Đạo hàm p bằng 1. Viết đủ hai hạng khi lấy đạo hàm tích.',
      ],
      [
        'Xét dấu',
        T`@R'(p)=0\iff 1-${n(k, 4)}p=0\iff p=\frac1{${n(k, 4)}}=${n(z)}|Hàm mũ dương nên $R'(p)>0$ khi $0\le p<${n(z)}$ và $R'(p)<0$ khi $p>${n(z)}$. Vậy $R$ lớn nhất tại $p=${n(z)}$.|c) Thế giá vừa tìm vào $E(p)=-${n(k, 4)}p$.|@E(${n(z)})=-${n(k, 4)}\cdot ${n(z)}=-1|Vậy cầu co giãn đơn vị. Quanh mức giá này, nếu giá tăng 1% thì lượng cầu giảm xấp xỉ 1%.`,
        'Tăng rồi giảm cho cực đại. Tại đây cầu co giãn đơn vị.',
      ],
    ],
    T`Giá tối ưu ${number(z)} nghìn đồng. Co giãn lần lượt là ${number(E, 4)} và −1.`
  );
  bank.elastic.items.at(-1).model = { type: 'exponential', A, k, p0, z };
}
function trend(A, k, B, h, src) {
  const t = round(1 / k - B / h),
    q = B + h * t,
    v = A * q * Math.exp(-k * t);
  exercise(
    'elastic',
    src,
    T`Sau $t\ge0$ tháng, giá bán là $p(t)=${A}e^{-${n(k, 4)}t}$ nghìn đồng/sản phẩm, lượng tiêu thụ là $q(t)=${B}+${h}t$ sản phẩm/tháng. Toàn bộ sản phẩm đều bán hết.`,
    [
      'Lập doanh thu tháng và tính đạo hàm.',
      'Tìm thời điểm đạt doanh thu lớn nhất và giá trị đó, làm tròn đến 0,01 nghìn đồng.',
      'Giải thích vì sao về sau lượng bán tăng mà doanh thu giảm.',
    ],
    [
      [
        'Nhân giá với lượng',
        T`@R(t)=${A}(${B}+${h}t)e^{-${n(k, 4)}t}`,
        'Giữ nguyên hai thừa số có biến t để đạo hàm tích.',
      ],
      [
        'Đạo hàm rồi đặt nhân tử chung',
        T`@R'=${A}e^{-${n(k, 4)}t}[${h}-${n(k, 4)}(${B}+${h}t)]|@R'=${A}e^{-${n(k, 4)}t}(${n(h - k * B)}-${n(k * h, 4)}t)`,
        'Đạo hàm lượng là hệ số của t. Đạo hàm phần mũ sinh thêm hệ số âm.',
      ],
      [
        'Giải và xét dấu',
        T`@R'=0\iff t=\frac{${n(h - k * B)}}{${n(k * h, 4)}}=${n(t)}|$R'$ đổi dấu từ dương sang âm qua $t=${n(t)}$ vì thừa số mũ luôn dương.`,
        'Chỉ giải ngoặc bậc nhất.',
      ],
      [
        'Thế vào R',
        T`@R_{max}=${A}(${B}+${h}\cdot ${n(t)})e^{-${n(k * t, 4)}}\approx ${n(v)}|c) Sau mốc này, tốc độ tăng tương đối của lượng là $${h}/(${B}+${h}t)<${n(k, 4)}$, thấp hơn tốc độ giảm tương đối của giá.`,
        'Viết đơn vị nghìn đồng mỗi tháng.',
      ],
    ],
    T`Sau ${number(t)} tháng, doanh thu tháng đạt ${number(v)} nghìn đồng.`
  );
  bank.elastic.items.at(-1).model = { type: 'trend', A, k, B, h, t, q, v };
}
exponential(1200, 0.02, 40, 'một dịch vụ', source(4, 2));
trend(120, 0.04, 50, 5, source(7, 2));
exponential(10000, 0.025, 15, 'dịch vụ vận tải', 'Phỏng theo Toán KT1_CLC · Câu 2');
exponential(800, 0.05, 12, 'một phòng tập');
trend(150, 0.05, 60, 6);
exponential(900, 0.01, 60, 'một khu vui chơi');
trend(200, 0.025, 80, 4);
exponential(2000, 0.04, 30, 'một bãi xe');
trend(80, 0.02, 120, 6);
exponential(1500, 0.0125, 40, 'một rạp phim');

const stocks = [
  [900, 9, 100, 12, 3],
  [4860, 15, 750, 10, 2],
  [800, 8, 60, 8, 5],
  [1200, 3, 150, 25, 4],
  [500, 5, 30, 15, 2],
  [1800, 8, 80, 12, 3],
  [720, 5, 95, 18, 2],
  [3200, 8, 140, 16, 5],
  [1452, 12, 70, 10, 4],
  [2700, 3, 90, 36, 1],
];
stocks.forEach(([A, B, F, q, r], j) => {
  const z = Math.sqrt(A / B),
    cost = A / q + B * q + F,
    m = B - A / q ** 2,
    E = (q * m) / cost;
  const business = [
    'doanh nghiệp',
    'siêu thị',
    'kho lạnh',
    'cửa hàng',
    'đại lý',
    'nhà máy',
    'xưởng gỗ',
    'kho vật tư',
    'nhà phân phối',
    'cơ sở chế biến',
  ][j];
  exercise(
    'stock',
    j === 0 ? source(5, 2) : j === 1 ? 'Phỏng theo ToanKT1_CLC_with_ans · Câu 2' : '',
    T`Một ${business} có tổng chi phí dự trữ $C(q)=\dfrac{${A}}q+${B}q+${F}$ triệu đồng, với q là lượng tồn kho tính bằng tấn, $q>0$.`,
    [
      'Tìm mức dự trữ có chi phí nhỏ nhất và tính chi phí đó.',
      T`Tính co giãn chi phí tại $q=${q}$. Nếu lượng dự trữ tăng ${r}% từ mức này thì chi phí thay đổi khoảng bao nhiêu phần trăm?`,
    ],
    [
      [
        'Đạo hàm chi phí',
        T`@C=${A}q^{-1}+${B}q+${F}\Rightarrow C'=-\frac{${A}}{q^2}+${B}`,
        'Đạo hàm của 1/q là −1/q². Hằng số có đạo hàm bằng 0.',
      ],
      [
        'Giải và chọn nghiệm',
        T`@C'=0\iff ${B}q^2=${A}\iff q^2=${z * z}\Rightarrow q=${z}|$C''=${A * 2}/q^3>0$ với mọi $q>0$, nên chi phí nhỏ nhất tại $q=${z}$.`,
        'Bỏ nghiệm âm vì lượng dự trữ dương.',
      ],
      [
        'Tính chi phí tối thiểu',
        T`@C(${z})=\frac{${A}}{${z}}+${B}\cdot ${z}+${F}=${2 * B * z + F}`,
        'Thay vào C để tìm số tiền.',
      ],
      [
        'Thay mức đề cho vào C và C′',
        T`@C(${q})=${A}/${q}+${B}\cdot ${q}+${F}\approx ${n(cost, 5)}|@C'(${q})=${B}-${A}/${q}^2\approx ${n(m, 5)}|@E=\frac{${q}C'(${q})}{C(${q})}\approx ${n(E, 5)}`,
        'Giữ các giá trị chưa làm tròn khi chia.',
      ],
      [
        'Ước tính phần trăm',
        T`@\frac{\Delta C}{C}\cdot100\%\approx E\cdot ${r}\%\approx ${n(E * r, 3)}\%`,
        'Nếu kết quả âm, dùng từ giảm khi kết luận.',
      ],
    ],
    T`Dự trữ ${z} tấn, chi phí thấp nhất ${2 * B * z + F} triệu đồng. Tại ${q} tấn, chi phí ${E > 0 ? 'tăng' : 'giảm'} khoảng ${number(Math.abs(E * r), 3)}%.`
  );
  bank.stock.items.at(-1).model = { type: 'stocks', A, B, F, q, r, z, cost, m, E };
});
const margins = [
  [0.1, 0.5, 500, 200, 4, 0.1, 2],
  [0.2, 0.5, 300, 500, 10, 1, 3],
  [1, 5, 14, 144, 2, 0.1, 5],
  [0.5, 2, 40, 100, 5, 0.2, 4],
  [0.3, 3, 60, 150, 8, 0.5, 3],
  [0.2, 1, 20, 40, 5, 0.1, 2],
  [0.4, 2, 100, 300, 6, 0.3, 2],
  [0.1, 2, 120, 300, 12, 0.2, 5],
  [0.5, 4, 75, 80, 10, 0.5, 1],
  [0.2, 3, 200, 150, 15, 0.1, 4],
];
margins.forEach(([a, b, c, F, q, d, r], j) => {
  const m = 3 * a * q * q - 2 * b * q + c,
    C = a * q ** 3 - b * q * q + c * q + F,
    E = (m * q) / C;
  exercise(
    'margin',
    j === 0 ? 'TKT1 · Câu 2' : j === 1 ? 'Phỏng theo toanKT1_DT (1) · Câu 2' : '',
    T`Tổng chi phí $C(q)=${n(a)}q^3-${n(b)}q^2+${c}q+${F}$ triệu đồng, q là nghìn sản phẩm. Hiện cơ sở sản xuất ${q * 1000} sản phẩm.`,
    [
      T`Dùng phân tích cận biên ước tính mức tăng chi phí khi nâng sản lượng lên ${Math.round((q + d) * 1000)} sản phẩm.`,
      T`Tính co giãn của chi phí ở mức ban đầu. Nếu tăng sản lượng ${r}% thì chi phí tăng khoảng bao nhiêu phần trăm?`,
    ],
    [
      [
        'Đổi đơn vị',
        T`@q=${q * 1000}/1000=${q},\quad\Delta q=${Math.round(d * 1000)}/1000=${n(d)}`,
        'Chia cả lượng cũ và lượng tăng cho 1.000.',
      ],
      [
        'Tìm chi phí biên',
        T`@C'=${n(3 * a)}q^2-${n(2 * b)}q+${c}|@C'(${q})=${n(3 * a)}\cdot ${q}^2-${n(2 * b)}\cdot ${q}+${c}=${n(m)}`,
        'Hạ số mũ xuống nhân với hệ số rồi giảm số mũ đi 1.',
      ],
      [
        'Tính mức tăng bằng tiền',
        T`@\Delta C\approx C'(${q})\Delta q=${n(m)}\cdot ${n(d)}=${n(m * d, 5)}`,
        'Đây là ước tính nên dùng dấu xấp xỉ.',
      ],
      [
        'Tính mức tăng theo phần trăm',
        T`@C(${q})=${n(a)}\cdot ${q}^3-${n(b)}\cdot ${q}^2+${c}\cdot ${q}+${F}=${n(C)}|@E=\frac{${q}\cdot ${n(m)}}{${n(C)}}\approx ${n(E, 5)}|Chi phí tăng khoảng $E\cdot ${r}\%\approx ${n(E * r, 3)}\%$.`,
        'Ý sau tính lại từ mức ban đầu, độc lập với mức tăng của ý trước.',
      ],
    ],
    T`Chi phí tăng xấp xỉ ${number(m * d, 5)} triệu đồng ở ý a. Ý b có $E\approx ${n(E, 5)}$, chi phí tăng khoảng ${number(E * r, 3)}%.`
  );
  bank.margin.items.at(-1).model = { type: 'margins', a, b, c, F, q, d, r, m, C, E };
});
function taylor(kind, x, src) {
  const root = kind === 'sqrt',
    exp = kind === 'exp';
  const h = n(x, 4),
    f = root ? T`\sqrt{1+x}` : exp ? 'e^x' : T`\ln(1+x)`;
  const value = root ? T`\sqrt{${n(1 + x, 4)}}` : exp ? T`e^{${h}}` : T`\ln(${n(1 + x, 4)})`;
  const k = root ? 2 : 3,
    places = root ? 5 : 6;
  const result = root
    ? 1 + x / 2 - (x * x) / 8
    : exp
      ? 1 + x + (x * x) / 2 + x ** 3 / 6
      : x - (x * x) / 2 + x ** 3 / 3;
  const deriv = root
    ? T`@f'(x)=\tfrac12(1+x)^{-1/2}|@f''(x)=\tfrac12(-\tfrac12)(1+x)^{-3/2}=-\tfrac14(1+x)^{-3/2}|@f(0)=1,\quad f'(0)=1/2,\quad f''(0)=-1/4`
    : exp
      ? T`@f'(x)=f''(x)=f'''(x)=e^x|@f(0)=f'(0)=f''(0)=f'''(0)=e^0=1`
      : T`@f'(x)=(1+x)^{-1},\quad f''(x)=-(1+x)^{-2}|@f'''(x)=2(1+x)^{-3}|@f(0)=0,\quad f'(0)=1,\quad f''(0)=-1,\quad f'''(0)=2`;
  const poly = root
    ? T`1+\frac{x}{2}-\frac{x^2}{8}`
    : exp
      ? T`1+x+\frac{x^2}2+\frac{x^3}6`
      : T`x-\frac{x^2}2+\frac{x^3}3`;
  const plug = root
    ? T`1+\frac{(${h})}{2}-\frac{(${h})^2}8`
    : exp
      ? T`1+(${h})+\frac{(${h})^2}2+\frac{(${h})^3}6`
      : T`(${h})-\frac{(${h})^2}2+\frac{(${h})^3}3`;
  const rounded = (Math.round((result + Number.EPSILON) * 10 ** places) / 10 ** places)
    .toFixed(places)
    .replace('.', ',');
  exercise(
    'taylor',
    src,
    T`Cho hàm $f(x)=${f}$.`,
    [
      T`Tìm đa thức Taylor bậc ${k} tại $x_0=0$.`,
      T`Dùng đa thức vừa tìm để tính gần đúng $${value}$, làm tròn đến ${places} chữ số thập phân.`,
    ],
    [
      [
        'Lấy đạo hàm và thay 0',
        deriv,
        root
          ? 'Viết căn thành lũy thừa 1/2. Mỗi lần đạo hàm, hạ số mũ rồi giảm đi một.'
          : exp
            ? 'Đạo hàm bao nhiêu lần vẫn được e mũ x.'
            : 'Đạo hàm log ra 1/(1+x). Viết mẫu thành số mũ âm để đạo hàm tiếp.',
      ],
      [
        'Điền hệ số',
        T`@P_${k}(x)=f(0)+f'(0)x+\frac{f''(0)}{2!}x^2${root ? '' : T`+\frac{f'''(0)}{3!}x^3`}|@P_${k}(x)=${root ? T`1+\frac x2+\frac{-1/4}2 x^2` : exp ? T`1+x+\frac12x^2+\frac16x^3` : T`0+x-\frac12 x^2+\frac26 x^3`}|@P_${k}(x)=${poly}`,
        'Chia hệ số bậc hai cho 2!=2, bậc ba cho 3!=6.',
      ],
      [
        'Chọn x rồi thay số',
        T`${exp ? 'Đọc trực tiếp số mũ' : T`Giải $1+x=${n(1 + x, 4)}$`} được $x=${h}$.|@${value}\approx P_${k}(${h})=${plug}|Làm tròn được ${rounded}.`,
        'Nếu x âm, đặt trong ngoặc trước khi bấm lũy thừa.',
      ],
    ],
    T`$P_${k}(x)=${poly}$. Giá trị gần đúng theo đa thức là ${rounded}.`
  );
  bank.taylor.items.at(-1).model = { type: 'taylor', kind, x, h, f, value, k, places, result, rounded, poly, plug };
}
taylor('sqrt', 0.08, source(4, 4));
taylor('exp', 0.1, source(7, 4));
taylor('ln', 0.05);
taylor('sqrt', -0.04);
taylor('exp', -0.06);
taylor('sqrt', 0.02);
taylor('ln', -0.08);
taylor('exp', 0.12);
taylor('sqrt', -0.1);
taylor('ln', 0.09);
