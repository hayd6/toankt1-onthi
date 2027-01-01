'use strict';
function prices(p, q, r, h, a, b, c, src) {
  const L = 3 * p - q,
    M = h * q - p - r,
    N = 3 * r - q,
    t = 3 * h - 2;
  const s1 = 2 * p - a,
    s2 = 2 * q - b,
    s3 = 2 * r - c;
  const mid = h === 3 ? '' : '2';
  exercise(
    'market',
    src,
    T`Thị trường có ba mặt hàng. Giá tính bằng nghìn đồng, lượng tính bằng nghìn sản phẩm. Hàm cung và cầu là|@Q_{S1}=2p_1-${a},\quad Q_{D1}=${L - a}-p_1+p_2|@Q_{S2}=2p_2-${b},\quad Q_{D2}=${M - b}+p_1-${mid}p_2+p_3|@Q_{S3}=2p_3-${c},\quad Q_{D3}=${N - c}+p_2-p_3`,
    [
      'Lập hệ cân bằng và viết dưới dạng ma trận.',
      'Giải hệ bằng khử Gauss. Tính giá và lượng cân bằng của cả ba mặt hàng.',
    ],
    [
      [
        'Đặt cung bằng cầu cho từng mặt hàng',
        T`@2p_1-${a}=${L - a}-p_1+p_2\Rightarrow3p_1-p_2=${L}|@2p_2-${b}=${M - b}+p_1-${mid}p_2+p_3|@\Rightarrow-p_1+${h}p_2-p_3=${M}|@2p_3-${c}=${N - c}+p_2-p_3\Rightarrow-p_2+3p_3=${N}`,
        'Đổi dấu từng hạng khi chuyển vế. Xếp biến theo thứ tự p₁, p₂, p₃.',
      ],
      [
        'Viết dạng ma trận',
        T`@${mat([3, -1, 0], [-1, h, -1], [0, -1, 3])}${vec('p_1', 'p_2', 'p_3')}=${vec(L, M, N)}`,
        'Hàng đầu thiếu p₃ nên điền 0. Hàng cuối thiếu p₁ cũng điền 0.',
      ],
      [
        'Khử giá thứ nhất và thứ ba',
        T`Lấy $R_2\leftarrow 3R_2+R_1$.|@(${3 * h}-1)p_2-3p_3=3\cdot ${M}+${L}=${3 * M + L}|Lấy tiếp $R_2\leftarrow R_2+R_3$.|@${t}p_2=${3 * M + L}+${N}=${t * q}\Rightarrow p_2=${q}`,
        'Nhân cả dòng 2 với 3 để triệt p₁ khi cộng dòng 1. Hệ số p₃ lúc này là −3, vừa đủ triệt với dòng cuối.',
      ],
      [
        'Thế ngược tìm hai giá còn lại',
        T`@p_1=(${L}+${q})/3=${p}|@p_3=(${N}+${q})/3=${r}`,
        'Dùng dòng 1 và dòng 3 ban đầu.',
      ],
      [
        'Thay vào cung để tìm lượng',
        T`@Q_1=2\cdot ${p}-${a}=${s1},\quad Q_2=2\cdot ${q}-${b}=${s2}|@Q_3=2\cdot ${r}-${c}=${s3}|Kiểm tra cầu thứ hai $${M - b}+${p}-${h - 2}\cdot ${q}+${r}=${s2}$.`,
        'Đáp số phải có cả ba lượng và đơn vị.',
      ],
    ],
    T`Giá $(${p},${q},${r})$ nghìn đồng. Lượng $(${s1},${s2},${s3})$ nghìn sản phẩm.`
  );
  bank.market.items.at(-1).model = { type: 'prices', p, q, r, h, a, b, c, L, M, N, t, s1, s2, s3 };
}
function twoPrices(x, y, a, b, h, src) {
  const L = 3 * x - y,
    M = 3 * y - x,
    newX = x + 3 * h,
    newY = y + h;
  function solve(X, Y, U) {
    return T`@3p_1-p_2=${U},\quad -p_1+3p_2=${M}|@8p_1=3\cdot ${U}+${M}=${X * 8}\Rightarrow p_1=${X}|@p_2=3\cdot ${X}-${U}=${Y}|@Q_1=2\cdot ${X}-${a}=${2 * X - a},\quad Q_2=${Y}-${b}=${Y - b}`;
  }
  exercise(
    'market',
    src,
    T`Giá p tính bằng nghìn đồng, lượng Q tính bằng nghìn sản phẩm. Hai hàng hóa có hàm cung, cầu như sau.|@Q_{S1}=2p_1-${a},\quad Q_{D1}=${L - a}-p_1+p_2|@Q_{S2}=p_2-${b},\quad Q_{D2}=${M - b}+p_1-2p_2`,
    [
      'Lập hệ và xác định bộ giá, lượng cân bằng.',
      T`Nếu số hạng tự do của cầu 1 tăng từ ${L - a} lên ${L - a + 8 * h}, tìm cân bằng mới và so sánh.`,
    ],
    [
      [
        'Ghép từng cặp cung cầu',
        T`@2p_1-${a}=${L - a}-p_1+p_2|@p_2-${b}=${M - b}+p_1-2p_2`,
        'Mặt hàng nào ghép với chính mặt hàng đó.',
      ],
      [
        'Khử và thế ngược',
        solve(x, y, L),
        'Gom biến sang trái. Nhân dòng 1 với 3 rồi cộng dòng 2 để mất p₂. Thế giá vào hai hàm cung.',
      ],
      [
        'Cập nhật cầu của hàng thứ nhất',
        T`Vế phải dòng 1 thành $${L - a + 8 * h}+${a}=${L + 8 * h}$. Vế phải dòng 2 vẫn là ${M}.|${solve(newX, newY, L + 8 * h)}`,
        'Giữ các hệ số của biến. Lặp lại đúng hai phép khử trên.',
      ],
      [
        'Tính mức tăng',
        T`@\Delta p=(${newX}-${x},${newY}-${y})=(${3 * h},${h})|@\Delta Q=(${2 * newX - a}-${2 * x - a},${newY - b}-${y - b})=(${6 * h},${h})`,
        'Lấy mới trừ cũ theo đúng thứ tự mặt hàng.',
      ],
    ],
    T`Giá từ $(${x},${y})$ lên $(${newX},${newY})$ nghìn đồng. Lượng từ $(${2 * x - a},${y - b})$ lên $(${2 * newX - a},${newY - b})$ nghìn sản phẩm.`
  );
  bank.market.items.at(-1).model = { type: 'twoPrices', x, y, a, b, h, L, M, newX, newY };
}
prices(10, 12, 8, 4, 2, 4, 4, source('GK', 6));
prices(10, 8, 6, 3, 4, 2, 2, source(7, 6));
twoPrices(11, 9, 4, 2, 1, source(4, 6));
prices(12, 13, 10, 3, 4, 6, 2);
twoPrices(9, 8, 2, 3, 2);
prices(14, 10, 9, 4, 5, 2, 4);
prices(8, 9, 7, 3, 3, 4, 2);
twoPrices(14, 10, 6, 4, 1);
prices(12, 15, 14, 4, 6, 5, 4);
twoPrices(12, 7, 3, 2, 2);

function national(C0, I0, G, k, t, t2, src) {
  const B = C0 + I0 + G;
  const Y = B / (1 - k * (1 - t)),
    d = Y * (1 - t),
    C = C0 + k * d,
    newY = B / (1 - k * (1 - t2));
  function solve(rate) {
    const a = 1 - rate,
      m = 1 - k * a;
    return T`@Y_d=${n(a, 4)}Y,\quad C=${C0}+${n(k)}\cdot ${n(a, 4)}Y|@Y=${C0}+${n(k * a, 4)}Y+${I0}+${G}|@${n(m, 4)}Y=${B}\Rightarrow Y=\frac{${B}}{${n(m, 4)}}\approx ${n(B / m)}`;
  }
  exercise(
    'income',
    src,
    T`Một nền kinh tế có thu nhập Y, tiêu dùng C, thu nhập sau thuế $Y_d$ (tỷ đồng) và thuế suất t.|@Y=C+${I0}+${G},\quad C=${C0}+${n(k)}Y_d,\quad Y_d=(1-t)Y`,
    [
      T`Với thuế suất ${pct(t)}, viết hệ tuyến tính dạng ma trận và tìm trạng thái cân bằng.`,
      T`Nếu thuế suất tăng lên ${pct(t2)}, thu nhập cân bằng mới và mức thay đổi là bao nhiêu?`,
    ],
    [
      [
        'Chọn thứ tự ẩn và lập hệ',
        T`@Y-C=${I0 + G},\quad C-${n(k)}Y_d=${C0},\quad -${n(1 - t, 4)}Y+Y_d=0|@${mat([1, -1, 0], [0, 1, '-' + n(k)], ['-' + n(1 - t, 4), 0, 1])}${vec('Y', 'C', 'Y_d')}=${vec(I0 + G, C0, 0)}`,
        'Thuế suất viết dưới dạng thập phân. Chuyển biến sang trái, giữ đúng thứ tự các cột.',
      ],
      [
        'Thế từ dòng cuối lên',
        solve(t),
        'Thay thu nhập sau thuế vào tiêu dùng rồi thế tiêu dùng vào Y. Gom Y về trái.',
      ],
      [
        'Tính các ẩn còn lại',
        T`@Y_d=${n(1 - t, 4)}Y\approx ${n(d)}|@C=${C0}+${n(k)}Y_d\approx ${n(C)}`,
        'Dùng Y chưa làm tròn. Kiểm tra bằng Y trừ đầu tư và chi tiêu.',
      ],
      [
        'Tính lại khi đổi thuế',
        solve(t2) + T`|@\Delta Y=Y_1-Y_0\approx ${n(newY)}-${n(Y)}\approx ${n(newY - Y)}`,
        'Hệ số tiêu dùng trên Y thay đổi theo thuế, nên phải tính lại mẫu số.',
      ],
    ],
    T`Ban đầu $(Y,C,Y_d)\approx(${n(Y)};${n(C)};${n(d)})$ tỷ đồng. Y mới khoảng ${number(newY)} tỷ, giảm ${number(Y - newY)} tỷ đồng.`
  );
  bank.income.items.at(-1).model = { type: 'national', C0, I0, G, k, t, t2, B, Y, d, C, newY };
}
function spending(a, b, k, h, G, increase, src) {
  const m = round(1 - k - h),
    base = a + b + G,
    y = base / m;
  exercise(
    'income',
    src,
    T`Xét nền kinh tế đóng, các đại lượng tính bằng tỷ đồng.|@Y=C+I+G,\quad C=${n(k)}Y+${a}|@I=${b}+${n(h)}Y,\qquad G=${G}`,
    [
      'Viết hệ tuyến tính theo Y, C, I và tìm trạng thái cân bằng.',
      T`Chi tiêu chính phủ G tăng lên ${G + increase}. Tính mức tăng thu nhập và hệ số nhân chi tiêu chính phủ.`,
    ],
    [
      [
        'Lập hệ tuyến tính',
        T`@Y-C-I=${G}|@-${n(k)}Y+C=${a},\qquad -${n(h)}Y+I=${b}`,
        'Đưa mọi biến sang trái và giữ hằng số bên phải.',
      ],
      [
        'Thế C và I vào Y',
        T`@Y=${n(k)}Y+${a}+${b}+${n(h)}Y+${G}|@(1-${n(k)}-${n(h)})Y=${base}\Rightarrow Y=${base}/${n(m)}\approx ${n(y)}`,
        'Lấy 1 trừ cả hai hệ số đi cùng Y.',
      ],
      [
        'Tìm C và I',
        T`@C=${n(k)}Y+${a}\approx ${n(k * y + a)}|@I=${b}+${n(h)}Y\approx ${n(b + h * y)}`,
        'Kiểm tra tổng C+I+G có ra Y.',
      ],
      [
        'Thay mức chi mới',
        T`@Y_{1}=\frac{${base}+${increase}}{${n(m)}}\approx ${n((base + increase) / m)}|@\Delta G=${G + increase}-${G}=${increase},\quad\Delta Y=Y_1-Y\approx ${n(increase / m)}|@k_G=\frac{\Delta Y}{\Delta G}=\frac1{${n(m)}}\approx ${n(1 / m, 4)}`,
        'Hệ số nhân là mức tăng thu nhập chia cho mức tăng chi tiêu.',
      ],
    ],
    T`$(Y,C,I)\approx(${n(y)};${n(k * y + a)};${n(b + h * y)})$ tỷ đồng. Y tăng khoảng ${number(increase / m)} tỷ, hệ số nhân khoảng ${number(1 / m, 4)}.`
  );
  bank.income.items.at(-1).model = { type: 'spending', a, b, k, h, G, increase, m, base, y };
}
national(80, 120, 200, 0.8, 0.25, 0.375, source(5, 6));
spending(120, 80, 0.6, 0.1, 100, 30, source(6, 6));
national(100, 160, 140, 0.75, 0.2, 0.4);
spending(90, 100, 0.5, 0.2, 80, 60);
national(150, 110, 140, 0.8, 0.125, 0.25);
spending(150, 90, 0.65, 0.15, 120, 40);
national(120, 120, 160, 0.6, 0.25, 0.5);
spending(80, 120, 0.55, 0.2, 100, 50);
national(100, 100, 150, 0.8, 0.25, 0.5);
spending(160, 70, 0.5, 0.1, 130, 80);

[
  [55, 45, 35, 20, 30, 40, 10],
  [40, 32, 25, 25, 20, 12, 15],
  [70, 60, 40, 12, 25, 30, 5],
  [25, 35, 45, 50, 20, 30, 20],
  [80, 45, 55, 10, 20, 15, 10],
  [60, 55, 30, 15, 40, 20, 15],
  [42, 38, 35, 25, 30, 25, 10],
  [90, 80, 65, 20, 15, 10, 20],
  [65, 50, 40, 15, 50, 35, 12],
  [120, 90, 80, 20, 40, 15, 5],
].forEach(([x, y, z, a, b, c, r], j) => {
  const s = x + y + z,
    A = s + x,
    B = s + y,
    C = s + z,
    full = x * a + y * b + z * c,
    cut = (y * b * r) / 100;
  exercise(
    'shop',
    j === 0 ? source(3, 6) : '',
    T`Một cửa hàng bán ba loại hàng A, B, C với đơn giá lần lượt x, y, z nghìn đồng. Ba hóa đơn cùng ngày ghi như sau.|• 2 A, 1 B, 1 C hết ${A} nghìn đồng.|• 1 A, 2 B, 1 C hết ${B} nghìn đồng.|• 1 A, 1 B, 2 C hết ${C} nghìn đồng.`,
    [
      'Lập hệ dạng ma trận. Tìm giá từng loại bằng phép khử.',
      T`Ngày sau bán ${a} A, ${b} B và ${c} C. Riêng B giảm giá ${r}%. Tính doanh thu và số tiền giảm so với bán nguyên giá.`,
    ],
    [
      [
        'Lập hệ từ ba hóa đơn',
        T`@2x+y+z=${A},\quad x+2y+z=${B},\quad x+y+2z=${C}|@${mat([2, 1, 1], [1, 2, 1], [1, 1, 2])}${vec('x', 'y', 'z')}=${vec(A, B, C)}`,
        'Mỗi hóa đơn là một dòng. Ghi số lượng theo thứ tự A, B, C.',
      ],
      [
        'Cộng ba dòng để tìm tổng giá',
        T`@4x+4y+4z=${A}+${B}+${C}=${4 * s}|@S=x+y+z=${4 * s}/4=${s}`,
        'Tổng mỗi cột hệ số đều bằng 4.',
      ],
      [
        'Khử phần chung',
        T`@x=${A}-S=${A}-${s}=${x}|@y=${B}-S=${B}-${s}=${y}|@z=${C}-S=${C}-${s}=${z}`,
        'Ví dụ, hóa đơn đầu bằng S+x. Lấy tổng hóa đơn đó trừ S để ra x.',
      ],
      [
        'Tính tiền giảm và doanh thu',
        T`@R_0=${a}\cdot ${x}+${b}\cdot ${y}+${c}\cdot ${z}=${full}|@L=${b}\cdot ${y}\cdot ${n(r / 100)}=${n(cut)}|@R=R_0-L=${full}-${n(cut)}=${n(full - cut)}`,
        'Chỉ phần bán hàng B được nhân với tỷ lệ giảm.',
      ],
    ],
    T`Giá A, B, C lần lượt ${x}, ${y}, ${z} nghìn đồng. Thu ${number(full - cut)} nghìn đồng, giảm ${number(cut)} nghìn đồng.`
  );
  bank.shop.items.at(-1).model = { type: 'invoice', x, y, z, a, b, c, r, s, A, B, C, full, cut };
});
