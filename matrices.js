'use strict';
const symmetric = (a, b, d) => mat([a, b], [b, d]);
const diagonal = (a, d) => symmetric(a, 0, d);
function eigen(a, b, d, src, minimum = true) {
  const det = a * d - b * b,
    trace = a + d,
    gap = Math.sqrt((a - d) ** 2 + 4 * b * b);
  const lo = (trace - gap) / 2,
    hi = (trace + gap) / 2;
  const g = gcd(b, lo - a);
  const x = Math.abs(b) / g,
    y = ((lo - a) * Math.sign(b)) / g;
  const norm = x * x + y * y;
  const sign = lo > 0 ? 'xác định dương' : lo === 0 ? 'nửa xác định dương' : 'không xác định';
  const P = T`\frac1{\sqrt{${norm}}}${mat([x, -y], [y, x])}`;
  const ev = (l, u, v) =>
    T`@(\,${a}-${l < 0 ? '(' + l + ')' : l}\,)x+(${b})y=0\iff ${a - l}x+(${b})y=0|Chọn $x=${u}$, suy ra $y=-${a - l < 0 ? '(' + (a - l) + ')' : a - l}\cdot (${u})/(${b})=${v}$. Lấy $v=${vec(u, v)}$.`;
  const steps = [
    [
      'Lập phương trình đặc trưng',
      T`@\det(A-\lambda I)=(${a}-\lambda)(${d}-\lambda)-(${b})^2|@=\lambda^2-${trace}\lambda${det < 0 ? det : '+' + det}=0`,
      'Trừ λ ở hai ô đường chéo. Lấy tích đường chéo chính trừ tích hai ô còn lại.',
    ],
    [
      'Tìm hai trị riêng',
      T`@\Delta=${trace}^2-4(${det})=${gap * gap}|@\lambda_1=\frac{${trace}-${gap}}2=${lo},\quad\lambda_2=\frac{${trace}+${gap}}2=${hi}`,
      'Thử lại tổng bằng vết, tích bằng định thức.',
    ],
    [
      'Vectơ riêng thứ nhất',
      ev(lo, x, y),
      'Thay λ nhỏ vào dòng đầu của (A−λI)v=0. Chọn x khác 0 sao cho y nguyên. Dòng còn lại phụ thuộc dòng này.',
    ],
    ['Vectơ riêng thứ hai', ev(hi, -y, x), 'Lặp lại với λ lớn. Hai vectơ phải có tích vô hướng bằng 0.'],
    [
      'Chuẩn hóa và ghép cột',
      T`@v_1^Tv_2=${x}(${-y})+(${y})${x}=0|@\lVert v_1\rVert=\lVert v_2\rVert=\sqrt{${x}^2+(${y})^2}=\sqrt{${norm}}|@P=${P},\quad D=${diagonal(lo, hi)}|Vậy $P^TP=I$ và $P^TAP=D$.`,
      'Chia mỗi vectơ cho độ dài, ghép theo cột. Trị riêng nhỏ đứng đầu D vì cột đầu ứng với nó.',
    ],
    [
      'Kết luận về dạng toàn phương',
      T`Đặt $(x,y)^T=P(u,v)^T$. Khi đó $Q=${lo}u^2+${hi}v^2$. Hai trị riêng ${lo > 0 ? 'đều dương' : lo === 0 ? 'gồm một số 0 và một số dương' : 'trái dấu'} nên Q ${sign}.`,
      'Đọc dấu từ hai phần tử trên đường chéo D.',
    ],
  ];
  if (minimum)
    steps.push([
      'Tìm giá trị nhỏ nhất',
      T`Vì P trực giao nên $u^2+v^2=1$.|@Q=${lo}(1-v^2)+${hi}v^2=${lo}+${gap}v^2\ge ${lo}|Dấu bằng khi $v=0$, $u=\pm1$.`,
      'Hệ số nhỏ nhất trên D chính là giá trị nhỏ nhất trên đường tròn đơn vị.',
    ]);
  exercise(
    'eigen',
    src,
    T`Cho ma trận đối xứng $A=${symmetric(a, b, d)}$ và dạng toàn phương $Q=(x\;y)A(x\;y)^T$.`,
    [
      'Tìm các trị riêng, vectơ riêng và chéo hóa trực giao A.',
      minimum ? 'Xét tính xác định của Q. Tìm giá trị nhỏ nhất của Q khi $x^2+y^2=1$.' : 'Xét tính xác định của Q.',
    ],
    steps,
    T`$\lambda_1=${lo},\ \lambda_2=${hi}$, $P=${P}$. Q ${sign}. ${minimum ? 'Giá trị nhỏ nhất là ' + lo + '.' : ''}`
  );
  bank.eigen.items.at(-1).model = { type: 'eigen', a, b, d, det, trace, gap, lo, hi, g, x, y, norm, minimum };
}
eigen(6, 2, 3, source('GK', 5), false);
eigen(5, -2, 2, source(3, 5));
eigen(5, -2, 8, 'Phỏng theo Toán KT1_CLC · Câu 6');
eigen(1, 2, 1, 'Phỏng theo Toán KT1 · Câu 3', false);
eigen(4, 3, 4);
eigen(2, -2, 2);
eigen(3, 4, 3);
eigen(7, -2, 4);
eigen(2, 2, 5);
eigen(9, 4, 3);

function power(a, b, x, y, src, exponent) {
  const A = symmetric(a, b, a),
    p = a + b,
    q = a - b,
    u = (x + y) / 2,
    v = (x - y) / 2;
  const k = exponent || 'n',
    P = T`\frac1{\sqrt2}${symmetric(1, 1, -1)}`;
  const sum = T`${p}^{${k}}+${q}^{${k}}`,
    diff = T`${p}^{${k}}-${q}^{${k}}`;
  const Ak = T`\frac12${symmetric(sum, diff, sum)}`;
  const vn = vec(T`${u}\cdot ${p}^n+${v}\cdot ${q}^n`, T`${u}\cdot ${p}^n-${v}\cdot ${q}^n`);
  const steps = [
    [
      'Tìm trị riêng',
      T`@\det(A-\lambda I)=(${a}-\lambda)^2-${b}^2=0|@${a}-\lambda=\pm ${b}\Rightarrow\lambda_1=${p},\ \lambda_2=${q}`,
      'Tách hiệu hai bình phương. Đặt trị riêng ứng với tổng hai phần tử một hàng lên trước.',
    ],
    [
      'Tìm và chuẩn hóa vectơ',
      T`Với $\lambda_1=${p}$, $-${b}x+${b}y=0$ cho $y=x$. Lấy $(1,1)^T$.|Với $\lambda_2=${q}$, $${b}x+${b}y=0$ cho $y=-x$. Lấy $(1,-1)^T$.|Mỗi vectơ dài $\sqrt{1^2+1^2}=\sqrt2$. Tích vô hướng là $1-1=0$.|@P=${P},\quad P^TAP=D=${diagonal(p, q)}`,
      'Chia cả hai cột cho căn 2.',
    ],
    [
      'Tính lũy thừa',
      T`@A^{${k}}=PD^{${k}}P^T|@=\frac12${symmetric(1, 1, -1)}${diagonal(p + '^{' + k + '}', q + '^{' + k + '}')}${symmetric(1, 1, -1)}|@=${Ak}`,
      'Các cặp P chuyển vị nhân P ở giữa bằng I. Khi nhân ma trận, lấy dòng bên trái nhân cột bên phải.',
    ],
  ];
  if (exponent)
    steps.push([
      'Tính định thức',
      T`@\det(A^{${k}})=(\det A)^{${k}}=(${a}^2-${b}^2)^{${k}}=${a * a - b * b}^{${k}}`,
      'Giữ dạng lũy thừa chính xác.',
    ]);
  else
    steps.push([
      'Nhân với vectơ ban đầu',
      T`@v_n=A^nv_0=\frac12${symmetric(sum, diff, sum)}${vec(x, y)}|@\frac{${x}+${y}}2=${u},\quad\frac{${x}-${y}}2=${v}|@v_n=${vn}`,
      'Gom các hạng cùng cơ số. Thế n=0 để kiểm tra lại vectơ ban đầu.',
    ]);
  exercise(
    'power',
    src,
    T`Cho $A=${A}$. ${exponent ? '' : T`Dãy vectơ thỏa $v_{n+1}=Av_n$ với $n\ge0$ và $v_0=${vec(x, y)}$.`}`,
    [
      'Tìm các trị riêng, vectơ riêng và chéo hóa trực giao A.',
      exponent
        ? T`Tính $A^{${k}}$ và định thức của nó.`
        : 'Tìm công thức tường minh của $v_n$ mà không nhân lặp ma trận.',
    ],
    steps,
    exponent ? T`$A^{${k}}=${Ak}$ và $\det(A^{${k}})=${a * a - b * b}^{${k}}$.` : T`$v_n=${vn}$.`
  );
  bank.power.items.at(-1).model = { type: 'power', a, b, x, y, exponent, p, q, u, v, k };
}
power(3, 1, 3, 1, source(6, 5));
power(3, 1, 0, 0, 'Phỏng theo Toan_KT1_ans · Câu 3', 2024);
power(4, 2, 6, 2);
power(5, 1, 0, 0, '', 50);
power(6, 2, 8, 4);
power(5, 3, 0, 0, '', 2026);
power(7, 3, 10, 2);
power(4, 1, 0, 0, '', 100);
power(6, 4, 12, 4);
power(9, 2, 0, 0, '', 30);

function parameter(a, d, m, x, y, src) {
  const A = symmetric(a, 'm', d),
    B = symmetric(a, m, d);
  const r = a * d,
    root = Number.isInteger(Math.sqrt(r)) ? String(Math.sqrt(r)) : T`\sqrt{${r}}`;
  const det = r - m * m,
    u = a * x + m * y,
    v = m * x + d * y;
  const match = a === d;
  const tasks = [
    'Biện luận theo m để Q xác định dương, nửa xác định dương nhưng không xác định dương, hoặc không xác định.',
  ];
  const steps = [];
  if (match) {
    tasks.unshift('Tìm trị riêng, vectơ riêng và chéo hóa trực giao với mọi m.');
    steps.push(
      [
        'Tách phương trình đặc trưng',
        T`@\det(A_m-\lambda I)=(${a}-\lambda)^2-m^2=0|@\lambda_1=${a}+m,\qquad\lambda_2=${a}-m`,
        'Tách thành hai nhân tử bằng công thức hiệu hai bình phương.',
      ],
      [
        'Chọn hai cột trực giao',
        T`@A_m${vec(1, 1)}=(${a}+m)${vec(1, 1)}|@A_m${vec(1, -1)}=(${a}-m)${vec(1, -1)}|Tích vô hướng bằng 0, độ dài mỗi vectơ bằng $\sqrt2$.|@P=\frac1{\sqrt2}${symmetric(1, 1, -1)},\quad P^TA_mP=${diagonal(a + '+m', a + '-m')}|Khi $m=0$, ma trận bằng $${a}I$. Hai vectơ trên vẫn tạo thành một cơ sở riêng.`,
        'Nhân ma trận với hai vectơ để kiểm tra. Với m=0 vẫn dùng đúng hai cột này.',
      ]
    );
  }
  steps.push([
    'Tính định thức và xét ba trường hợp',
    T`@\Delta=${a}\cdot ${d}-m^2=${r}-m^2,\quad a_{11}=${a}>0|$\Delta>0\iff -${root}<m<${root}$, Q xác định dương.|$\Delta=0\iff m=\pm ${root}$. Trị riêng bằng 0 và $${a + d}>0$ nên Q nửa xác định dương, không xác định dương.|$\Delta<0\iff m<-${root}$ hoặc $m>${root}$, hai trị riêng trái dấu nên Q không xác định.`,
    'Xét dấu của tích hai trị riêng. Tổng của chúng bằng vết và luôn dương.',
  ]);
  if (match) {
    tasks.push(T`Với $m=${m}$, tìm giá trị nhỏ nhất của Q khi $x^2+y^2=1$.`);
    steps.push([
      'Dùng đường chéo sau khi thay m',
      T`@\lambda_1=${a}+${m}=${a + m},\quad\lambda_2=${a}-${m}=${a - m}|Đặt $(x,y)^T=P(u,v)^T$, ta có $u^2+v^2=1$.|@Q=${a + m}u^2+${a - m}(1-u^2)=${a - m}+${2 * m}u^2\ge ${a - m}|Dấu bằng khi $u=0,v=\pm1$.`,
      'Trên đường tròn đơn vị, chọn trị riêng nhỏ hơn.',
    ]);
  } else {
    tasks.push(T`Với $m=${m}$, tìm $A_m^{-1}$ và dùng nó giải $A_m(x,y)^T=(${u},${v})^T$.`);
    steps.push(
      [
        'Thay m và tìm nghịch đảo',
        T`@A_{${m}}=${B},\quad\det A_{${m}}=${r}-${m}^2=${det}\ne0|@A_{${m}}^{-1}=\frac1{${det}}${symmetric(d, -m, a)}`,
        'Đổi chỗ hai ô đường chéo chính, đổi dấu hai ô còn lại rồi chia cho định thức.',
      ],
      [
        'Nhân hai vế từ bên trái',
        T`@${vec('x', 'y')}=\frac1{${det}}${symmetric(d, -m, a)}${vec(u, v)}|@=\frac1{${det}}${vec(d + '\\cdot ' + u + '-' + m + '\\cdot ' + v, a + '\\cdot ' + v + '-' + m + '\\cdot ' + u)}=${vec(x, y)}`,
        'Mỗi dòng nhân cột vế phải rồi chia cho định thức.',
      ]
    );
  }
  exercise(
    'param',
    src,
    T`Cho $m\in\mathbb R$, $A_m=${A}$ và $Q=${a}x^2+2mxy+${d}y^2$.`,
    tasks,
    steps,
    T`Xác định dương khi $-${root}<m<${root}$, nửa xác định dương tại hai biên, không xác định ở ngoài. ${match ? 'Giá trị nhỏ nhất bằng ' + (a - m) + '.' : 'Nghiệm (x, y) = (' + x + ', ' + y + ').'}`
  );
  bank.param.items.at(-1).model = { type: 'parameter', a, d, m, x, y, r, root, det, u, v, match };
}
parameter(4, 4, 2, 0, 0, source(5, 5));
parameter(2, 5, 1, 2, 1, source(7, 5));
parameter(3, 3, 1, 0, 0);
parameter(4, 5, 2, 1, 3);
parameter(5, 5, 3, 0, 0);
parameter(3, 6, 2, 3, 1);
parameter(6, 6, 4, 0, 0);
parameter(2, 8, 3, 1, 2);
parameter(7, 7, 2, 0, 0);
parameter(3, 5, 1, 3, 2);

const systems = [
  [1, 1, 2, 1, 2, 3],
  [2, 1, 3, 2, 1, 4],
  [1, 2, 4, 1, 3, 2],
  [3, 1, 2, 3, 2, 4],
  [2, 2, 5, 4, 1, 3],
  [1, 3, 6, 3, 3, 1],
  [3, 2, 3, 1, 2, 4],
  [2, 3, 5, 4, 3, 2],
  [4, 1, 4, 3, 2, 1],
  [3, 3, 4, 2, 3, 4],
];
systems.forEach(([a, b, m, x, y, z], j) => {
  const p = x + a * y,
    q = y + b * z,
    s = x + (a + 1) * y + m * z;
  const A = mat([1, a, 0], [0, 1, b], [1, a + 1, 'm']);
  exercise(
    'rank',
    j === 0 ? source(4, 5) : '',
    T`Cho $A_m=${A}$ với m là tham số thực.`,
    [
      'Tìm m để ma trận khả nghịch. Xác định hạng trong trường hợp còn lại.',
      T`Khi $m=${m}$, dùng khử Gauss giải $A_m(x,y,z)^T=(${p},${q},${s})^T$.`,
    ],
    [
      [
        'Khử cột đầu và cột thứ hai',
        T`@R_3\leftarrow R_3-R_1=(0,1,m)|@R_3\leftarrow R_3-R_2=(0,0,m-${b})|@A_m\longrightarrow ${mat([1, a, 0], [0, 1, b], [0, 0, 'm-' + b])}`,
        'Giữ hai dòng trên. Thay một dòng bằng chính nó trừ dòng khác không làm đổi định thức.',
      ],
      [
        'Kết luận về định thức và hạng',
        T`@\det A_m=1\cdot1\cdot(m-${b})=m-${b}|$A_m$ khả nghịch khi $m\ne ${b}$. Với $m=${b}$ dòng cuối bằng 0, hai dòng đầu có hai vị trí dẫn đầu khác nhau nên hạng là 2.`,
        'Ma trận tam giác có định thức bằng tích các ô chéo chính.',
      ],
      [
        'Khử cả vế phải',
        T`@x+${a}y=${p},\qquad y+${b}z=${q}|@x+${a + 1}y+${m}z=${s}|Lấy phương trình cuối trừ lần lượt hai phương trình đầu.|@(${m}-${b})z=${s}-${p}-${q}=${s - p - q}`,
        'Trừ cả số đứng sau dấu bằng.',
      ],
      [
        'Thế ngược',
        T`@z=\frac{${s - p - q}}{${m - b}}=${z}|@y=${q}-${b}\cdot ${z}=${y}|@x=${p}-${a}\cdot ${y}=${x}`,
        'Tìm z trước, lên dòng 2 tìm y rồi dùng dòng 1 tìm x.',
      ],
    ],
    T`Khả nghịch khi $m\ne ${b}$. Tại $m=${b}$ hạng bằng 2. Nghiệm khi $m=${m}$ là $(${x},${y},${z})$.`
  );
  bank.rank.items.at(-1).model = { type: 'systems', a, b, m, x, y, z, p, q, s };
});
