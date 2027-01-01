'use strict';
function substitute(a, b, kind, src) {
  const end = a + b * b;
  const rule = {
    log: [
      T`x\ln(${a}+x^2)`,
      T`\ln u`,
      T`u\ln u-u`,
      T`\frac{${end}\ln ${end}-${end}-(${a}\ln ${a}-${a})}{2}`,
      (u) => u * Math.log(u) - u,
    ],
    inverse: [
      T`\frac{x}{(${a}+x^2)^2}`,
      T`u^{-2}`,
      T`-u^{-1}`,
      T`\frac12\left(-\frac1{${end}}+\frac1{${a}}\right)`,
      (u) => -1 / u,
    ],
    root: [
      T`x\sqrt{${a}+x^2}`,
      T`u^{1/2}`,
      T`\frac23u^{3/2}`,
      T`\frac13(${end}^{3/2}-${a}^{3/2})`,
      (u) => (2 * u ** 1.5) / 3,
    ],
    simple: [T`\frac{x}{${a}+x^2}`, T`\frac1u`, T`\ln u`, T`\frac12\ln\frac{${end}}{${a}}`, Math.log],
    exp: [T`xe^{${a}+x^2}`, T`e^u`, T`e^u`, T`\frac12(e^{${end}}-e^{${a}})`, Math.exp],
  }[kind];
  const [f, g, F, exact, evaluate] = rule;
  const result = (evaluate(end) - evaluate(a)) / 2;
  const common =
    kind === 'log'
      ? T`Đặt phần thứ nhất bằng $\ln u$, phần còn lại là $du$. Từng phần cho $\int\ln u\,du=u\ln u-\int1\,du=u\ln u-u$.`
      : kind === 'inverse'
        ? 'Viết 1/u² thành u mũ −2. Tăng số mũ lên −1 và chia cho −1.'
        : kind === 'simple'
          ? 'Nguyên hàm của 1/u là ln u trên đoạn dương này.'
          : kind === 'root'
            ? 'Căn u bằng u mũ 1/2. Cộng 1 vào số mũ rồi chia cho 3/2.'
            : 'Nguyên hàm e mũ u vẫn là e mũ u.';
  exercise(
    'sub',
    src,
    T`Dùng phương pháp đổi biến để tính tích phân xác định sau.|@I=\int_0^{${b}} ${f}\,dx`,
    [],
    [
      [
        'Đặt biến và tìm vi phân',
        T`@u=${a}+x^2\Rightarrow du=2x\,dx\Rightarrow x\,dx=\frac{du}2`,
        'Đạo hàm phần trong ngoặc. Chia hai vế cho 2 để có đúng x dx.',
      ],
      [
        'Đổi cả hai cận',
        T`@x=0\Rightarrow u=${a}+0^2=${a}|@x=${b}\Rightarrow u=${a}+${b}^2=${end}`,
        'Thay cận cũ vào u, ghi cận nhỏ ở dưới.',
      ],
      [
        'Viết lại và lấy nguyên hàm',
        (kind === 'log'
          ? T`Với phần logarit, đặt $w=\ln u$, $dv=du$ nên $dw=du/u$ và $v=u$. Theo công thức từng phần,|@\int\ln u\,du=u\ln u-\int u\cdot\frac1u\,du=u\ln u-u+C|Do đó|`
          : '') + T`@I=\frac12\int_{${a}}^{${end}}${g}\,du=\frac12\left[${F}\right]_{${a}}^{${end}}`,
        common,
      ],
      ['Thế cận', T`@I=${exact}\approx ${n(result, 6)}`, 'Dùng cận trên trừ cận dưới. Giữ hệ số 1/2 bên ngoài.'],
    ],
    T` $I=${kind === 'log' && a === 1 && b === 1 ? T`\ln2-\frac12` : kind === 'inverse' ? fraction(end - a, 2 * a * end) : exact}\approx ${n(result, 6)}$.`
  );
  bank.sub.items.at(-1).model = { type: 'substitute', a, b, kind, end, f, g, F, exact, result };
}
substitute(1, 1, 'log', source(3, 4));
substitute(1, 1, 'inverse', source(5, 4) + 'a');
substitute(3, 1, 'root');
substitute(2, 2, 'simple');
substitute(1, 2, 'inverse');
substitute(2, 1, 'log');
substitute(1, 1, 'exp');
substitute(5, 2, 'root');
substitute(4, 2, 'inverse');
substitute(3, 2, 'simple');

function byParts(k, b, A = 1, R = 0, src) {
  const den = 1 / k,
    coef = 1 / (k * k),
    power = k * b;
  const f = T`${A === 1 ? '' : A}${R ? 't' : 'x'}e^{${k === 0.5 ? 't/2' : (k === 1 ? '' : k) + (R ? 't' : 'x')}}`;
  const x = R ? 't' : 'x',
    m = k === 0.5 ? 't/2' : (k === 1 ? '' : k) + x;
  const prompt =
    R && !src
      ? T`Khi khai trương, một dịch vụ có doanh thu ${R} triệu đồng. Tốc độ thay đổi doanh thu sau t năm là $R'(t)=${f}$ triệu đồng/năm. Sử dụng tích phân từng phần để xác định doanh thu lúc kết thúc năm thứ ${b}.`
      : R
        ? T`Doanh thu $R(t)$ tính bằng triệu đồng, thời gian t tính bằng năm. Biết $R'(t)=${f}$ và $R(0)=${R}$. Dùng tích phân từng phần tính $R(${b})$.`
        : T`Tính tích phân xác định bằng phương pháp từng phần.|@I=\int_0^{${b}}${f}\,dx`;
  const c = den * b - coef;
  const result = R + A * (c * Math.exp(power) + coef);
  const steps = [];
  if (R)
    steps.push([
      'Đưa về tích phân',
      T`@R(${b})=R(0)+\int_0^{${b}}R'(t)\,dt=${R}+${A}I|@I=\int_0^{${b}}t e^{${m}}\,dt`,
      'Đưa hệ số hằng ra ngoài, giữ riêng số tiền ban đầu.',
    ]);
  const factor = k === 0.5 ? '2' : k === 1 ? '' : T`\frac{1}{${k}}`;
  const factor2 = k === 0.5 ? '4' : k === 1 ? '' : T`\frac{1}{${k * k}}`;
  steps.push(
    [
      'Chọn u và dv',
      T`@u=${x}\Rightarrow du=d${x}|@dv=e^{${m}}d${x}\Rightarrow v=${factor}e^{${m}}`,
      'Cho biến đứng một mình làm u. Lấy nguyên hàm của mũ bằng cách chia cho hệ số trong số mũ.',
    ],
    [
      'Thay vào công thức từng phần',
      T`@I=[uv]_0^{${b}}-\int_0^{${b}}v\,du|@I=[${factor}${x}e^{${m}}]_0^{${b}}-${factor}\int_0^{${b}}e^{${m}}\,d${x}|@I=\left[${factor}${x}e^{${m}}-${factor2}e^{${m}}\right]_0^{${b}}`,
      'Khi lấy nguyên hàm lần hai, chia thêm một lần cho hệ số trong số mũ.',
    ],
    [
      'Thế cận và rút gọn',
      T`@I=(${factor}\cdot ${b} e^{${power}}-${factor2}e^{${power}})-(0-${factor2}e^0)|@I=${c === 0 ? '' : fraction(Math.round(c * 4 * k * k), 4 * k * k) + 'e^{' + power + '}+'}${k === 0.5 ? '4' : fraction(1, k * k)}`.replace(
        '(\\cdot',
        '('
      ),
      'Tại 0, số hạng có biến đứng trước bằng 0, còn e mũ 0 bằng 1.',
    ]
  );
  if (R)
    steps.push([
      'Cộng doanh thu ban đầu',
      T`@R(${b})=${R}+${A}I=${R}+${A}\cdot ${n(coef)}=${n(result)}`,
      'Nhân lại hệ số đã đưa ra ngoài và cộng giá trị lúc đầu.',
    ]);
  exercise(
    'parts',
    src,
    prompt,
    [],
    steps,
    R
      ? T`Doanh thu sau ${b} năm là ${n(result)} triệu đồng.`
      : T`$I=${c === 0 ? '' : fraction(Math.round(c * k * k), k * k) + 'e^{' + power + '}+'}${fraction(1, k * k)}\approx ${n(result, 5)}$.`
  );
  bank.parts.items.at(-1).model = {
    type: 'byParts',
    k,
    b,
    A,
    R,
    x,
    m,
    den,
    coef,
    power,
    factor,
    factor2,
    c,
    result,
  };
}
function trigPart(cos, k, src) {
  const fn = cos ? '\\cos' : '\\sin',
    func = k === 1 ? fn + ' x' : fn + ' ' + k + 'x';
  const top = k === 1 ? T`\frac\pi2` : T`\frac\pi{${2 * k}}`;
  const a = k === 1 ? 'x' : k + 'x';
  const v = cos ? T`\frac{\sin ${a}}{${k}}` : T`-\frac{\cos ${a}}{${k}}`;
  const answer = cos ? T`\frac{\pi-2}{${2 * k * k}}` : fraction(1, k * k);
  exercise(
    'parts',
    src,
    T`Sử dụng phương pháp từng phần tính tích phân sau.|@I=\int_0^{${top}} x${func}\,dx`,
    [],
    [
      [
        'Đặt u và dv',
        T`@u=x,\quad du=dx,\quad dv=${func}\,dx,\quad v=${v}`,
        'Đạo hàm x thành 1. Khi lấy nguyên hàm lượng giác, chia cho hệ số của x.',
      ],
      [
        'Lập biểu thức từng phần',
        T`@I=[uv]_0^{${top}}-\int_0^{${top}}v\,dx|@I=\left[${v}\cdot x${cos ? T`+\frac{\cos ${a}}{${k * k}}` : T`+\frac{\sin ${a}}{${k * k}}`}\right]_0^{${top}}`,
        cos
          ? 'Nguyên hàm của sin là âm cos. Dấu trừ bên ngoài đổi thành cộng.'
          : 'Nguyên hàm sin là âm cos. Dấu trừ của công thức gặp dấu âm thành cộng.',
      ],
      [
        'Tính hai cận',
        T`$\sin(\pi/2)=1$, $\cos(\pi/2)=0$, $\sin0=0$, $\cos0=1$.|@I=${cos ? T`\left(\frac{\pi}{${2 * k * k}}+0\right)-\left(0+\frac1{${k * k}}\right)` : T`\left(0+\frac{1}{${k * k}}\right)-(0+0)`}=${answer}`,
        'Chọn RAD trên máy tính vì góc cho theo π.',
      ],
    ],
    T`$I=${answer}$.`
  );
  bank.parts.items.at(-1).model = { type: 'trigPart', cos, k, func, top, a, v, answer };
}
byParts(2, 1, 1, 0, source(6, 4));
byParts(0.5, 2, 12, 80, source('GK', 4));
trigPart(true, 1, source(5, 4) + 'b');
byParts(1, 1);
trigPart(false, 1);
byParts(3, 1);
byParts(0.5, 2, 8, 50);
trigPart(true, 2);
byParts(2, 2);
trigPart(false, 3);

function improper(line, f, substitution, reason, primitive, limit, answer, converges = true) {
  const src = line ? 'Toán 2 · dòng ' + line : '';
  exercise(
    'improper',
    src,
    T`Xét sự hội tụ của tích phân suy rộng và tính giá trị nếu hội tụ.|@I=\int_{${f[0]}}^{+\infty}${f[1]}\,dx`,
    [],
    [
      [
        'Đưa về cận hữu hạn',
        T`@I=\lim_{b\to+\infty}I_b,\quad I_b=\int_{${f[0]}}^b${f[1]}\,dx`,
        'Đổi ký hiệu vô cực thành b. Tính trên đoạn hữu hạn trước.',
      ],
      ['Chọn cách tính', substitution, reason],
      ['Tìm nguyên hàm và thế cận', primitive, 'Lấy giá trị tại cận trên trừ toàn bộ giá trị tại cận dưới.'],
      [
        'Lấy giới hạn',
        limit,
        converges
          ? 'Giới hạn hữu hạn nên ghi rõ tích phân hội tụ và giá trị.'
          : 'Giới hạn không hữu hạn. Kết luận phân kỳ.',
      ],
    ],
    converges ? T`Tích phân hội tụ và $I=${answer}$.` : 'Tích phân phân kỳ về dương vô cực.'
  );
  bank.improper.items.at(-1).model = { type: 'improper', line, f, converges };
}
improper(
  821,
  [0, T`\frac{x}{(1+x^2)^2}`],
  T`@u=1+x^2,\quad du=2x\,dx,\quad x\,dx=du/2|@x=0\Rightarrow u=1,\qquad x=b\Rightarrow u=1+b^2`,
  'Chọn mẫu trong ngoặc làm u. Tử còn thiếu hệ số 2.',
  T`@I_b=\frac12\int_1^{1+b^2}u^{-2}\,du=\frac12[-1/u]_1^{1+b^2}|@I_b=\frac12\left(1-\frac1{1+b^2}\right)`,
  T`@I=\frac12(1-0)=\frac12`,
  T`\frac12`
);
improper(
  1225,
  [2, T`\frac1{x(\ln x)^2}`],
  T`@u=\ln x,\quad du=dx/x|@x=2\Rightarrow u=\ln2,\quad x=b\Rightarrow u=\ln b`,
  'Khi có ln x cùng dx/x, đặt u=ln x.',
  T`@I_b=\int_{\ln2}^{\ln b}u^{-2}du=\left[-\frac1u\right]_{\ln2}^{\ln b}|@I_b=-\frac1{\ln b}+\frac1{\ln2}`,
  T`@\ln b\to+\infty\Rightarrow I=0+\frac1{\ln2}`,
  T`\frac1{\ln2}`
);
improper(
  79,
  [0, T`\frac{e^{2x}}{(e^{2x}+2)^5}`],
  T`@u=e^{2x}+2,\quad du=2e^{2x}dx|@u(0)=3,\qquad u(b)=e^{2b}+2`,
  'Lấy cả ngoặc mẫu làm u, khi đó tử nhân dx bằng du/2.',
  T`@I_b=\frac12\int_3^{e^{2b}+2}u^{-5}du=\left[-\frac1{8u^4}\right]_3^{e^{2b}+2}|@I_b=\frac1{8\cdot3^4}-\frac1{8(e^{2b}+2)^4}`,
  T`@I=\frac1{8\cdot81}-0=\frac1{648}`,
  T`\frac1{648}`
);
improper(
  5453,
  [0, T`xe^{1-x^2}`],
  T`@u=1-x^2,\quad x\,dx=-du/2|@u(0)=1,\qquad u(b)=1-b^2`,
  'Đặt số mũ bằng u. Giữ dấu âm do đạo hàm −x².',
  T`@I_b=-\frac12\int_1^{1-b^2}e^u\,du=-\frac12[e^u]_1^{1-b^2}|@I_b=\frac{e-e^{1-b^2}}2`,
  T`@1-b^2\to-\infty\Rightarrow e^{1-b^2}\to0\Rightarrow I=e/2`,
  'e/2'
);
improper(
  2671,
  [0, T`\frac{e^x}{e^{2x}+4}`],
  T`@u=e^x,\quad du=e^x dx,\quad u(0)=1,\quad u(b)=e^b`,
  'Mẫu thành u²+2², dùng nguyên hàm arctan.',
  T`@I_b=\int_1^{e^b}\frac{du}{u^2+2^2}=\left[\frac12\arctan\frac u2\right]_1^{e^b}|@I_b=\frac12\left(\arctan\frac{e^b}2-\arctan\frac12\right)`,
  T`@\arctan(e^b/2)\to\pi/2\Rightarrow I=\frac\pi4-\frac12\arctan\frac12`,
  T`\frac\pi4-\frac12\arctan\frac12`
);
improper(
  13809,
  ['e^2', T`\frac1{x(4+\ln^2 x)}`],
  T`@u=\ln x,\quad du=dx/x,\quad u(e^2)=2,\quad u(b)=\ln b`,
  'Mẫu còn lại là 2²+u².',
  T`@I_b=\int_2^{\ln b}\frac{du}{4+u^2}=\left[\frac12\arctan\frac u2\right]_2^{\ln b}|@I_b=\frac12\left(\arctan\frac{\ln b}2-\frac\pi4\right)`,
  T`@I=\frac12\left(\frac\pi2-\frac\pi4\right)=\frac\pi8`,
  T`\frac\pi8`
);
improper(
  10333,
  [1, T`\left(\frac{x^3}{x^4+1}-\frac1{x+1}\right)`],
  T`@u=x^4+1,\quad du=4x^3dx|@\int\frac{x^3dx}{x^4+1}=\frac14\ln(x^4+1)+C`,
  'Giữ chung một cận b cho cả hai phân thức để gộp log.',
  T`@I_b=\left[\frac14\ln(x^4+1)-\ln(x+1)\right]_1^b|@I_b=\frac14\ln\frac{b^4+1}{(b+1)^4}+\frac34\ln2`,
  T`@\frac{b^4+1}{(b+1)^4}=\frac{1+1/b^4}{(1+1/b)^4}\to1|@I=\tfrac14\ln1+\tfrac34\ln2=\tfrac34\ln2`,
  T`\tfrac34\ln2`
);
improper(
  0,
  [1, T`\frac1x`],
  T`@x>0\Rightarrow \int\frac{dx}x=\ln x+C`,
  'Đây là mẫu 1/x, cần xét giới hạn của log.',
  T`@I_b=[\ln x]_1^b=\ln b-\ln1=\ln b`,
  T`@\lim_{b\to+\infty}\ln b=+\infty`,
  '',
  false
);
improper(
  0,
  [2, T`\frac1{x^3}`],
  T`@\frac1{x^3}=x^{-3},\quad\int x^{-3}dx=-\frac1{2x^2}+C`,
  'Cộng 1 vào số mũ rồi chia cho −2.',
  T`@I_b=\left[-\frac1{2x^2}\right]_2^b=-\frac1{2b^2}+\frac18`,
  T`@I=0+\frac18=\frac18`,
  T`\frac18`
);
improper(
  0,
  [0, T`e^{-3x}`],
  T`@\int e^{-3x}dx=-\frac13e^{-3x}+C`,
  'Chia cho đạo hàm số mũ là −3.',
  T`@I_b=\left[-\frac13 e^{-3x}\right]_0^b=\frac13(1-e^{-3b})`,
  T`@e^{-3b}\to0\Rightarrow I=\frac13(1-0)=\frac13`,
  T`\frac13`
);
