'use strict';
function teach(e, ref, values, frame, formulas, memory, leads, details) {
  if (![leads, details].every((arr) => arr.length === e.steps.length)) throw Error(e.key + ' missing step');
  e.help = { ref, values, frame, formulas, memory };
  e.steps.forEach((row, i) => {
    row[2] ||= '';
    row[3] = leads[i];
    row[4] = details[i];
  });
}
const refs = {
  t: 'Bài giảng chương 2 · Định nghĩa 2.8–2.9. Đề 04 và 07, câu 4.',
  d: 'Bài giảng chương 2 · Đạo hàm và tối ưu. Giữa kỳ 2026 và đề 03–07, câu 2.',
  f: 'Bài giảng chương 1 · Cấp số nhân. Giữa kỳ 2026 và đề 03–07, câu 1.',
  i: 'Bài giảng chương 3 · Nguyên hàm và tích phân xác định. Đề 03, 05, 06 và giữa kỳ, câu 4.',
  c: 'Bài giảng chương 3 · Ứng dụng tích phân. Giữa kỳ và đề 03–07, câu 3.',
  a: 'Bài giảng chương 4.3 · Chéo hóa trực giao và dạng toàn phương. Giữa kỳ và đề 03, 05–07, câu 5.',
  s: 'Bài giảng chương 4.1–4.2 · Định thức và hệ tuyến tính. Đề 04, câu 5 và bộ đề ôn, câu 6.',
};
function teachTaylor(e, { kind, x, h, f, value, k, places, result, rounded, poly, plug }) {
  const root = kind === 'sqrt',
    exp = kind === 'exp';
  const coeff = root
    ? T`\frac{f''(0)}{2!}=\frac{-1/4}{2}=-\frac14\cdot\frac12=-\frac18`
    : exp
      ? T`\frac{f''(0)}{2!}=\frac12,\quad\frac{f'''(0)}{3!}=\frac1{1\cdot2\cdot3}=\frac16`
      : T`\frac{f''(0)}{2!}=-\frac12,\quad\frac{f'''(0)}{3!}=\frac26=\frac13`;
  const line = root
    ? T`1+(${n(x / 2, 7)})-${n((x * x) / 8, 8)}`
    : T`${exp ? '1+' : ''}(${h})${exp ? '+' : '-'}${n((x * x) / 2, 8)}+(${n(x ** 3 / (exp ? 6 : 3), 10)})`;
  const old = e.steps;
  e.steps = [
    [
      'Nhận diện bậc và tâm',
      T`$f(x)=${f}${root ? '=(1+x)^{1/2}' : ''}$, với $x_0=0$. Ta cần các đạo hàm đến cấp ${k}.`,
    ],
    [
      'Tính đạo hàm cấp một',
      root
        ? T`@f'(x)=\tfrac12(1+x)^{-1/2}\cdot1=\frac1{2\sqrt{1+x}}`
        : exp
          ? T`@f'(x)=e^x`
          : T`@f'(x)=\frac{(1+x)'}{1+x}=(1+x)^{-1}`,
    ],
    [
      'Tính các đạo hàm còn lại',
      root
        ? T`@f''(x)=\frac12\left(-\frac12\right)(1+x)^{-3/2}=-\frac14(1+x)^{-3/2}`
        : exp
          ? T`@f''(x)=e^x,\qquad f'''(x)=e^x`
          : T`@f''(x)=-(1+x)^{-2}|@f'''(x)=(-1)(-2)(1+x)^{-3}=2(1+x)^{-3}`,
    ],
    [
      'Thay tâm vào từng dòng',
      root
        ? T`@f(0)=\sqrt{1+0}=1|@f'(0)=\frac1{2\sqrt{1+0}}=\frac12|@f''(0)=-\frac14(1+0)^{-3/2}=-\frac14`
        : exp
          ? T`@f(0)=f'(0)=f''(0)=f'''(0)=e^0=1`
          : T`@f(0)=\ln1=0,\quad f'(0)=1/1=1|@f''(0)=-1/1^2=-1,\quad f'''(0)=2/1^3=2`,
    ],
    ['Lập đa thức', old[1][1]],
    [
      'Tìm giá trị cần thế',
      exp ? T`@${value}=f(${h})\Rightarrow x=${h}` : T`@1+x=${n(1 + x, 5)}\Rightarrow x=${n(1 + x, 5)}-1=${h}`,
    ],
    [
      'Thay số và làm tròn',
      T`@${value}\approx P_${k}(${h})=${plug}|@P_${k}(${h})${root ? '=' : '\\approx'}${line}${root ? '=' : '\\approx'}${rounded}`,
    ],
  ];
  teach(
    e,
    refs.t,
    T`$f(x)=${f}$, bậc $n=${k}$, tâm $a=0$, số cần xấp xỉ $${value}$, giữ ${places} chữ số sau dấu phẩy.`,
    T`a) Xét hàm [hàm đề cho]. Ta tính các đạo hàm đến cấp [bậc]. Tại [tâm a], ta có [giá trị hàm và từng đạo hàm]. Theo công thức Taylor, suy ra [đa thức].|b) Để tính [biểu thức cần xấp xỉ], ta chọn x sao cho [phần trong hàm khớp với đề]. Do đó $f(x)\approx P_n(x)$. Thay số và làm tròn đến [số chữ số].`,
    T`Đạo hàm cần dùng|@(u^r)'=r u^{r-1}u',\quad (1+x)'=1|@(\ln u)'=\frac{u'}u,\quad(e^u)'=u'e^u|Taylor bậc ${k} quanh a. Nếu a = 0 thì x − a chính là x.|@P_${k}(x)=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2${root ? '' : T`+\frac{f'''(a)}{3!}(x-a)^3`}|@2!=2\cdot1=2,\quad 3!=3\cdot2\cdot1=6|Riêng hàm và bậc của bài này, tại 0|@P_${k}(x)=${poly}`,
    T`Bậc nào, dừng đó. Hàng thứ mấy, chia giai thừa thứ ấy. Ví dụ $f''(0)=-1/4$ thì hệ số của $x^2$ là $(-1/4)/2=-1/8$. Gặp $\sqrt{0{,}96}$ thì lấy $x=0{,}96-1=-0{,}04$, còn $e^{0{,}1}$ thì lấy thẳng $x=0{,}1$.`,
    [
      'a) Xét hàm số đã cho quanh gốc tọa độ.',
      'Lấy đạo hàm của hàm số trên, ta được',
      'Tiếp tục lấy đạo hàm, ta có',
      'Tại điểm khai triển $x_0=0$, các giá trị tương ứng là',
      T`Theo công thức Taylor, đa thức bậc ${k} của f tại 0 là`,
      T`b) Để xấp xỉ $${value}$, ta chọn đối số x của f như sau.`,
      T`Thay $x=${h}$ vào đa thức vừa tìm và làm tròn đến ${places} chữ số thập phân, ta được`,
    ],
    [
      T`Đọc chữ “bậc ${k}” trước. Viết ${k + 1} dòng gồm hàm gốc và ${k} đạo hàm. Tâm 0 chỉ dùng để lập đa thức. Chưa thay số cần tính ở ý b.${root ? ' Dấu căn bậc hai nghĩa là mũ 1/2.' : ''}`,
      exp
        ? T`Với $u=x$ thì $u'=1$. Dùng $(e^u)'=e^u u'$, tức $e^x\cdot1=e^x$.`
        : T`Đặt $u=1+x$. Hằng số 1 có đạo hàm 0, x có đạo hàm 1 nên $u'=0+1=1$.|${root ? T`Theo quy tắc đạo hàm lũy thừa, hạ số mũ 1/2 xuống trước rồi giảm mũ đi 1.|@\frac12-1=\frac12-\frac22=-\frac12|Mũ âm đưa xuống mẫu nên $(1+x)^{-1/2}=1/\sqrt{1+x}$.` : T`Lấy đạo hàm bên trong chia cho biểu thức bên trong. Vì $1/u=u^{-1}$ nên viết dạng mũ để lấy tiếp đạo hàm.`}`,
      root
        ? T`Viết lại đạo hàm cấp một dưới dạng mũ âm. Giữ hệ số 1/2 ở ngoài. Mũ hiện tại là −1/2. Hạ nó xuống nhân rồi lại trừ 1.|@\frac12\cdot\left(-\frac12\right)=\frac{1\cdot(-1)}{2\cdot2}=-\frac14|@-\frac12-1=-\frac12-\frac22=-\frac32|Nhân thêm đạo hàm của ngoặc là 1 nên hệ số giữ nguyên.`
        : exp
          ? 'Lấy đạo hàm lần hai trên kết quả lần một, rồi lần ba trên kết quả lần hai. Mỗi lần đều nhân với 1 nên cả ba dòng giống nhau.'
          : T`Mũ −1 hạ xuống thành hệ số −1, mũ mới là −1−1=−2. Lần kế tiếp lấy $(-1)(-2)=2$ và $-2-1=-3$. Đạo hàm trong ngoặc vẫn bằng 1.`,
      exp
        ? 'Thay mọi x bằng 0. Số e khác 0 nên lũy thừa bậc 0 bằng 1.'
        : T`Thay tất cả x bằng 0 sau khi đã đạo hàm. $1+0=1$ và $1^r=1$ với mọi r. ${root ? 'Vì vậy còn đúng các hệ số đứng ngoài. Dấu âm ở đạo hàm cấp hai vẫn giữ.' : 'Riêng dòng đầu là ln 1 bằng 0 vì e mũ 0 bằng 1.'}`,
      T`Đặt mỗi số tìm được trước lũy thừa x cùng bậc rồi chia cho giai thừa. Bậc một chia 1 nên giữ nguyên.|@${coeff}|Đến đây đã xong ý a. Không thay số của ý b vào khi chưa viết xong đa thức.`,
      exp
        ? T`Trong $e^x$, x là số mũ. Đọc phần trên chữ e là $${h}$. Không trừ 1 vì số mũ của hàm đã cho chỉ có x.`
        : T`So phần ${root ? 'dưới dấu căn' : 'trong ln'} với $1+x$. Muốn bỏ 1 ở vế trái, trừ cả hai vế cho 1. Kiểm tra ngược $1+(${h})=${n(1 + x, 5)}$.`,
      T`Tính lũy thừa trước. Đặt số âm trong ngoặc nếu có.|@(${h})^2=(${h})(${h})=${n(x * x, 8)}|@${root ? T`\frac{${h}}2=${n(x / 2, 7)},\quad \frac{${n(x * x, 8)}}8=${n((x * x) / 8, 8)}` : T`\frac{${n(x * x, 8)}}2=${n((x * x) / 2, 8)},\quad \frac{(${h})^3}{${exp ? 6 : 3}}\approx ${n(x ** 3 / (exp ? 6 : 3), 10)}`}|Cộng trừ theo đúng dấu được ${number(result, 10)}. Chữ số thứ ${places + 1} sau dấu phẩy là ${Math.floor(Math.abs(result) * 10 ** (places + 1) + 1e-6) % 10}. Từ 5 trở lên thì tăng chữ số cuối giữ lại một đơn vị, còn lại giữ nguyên. Viết đủ ${places} chữ số, kể cả số 0 ở cuối. Dùng dấu xấp xỉ giữa giá trị thật và đa thức.`,
    ]
  );
}
const partsRule = T`Nhất log, nhì đa, tam lượng, tứ mũ. Khi có tích hai hàm, thử chọn u theo thứ tự logarit → đa thức → lượng giác → mũ. Phần còn lại kèm dx là dv. Ví dụ $x\ln x$ thì chọn $u=\ln x$, $dv=x\,dx$. Với $xe^{2x}$ chọn $u=x$, $dv=e^{2x}dx$. Chỉ dùng khi tích phân mới dễ hơn. Gặp $xe^{x^2}$ thì đổi biến $u=x^2$ nhanh hơn.`;
const partsFormula = T`Tích phân từng phần trên đoạn [a, b]|@\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du|@[F(x)]_a^b=F(b)-F(a)|@du=u'(x)dx,\quad v=\int dv`;
const powerRule = T`@\int u^rdu=\frac{u^{r+1}}{r+1}+C\quad(r\ne -1)|@\int\frac{du}{u}=\ln\lvert u\rvert+C`;
const expRule = T`@\int e^{kx}dx=\frac{e^{kx}}{k}+C\quad(k\ne0)`;
function teachIntegration(e, m) {
  if (m.type === 'substitute') {
    const { a, b, kind, end, g, F } = m;
    const extra = {
      log: T`Đến đây vẫn còn ln u. Dùng từng phần một lần nữa. Chọn $w=\ln u$, $dv=du$, do đó $dw=du/u$, $v=u$.|@\int\ln u\,du=u\ln u-\int u\frac{du}u=u\ln u-u`,
      inverse: T`Số mũ −2 cộng 1 bằng −1. Chia cho −1 tức là đổi dấu.|@\int u^{-2}du=\frac{u^{-1}}{-1}=-\frac1u`,
      simple: T`Số mũ là −1 nên nếu tăng mũ rồi chia sẽ phải chia cho 0. Dùng riêng $\ln u$ vì $u\ge ${a}>0$.`,
      exp: T`Đạo hàm $e^u$ bằng chính nó, nên nguyên hàm cũng là $e^u$. Không còn hệ số nào trong số mũ u.`,
      root: T`Viết căn là mũ 1/2. Tăng mũ thành $1/2+1=3/2$. Chia cho 3/2 tức nhân 2/3. Nhân thêm 1/2 ngoài tích phân còn 1/3.`,
    }[kind];
    const evalAt = (v) =>
      ({
        log: T`${v}\ln ${v}-${v}`,
        inverse: T`-\frac1{${v}}`,
        simple: T`\ln ${v}`,
        exp: T`e^{${v}}`,
        root: T`\frac23\cdot ${v}^{3/2}`,
      })[kind];
    return teach(
      e,
      refs.i,
      T`Phần lặp lại là $${a}+x^2$, cận cũ 0 và ${b}. Sau đổi biến còn $${g}$ và hệ số 1/2.`,
      T`Đặt $u=$ [biểu thức trong ngoặc], suy ra $du=$ [đạo hàm] $dx$. Khi x bằng [cận dưới] thì u bằng [cận mới dưới]. Khi x bằng [cận trên] thì u bằng [cận mới trên]. Do đó I bằng [hệ số] nhân tích phân theo u. Lấy nguyên hàm rồi thế cận, ta được [kết quả].`,
      T`@u=g(x),\quad du=g'(x)dx|@\int_a^b f(g(x))g'(x)dx=\int_{g(a)}^{g(b)}f(u)du|${powerRule}|Áp dụng cho hàm sau đổi biến|@\int ${g}\,du=${F}+C`,
      T`Trong có bình phương, ngoài có x. Ví dụ $x/(3+x^2)$ cho $u=3+x^2$, $du=2x\,dx$. Thiếu 2 thì chia 2. Nếu tử có $6x$ thì $6x\,dx=3du$. Đổi biến xong phải hết x, đổi cả hai cận.`,
      [
        T`Đặt $u=${a}+x^2$. Lấy vi phân hai vế, ta có`,
        'Các cận tương ứng theo biến u là',
        'Thay đồng thời biểu thức, vi phân và hai cận vào tích phân đã cho, ta được',
        'Lấy giá trị nguyên hàm tại cận trên trừ giá trị tại cận dưới, ta có',
      ],
      [
        T`Đạo hàm của ${a} bằng 0, của $x^2$ bằng $2x$. Vì vậy $du=(0+2x)dx$. Đề chỉ có $x\,dx$, nên chia cả hai vế cho 2.`,
        T`Thay riêng từng số. Cận dưới mới là $${a}+0=${a}$, cận trên mới là $${a}+${b * b}=${end}$. Giữ thứ tự tương ứng ngay cả khi cận mới giảm.`,
        T`Thay $${a}+x^2$ bằng u và $x\,dx$ bằng $du/2$. Đưa hằng số 1/2 ra ngoài.|${extra}`,
        T`Viết mỗi lần thế trong một ngoặc để không nhầm dấu.|@I=\tfrac12\left[(${evalAt(end)})-(${evalAt(a)})\right]|${kind === 'inverse' ? 'Trừ số âm thành cộng.' : kind === 'log' ? 'Nếu gặp ln 1 thì thay bằng 0. Tách dấu trừ trước ngoặc dưới cho cả hai hạng.' : 'Bấm cả hai ngoặc trước khi nhân hệ số ngoài.'}`,
      ]
    );
  }
  if (m.type === 'improper') return teachImproper(e, m);
  const { k, R, A, b, x = 'x', cos, func, top, m: exp, den, coef, power, c } = m;
  const trig = m.type === 'trigPart',
    upper = trig ? top : b;
  const dv = trig ? func : T`e^{${exp}}`;
  const steps = [
    T`Để tính I bằng phương pháp từng phần, ta đặt $u=${x}$ và $dv=${dv}\,d${x}$. Khi đó`,
    'Áp dụng công thức tích phân từng phần với các cận đã cho, ta được',
    'Thay lần lượt cận trên và cận dưới, ta có',
  ];
  const detail = [
    T`Đa thức ${x} đứng trước ${trig ? 'lượng giác' : 'hàm mũ'} trong mẹo chọn u. Lấy đạo hàm $u=${x}$ được 1, nhân $d${x}$ thành $du=d${x}$. Để tìm v, lấy nguyên hàm của toàn bộ dv.|${trig ? T`@v=\int ${func}\,dx=${m.v}|Đạo hàm của góc là ${k} nên phải chia ${k}. ${cos ? 'Đạo hàm sin bằng cos.' : 'Đạo hàm cos là âm sin nên thêm dấu trừ.'}` : T`Đạo hàm số mũ là $${n(k)}$. Chia cho số này tức nhân với $${fraction(2, 2 * k)}$.|@v=\int e^{${exp}}d${x}=\frac{e^{${exp}}}{${n(k)}}=${m.factor}e^{${exp}}`}`,
    trig
      ? T`Thay $uv=x(${m.v})$ và $v\,du=(${m.v})dx$. Tính riêng phần bị trừ.|@-\int (${m.v})dx=${cos ? '\\cos' : '\\sin'}(${m.a})/${k * k}+C|Hệ số $1/${k}$ có sẵn lại chia ${k} nên mẫu thành ${k * k}.`
      : T`Nhân u với v để có hạng đầu. Hạng sau chỉ còn v nhân $d${x}$ vì đạo hàm của ${x} là 1. Lấy nguyên hàm thêm một lần.|@\int ${m.factor}e^{${exp}}d${x}=${fraction(2, 2 * k)}\cdot ${fraction(2, 2 * k)}e^{${exp}}+C=${m.factor2}e^{${exp}}+C|Giữ dấu trừ giữa hai hạng. Hai hạng cùng cận nên gộp chung ngoặc vuông.`,
    trig
      ? T`Chuyển máy tính sang RAD vì cận có π. Thay $x=${top}$ vào góc, được $${k}\cdot ${top}=\pi/2$. Tại cận 0, góc cũng bằng 0. ${cos ? T`Tử ở cận trên còn $\pi/2$, trừ 1 ở cận dưới. Quy đồng $\pi/2-1=(\pi-2)/2$ rồi chia $${k * k}$.` : T`Hạng có cos biến mất ở cả hai đầu vì trên thì cos bằng 0, dưới thì x bằng 0. Còn $\sin(\pi/2)/${k * k}$.`}`
      : T`Ở cận trên, số mũ là $${n(k)}\cdot ${b}=${power}$. Gom hai hạng cùng mũ.|@\frac{${b}}{${n(k)}}-\frac1{(${n(k)})^2}=${fraction(Math.round(4 * k * k * c), 4 * k * k)}|Ở cận dưới $e^0=1$ nên còn $0-${fraction(4, 4 * k * k)}$. Trừ ngoặc âm này thành cộng.`,
  ];
  if (R) {
    steps.unshift(
      'Theo công thức Newton–Leibniz, doanh thu cuối kỳ bằng doanh thu ban đầu cộng với phần thay đổi trong kỳ.'
    );
    detail.unshift(
      T`Đề cho $R'$ nhưng hỏi R. Tích phân của $R'$ cho $R(${b})-R(0)$. Chuyển $-R(0)$ sang phải thành $+${R}$. Tách ${A} vì đó là hằng số và gọi phần tích phân còn lại là I.`
    );
    steps.push('Thay giá trị I vào biểu thức doanh thu ban đầu, suy ra');
    detail.push(T`Phần tăng là $${A}\cdot ${coef}=${A * coef}$ triệu. Cộng thêm ${R} triệu mới được tổng cuối kỳ.`);
  }
  return teach(
    e,
    refs.i,
    T`Biến $${x}$, hai cận $0$ và $${upper}$. Chọn $u=${x}$, $dv=${dv}\,d${x}$. ${R ? 'Hệ số ngoài là ' + A + ', số ban đầu là ' + R + '.' : ''}`,
    (R ? T`Ta có $R(b)=R(0)+\int_0^bR'(t)dt=$ [giá trị đầu] + [hệ số] I.|` : '') +
      T`Đặt u = [hàm muốn đạo hàm], dv = [phần còn lại kèm vi phân]. Suy ra du = [vi phân của u], v = [nguyên hàm của dv]. Theo công thức từng phần, $I=[uv]_a^b-\int_a^b v\,du$. Thế hai cận, suy ra I = [kết quả].` +
      (R ? ' Thế lại để tính R(b).' : ''),
    partsFormula +
      '|' +
      (trig ? T`@\int\sin(kx)dx=-\frac{\cos(kx)}k+C|@\int\cos(kx)dx=\frac{\sin(kx)}k+C` : expRule) +
      (R ? T`|@R(b)-R(0)=\int_0^bR'(t)dt` : ''),
    partsRule,
    steps,
    detail
  );
}
function teachImproper(e, { f, converges }) {
  const [a, F] = f;
  const [choice, why, calc, end, rule] = [
    [
      '1+x²',
      'Đạo hàm mẫu trong ngoặc là 2x. Tử có x nên chia 2.',
      'Mũ −2 tăng lên −1, chia −1. Thế cận dưới u=1 cho −1, trừ nó thành cộng 1.',
      'Mẫu 1+b² tăng vô hạn nên nghịch đảo tiến về 0.',
      powerRule,
    ],
    [
      'ln x',
      'Đạo hàm ln x là 1/x. Gộp dx với x dưới mẫu trước, còn bình phương log thành u².',
      'Tích phân u mũ −2 cho −1/u. Thay ln b trước rồi trừ số âm −1/ln 2.',
      'ln b tăng vô hạn, do đó 1/ln b tiến về 0.',
      powerRule,
    ],
    [
      'e mũ 2x cộng 2',
      'Đạo hàm của 2x bằng 2. Tử thiếu 2 nên chuyển thành du/2. Khi x=0 thì e⁰+2=3.',
      'Mũ −5 cộng 1 bằng −4, lấy 1/2 chia −4 ra −1/8. Ở cận dưới, 3⁴=81.',
      'Phần chứa b tiến về 0. Còn 1 chia cho 8 nhân 81 ở mẫu.',
      powerRule,
    ],
    [
      '1−x²',
      'Đạo hàm của 1−x² là −2x. Chia hai vế cho −2 để tách x dx. Cận trên mới nhỏ hơn cận dưới, giữ nguyên thứ tự.',
      'Nhân −1/2 với hiệu của e mũ (1−b²) và e mũ 1. Đổi dấu cả hai hạng.',
      'Mũ âm rất lớn cho giá trị tiến về 0 vì e mũ âm là nghịch đảo.',
      expRule,
    ],
    [
      'e mũ x',
      'Tử đúng bằng vi phân của e mũ x. Mẫu là bình phương của e mũ x cộng 2².',
      'Lấy 2 là căn của 4. Đặt 1/2 trước arctan và chia đối số cho 2. Ở cận dưới e⁰=1.',
      'arctan tiến tới π/2. Nhân thêm 1/2 ra π/4. Giữ lại phần trừ ở cận dưới.',
    ],
    [
      'ln x',
      'Gom dx/x thành du. Vì ln và mũ e triệt tiêu nhau, ln(e²)=2.',
      'Hệ số ngoài là 1/2 vì 4=2². Ở cận dưới arctan(2/2)=arctan 1=π/4.',
      'Lấy π/2 trừ π/4 còn π/4, nhân 1/2 được π/8.',
    ],
    [
      'x⁴+1',
      'Đạo hàm x⁴+1 là 4x³. Tử thứ nhất thiếu hệ số 4 nên chia 4. Phân thức thứ hai có nguyên hàm ln(x+1).',
      T`Tại 1 được $\frac14\ln2-\ln2=-\frac34\ln2$. Ở cận b, đưa hệ số 4 vào mũ rồi gộp thành thương.|@\ln(b+1)=\tfrac14\ln (b+1)^4`,
      'Chia cả tử và mẫu cho b⁴. Các số 1/b và 1/b⁴ tiến về 0, thương tiến về 1 nên log tiến về 0.',
      T`@\ln A-\ln B=\ln(A/B),\quad A,B>0|@\int\frac{g'}gdx=\ln\lvert g\rvert+C`,
    ],
    [
      'nguyên hàm log',
      'Cận dưới bằng 1 nên x luôn dương. Không dùng quy tắc tăng mũ vì −1 cộng 1 bằng 0.',
      'ln 1 bằng 0 vì e⁰=1. Hiệu hai cận còn ln b.',
      'Log tăng chậm nhưng không có giới hạn hữu hạn nên vẫn phân kỳ.',
      powerRule,
    ],
    [
      'lũy thừa âm',
      'Đưa mẫu x³ lên tử thành x mũ −3. Cộng 1 thành −2, chia cho −2.',
      'Thế 2 vào mẫu 2x² được 2 nhân 4 bằng 8. Trừ −1/8 thành cộng 1/8.',
      '1/b² tiến về 0. Giữ lại phần hằng.',
      powerRule,
    ],
    [
      'nguyên hàm mũ',
      'Đạo hàm số mũ −3x bằng −3. Chia cho −3 để khi đạo hàm trở lại hệ số bằng 1.',
      'Cận dưới cho −1/3 vì e⁰=1. Lấy cận trên trừ −1/3 thành cộng 1/3.',
      'Viết e mũ −3b thành 1 chia e mũ 3b. Mẫu tăng vô hạn nên phân thức tiến về 0.',
      expRule,
    ],
  ][e.i];
  teach(
    e,
    'Bài giảng chương 3 · Tích phân suy rộng cận vô hạn. Đề cương 3.4. ' +
      (e.model.line ? 'Toán 2, Markdown dòng ' + e.model.line + '.' : 'Ví dụ biên soạn.'),
    T`Cận dưới $a=${a}$, hàm dưới dấu tích phân $f(x)=${F}$. Hướng xử lý là ${choice}.`,
    T`Với $b>$ [cận dưới a], đặt $I_b=\int_a^b f(x)dx$. Khi đó $I=\lim_{b\to+\infty}I_b$. Tính trên đoạn hữu hạn, ta có [nguyên hàm và hai cận]. Cho b tiến ra dương vô cực, ta được [giới hạn]. Vậy tích phân [hội tụ và giá trị hoặc phân kỳ].`,
    T`@\int_a^\infty f(x)dx=\lim_{b\to\infty}[F(x)]_a^b,\quad F'=f|${rule || T`@\int\frac{du}{u^2+4}=\tfrac12\arctan(u/2)+C|@\lim_{t\to\infty}\arctan t=\frac\pi2`}`,
    T`Thay vô cực bằng b, tính xong mới cho b đi xa. Ví dụ $\int_1^b x^{-2}dx=1-1/b$ tiến về 1 nên hội tụ. Cũng từ 1 nhưng với $1/x$ thì được $\ln b$ tăng vô hạn nên phân kỳ.`,
    [
      T`Với $b>${a}$, theo định nghĩa tích phân suy rộng, ta có`,
      e.i < 7
        ? 'Để tính tích phân trên đoạn hữu hạn, ta đặt biến phụ như sau.'
        : 'Trên đoạn đang xét, ta có nguyên hàm sau.',
      'Thay vào tích phân hữu hạn rồi tính tại hai cận, ta được',
      'Cho b tiến đến dương vô cực, ta suy ra',
    ],
    [
      T`Giữ nguyên cận dưới $${a}$. Chữ b là một số hữu hạn, vì vậy mới được thay vào nguyên hàm. Đặt ký hiệu riêng để tránh nhầm $I_b$ với kết quả cuối.`,
      why,
      calc,
      end + (converges ? ' Ghi cả chữ hội tụ và số vừa tìm.' : ' Ghi kết luận phân kỳ.'),
    ]
  );
}
const series = T`Tổng n số hạng, số đầu là a và công bội r khác 1|@S_n=a(1+r+\cdots+r^{n-1})=a\frac{r^n-1}{r-1}|@FV=PV(1+i)^n,\qquad PV=\frac{FV}{(1+i)^n}`;
const saving = T`@S_{\text{cuối}}=a\frac{(1+i)^n-1}i,\quad S_{\text{đầu}}=(1+i)S_{\text{cuối}}|@L=S-na`;
const pv = T`@PV=\sum_{j=1}^n\frac{a}{(1+i)^j}=a\frac{1-(1+i)^{-n}}i`;
const timetip = T`Đi tới thì nhân, đi lùi thì chia. Ví dụ 100 triệu hôm nay, lãi 5% thì sau một năm có $100\cdot1{,}05=105$. Quy 105 về hôm nay phải chia cho 1,05. Khoản đúng ngày so sánh có mũ 0 nên giữ nguyên.`;
function financeLesson(e, m) {
  const apply = (...args) => teach(e, refs.f, ...args);
  if (e.key === 'save-3')
    return apply(
      'Mỗi khoản 8 triệu. Mốc đổi lãi cuối năm 3, lãi 5% rồi 7%. Mốc so sánh cuối năm 5.',
      'a) Tại [mốc đổi lãi], A đã có [tổng tiền theo lãi cũ]. Đến [mốc cuối], số tiền ấy hưởng thêm [số kỳ] theo lãi mới. Với B, ta có [tổng riêng].|b) Lấy hiệu hai số dư, ta kết luận [người nhiều hơn và số tiền].',
      series + '|' + saving,
      timetip,
      [
        'a) Tại cuối năm thứ 3, số dư của A gồm ba khoản gửi và lãi phát sinh.',
        'Từ cuối năm 3 đến cuối năm 5, A không gửi thêm. Số dư của A tại cuối năm 5 là',
        'B bắt đầu gửi đúng cuối năm thứ 3 nên tại cuối năm 5, B có',
        'b) So sánh hai số dư tại cùng thời điểm, ta được',
      ],
      [
        'Khoản gửi năm 1 hưởng hai lần lãi, năm 2 hưởng một lần, năm 3 chưa hưởng. Tính 1,05² = 1,1025, cộng 1,05 rồi cộng 1 được 3,1525. Nhân 8 được 25,22.',
        'Giữ nguyên 25,22 làm vốn mới. Có 5−3=2 lần nhập lãi. Tính 1,07²=1,1449 rồi nhân 25,22.',
        'Lần lượt đếm 5−3=2, 5−4=1, 5−5=0. Cộng 1,1449 + 1,07 + 1 rồi nhân 8.',
        'Dùng hai số chưa làm tròn. Hiệu A trừ B dương nên A nhiều hơn. Đơn vị vẫn là triệu đồng.',
      ]
    );
  if (e.key === 'loan-8')
    return apply(
      'Giá ngay 42 triệu, khoản góp 2 triệu, 24 tháng. Lãi suất danh nghĩa 9%/năm.',
      'a) Chọn [ngày nhận hàng] làm mốc 0. Lãi mỗi tháng là [lãi danh nghĩa năm] chia 12. Hiện giá của các khoản góp là [tổng đã chiết khấu].|b) So với [giá trả ngay], phương án [rẻ hơn] tiết kiệm [hiệu hai hiện giá].',
      series + '|' + pv,
      timetip,
      [
        'a) Chọn ngày nhận xe làm mốc so sánh. Lãi suất mỗi tháng là',
        'Do trả vào cuối tháng, hiện giá của 24 khoản trả góp là',
        'b) So với giá trả ngay, phần chênh lệch theo giá trị hiện tại là',
      ],
      [
        'Chia 9 cho 100 được 0,09. Vì là lãi danh nghĩa ghép hằng tháng, chia tiếp cho 12. Một tháng là một kỳ.',
        'Tháng đầu ghi 2/1,0075, tháng thứ hai ghi 2/1,0075². Có 24 số, cùng công bội 1/1,0075. Tính lũy thừa với mũ âm trong ngoặc, lấy 1 trừ kết quả, chia 0,0075 rồi nhân 2.',
        'Lấy giá trị vừa tính trừ 42. Hiệu dương nghĩa là các khoản góp tốn nhiều hơn khi quy về cùng ngày.',
      ]
    );
  if (e.key === 'loan-9')
    return apply(
      '37 lần gửi cuối năm. Rút 90 triệu mỗi năm từ cuối năm 38, lãi 5%/năm.',
      'a) Chọn [ngày trước lần rút đầu một kỳ] làm mốc. Tổng tích lũy là [FV]. Hiện giá chuỗi rút vô hạn là [PV].|b) Muốn quỹ đủ chi, cần FV ≥ PV. Giải theo [tiền gửi mỗi kỳ] rồi làm tròn lên.',
      series +
        '|' +
        saving +
        T`|Rút đều vô hạn, lần đầu sau một kỳ, i dương|@PV=\frac{a/(1+i)}{1-1/(1+i)}=\frac ai`,
      'Muốn rút mãi thì lãi một năm phải đủ trả một lần rút. Ví dụ cần 90 triệu, lãi 5%, quỹ phải có 90 chia 0,05 = 1.800 triệu tại mốc trước lần rút đầu một năm.',
      [
        'a) Chọn cuối năm thứ 37 làm mốc. Giá trị tích lũy của 37 lần gửi là',
        'Tại cùng thời điểm, hiện giá của các khoản rút từ cuối năm 38 là',
        'b) Để duy trì việc rút tiền vô hạn, số tiền tích lũy phải thỏa mãn',
      ],
      [
        'Khoản đầu có 37−1=36 kỳ sinh lãi, khoản cuối có 0 kỳ. Từ mũ 0 đến mũ 36 tính cả hai đầu là 37 khoản.',
        'Lần rút đầu cách mốc một năm nên chia 1,05. Công bội 1/1,05 nhỏ hơn 1. Nhân cả tử và mẫu của tổng vô hạn với 1,05 được 90/(1,05−1).',
        'Nhân hai vế với 0,05 rồi chia cho 1,05 mũ 37 trừ 1. Mẫu dương nên giữ chiều. Để đạt tối thiểu theo nấc, nhân 100, lấy số nguyên phía trên rồi chia 100.',
      ]
    );
  if (m.type === 'deposit') {
    const { a, i, k, unit, mode, target, r, f, S, early } = m,
      first = mode === 'start',
      both = mode === 'both';
    const leads = [
      'a) Gọi a là số triệu đồng gửi mỗi kỳ, i là lãi suất mỗi kỳ và n là số lần gửi. Theo đề bài, ta có',
      first || both
        ? 'Xét trước trường hợp gửi cuối kỳ. Theo công thức tổng cấp số nhân, số dư tại cuối kỳ thứ n là'
        : 'Gọi S là giá trị tích lũy của riêng các khoản gửi đều tại cuối kỳ thứ n. Theo công thức tổng cấp số nhân,',
    ];
    const detail = [
      T`Lấy ${number(i * 100, 4)} chia 100 được ${number(i, 5)}. Một ${unit} là một kỳ. Cộng 1 để tính cả gốc lẫn lãi, được $${r}$. Mỗi lần gửi ${number(a)} triệu, có ${k} lần nên vốn gửi đều là ${number(a * k)} triệu.`,
      T`Viết từ khoản cuối trở ngược lại, lần lượt là $${n(a)}$, $${n(a)}\cdot ${r}$, $${n(a)}\cdot ${r}^2$ rồi tiếp tục đến mũ ${k - 1}. Có ${k} số hạng nên tử của công thức tổng dùng mũ ${k}. Mẫu là $${r}-1=${n(i, 5)}$.|Bấm lần lượt $${r}^{${k}}\approx ${n(f, 7)}$, trừ 1, chia ${number(i, 5)}, nhân ${number(a)}. Giữ nguyên kết quả trong Ans.`,
    ];
    if (target) {
      e.steps[1][1] += T`|Vì khoản ban đầu m sinh lãi ${k} kỳ, tổng số dư là $F=m\cdot ${r}^{${k}}+S$.`;
      leads.push(
        'b) Để đạt số tiền yêu cầu, tổng số dư phải thỏa mãn',
        'Xét hai mức tiền gửi liên tiếp theo nấc quy định.'
      );
      detail.push(
        T`Trừ S ở cả hai vế. Khoản còn thiếu là $${target}-${n(S, 6)}\approx ${n(target - S, 6)}$. Chia cho $${r}^{${k}}$ dương nên không đổi chiều bất đẳng thức.`,
        T`Nhân ngưỡng vừa tìm với 100 được khoảng ${number(((target - S) / f) * 100, 5)}. Lấy số nguyên phía trên là ${Math.ceil(((target - S) / f) * 100)}, rồi chia 100. Thế mức vừa chọn và mức kém nó 0,01 vào F để kiểm tra.`
      );
    } else if (first || both) {
      leads.push(
        'Khi chuyển tất cả các lần gửi lên đầu kỳ, mỗi khoản được hưởng thêm đúng một kỳ lãi. Do đó',
        both
          ? 'b) Hiệu số dư của hai phương án tại cùng thời điểm là'
          : 'b) Trừ phần vốn gốc khỏi số dư cuối cùng, ta được tiền lãi.'
      );
      detail.push(
        T`Khoản đầu có ${k} kỳ sinh lãi, khoản cuối có 1 kỳ. Tăng mọi số mũ lên 1 bằng cách nhân cả S với ${r}. Số dư xấp xỉ ${number(early, 6)} triệu.`,
        both
          ? T`Phân tích $${r}S-S=(${r}-1)S=${n(i, 5)}S$. Lấy lãi suất một kỳ nhân số dư cuối kỳ của B.`
          : T`Chỉ trừ số tiền tự gửi là ${number(a * k)} triệu. Giữ ba chữ số sau dấu phẩy ở kết luận.`
      );
    } else {
      leads.push('b) Tiền lãi bằng số dư sau lần gửi cuối trừ tổng vốn đã gửi, nên');
      detail.push(
        T`Từ Ans, trừ ${number(a)} nhân ${k}. Còn ${number(S - a * k, 6)} triệu. Làm tròn riêng số dư và tiền lãi đến hai chữ số thập phân.`
      );
    }
    return apply(
      T`$a=${n(a)}$ triệu, $i=${n(i, 5)}$, $n=${k}$ ${unit}. ${target ? 'Mục tiêu ' + target + ' triệu.' : first ? 'Gửi đầu kỳ.' : both ? 'So đầu với cuối kỳ.' : 'Gửi cuối kỳ.'}`,
      'a) Chọn cuối kỳ [n] làm mốc. Giá trị của các lần gửi đều [a] triệu, lãi suất [i] mỗi kỳ được tính bằng tổng cấp số nhân [viết tổng]. ' +
        (target
          ? 'Cộng thêm tiền hôm nay sau n kỳ lãi.|b) Muốn đạt [mục tiêu], cần [bất đẳng thức]. Mức nhỏ nhất theo nấc là [số tiền].'
          : both
            ? 'Với A, nhân thêm 1+i.|b) Hiệu A trừ B bằng [số tiền]. Vậy [phương án] có lợi hơn.'
            : (first ? 'Vì gửi đầu kỳ, nhân thêm 1+i.' : '') +
              '|b) Trừ [n × a] khỏi số dư, ta được [lãi]. Vậy số dư và tiền lãi lần lượt là [hai số kèm đơn vị].'),
      series + '|' + saving + (target ? T`|@F=m(1+i)^n+S,\quad m\ge\frac{F_{\min}-S}{(1+i)^n}` : ''),
      T`Đếm khoảng cách, không đếm nhãn năm. Ba lần gửi cuối năm thì nhìn từ năm 3 có số mũ 2, 1, 0. Đầu năm là 3, 2, 1. Tiền gửi hôm nay luôn có đủ n kỳ lãi.`,
      leads,
      detail
    );
  }
  const { P, i, k, r, v, a, g } = m;
  if (m.type === 'annuity')
    return apply(
      T`Vốn vay $P=${P}$ triệu, $i=${n(i, 5)}$, số lần trả $n=${k}$. Ẩn là a, tiền trả mỗi kỳ.`,
      'a) Gọi a là tiền trả cuối mỗi kỳ. Tại ngày vay, [vốn vay] bằng tổng hiện giá [n khoản]. Tổng này có công bội [1/(1+i)].|b) Giải phương trình theo a. Tổng lãi bằng [n] nhân [a chưa làm tròn] trừ [vốn vay].',
      series + '|' + pv,
      timetip,
      [
        'a) Chọn ngày giải ngân làm mốc 0. Tổng hiện giá các khoản trả bằng số tiền đã vay.',
        'Các khoản quy về hiện tại lập thành một cấp số nhân. Áp dụng công thức tổng hữu hạn, ta được',
        'b) Từ phương trình trên, mức trả đều và tổng lãi lần lượt là',
      ],
      [
        T`Ngày trả đầu cách ngày vay một kỳ nên chia cho ${r}. Kỳ hai chia tiếp một lần nữa. Kỳ cuối cách ${k} kỳ nên mẫu có mũ ${k}.`,
        T`Số đầu là $a/${r}$, công bội là $1/${r}$. Rút gọn mẫu $1-1/${r}=${n(i, 5)}/${r}$. Hai thừa số $${r}$ triệt tiêu, còn hệ số của a là ${number(v, 7)} sau khi làm tròn.`,
        T`Chia ${P} cho hệ số vừa tính rồi nhân kết quả chưa làm tròn với ${k}. Tổng trả khoảng ${number(k * a, 6)} triệu, gồm cả vốn. Trừ ${P} để lấy riêng lãi.`,
      ]
    );
  return apply(
    T`Khoản đầu a = ${a} triệu, tăng ${pct(g)}/năm, chiết khấu ${pct(i)}/năm, trả ${k} lần.`,
    'a) Tại cuối năm j, tiền phải trả là [khoản đầu] nhân [hệ số tăng] mũ j−1. Quy về hôm nay bằng cách chia cho [hệ số lãi] mũ j. Các hiện giá tạo thành cấp số nhân công bội [r].|b) Áp dụng tổng [n] số hạng, số tiền trả ngay tương đương là [PV] triệu.',
    series + T`|@r=\frac{1+g}{1+i},\quad PV=\frac a{1+i}\frac{1-r^n}{1-r}|Nếu r = 1, cộng n lần số đầu.`,
    'Tiền tăng ở tử, lãi chiết khấu ở mẫu. Ví dụ năm 2 có một lần tăng nhưng cách hôm nay hai năm, nên tử mũ 1 còn mẫu mũ 2.',
    [
      'a) Gọi PV là giá trị tại thời điểm ký hợp đồng. Với năm thứ j, ta có',
      'Tổng trên là cấp số nhân với công bội',
      'b) Tổng hiện giá của các khoản thanh toán là',
    ],
    [
      T`Lần đầu chưa tăng, lần hai bằng $${a}\cdot${n(1 + g)}=${n(a * (1 + g))}$. Lần ${k} đã tăng ${k - 1} lần. Mỗi khoản đều trả cuối năm nên lần đầu phải lùi một năm.`,
      T`Lấy số thứ hai chia số đầu. Khử ${a} ở tử và một thừa số ${number(1 + i)} ở mẫu, còn hệ số tăng chia hệ số chiết khấu.`,
      T`Bấm $1-(${n(1 + g)}/${n(1 + i)})^{${k}}$, chia cho $1-${n(1 + g)}/${n(1 + i)}$ trong ngoặc rồi nhân với số đầu $${a}/${n(1 + i)}$. ${r > 1 ? 'Tử và mẫu cùng âm nên thương vẫn dương.' : 'Giữ đủ số lẻ tới cuối.'}`,
    ]
  );
}
const elasticity = T`@E_f(x)=f'(x)\frac{x}{f(x)},\quad \frac{\Delta f}{f}\approx E_f(x)\frac{\Delta x}{x}`;
const profitForm = T`@R=pq,\quad \Pi=R-C,\quad C'=MC|@\Pi'(z_*)=0,\quad \Pi''<0\text{ trên miền xét}|@q=q(p),\quad E=q'(p)\frac{p}{q(p)}`;
const maxTip = T`Đạo hàm tìm chỗ, hàm gốc tìm tiền. Ví dụ $\Pi=10q-q^2$ thì $10-2q=0$ cho $q=5$. Kiểm tra $\Pi''=-2<0$ rồi thay vào hàm gốc được $50-25=25$. Thay vào đạo hàm chỉ được 0.`;
function teachDerivative(e, m) {
  const use = (...args) => teach(e, refs.d, ...args);
  const { A, B, b, c, h, F, k, d, p, q, l, E, r, z, t, p0 } = m;
  switch (m.type) {
    case 'producer':
      return use(
        T`Giá ban đầu trong hàm cầu là ${A}, hệ số giảm ${b}. Chi phí biên có phần cố định ${c} và hệ số của q là ${h}. Chi phí tại 0 là ${F}.`,
        T`a) Vì $C'=MC$ và $C(0)=$ [chi phí cố định], lấy nguyên hàm ta được [C]. Doanh thu bằng [giá] nhân q. Suy ra lợi nhuận bằng [doanh thu trừ chi phí].|b) Giải phương trình đạo hàm bằng 0, được [nghiệm]. Vì [điều kiện và dấu đạo hàm cấp hai], lợi nhuận lớn nhất tại [lượng]. Giá và lãi tương ứng là [hai kết quả].|c) Giải hàm cầu theo p, tính E. Khi giá tăng 1%, lượng cầu thay đổi xấp xỉ [E]%.`,
        profitForm + T`|@\int (c+hq)dq=cq+\frac h2q^2+K`,
        maxTip,
        [
          'a) Gọi C(q) là tổng chi phí. Do chi phí biên là đạo hàm của tổng chi phí nên',
          'Gọi R và $\\Pi$ lần lượt là doanh thu và lợi nhuận, tính bằng triệu đồng. Ta có',
          'b) Để tìm sản lượng tối ưu, xét đạo hàm của lợi nhuận trên miền đã cho.',
          'Thay sản lượng tối ưu vào hàm giá và lợi nhuận, ta được',
          'c) Từ hàm cầu ngược, biểu diễn lượng theo giá rồi áp dụng công thức co giãn của cầu.',
        ],
        [
          T`Tách hai hạng. Hằng số ${c} tích phân thành $${c}q$. Với $${h}q$, tăng mũ 1 thành 2 và chia hệ số cho 2 được $${n(h / 2)}q^2$. Tại q = 0 cả hai hạng mất đi, chỉ còn K.`,
          T`Lấy q nhân từng hạng của giá. Trừ cả ngoặc C, nhóm bậc nhất $${A}-${c}=${d}$ và bậc hai $-${b}-${n(h / 2)}=-${n(B)}$. Nghìn sản phẩm nhân nghìn đồng cho triệu đồng.`,
          T`Đạo hàm của số cố định bằng 0. Đạo hàm của $-${n(B)}q^2$ là $-${2 * B}q$. Chuyển hạng có q sang phải rồi chia ${2 * B}. Lấy đạo hàm thêm lần nữa còn −${2 * B}.`,
          T`Tính giá trước, doanh thu sau. Kiểm tra độc lập $R=${p}\cdot ${q}=${p * q}$ và $C=${c * q}+${n((h * q * q) / 2)}+${F}=${p * q - l}$. Trừ hai số được ${l}.`,
          T`Từ $p=${A}-${b}q$ chuyển vế được $${b}q=${A}-p$. Chia cho ${b}, rồi đạo hàm theo p. Nhân với giá ${p} và chia cho lượng ${q}. Dấu âm đọc là giảm.`,
        ]
      );
    case 'retailer':
      return use(
        T`Cặp giá và lượng gốc $(${p0},${m.q0})$. Giá giảm ${m.step}, lượng tăng ${m.gain}. Giá vốn ${c} nghìn, chi phí cố định ${F * 1000} nghìn.`,
        T`a) Gọi p là đơn giá, q là lượng bán. Do cầu tuyến tính nên $q-q_0=(\Delta q/\Delta p)(p-p_0)$. Suy ra [hàm cầu].|b) Lợi nhuận bằng [lãi một chiếc] nhân [lượng] trừ [phí cố định]. Giải đạo hàm bằng 0 và kiểm tra cực đại. Thế lại ta được [giá, lượng, lãi].|c) Tại mức giá đó, co giãn bằng [E]. Giá tăng 1% khiến lượng cầu [mức thay đổi].`,
        profitForm + T`|@\Pi(p)=(p-c)q(p)-F`,
        T`Giảm mang dấu trừ, tăng mang dấu cộng. Ví dụ giảm 10 mà bán thêm 50 thì độ dốc là $50/(-10)=-5$, giá tăng 1 thì bán ít đi 5 chiếc.`,
        [
          'a) Gọi p là giá bán tính bằng nghìn đồng mỗi chiếc. Vì cầu tuyến tính, hệ số góc và phương trình cầu là',
          'b) Đổi chi phí cố định ra nghìn đồng. Lợi nhuận hằng tháng theo giá bán là',
          'Xét đạo hàm của lợi nhuận trên miền giá và lượng không âm.',
          'Tại giá tối ưu, lượng bán và lợi nhuận lần lượt là',
          'c) Hệ số co giãn của lượng cầu theo giá tại điểm trên là',
        ],
        [
          T`Nhân $-${b}$ với từng hạng trong ngoặc được $-${b}p+${b * p0}$. Cộng ${m.q0} vào hai vế cho hệ số tự do ${A}.`,
          T`Nhân chéo từng cặp được $${A}p-${b}p^2-${c * A}+${b * c}p$. Cộng hệ số của p được ${B}. Đổi ${F} triệu thành ${F * 1000} nghìn rồi trừ.`,
          T`Lấy đạo hàm của $-${b}p^2$ được $-${2 * b}p$. Chuyển vế thành $${2 * b}p=${B}$. Lấy đạo hàm lần hai còn −${2 * b} nên đạt lớn nhất.`,
          T`Mỗi chiếc lãi $${n(p)}-${c}=${n(p - c)}$ nghìn trước khoản cố định. Nhân với ${q} chiếc rồi trừ ${F * 1000} nghìn. Đổi nghìn sang triệu bằng chia 1000.`,
          T`Đạo hàm của $${A}-${b}p$ là $-${b}$. Lấy số này nhân giá ${number(p)} chia lượng ${q}. Kết luận bằng phần trăm, giữ đúng chiều giảm.`,
        ]
      );
    case 'ads':
      return use(
        T`Số bán có ba hệ số ${A}, ${b}, −${c}. Lãi gộp 0,1 triệu mỗi sản phẩm. Chi phí khác ${F}. Ngân sách từ 0 đến ${m.limit}.`,
        'a) Gọi x là chi quảng cáo. Lợi nhuận bằng [lãi mỗi sản phẩm] nhân [số bán] trừ x và [chi phí khác].|b) Giải đạo hàm bằng 0, kiểm tra [miền và dấu đạo hàm cấp hai]. Suy ra [ngân sách và lợi nhuận].|c) Lợi nhuận biên tại 0 bằng [đạo hàm tại 0]. Khi chi tăng một lượng nhỏ, lợi nhuận tăng xấp xỉ [đạo hàm nhân mức tăng].',
        T`@\Pi(x)=gq(x)-x-F|@(ax^2+bx+c)'=2ax+b|@\Delta\Pi\approx\Pi'(x)\Delta x`,
        maxTip,
        [
          'a) Gọi lợi nhuận hằng tháng là $\\Pi(x)$, đơn vị triệu đồng. Trừ chi phí quảng cáo và chi phí cố định khỏi lãi gộp, ta có',
          'b) Xét đạo hàm của lợi nhuận trên đoạn ngân sách cho phép.',
          'Thay ngân sách trên vào hàm lợi nhuận để tính lãi lớn nhất.',
        ],
        [
          T`Nhân 0,1 vào cả ba hạng. Hằng số là $${A / 10}-${F}=${n(k)}$. Hệ số x là $${b / 10}-1=${n(d)}$ vì chi thêm x triệu. Hệ số bậc hai là $-${n(h)}$.`,
          T`Đạo hàm của hằng số bằng 0. Hạ mũ 2 xuống nhân ${number(h)}, chuyển phần chứa x sang phải rồi lấy ${number(d)} chia ${number(2 * h)}. Nghiệm ${number(m.x)} nằm giữa 0 và ${m.limit}.`,
          T`Bình phương ${number(m.x)} trước, nhân ${number(h)} sau, rồi trừ cả phần này. Ý c thay 0 vào đạo hàm, hạng chứa x biến mất. Ví dụ tăng 0,01 triệu từ 0 thì lãi tăng gần ${number(0.01 * d, 5)} triệu.`,
        ]
      );
    case 'exponential':
      return use(
        T`Hệ số trước e là ${A}, $k=${n(k, 4)}$, giá khảo sát ${p0}. Lấy k dương vì dấu trừ đã có trong mũ.`,
        'a) Lấy đạo hàm lượng cầu theo p, áp dụng công thức co giãn tại [giá]. Giá tăng 1% thì lượng giảm khoảng [trị số]%.|b) Đặt R = pQ. Giải phương trình R′ = 0 và xét dấu hai phía. Do đó giá tối ưu là [giá].|c) Thế lại vào E, ta được [co giãn và nhận xét].',
        elasticity + T`|@(e^u)'=u'e^u,\quad (pQ)'=Q+pQ'|@Q=Ae^{-kp}\Rightarrow E=-kp`,
        T`Riêng cầu dạng $Ae^{-kp}$ thì giá tối ưu là nghịch đảo k. Ví dụ $k=0{,}02$ cho $1/0{,}02=50$. Kiểm lại tại đó E = −1.`,
        [
          'a) Lấy đạo hàm lượng cầu theo giá, ta được',
          'Do lượng cầu Q luôn dương, ta tính được co giãn của cầu theo giá như sau.',
          'b) Doanh thu tháng bằng đơn giá nhân số lượt. Áp dụng quy tắc đạo hàm tích, ta có',
          'Vì thừa số đứng trước ngoặc luôn dương, dấu của đạo hàm do biểu thức trong ngoặc quyết định.',
        ],
        [
          T`Đặt $u=-${n(k, 4)}p$. Hạ đạo hàm $u'=-${n(k, 4)}$ xuống nhân với ${A}, được $-${n(A * k)}$. Giữ nguyên phần mũ.`,
          T`Khử phần mũ ở tử và mẫu. Chia $-${n(A * k)}$ cho ${A}, rồi nhân với ${p0}. Hệ số âm nên giá và lượng thay đổi ngược chiều.`,
          T`Đạo hàm thừa số đầu là 1. Viết $1\cdot Q+p\cdot Q'$. Chia cả hai hạng cho Q để thấy phần trong ngoặc là $1-${n(k, 4)}p$.`,
          T`Chuyển vế thành $${n(k, 4)}p=1$. Tại 0 ngoặc bằng 1, tại $2\cdot ${z}$ ngoặc bằng −1. Hàm tăng rồi giảm. Ý c thay ${z} vào E được −1, tức giá tăng 1% thì lượng giảm khoảng 1%.`,
        ]
      );
    case 'trend':
      return use(
        T`Giá xuất phát ${A}, tốc độ giảm k = ${number(k, 4)}. Lượng đầu ${B}, mỗi tháng tăng ${h}.`,
        'a) Doanh thu tại t bằng [giá] nhân [lượng]. Dùng quy tắc đạo hàm tích, ta được [đạo hàm].|b) Do hàm mũ luôn dương, đạo hàm đổi từ dương sang âm tại [thời điểm]. Doanh thu lớn nhất bằng [R tại đó].|c) Sau mốc đó, tốc độ tăng tương đối của lượng nhỏ hơn mức giảm tương đối của giá.',
        T`@R=pq,\quad R'=p'q+pq'|@(Ae^{-kt})'=-kAe^{-kt},\quad (B+ht)'=h|@\frac{R'}R=\frac{p'}p+\frac{q'}q`,
        'Mũ dương nên chỉ xét ngoặc. Ví dụ đạo hàm là e mũ âm nhân (6−2t) thì giải 6−2t=0 ra 3. Thử t=2 và t=4 để thấy dấu chuyển từ cộng sang trừ.',
        [
          'a) Gọi R(t) là doanh thu tháng, đơn vị nghìn đồng. Do bán hết hàng nên',
          'Áp dụng quy tắc đạo hàm tích và đặt thừa số chung, ta được',
          'b) Thừa số mũ luôn dương nên ta giải phương trình trong ngoặc bằng 0.',
          'Thay thời điểm vừa tìm vào hàm doanh thu, ta có',
        ],
        [
          T`Lấy ${A} nhân cả ngoặc $${B}+${h}t$, rồi nhân hàm mũ. Biến cần tìm là thời gian t.`,
          T`Đạo hàm của lượng là ${h}. Đạo hàm của giá bằng giá nhân $-${n(k, 4)}$. Khai triển ngoặc còn $${h}-${n(k * B)}-${n(k * h, 4)}t$.`,
          T`Lấy ${number(h - k * B)} chia ${number(k * h, 4)} được ${number(t)}. Hệ số t âm nên trước nghiệm ngoặc dương, sau nghiệm ngoặc âm.`,
          T`Lượng tại đây bằng ${q}. Tính mũ $-${n(k, 4)}\cdot ${n(t)}=-${n(k * t, 4)}$, bấm hàm mũ rồi nhân ${q * A}. Ý c chia R′ cho R, được tốc độ tăng của lượng trừ ${number(k, 4)}. Sau nghiệm hiệu này âm.`,
        ]
      );
    case 'stocks':
      return use(
        T`$A=${A}, B=${B}, F=${F}$, mức xét co giãn ${q} tấn, lượng tăng ${r}%.`,
        'a) Trên q > 0, ta có [C′]. Giải C′ = 0, lấy nghiệm dương. Vì C″ dương trên miền nên chi phí nhỏ nhất tại [q]. Thay vào C được [chi phí].|b) Tại [lượng đề cho], tính C và C′. Áp dụng co giãn, suy ra chi phí [tăng hoặc giảm bao nhiêu %].',
        T`@C=A/q+Bq+F,\quad C'=-A/q^2+B|@C''=2A/q^3,\quad q_*=\sqrt{A/B}|${elasticity}`,
        'Mẹo kiểm tra tồn kho tối ưu. Hai khoản biến đổi bằng nhau. Ví dụ 900/q + 9q thì q = 10 vì 900/10 = 9 × 10 = 90. Khoản cố định chỉ cộng khi tính tổng chi phí.',
        [
          'a) Xét hàm chi phí trên miền q dương. Đạo hàm theo q là',
          'Điều kiện dừng và dấu của đạo hàm cấp hai cho ta',
          'Chi phí nhỏ nhất tương ứng là',
          T`b) Tại $q=${q}$ tấn, hệ số co giãn của chi phí theo lượng là`,
          'Theo công thức xấp xỉ bằng hệ số co giãn, mức thay đổi tương đối của chi phí là',
        ],
        [
          T`Đưa q dưới mẫu lên thành mũ −1. Hạ −1 xuống nhân ${A} rồi giảm mũ thành −2. Phần tuyến tính còn ${B}, số ${F} mất đi.`,
          T`Nhân phương trình với $q^2>0$. Chia ${A} cho ${B} được ${z * z}. Căn dương là ${z}. Đạo hàm $-${A}q^{-2}$ bằng $${2 * A}q^{-3}$.`,
          T`Hai khoản đều bằng ${B * z}. Cộng chúng lại rồi cộng ${F} triệu chi phí cố định.`,
          T`Dùng ${q} do đề chỉ định. Bình phương được ${q * q}, lấy ${B} trừ ${A} chia ${q * q}. Nhân ${q} rồi chia C tại chính mức này.`,
          T`Nhân ${number(E, 6)} với ${r}, giữ ký hiệu %. Kết quả ${E < 0 ? 'âm nên chi phí giảm' : 'dương nên chi phí tăng'}.`,
        ]
      );
    case 'margins':
      return use(
        T`Sản lượng ban đầu ${q} nghìn, tăng ${number(d)} nghìn ở ý a. Ý b xét riêng mức tăng ${r}%.`,
        'a) Quy sản lượng về [đơn vị của q]. Tại [q cũ], chi phí biên là [C′]. Theo vi phân, chi phí tăng gần [C′ nhân lượng tăng].|b) Co giãn tại mức cũ là [E]. Khi sản lượng tăng [r%], chi phí tăng gần [E nhân r%].',
        T`@(aq^3-bq^2+cq+F)'=3aq^2-2bq+c|@\Delta C\approx C'(q_0)(q_1-q_0)|${elasticity}`,
        'Hỏi tiền thì nhân lượng tăng. Hỏi phần trăm thì nhân co giãn. Ví dụ chi phí biên 20 triệu mỗi nghìn, tăng 100 sản phẩm là 0,1 nghìn, chi thêm gần 20 × 0,1 = 2 triệu.',
        [
          'a) Vì q tính bằng nghìn sản phẩm, sản lượng ban đầu và lượng tăng tương ứng là',
          'Lấy đạo hàm tổng chi phí rồi thay mức sản lượng ban đầu, ta có',
          'Theo công thức vi phân, mức tăng chi phí tính bằng triệu đồng là',
          'b) Tính tổng chi phí và co giãn tại sản lượng ban đầu, ta được',
        ],
        [
          T`Lấy ${Math.round((q + d) * 1000)} trừ ${q * 1000} được ${Math.round(d * 1000)} sản phẩm. Chia 1000 để cùng đơn vị với q.`,
          T`Hạ mũ xuống được $3\cdot${n(m.a)}=${n(3 * m.a)}$ và $2\cdot${n(b)}=${n(2 * b)}$. Thay $q^2=${q * q}$, giữ dấu trừ ở hạng thứ hai.`,
          T`Mỗi nghìn sản phẩm tăng thêm làm chi phí thay đổi gần ${number(m.m)} triệu. Mức tăng bằng ${number(d)} nghìn nên nhân hai số này.`,
          T`Tính $q^3=${q ** 3}$, $q^2=${q ** 2}$ rồi thế vào hàm gốc. Nhân chi phí biên với ${q}, chia ${number(m.C)} ra co giãn. Lấy kết quả chưa làm tròn nhân ${r} rồi ghi %.`,
        ]
      );
  }
}
function teachEconomy(e, m) {
  const { q, b, c, s, p, A, d, exp, x, y, F, demandSquared: D } = m;
  if (m.type === 'equilibrium') {
    const h = b / c,
      delta = h * h + (4 * (A - s)) / c;
    function areaNote(quad, diff) {
      return T`Hằng số sau khi gộp là $${diff}$. Nguyên hàm của nó là $${diff}q$. ${quad ? T`Vì $q^2$ tăng mũ thành 3, hệ số mới là $${fraction(1, 1 / c)}:3=${fraction(1, 3 / c)}$. Lấy $${q}^3=${q ** 3}$ chia ${3 / c}.` : T`Vì q tăng mũ thành 2, lấy hệ số ${b} chia 2. Tính $${q}^2=${q ** 2}$, nhân ${b} rồi chia 2.`}|Hạng đầu tại cận trên bằng $${diff}\cdot ${q}=${diff * q}$. Trừ phần vừa tính. Cận 0 cho 0 vì mọi hạng đều chứa q.`;
    }
    return teach(
      e,
      refs.c,
      T`Hàm cầu có số đầu ${A}, hàm cung có số đầu ${s}. Hàm ${D ? 'cầu' : 'cung'} chứa bình phương. Sau khi cho hai hàm bằng nhau, dùng $q_*=${q}$ làm cận trên và $p_*=${p}$ làm giá.`,
      T`a) Tại cân bằng, [hàm cầu] = [hàm cung]. Giải được [các nghiệm]. Do q không âm, ta chọn [lượng]. Thay lại được [giá].|b) Thặng dư tiêu dùng là tích phân của [cầu trừ giá]. Thặng dư sản xuất là tích phân của [giá trừ cung]. Cả hai có cận từ 0 đến [lượng]. So sánh ta được [bên lớn hơn và mức chênh].`,
      T`@p_D(q_*)=p_S(q_*)=p_*|@CS=\int_0^{q_*}(p_D(q)-p_*)dq|@PS=\int_0^{q_*}(p_*-p_S(q))dq|@\int(K-aq^r)dq=Kq-\frac{aq^{r+1}}{r+1}+C`,
      'Cầu ở trên, giá ở giữa, cung ở dưới. Luôn lấy trên trừ dưới. Ví dụ ở q = 0, cầu 92, giá 56, cung 20 thì chiều cao phần mua là 92−56, phần bán là 56−20. Cận trên là lượng, không lấy giá làm cận.',
      [
        'a) Gọi lượng và giá cân bằng là $q_*,p_*$. Tại cân bằng, cung bằng cầu nên',
        'Do sản lượng không âm nên ta chỉ giữ nghiệm thỏa mãn điều kiện. Giá được xác định từ hàm cầu.',
        'b) Tính bằng triệu đồng, thặng dư tiêu dùng tại cân bằng là',
        'Tương tự, thặng dư sản xuất tại cân bằng là',
        'So sánh hai kết quả trên, ta có',
      ],
      [
        T`Đưa hai hạng chứa q sang cùng phía, còn $${A}-${s}=${A - s}$. Chia cho hệ số của bình phương. Nếu chưa nhìn ra cách tách nhân tử, dùng biệt thức.|@\Delta=${h}^2-4\cdot1\cdot(-${(A - s) / c})=${delta}|@q=\frac{-${h}\pm ${Math.sqrt(delta)}}{2}\Rightarrow q=${q},\quad q=-${q + h}`,
        T`Nghiệm âm không thể là số hàng bán. Kiểm tra giá bằng hàm cung được $${s}+${D ? b * q : c * q * q}=${p}$. Cả hai vế phải cùng bằng ${p}.`,
        areaNote(D, A - p),
        areaNote(!D, p - s),
        T`Quy đồng về mẫu 6 nếu hai phân số khác mẫu. Hai tử sau quy đồng lần lượt là ${Math.round(m.cs * 6)} và ${Math.round(m.ps * 6)}. Lấy tử lớn trừ tử nhỏ rồi chia 6. Nghìn đồng nhân nghìn sản phẩm cho triệu đồng.`,
      ]
    );
  }
  if (m.type === 'consumer')
    return teach(
      e,
      refs.c,
      T`Giá đã biết $p_0=${p}$. Hàm cầu bắt đầu ở ${A}. Tìm lượng bằng cách giải $p_D(q)=${p}$ rồi dùng lượng đó làm cận trên.`,
      'a) Với giá [giá đã cho], từ phương trình cầu ta tìm được [lượng không âm].|b) Tổng mức sẵn lòng trả W là tích phân của [cầu] từ 0 đến [lượng]. Chi thực tế bằng [giá] nhân [lượng]. Vậy thặng dư bằng W trừ [chi thực tế].',
      T`@p_D(q_0)=p_0,\qquad W=\int_0^{q_0}p_D(q)dq|@CS=W-p_0q_0|${exp ? expRule : powerRule}`,
      'Tổng sẵn lòng trả là cả phần dưới đường cầu. Thặng dư là phần còn lại sau khi thanh toán. Ví dụ W = 500 triệu, mua 6 nghìn sản phẩm giá 72 nghìn thì CS = 500 − 6 × 72 = 68 triệu.',
      [
        'a) Tại giá bán đã cho, lượng tiêu thụ là nghiệm không âm của phương trình cầu.',
        'b) Gọi W là tổng mức sẵn lòng chi trả, tính bằng triệu đồng. Theo hàm cầu, ta có',
        'Chi thực tế bằng giá nhân lượng mua. Trừ chi thực tế khỏi W, ta được thặng dư tiêu dùng.',
      ],
      [
        exp
          ? T`Chia hai vế cho ${A}. Viết $1/e=e^{-1}$ rồi so sánh số mũ. Nhân cả hai vế với $-${q}$ để cô lập q.`
          : T`Lấy $${A}-${p}=${A - p}$, nhân ${d} được ${q * q}. Hai căn là ±${q}, chỉ giữ căn dương.`,
        exp
          ? T`Đạo hàm của số mũ là $-1/${q}$. Chia ${A} cho số đó được $-${A * q}$. Cận trên có mũ −1, cận dưới có mũ 0. Trừ số âm tại cận dưới thành cộng.`
          : T`Hạng ${A} thành $${A}q$. Với hạng bình phương, tăng mũ thành 3 và nhân mẫu ${d} với 3. Tại cận trên, hạng đầu bằng ${A * q}, phần trừ là ${q ** 3} chia ${3 * d}. Cận dưới cho 0.`,
        T`Lấy $${p}$ nhân ${q} ra khoảng ${number(m.paid, 5)} triệu. Lấy W chưa làm tròn trừ khoản đó. ${exp ? 'Trong ngoặc xuất hiện hai lần trừ 1/e, gộp lại thành trừ 2/e.' : 'Nếu W là phân số, quy đồng khoản thực trả theo mẫu của W trước khi trừ.'}`,
      ]
    );
  return teach(
    e,
    refs.c,
    T`$MC=${m.a}+${b}/(q+${c}),\ C(0)=${F}$. Sản lượng cũ ${x}, mới ${y}.`,
    T`a) Do $C'=MC$, lấy nguyên hàm và thêm K. Theo điều kiện $C(0)=$ [chi phí cố định], suy ra K = [giá trị]. Vậy $C(q)=$ [hàm đã thế K].|b) Khi sản lượng từ [cũ] lên [mới], chi phí tăng bằng C(mới) trừ C(cũ), tức [giá trị chính xác] xấp xỉ [số tiền].`,
    T`@C(q)=\int MC(q)dq,\quad C(0)=F|@\int\frac{dq}{q+c}=\ln\lvert q+c\rvert+K|@\ln A-\ln B=\ln(A/B)\quad (A,B>0)`,
    'Hỏi tổng thì nhớ cộng gốc, hỏi tăng thì gốc tự mất. Ví dụ C(q)=40+3q, từ 2 lên 6 thì tăng (40+18)−(40+6)=12.',
    [
      'a) Vì chi phí biên là đạo hàm của tổng chi phí, với q không âm ta có',
      'Dùng điều kiện chi phí cố định tại sản lượng 0, ta xác định được hằng số tích phân.',
      'b) Mức tăng chi phí tính bằng triệu đồng là',
    ],
    [
      T`Tách hằng số ${m.a} ra tích phân riêng. Với phân thức, đặt $u=q+${c}$ thì $du=dq$. Còn $${b}\int du/u=${b}\ln u$ vì u dương. Thế u lại và thêm K một lần.`,
      T`Thế 0 vào q, phần tuyến tính bằng 0. Trừ $${b}\ln ${c}$ ở hai vế. Thay K vào C rồi gộp hai log bằng cách lấy đối số đầu chia đối số sau.`,
      T`Khi trừ hai chi phí, ${F} triệt tiêu. Hiệu sản lượng ${y}−${x}=${y - x}. Hai đối số log có chung mẫu nên thương bằng $${y + c}/${x + c}$. Ghi kết quả chứa ln trước rồi dùng phím ln để tính gần đúng.`,
    ]
  );
}
const diagonalRule = T`Ma trận đối xứng cấp hai|@A=\begin{pmatrix}a&b\\b&d\end{pmatrix}|@\det(A-\lambda I)=\lambda^2-(a+d)\lambda+ad-b^2|@(A-\lambda_i I)v_i=0,\quad v_i\ne0|@u_i=\frac{v_i}{\sqrt{x_i^2+y_i^2}},\quad P=(u_1\ u_2)|@P^TAP=D=\operatorname{diag}(\lambda_1,\lambda_2)`;
const rowRule = T`@AX=B,\quad R_i\leftarrow R_i+kR_j\quad(i\ne j)|Mỗi phép khử phải áp dụng cho cả vế phải. Với một hàng đã khử|@ax+by=c\Rightarrow x=\frac{c-by}a\quad(a\ne0)`;
function matrixLesson(e, o) {
  const { a, b, d, x, y, z, lo, hi, trace, det, gap, norm, p, q, s, k, m, root, match, r } = o;
  if (o.type === 'eigen') {
    const leads = [
      'a) Ta có A đối xứng. Phương trình đặc trưng của A là',
      'Giải phương trình bậc hai trên, ta thu được hai trị riêng phân biệt.',
      ...[lo, hi].map(
        (l, i) => T`Với $\lambda_${i + 1}=${l}$, giải $(A-\lambda_${i + 1}I)v=0$. Từ hàng thứ nhất, ta có`
      ),
      'Hai vectơ riêng trên trực giao. Chuẩn hóa từng vectơ và ghép làm các cột của P, ta được',
      'b) Dùng phép đổi biến trực giao tương ứng với P, ta đưa Q về dạng chính tắc.',
    ];
    const notes = [
      T`Nhân hai ngoặc theo từng cặp, lấy đường chéo chính trừ đường chéo phụ.|@(${a}-\lambda)(${d}-\lambda)=${a * d}-${a}\lambda-${d}\lambda+\lambda^2|Hệ số bậc nhất là $-(${a}+${d})=-${trace}$. Hằng số là $${a * d}-(${b})^2=${det}$.`,
      T`Dùng $\Delta=B^2-4AC$ với $A=1,B=-${trace},C=${det}$. Căn của ${gap * gap} là ${gap}. Lấy $-B=${trace}$ trừ hoặc cộng ${gap}, rồi chia $2A=2$. Kiểm tra $${lo}+${hi}=${trace}$ và $${lo}\cdot ${hi}=${det}$.`,
      ...[lo, hi].map((l, i) => {
        const u = i ? -y : x,
          v = i ? x : y;
        return T`Phương trình đầu là $(${a - l})x+(${b})y=0$. Chuyển phần có x sang phải rồi chia cho ${b}.|@y=\frac{${l - a}}{${b}}x=${fraction((l - a) * Math.sign(b), Math.abs(b))}x|${i ? 'Chọn x bằng số đối của tọa độ y ở vectơ trước để hai vectơ vuông góc.' : 'Chọn x bằng mẫu số dương sau rút gọn để y nguyên.'} Thử lại hàng hai.|@(${b})(${u})+(${d - l})(${v})=${b * u}+(${(d - l) * v})=0`;
      }),
      T`Bình phương từng tọa độ rồi cộng $${x * x}+${y * y}=${norm}$. Lấy căn, chia cả hai tọa độ cho căn ấy. Cột thứ nhất đi cùng ${lo}, cột thứ hai đi cùng ${hi}. Vì $AP=PD$, nhân trái với $P^T$ cho $P^TAP=P^TPD=D$.`,
      T`Đặt $X=PU$. Khi đó $X^TAX=U^TP^TAPU=U^TDU$. Nhân đường chéo lần lượt với bình phương hai biến. ${lo > 0 ? 'Hai hệ số dương nên mọi vectơ khác 0 đều cho Q dương.' : lo === 0 ? 'Q không âm nhưng bằng 0 khi u=1, v=0.' : 'Thử (1,0) và (0,1) trong hệ mới cho hai giá trị trái dấu.'}`,
    ];
    if (o.minimum) {
      leads.push('Xét thêm điều kiện trên đường tròn đơn vị để tìm giá trị nhỏ nhất.');
      notes.push(
        T`Từ $u^2+v^2=1$ suy ra $u^2=1-v^2$. Hệ số còn lại trước $v^2$ là $${hi}-(${lo})=${gap}>0$. Muốn nhỏ nhất thì cho $v=0$. Khi đó $u^2=1$. Trong hệ cũ, điểm đạt là cộng hoặc trừ cột thứ nhất của P.`
      );
    }
    return teach(
      e,
      refs.a,
      T`Hai ô chéo là $a=${a},d=${d}$. Hai ô còn lại là $b=${b}$. Tổng chéo ${trace}, định thức ${det}.`,
      T`a) Vì A đối xứng, ta tìm các trị riêng từ [phương trình đặc trưng]. Với từng trị riêng, giải [hệ thuần nhất] và chọn [vectơ khác 0]. Chuẩn hóa và ghép theo cột được [P]. Khi đó $P^TAP=$ [D].|b) Đặt $(x,y)^T=P(u,v)^T$. Khi đó $Q=\lambda_1u^2+\lambda_2v^2$. Do [dấu hai trị riêng] nên [kết luận].${o.minimum ? ' Dùng điều kiện đường tròn, chỉ ra cận dưới và điểm đạt.' : ''}`,
      diagonalRule + T`|@Q=\lambda_1u^2+\lambda_2v^2`,
      T`Đổi chỗ rồi đổi một dấu. Vectơ $(2,-1)$ vuông góc với $(1,2)$ vì $2\cdot1-1\cdot2=0$. Với A đối xứng cấp hai có hai trị riêng phân biệt, thử vectơ thứ hai theo mẹo này rồi thế lại để kiểm tra. Đổi cột P thì phải đổi cả thứ tự trị riêng trong D.`,
      leads,
      notes
    );
  }
  if (o.type === 'power')
    return teach(
      e,
      refs.a,
      T`Hai ô chéo cùng bằng ${a}, hai ô ngoài bằng ${b}. Số mũ ${k}. ${o.exponent ? 'Cần thêm định thức.' : T`Vectơ đầu $v_0=(${x},${y})^T$.`}`,
      T`a) Từ [phương trình đặc trưng] suy ra [hai trị riêng]. Chọn và chuẩn hóa [hai vectơ riêng]. Ta có $A=PDP^T$.|b) Vì $P^TP=I$ nên $A^k=PD^kP^T$. ${o.exponent ? 'Định thức lũy thừa bằng [định thức A] mũ [k].' : 'Từ truy hồi, nhân lũy thừa vừa tính với [vectơ ban đầu] để được công thức của dãy.'}`,
      diagonalRule + T`|@A^k=PD^kP^T,\qquad\det(A^k)=(\det A)^k|@v_{n+1}=Av_n\Rightarrow v_n=A^nv_0`,
      'Hai ô chéo giống nhau, hai ô ngoài giống nhau thì thử tổng và hiệu. Ví dụ chéo 3, ngoài 1 cho trị riêng 4 đi với (1,1), trị riêng 2 đi với (1,−1).',
      [
        'a) Phương trình đặc trưng của A có dạng hiệu hai bình phương.',
        'Giải các hệ thuần nhất ứng với từng trị riêng rồi chuẩn hóa, ta có',
        'b) Vì $P^TP=I$ nên từ $A=PDP^T$ ta suy ra công thức lũy thừa.',
        o.exponent ? 'Theo tính nhân của định thức, suy ra' : 'Lặp hệ thức truy hồi từ chỉ số 0, ta được',
      ],
      [
        T`Từ $(${a}-\lambda)^2=${b * b}$ phải lấy cả hai dấu. Nhánh âm cho $${a}+${b}=${p}$, nhánh dương cho $${a}-${b}=${q}$.`,
        T`Thay ${p} vào ô đầu được $${a}-${p}=-${b}$. Chia hàng đầu cho ${b} ra $-x+y=0$. Thay ${q} thì được $x+y=0$. Chọn x=1 cả hai lần, suy ra y lần lượt là 1 và −1.`,
        T`Hai hệ số $1/\sqrt2$ nhân thành 1/2. Đặt $U=${p}^{${k}},V=${q}^{${k}}$. Nhân ma trận đầu với đường chéo bằng cách nhân cột 1 với U, cột 2 với V.|@\begin{pmatrix}U&V\\U&-V\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\begin{pmatrix}U+V&U-V\\U-V&U+V\end{pmatrix}`,
        o.exponent
          ? T`Định thức cấp hai bằng $${a * a}-${b * b}=${a * a - b * b}$. Nâng toàn bộ số này lên mũ ${k}.`
          : T`Viết $v_1=Av_0$, $v_2=A(Av_0)=A^2v_0$. Ở dòng một, khai triển $[${x}(U+V)+${y}(U-V)]/2$. Hệ số U là tổng chia 2, hệ số V là hiệu chia 2. Dòng hai đổi dấu trước V.`,
      ]
    );
  if (o.type === 'parameter') {
    const classify = T`Hệ số xy là 2m nên chia đôi được m cho mỗi ô ngoài. Từ $${r}-m^2>0$ chuyển vế thành $m^2<${r}$, do đó $-${root}<m<${root}$. Dấu bằng xảy ra ở cả hai biên. Bên ngoài, tích hai trị riêng âm nên chúng trái dấu.`;
    return teach(
      e,
      refs.a,
      T`Hệ số $x^2$ là ${a}, hệ số $y^2$ là ${d}, mỗi ô ngoài là m. Giữ m khi xét dấu. Chỉ thay $m=${m}$ ở ý cuối.`,
      (match ? 'a) Giải phương trình đặc trưng theo m, chuẩn hóa [hai vectơ riêng] và lập P, D.|b) ' : 'a) ') +
        'Vì phần tử đầu dương, xét định thức [tích hai ô chéo trừ m²]. Lần lượt xét dương, bằng 0 và âm để kết luận [ba miền].|' +
        (match
          ? 'c) Thế [m] vào hai trị riêng, dùng điều kiện đường tròn và nêu dấu bằng.'
          : 'b) Với [m], định thức khác 0 nên có nghịch đảo. Nhân nghịch đảo với [vế phải] được [nghiệm].'),
      T`@Q=ax^2+2mxy+dy^2,\quad\Delta=ad-m^2|Với a, d dương, Δ dương cho xác định dương, bằng 0 cho nửa xác định dương suy biến, âm cho không xác định.|${match ? diagonalRule : T`@A_m^{-1}=\frac1{ad-m^2}\begin{pmatrix}d&-m\\-m&a\end{pmatrix}\quad(\Delta\ne0)`}`,
      'Bình phương giữ nguyên, tích chéo chia đôi. Ví dụ 4x² + 6xy + 5y² có hai ô đường chéo 4 và 5, hai ô ngoài đều là 3. Định thức bằng 4 × 5 − 3² = 11.',
      match
        ? [
            'a) Phương trình đặc trưng của ma trận đã cho là',
            'Ta kiểm tra hai vectơ riêng sau bằng phép nhân trực tiếp.',
            'b) Vì phần tử đầu của đường chéo dương, ta xét dấu định thức để phân loại Q.',
            T`c) Thay $m=${m}$ vào hai trị riêng vừa tìm, ta có`,
          ]
        : [
            'a) Xét phần tử đầu và định thức của ma trận đối xứng ứng với Q.',
            T`b) Với $m=${m}$, ta có định thức và ma trận nghịch đảo như sau.`,
            'Nhân bên trái hai vế với ma trận nghịch đảo, nghiệm duy nhất là',
          ],
      match
        ? [
            T`Tách $(${a}-\lambda-m)(${a}-\lambda+m)=0$. Lần lượt cho từng ngoặc bằng 0 rồi chuyển vế.`,
            T`Nhân với (1,1) thì mỗi hàng có tổng ${a}+m. Nhân với (1,−1) cho hàng đầu ${a}−m, hàng sau m−${a}. Hai vectơ có tích vô hướng 1−1=0. Chia mỗi tọa độ cho căn 2.`,
            classify,
            T`Dùng $v^2=1-u^2$. Khai triển được hệ số của $u^2$ bằng $${a + m}-${a - m}=${2 * m}$. Hệ số dương nên chọn u=0. Khi đó v bằng 1 hoặc −1.`,
          ]
        : [
            classify,
            T`Thay m rồi bình phương được ${m * m}. Lấy ${r} trừ ${m * m} ra ${det}. Vì khác 0 nên được phép chia. Ô đầu thành ${d}, ô cuối thành ${a}, hai ô còn lại đều thành −${m}.`,
            T`Tử của x là $${d * o.u}-${m * o.v}=${x * det}$. Tử của y là $${a * o.v}-${m * o.u}=${y * det}$. Chia cả hai cho ${det}, được x = ${x}, y = ${y}.`,
          ]
    );
  }
  return teach(
    e,
    refs.s,
    T`Ô hàng 1 cột 2 bằng ${a}, ô hàng 2 cột 3 bằng ${b}. Ở ý b, $m=${m}$, vế phải $(${p},${q},${s})^T$.`,
    'a) Thực hiện [phép khử] đưa ma trận về dạng tam giác. Định thức bằng [tích đường chéo]. Suy ra khả nghịch nếu [điều kiện]. Khi định thức bằng 0, còn [số hàng độc lập] nên hạng bằng [số].|b) Với [m cụ thể], áp dụng cùng phép khử cho cả vế phải rồi thế ngược tìm z, y, x. Kết luận [bộ nghiệm].',
    rowRule + T`|@\det A_{\text{tam giác}}=a_{11}a_{22}a_{33}|A khả nghịch khi và chỉ khi định thức khác 0.`,
    'Khử trái thì khử phải. Ví dụ dòng 3 trừ dòng 1 thì số cuối 12 và 5 cũng phải trừ thành 7. Đếm số hàng khác 0 sau khi đã đưa về dạng bậc thang để biết hạng.',
    [
      'a) Để xét khả nghịch, ta đưa ma trận về dạng tam giác bằng các phép cộng hàng.',
      'Các phép biến đổi trên bảo toàn định thức. Do đó',
      T`b) Thay $m=${m}$ và thực hiện các phép biến đổi tương ứng trên hệ đã cho, ta được`,
      'Từ phương trình cuối, thế ngược lần lượt vào hai phương trình trên, ta có',
    ],
    [
      T`Dòng 3 trừ dòng 1 cho $1-1=0$, $${a + 1}-${a}=1$, $m-0=m$. Lấy hàng mới trừ hàng 2 cho $(0-0,1-1,m-${b})$.`,
      T`Hai ô đầu đường chéo đều là 1. Muốn định thức bằng 0 thì $m-${b}=0$. Khi đó hàng cuối biến mất, hai hàng còn lại có điểm tựa ở cột 1 và 2.`,
      T`Vế phải mới lần thứ nhất là $${s}-${p}=${s - p}$. Trừ tiếp ${q} ra ${s - p - q}. Hệ số z còn $${m}-${b}=${m - b}$.`,
      T`Chia ${s - p - q} cho ${m - b} tìm z. Tính $y=${q}-${b * z}$ rồi $x=${p}-${a * y}$. Thử lại dòng ba $${x}+${(a + 1) * y}+${m * z}=${s}$.`,
    ]
  );
}
function systemLesson(e, m) {
  const { a, b, c, p, q, r, x, y, z, h, k, L, M, N, t, G, A, B, C, s, Y } = m;
  const use = (...args) => teach(e, refs.s, ...args);
  const market = T`@Q_{Si}=Q_{Di},\qquad Mp=B|${rowRule}|Sau khi giải, thế từng giá vào cung hoặc cầu để lấy lượng.`;
  const check =
    'Cùng số ghép đôi. Ghép cung 1 với cầu 1, cung 2 với cầu 2. Ví dụ 2p₁−2 = 16−p₁+p₂ thì gom 2p₁+p₁−p₂ = 16+2. Cột thiếu biến ghi 0.';
  if (m.type === 'prices')
    return use(
      T`Ba ẩn theo thứ tự $p_1,p_2,p_3$. Sau chuyển vế, cột phải lần lượt là $${L},${M},${N}$. Giữ đơn vị giá và lượng riêng.`,
      T`a) Điều kiện cân bằng của mỗi mặt hàng là $Q_{Si}=Q_{Di}$. Thay [ba cặp cung cầu], thu gọn được [hệ]. Theo thứ tự [các ẩn], dạng ma trận là [M]p = [cột phải].|b) Thực hiện các phép khử [ghi rõ từng phép] rồi thế ngược được [ba giá]. Thay vào cung được [ba lượng và đơn vị].`,
      market,
      check,
      [
        'a) Tại trạng thái cân bằng, lượng cung bằng lượng cầu đối với từng mặt hàng. Từ các hàm đã cho, ta có',
        'Sắp xếp hệ theo thứ tự ba giá $p_1,p_2,p_3$, ta được phương trình ma trận',
        'b) Ký hiệu ba phương trình lần lượt là các hàng $R_1,R_2,R_3$. Áp dụng phương pháp khử Gauss,',
        'Từ phương trình thứ nhất và thứ ba, hai giá còn lại là',
        'Thay bộ giá trên vào từng hàm cung, ta được các lượng cân bằng.',
      ],
      [
        T`Dòng 1 cộng ${a} hai vế, thêm $p_1$ rồi trừ $p_2$. Dòng 2 hệ số của $p_2$ là $2+${h - 2}=${h}$, vế phải $${M - b}+${b}=${M}$. Dòng 3 có $2+1=3$ trước $p_3$, vế phải $${N - c}+${c}=${N}$.`,
        T`Dòng đầu đọc được 3, −1, 0. Dòng giữa đọc −1, ${h}, −1. Dòng cuối đọc 0, −1, 3. Hệ số 1 bị ẩn trước chữ, dấu trừ một mình nghĩa là −1.`,
        T`Nhân dòng 2 với 3, các hệ số thành $(-3,${3 * h},-3)$ và vế phải ${3 * M}. Cộng dòng 1 được $(0,${3 * h - 1},-3)$, vế phải ${3 * M + L}. Cộng dòng 3 được $(0,${t},0)$. Chia ${3 * M + L + N} cho ${t}.`,
        T`Chuyển $-p_2$ sang phải thành $+${q}$. Hai tử là $${L}+${q}=${3 * p}$ và $${N}+${q}=${3 * r}$. Cùng chia 3.`,
        T`Nhân đôi từng giá được ${2 * p}, ${2 * q}, ${2 * r}. Trừ tương ứng ${a}, ${b}, ${c}. Thử lại cầu 1 bằng $${L - a}-${p}+${q}=${m.s1}$, cầu 3 bằng $${N - c}+${q}-${r}=${m.s3}$.`,
      ]
    );
  if (m.type === 'twoPrices')
    return use(
      T`Hai ẩn là giá hai hàng. Cầu 1 đổi số đầu từ ${L - a} lên ${L - a + 8 * h}, tăng ${8 * h}. Phương trình 2 giữ nguyên.`,
      'a) Cho cung bằng cầu từng mặt hàng, thu được [hai phương trình]. Khử [ẩn], thế ngược để tìm [giá] rồi thay vào cung tìm [lượng].|b) Sau khi cầu thay đổi, [phương trình thay đổi]. Giải lại được [giá và lượng mới]. Lấy mới trừ cũ được [mức thay đổi].',
      market,
      check,
      [
        'a) Điều kiện cân bằng trên cả hai thị trường là',
        'Thu gọn hệ, lấy ba lần phương trình đầu cộng phương trình sau rồi thế ngược, ta được',
        'b) Sau khi cầu mặt hàng thứ nhất tăng, ta lập lại hệ cân bằng.',
        'So với ban đầu, mức thay đổi giá và lượng của hai mặt hàng là',
      ],
      [
        T`Dòng đầu gom $2p_1+p_1-p_2=${L - a}+${a}$. Dòng hai gom $-p_1+p_2+2p_2=${M - b}+${b}$.`,
        T`Ba lần dòng đầu cho $9p_1-3p_2=${3 * L}$. Cộng dòng hai thì $9-1=8$, $-3+3=0$. Chia ${8 * x} cho 8. Từ dòng đầu suy ra $p_2=3p_1-${L}$.`,
        T`Số mới tăng ${8 * h}, vì vậy vế phải thứ nhất cũng tăng ${8 * h}. Nhân số mới ${L + 8 * h} với 3, cộng ${M}, chia 8 ra ${m.newX}. Lấy 3 lần giá này trừ ${L + 8 * h} được ${m.newY}. Thay lại vào cung như trên.`,
        T`So từng mặt hàng đúng thứ tự. Hàng 1 tăng giá ${3 * h}, cung có hệ số 2 nên lượng tăng ${6 * h}. Hàng 2 tăng giá ${h}, hệ số 1 nên lượng tăng ${h}.`,
      ]
    );
  if (m.type === 'national')
    return use(
      T`Tiêu dùng tự định ${m.C0}, đầu tư ${m.I0}, chi chính phủ ${G}. Hệ số tiêu dùng ${number(k)}. Thuế suất đổi từ ${pct(t)} sang ${pct(m.t2)}.`,
      T`a) Theo thứ tự $Y,C,Y_d$, mô hình có dạng [hệ và ma trận]. Từ $Y_d=(1-t)Y$ ta thế vào C rồi thế vào Y, suy ra [ba giá trị].|b) Với thuế suất mới [t], tính lại Y. So với ban đầu, thu nhập [tăng hoặc giảm] [số tiền].`,
      T`@Y=C+I_0+G,\quad C=C_0+kY_d|@Y_d=(1-t)Y,\quad Y=\frac{C_0+I_0+G}{1-k(1-t)}`,
      'Thuế lấy đi, phần còn lại mới đem tiêu. Thuế 25% thì còn 75%. Nếu tiêu 80% số còn lại thì phần tiêu theo Y là 0,8 × 0,75 = 0,6Y.',
      [
        'a) Chuyển các ẩn sang vế trái và sắp xếp theo thứ tự $Y,C,Y_d$, ta có hệ và dạng ma trận sau.',
        'Thế thu nhập sau thuế vào hàm tiêu dùng rồi thay vào đẳng thức thu nhập, ta được',
        'Từ thu nhập cân bằng vừa tìm, suy ra thu nhập sau thuế và tiêu dùng.',
        'b) Giữ nguyên các yếu tố khác và thay thuế suất mới, ta được',
      ],
      [
        T`Đổi ${pct(t)} thành ${number(t, 4)}. Phần còn lại là $1-${n(t, 4)}=${n(1 - t, 4)}$. Chuyển hệ số Y này sang trái thành số âm. Dòng một còn $${m.I0}+${G}=${m.I0 + G}$ ở vế phải.`,
        T`Cộng ba hằng số được ${B}. Hệ số Y bên phải là $${n(k)}\cdot ${n(1 - t, 4)}=${n(k * (1 - t), 4)}$. Vế trái có 1Y, trừ hệ số vừa tính rồi chia ${B} cho phần còn lại.`,
        T`Nhân ${number(Y, 5)} với ${number(1 - t, 4)} để ra thu nhập sau thuế. Nhân kết quả chưa làm tròn với ${number(k)}, cộng thêm ${m.C0}. Có thể so với $Y-${m.I0}-${G}$.`,
        T`Đổi ${pct(m.t2)} thành ${number(m.t2, 4)}. Mẫu mới bằng $1-${n(k)}(1-${n(m.t2, 4)})=${n(1 - k * (1 - m.t2), 4)}$. Chia ${B} cho mẫu này rồi trừ thu nhập cũ. Hiệu âm nên ghi giảm và lấy độ lớn.`,
      ]
    );
  if (m.type === 'spending')
    return use(
      T`Hai hằng số là ${a} và ${b}, hệ số đi cùng Y là ${number(k)} và ${number(h)}. G từ ${G} lên ${G + m.increase}.`,
      'a) Từ mô hình đã cho, chuyển các ẩn Y, C, I sang trái được [hệ]. Thế C, I vào Y và giải, ta có [Y]. Suy ra [C, I].|b) Thay [G mới] được [Y mới]. Thu nhập tăng [hiệu]. Hệ số nhân bằng [mức tăng Y chia mức tăng G].',
      T`@Y=C+I+G,\quad C=a+kY,\quad I=b+hY|@Y=\frac{a+b+G}{1-k-h},\qquad k_G=\frac{\Delta Y}{\Delta G}=\frac1{1-k-h}`,
      'Gom chữ bên trái, gom số bên phải. Ví dụ Y = 0,6Y + 0,1Y + 300 thì còn 0,3Y = 300, do đó Y = 1000. Nếu G tăng 3 thì Y tăng 3/0,3 = 10.',
      [
        'a) Hệ tuyến tính theo thu nhập, tiêu dùng và đầu tư được viết lại như sau.',
        'Thay hai phương trình sau vào phương trình đầu, ta có',
        'Thế thu nhập cân bằng vào hai hàm ban đầu, ta được',
        'b) Với mức chi tiêu chính phủ mới, thu nhập cân bằng và hệ số nhân lần lượt được xác định như sau.',
      ],
      [
        T`Từ $Y=C+I+${G}$ trừ C và I hai vế. Từ C và I lần lượt trừ $${n(k)}Y$ và $${n(h)}Y$ để bên phải chỉ còn số.`,
        T`Hệ số Y là $1-(${n(k)}+${n(h)})=${n(m.m)}$. Cộng các hằng $${a}+${b}+${G}=${m.base}$. Chia tổng này cho ${number(m.m)}.`,
        T`Tính riêng $${n(k)}Y\approx ${n(k * y)}$ và $${n(h)}Y\approx ${n(h * y)}$, cộng lần lượt ${a} và ${b}.`,
        T`G tăng ${m.increase} nên tử tăng đúng ${m.increase}. Lấy ${m.increase} chia ${number(m.m)} để được mức tăng Y, rồi chia tiếp cho ${m.increase} để ra hệ số nhân. Tăng 1 tỷ chi tiêu thì thu nhập tăng khoảng ${number(1 / m.m, 4)} tỷ.`,
      ]
    );
  return use(
    T`Ba tổng tiền là ${A}, ${B}, ${C} nghìn. Số lượng ngày sau lần lượt ${a}, ${b}, ${c}. Chỉ B được giảm ${r}%.`,
    'a) Gọi x, y, z lần lượt là đơn giá [A, B, C] theo [đơn vị]. Từ hóa đơn ta có [hệ và ma trận]. Cộng các phương trình để tìm tổng giá rồi thế lại được [ba giá].|b) Doanh thu gốc là [tổng giá nhân lượng]. Khoản giảm là [doanh số mặt hàng giảm nhân tỷ lệ]. Doanh thu thực là [hiệu].',
    rowRule + T`|@R_0=ax+by+cz,\quad L=by\frac r{100},\quad R=R_0-L`,
    'Mỗi hóa đơn có đủ một bộ A, B, C và dư một món. Ví dụ tổng một bộ là 135 nghìn, hóa đơn có thêm A là 190 nghìn thì A giá 190−135=55 nghìn. Chỉ dùng mẹo này khi đúng mẫu số lượng.',
    [
      'a) Gọi x, y, z là đơn giá các mặt hàng A, B, C theo nghìn đồng. Từ ba hóa đơn, ta lập được hệ và phương trình ma trận sau.',
      'Đặt $S=x+y+z$. Cộng từng vế của ba phương trình, ta được',
      'Trừ S khỏi mỗi tổng tiền, ta suy ra từng đơn giá.',
      'b) Gọi doanh thu theo giá gốc là $R_0$, tiền giảm là L và doanh thu thực là R. Theo số lượng bán ngày sau, ta có',
    ],
    [
      T`Hóa đơn đầu có hai A nên bắt đầu bằng 2x, rồi cộng y và z. Hóa đơn hai dư một B nên dòng tiếp là 1, 2, 1. Hóa đơn ba dư một C nên dòng cuối là 1, 1, 2. Cột phải giữ nguyên thứ tự tổng tiền.`,
      T`Cộng cột x được 2+1+1=4. Cột y được 1+2+1=4. Cột z được 1+1+2=4. Vế phải bằng ${4 * s}. Chia cả hai vế cho 4 được ${s}.`,
      T`Vì $2x+y+z=x+(x+y+z)=x+S$ nên $x=${A}-${s}$. Hai dòng còn lại lần lượt là $y+S$ và $z+S$. Kiểm tra $${x}+${y}+${z}=${s}$.`,
      T`Ba doanh số gốc là ${a * x}, ${b * y}, ${c * z}. Cộng được ${m.full}. Đổi ${r}% thành ${number(r / 100)}, chỉ nhân với ${b * y}. Trừ khoản giảm một lần khỏi doanh thu gốc.`,
    ]
  );
}
for (const t of Object.values(bank))
  for (const e of t.items) {
    const model = e.model || {};
    if (e.id === 'taylor') teachTaylor(e, model);
    else if (t.chapter === 1) financeLesson(e, model);
    else if (t.chapter === 2) teachDerivative(e, model);
    else if (['sub', 'parts', 'improper'].includes(t.id)) teachIntegration(e, model);
    else if (t.chapter === 3) teachEconomy(e, model);
    else if (t.slot === 5) matrixLesson(e, model);
    else systemLesson(e, model);
  }

// Four special cash flows have no second question with the same timing in this bank.
bank.save.items[3].help.variant = T`Giữ mốc cũ, thay 8 bằng 10 triệu mỗi lần. Phải đổi cả hai người.|@A_5=10(1{,}05^2+1{,}05+1)\cdot1{,}07^2|@B_5=10(1{,}07^2+1{,}07+1)|Lấy $A_5-B_5$ rồi mới làm tròn. Không đổi số mũ vì ngày gửi giữ nguyên.`;
bank.save.items[6].help.variant = T`Nếu nhận 10 triệu mỗi tháng, vẫn gửi 20% đầu tháng nhưng chỉ gửi 12 lần, cùng lãi suất 0,3%/tháng, thì $a=10\cdot0{,}2=2$ triệu.|@S=2\cdot\frac{1{,}003^{12}-1}{0{,}003}\cdot1{,}003|Cuối tháng thứ 12, lãi là $S-2\cdot12=S-24$ triệu. Thừa số cuối ứng với gửi đầu kỳ.`;
bank.loan.items[8].help.variant = T`Nếu trả ngay 30 triệu hoặc góp 3 triệu cuối mỗi tháng trong 12 tháng với lãi danh nghĩa 12%/năm, thì $i=0{,}12/12=0{,}01$.|@PV=3\frac{1-1{,}01^{-12}}{0{,}01}\approx33{,}77|So với 30 triệu thì trả ngay tiết kiệm khoảng 3,77 triệu.`;
bank.loan.items[9].help.variant = T`Nếu gửi 20 năm, rút đều 60 triệu từ cuối năm 21, lãi 5%/năm, hãy so tại cuối năm 20. Quỹ phải có $60/0{,}05=1200$ triệu.|@x\frac{1{,}05^{20}-1}{0{,}05}\ge1200|@x\ge\frac{60}{1{,}05^{20}-1}|Thay số năm gửi ở số mũ. Số lần rút vẫn vô hạn.`;
