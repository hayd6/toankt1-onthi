'use strict';
(() => {
  const root = document.getElementById('finals');
  const photo = 'Ảnh 26/10/2026';
  const sources = [
    ['HK I 2025–26 · Đợt 1', 'TKT1', 3664],
    ['HK I 2025–26 · Đợt 2', 'Toán KT1 __', 3734],
    ['HK II 2024–25', 'Toán KT1', 3782],
    ['HK I 2023–24 · 28/05', 'Toan Kinh Tế 1', 3816],
    ['HK I 2023–24', 'Toan KT1_', 3862],
    ['HK III 2023–24 · CLC', 'Toán KT1_CLC', 3904],
    ['HK III 2023–24 · ĐT', 'Toán KT1_DT', 3936],
    ['HK II 2025–26 · CLC', 'toan_KT_1', 3972],
    ['HK I 2024–25', 'Toan_KT1_ans', 4012],
    ['HK I 2023–24 · Cramer', 'ToanKT1_CLC_with_ans', 4066],
    ['HK III 2022–23', 'toanKT1_DT (1)', 4100],
  ];
  const archiveMD = '../MinerU-ket-qua/Đề thi các năm/Bản sao của Book_Bai_tap_Toan_Kinh_te_1_v4/markdown.md';
  const jpg = '../1795309595101_4096448653383280983_g6487815198020508551_56e9ab02e33a2bbbee3235bc4c06fcce.jpg';
  const ref = (e, q, line) => ({ e, q, line });
  const groups = [
    [
      'Co giãn cầu · Doanh thu',
      2,
      17,
      'Tìm độ co giãn theo giá, mức giá đạt độ co giãn cho trước hoặc doanh thu lớn nhất.',
      [ref(6, 2, 3910), ref(9, 1, 4016), ref(2, 1, 3738)],
      'Hai đề dùng cầu mũ nếu tính cả ảnh. Hai đề còn lại dùng cầu tuyến tính hoặc bậc hai. Đều bắt đầu từ lượng theo giá. Không cộng các câu co giãn chi phí vào nhóm này.',
      'Thấy “theo giá” thì đạo hàm theo P. Hỏi doanh thu thì nhân thêm P trước khi đạo hàm.',
    ],
    [
      'Taylor một biến',
      1,
      10,
      'Khai triển tại một tâm, có thể kèm tính gần đúng.',
      [ref(9, 2, 4018), ref(1, 7, 3708)],
      'Ảnh yêu cầu sin bậc 4 tại tâm khác 0. Hai đề cũ đổi sang căn bậc ba và lũy thừa. Bỏ Taylor hai biến ở đề 5 và 11.',
      'Khoanh tâm a và bậc n. Lập bảng đến đạo hàm thứ n, sau đó chỉ dùng lũy thừa của x − a.',
    ],
    [
      'Dạng toàn phương · Chéo hóa',
      2.5,
      22,
      'Đưa về ma trận đối xứng cấp hai, lập P và D. Xem kỹ phần hỏi thêm về lũy thừa, định thức, hạng và dấu.',
      [
        ref(2, 3, 3742),
        ref(9, 3, 4020),
        ref(5, 4, 3878),
        ref(3, 3, 3800),
        ref(4, '6b', 3838),
        ref(8, 2, 3980),
        ref(6, '6a', 3918),
      ],
      'Có 8 đề chéo hóa ma trận đối xứng cấp hai, trong đó 5 đề hỏi thêm lũy thừa. Đây cũng là câu nhiều điểm nhất trong ảnh. Đề 7 dùng ma trận không đối xứng nên không tính.',
      'Thấy x₁x₂ thì chia hệ số cho 2 trước khi điền hai ô ngoài. Giữ cùng thứ tự vectơ trong P và trị riêng trong D.',
    ],
    [
      'Cân bằng ba sản phẩm',
      1.5,
      16,
      'Ghép cung với cầu của từng hàng, lập hệ ba giá rồi tìm lượng nếu đề yêu cầu.',
      [ref(9, 4, 4022), ref(7, 5, 3948), ref(10, 5, 4078)],
      'Có hai đề cũ yêu cầu Cramer. Ảnh cho tự chọn phương pháp và yêu cầu đủ giá lẫn lượng. Không đếm bài hóa đơn hay thu nhập quốc dân.',
      'Chuyển toàn bộ giá sang trái theo thứ tự P₁, P₂, P₃. Nhớ mang theo dấu.',
    ],
    [
      'Giá cân bằng · Hai thặng dư',
      1.5,
      13,
      'Cung và cầu đều cho giá theo lượng Q. Tìm giao điểm rồi tính hai diện tích.',
      [],
      'Chỉ thấy ở Câu 5 trong ảnh. Không có đề cũ nào trong 11 đề hỏi cả hai thặng dư. Ưu tiên vì đúng đề mới, chưa đủ căn cứ nói thường lặp.',
      'Một hàng, hai đường giá. Dùng lượng làm cận trên và giá làm đường ngang. Cầu trừ giá, giá trừ cung.',
    ],
    [
      'Tích phân suy rộng',
      1.5,
      12,
      'Tích phân từ 0 đến vô cực của hàm mũ giảm nhân cos.',
      [],
      'Chỉ thấy ở Câu 6 trong ảnh. Tất cả bài giữ mũ giảm, cos và hai cận của đề. Chưa có căn cứ để mở sang kiểu tích phân khác.',
      'Đặt cận hữu hạn trước. Làm từng phần hai lần, chuyển tích phân ban đầu về một vế rồi mới lấy giới hạn.',
    ],
  ].map(([name, pts, time, desc, refs, why, tip], i) => ({
    name,
    pts,
    time,
    desc,
    refs: [ref(0, i + 1, 0), ...refs],
    why,
    tip,
  }));
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (a, b = 1) => {
    if (!b) throw Error('Mẫu 0');
    if (b < 0) return frac(-a, -b);
    let g = gcd(a, b);
    a /= g;
    b /= g;
    return b === 1 ? String(a) : (a < 0 ? '-' : '') + T`\frac{${Math.abs(a)}}{${b}}`;
  };
  const dec = (x, k = 8) => n(x, k),
    fix = (x, k = 5) => x.toFixed(k).replace('.', '{,}');
  const br = (x) => (x < 0 ? '(' + x + ')' : String(x));

  function build(g, i) {
    const group = groups[g - 1],
      refs = group.refs,
      real = i <= refs.length;
    const book = {
      g,
      i,
      group,
      real,
      ref: refs[i - 1] || refs[0],
      vals: {},
      steps: [],
      checks: [],
      kind: real ? 'Đề thật' : i <= 10 ? 'Đổi số' : 'Biến tấu',
    };
    const val = (k, x, name) => {
      book.vals[k] = [String(x), name];
      return '@' + k;
    };
    const row = (name, lead, form, ...notes) => book.steps.push({ name, lead, form: [form].flat(), notes });
    const set = (title, q, rule, check) => Object.assign(book, { title, q, rule, check });
    const use = (j) => {
      book.ref = refs[j];
    };
    if (g === 1) {
      if ([3, 4, 8, 9, 12, 13].includes(i)) {
        const sq = [4, 9, 13].includes(i),
          symbol = i <= 4;
        use(sq ? 3 : 2);
        const [aa, bb] = { 8: [180, 3], 9: [250, 2], 12: [480, 4], 13: [720, 1] }[i] || ['a', 'b'];
        val('a', aa, 'Số đứng đầu hàm cầu');
        val('b', bb, 'Hệ số bị trừ trong hàm cầu');
        const f = sq ? '@a-@bP^2' : '@a-@bP',
          D = sq ? '-2\\cdot @bP' : '-@b';
        const r = sq ? (i === 13 ? 1 : 2) : i === 12 ? 2 : 1;
        const target = r === 2 ? T`-\frac{1}{2}` : '-1';
        const div = (sq ? 2 : 1) * r + 1;
        val('t', target, 'Độ co giãn yêu cầu');
        val('d', div, 'Hệ số khi gom các hạng cùng bậc');
        const pow = sq ? 'P^2' : 'P',
          sol = sq ? T`\sqrt{\frac{@a}{@d\cdot @b}}` : T`\frac{@a}{@d\cdot @b}`;
        const opt = sq ? Math.sqrt(aa / (div * bb)) : aa / (div * bb);
        const plus = !sq || i === 13;
        set(
          sq ? 'Cầu bậc hai · tìm giá' : 'Cầu tuyến tính · tìm giá',
          T`Cho hàm cầu $Q=${f}$${symbol ? ', với $a,b>0$' : ''}. Tính độ co giãn theo giá và tìm $P$ để $\eta(P)=@t$.${plus ? ' Tìm mức giá cho doanh thu lớn nhất.' : ''}`,
          T`\eta=Q'(P)\frac P Q,\quad R=PQ`,
          'Thế giá vừa tìm vào công thức độ co giãn. Nếu đề hỏi cả doanh thu, nghiệm cực đại trong miền dương phải cho độ co giãn −1.',
        );
        row(
          'Đạo hàm theo giá',
          'Với P không âm và Q dương, ta có',
          [T`Q'=${D}`, T`\eta=Q'\frac{P}{Q}=\frac{${D}${sq ? '' : 'P'}${sq ? '^2' : ''}}{${f}}`],
          'Số đầu @a là hằng nên đạo hàm bằng 0.',
          sq
            ? 'Hạ mũ 2 xuống trước @b, giảm mũ còn 1. Nhân thêm P ở tử nên trở lại bình phương.'
            : 'Đạo hàm của P là 1. Giữ dấu trừ trước @b rồi nhân thêm P.',
        );
        row(
          'Giải ngược ra giá',
          'Theo yêu cầu của đề,',
          [
            T`\eta=@t\iff ${String(div - 1)}\cdot @b${pow}=@a-@b${pow}`,
            T`@d\cdot @b${pow}=@a\Rightarrow P=${sol}${symbol ? '' : Number.isInteger(opt) ? '=' + opt : '\\approx ' + dec(opt, 4)}`,
          ],
          'Nhân chéo hai mẫu rồi đổi dấu hai vế. Chuyển hạng âm chứa giá sang trái thành cộng.',
          T`Hệ số trước $b${pow}$ là ${div - 1} + 1 = @d. ${sq ? 'Chia rồi lấy căn dương vì P là giá.' : 'Chia hai vế cho cả hệ số của P.'}`,
        );
        if (plus)
          row(
            'Tối đa hóa doanh thu',
            'Xét doanh thu trên miền giá khả thi.',
            [
              T`R=P(${f}),\qquad R'=@a-${sq ? 3 : 2}\cdot @b${pow}`,
              T`R'=0\iff P_*=${sq ? T`\sqrt{\frac{@a}{3\cdot @b}}` : T`\frac{@a}{2\cdot @b}`}`,
            ],
            'Nhân từng hạng với P trước. Khi đạo hàm, hạ số mũ mới xuống làm hệ số.',
            'Trước nghiệm dương, phần bị trừ nhỏ hơn @a nên đạo hàm dương. Sau nghiệm thì âm. Vậy doanh thu lớn nhất tại giá vừa tìm.',
          );
        book.answer = T`Giá cho độ co giãn yêu cầu là $P=${sol}${symbol ? '' : Number.isInteger(opt) ? '=' + opt : '\\approx ' + dec(opt, 4)}$.${plus ? (r === 1 ? ' Đây cũng là giá tối đa hóa doanh thu.' : T` Doanh thu lớn nhất tại $P=\frac{@a}{2\cdot @b}${symbol ? '' : '=' + aa / (2 * bb)}$.`) : ''}`;
      } else {
        const [a, k, p, rate] = {
          1: [1000, 0.125, 16],
          2: [10000, 0.025, 15, 2],
          5: [1200, 0.05, 30],
          6: [800, 0.1, 15],
          7: [4000, 0.02, 20, 2],
          10: [2400, 0.04, 50],
          11: [1800, 0.025, 40],
          14: [3200, 0.08, 10, 3],
          15: [5000, 0.2, 8],
        }[i];
        if (rate) use(1);
        const z = 1 / k,
          el = -k * p;
        for (const [name, v, label] of [
          ['a', a, 'Lượng khi giá bằng 0'],
          ['k', k, 'Hệ số của P sau dấu trừ'],
          ['p', p, 'Giá cần khảo sát'],
          ['m', a * k, 'Nhân hệ số đầu với hệ số trong mũ'],
          ['z', z, 'Giá làm đạo hàm doanh thu bằng 0'],
          ['v', el, 'Độ co giãn tại giá khảo sát'],
          ['r', rate || 1, 'Mức tăng giá tính bằng phần trăm'],
          ['h', (p * (rate || 1)) / 100, 'Phần thay đổi của giá'],
        ])
          val(name, dec(v), label);
        const rev =
          i === 1
            ? 'Tìm mức giá bán để có được doanh thu lớn nhất.'
            : T`Tìm hàm doanh thu và giá bán để doanh thu lớn nhất.`;
        const ask = rate
          ? T`Nếu giá tăng $@r\%$ từ $P=@p$ USD thì lượng cầu giảm xấp xỉ bao nhiêu sản phẩm?`
          : T`Tính hệ số co giãn của cầu theo giá tại $P=@p$ và nêu ý nghĩa.`;
        const extra =
          i === 15
            ? ' Tính cả giá trị doanh thu cực đại.'
            : i === 14
              ? ' Nêu thêm hệ số co giãn tại giá ban đầu.'
              : '';
        set(
          rate
            ? 'Lượng giảm khi giá tăng'
            : i === 11
              ? 'Từ doanh thu về co giãn'
              : i === 15
                ? 'Tính thêm doanh thu cực đại'
                : 'Cầu mũ · co giãn và giá tối ưu',
          T`Cho hàm cầu theo giá $Q=D(P)=@a e^{-@k P}$.|a) ${i === 11 ? rev : ask}|b) ${i === 11 ? ask : rev}${extra}`,
          T`(e^u)'=u'e^u,\quad\eta=Q'\frac{P}{Q},\quad R=PQ`,
          T`Kiểm tra trên máy bằng $1\div @k$ để ra giá tối ưu. Thử vào $-@k P$ phải nhận −1. Giá đề cho @p chỉ dùng để khảo sát.`,
        );
        row(
          'Đọc hệ số và lấy đạo hàm',
          'Đặt u là số mũ, ta có',
          [T`u=-@k P\Rightarrow u'=-@k`, T`Q'=@a(-@k)e^{-@k P}=-@m e^{-@k P}`],
          'Lấy @a trước e. Hệ số P trong mũ là âm @k, giữ cả dấu trừ.',
          'Nhân @a với @k được @m. Chép nguyên phần mũ.',
        );
        function elasticity() {
          if (rate)
            row(
              'Đổi phần trăm thành số lượng',
              'Dùng vi phân tại mức giá ban đầu.',
              [
                T`\Delta P=@p\cdot\frac{@r}{100}=@h`,
                T`\Delta Q\approx Q'(@p)\Delta P=-@m e^{-@k\cdot @p}\cdot @h`,
                T`\Delta Q\approx ${dec((-a * k * Math.exp(el) * p * rate) / 100, 4)}`,
              ],
              '@p là giá cũ. Nhân giá cũ với @r rồi chia 100 để ra phần tăng @h.',
              'Thế giá cũ vào đạo hàm, nhân với phần tăng. Dấu âm báo lượng giảm. Đề hỏi bao nhiêu sản phẩm nên lấy độ lớn.',
            );
          else
            row(
              'Thế giá để tính co giãn',
              'Theo công thức co giãn,',
              [
                T`\eta(P)=Q'(P)\frac P{Q(P)}=\frac{-@m e^{-@k P}P}{@a e^{-@k P}}`,
                T`\eta(P)=-\frac{@m}{@a}P=-@k P`,
                T`\eta(@p)=-@k\cdot @p=@v`,
              ],
              'Khử hai hàm mũ giống nhau. Chia @m cho @a thu lại @k.',
              T`Thay giá @p vào P. Tại mức này, giá tăng 1% thì lượng cầu giảm xấp xỉ ${number(-el, 5)}%.`,
            );
        }
        function revenue() {
          row(
            'Lập doanh thu và tìm nghiệm',
            'Doanh thu bằng giá nhân lượng cầu.',
            [
              T`R(P)=P Q(P)=@a P e^{-@k P}`,
              T`R'=@a e^{-@k P}-@m P e^{-@k P}=@a e^{-@k P}(1-@k P)`,
              T`R'=0\iff 1-@k P=0\iff P=\frac{1}{@k}=@z`,
            ],
            'Đạo hàm tích theo hai lượt. Lượt đầu đạo hàm P được 1. Lượt sau giữ P và nhân với đạo hàm lượng vừa tính.',
            '@a và hàm mũ đều dương. Chỉ cần giải ngoặc cuối. Số 1 do đạo hàm P, chia cho @k để tìm @z.',
          );
          row(
            'Xét dấu và kết luận',
            'Trên miền giá không âm, ta có bảng biến thiên.',
            T`\begin{array}{c|ccccc}P&0&&@z&&+\infty\\\hline R'&&+&0&-&\\\hline R&0&\nearrow&\frac{@a\cdot @z}{e}&\searrow&0\end{array}`,
            T`Chỉ có một nghiệm @z. Thử $P=${dec(z - 1)}$ và $P=${dec(z + 1)}$ vì lùi và tiến 1 vẫn nằm trong hai khoảng. Ngoặc lần lượt cho $${dec(k)}$ và $-${dec(k)}$.`,
            'Dấu cộng vẽ đi lên, dấu trừ vẽ đi xuống. Hai mũi tên gặp nhau ở đỉnh @z. Thế @z vào mũ được −1, nên chia cho e.',
          );
        }
        if (i === 11) {
          revenue();
          elasticity();
        } else {
          elasticity();
          revenue();
        }
        if (i === 14)
          row(
            'Đối chiếu hệ số co giãn',
            'Từ đạo hàm vừa tính,',
            T`\eta(@p)=\frac{-@m e^{-@k\cdot @p}}{@a e^{-@k\cdot @p}}\cdot @p=-@k\cdot @p=@v`,
            'Khử cùng một hàm mũ ở tử và mẫu. Kết quả là tỷ số phần trăm thay đổi, khác với số sản phẩm ở ý đầu.',
          );
        book.answer =
          (rate
            ? T`Lượng giảm khoảng ${number((a * k * Math.exp(el) * p * rate) / 100, 2)} sản phẩm.`
            : T`$\eta(@p)=@v$. Giá tăng 1% thì lượng cầu giảm xấp xỉ ${number(-el, 5)}%.`) +
          T` ${rate ? '$R(P)=@a P e^{-@k P}$. ' : ''}Doanh thu lớn nhất tại $P=@z$.` +
          (i === 14 ? T` $\\eta(@p)=@v$.`.replace('\\\\', '\\') : '') +
          (i === 15 ? T` $R_{\max}=\frac{${a * z}}{e}$.` : '');
      }
    }

    if (g === 2) {
      const kind = [0, 1, 2, 3, 1, 1, 2, 3, 1, 2, 3, 1, 1, 2, 3, 1][i];
      use(kind - 1);
      const rule = T`T_n(x)=\sum_{j=0}^n\frac{f^{(j)}(a)}{j!}(x-a)^j,\quad h=x-a`;
      if (kind === 1) {
        const [k, r, deg] = {
          1: [2, 1, 4],
          4: [3, 1, 4],
          5: [4, 1, 4],
          8: [5, 1, 4],
          11: [2, 0, 4],
          12: [3, 2, 4],
          15: [4, 3, 4],
        }[i];
        const numerator = r / gcd(r, 2 * k);
        const center =
          r === 0 ? '0' : T`\frac{${numerator === 1 ? '' : numerator}\pi}{${(2 * k) / gcd(r, 2 * k)}}`;
        const angle = ['0', '\\frac{\\pi}{2}', '\\pi', '\\frac{3\\pi}{2}'][r];
        const sn = [0, 1, 0, -1][r],
          cs = [1, 0, -1, 0][r];
        val('k', k, 'Hệ số trước x');
        val('a', center, 'Tâm khai triển');
        val('t', angle, 'Góc sau khi thế tâm');
        val('s', sn, 'Sin tại tâm');
        val('c', cs, 'Cos tại tâm');
        val('b', k * k, 'Hệ số sau hai lần đạo hàm');
        val('d', k ** 3, 'Hệ số sau ba lần');
        val('e', k ** 4, 'Hệ số sau bốn lần');
        const deriv = [sn, k * cs, -k * k * sn, -(k ** 3) * cs, k ** 4 * sn];
        const poly = deriv
          .map((v, j) => {
            if (!v) return '';
            const coeff = frac(Math.abs(v), [1, 1, 2, 6, 24][j]);
            return (
              (v < 0 ? '-' : '+') + (j && coeff === '1' ? '' : coeff) + (j === 0 ? '' : j === 1 ? 'h' : 'h^' + j)
            );
          })
          .join('')
          .replace(/^\+/, '');
        set(
          r === 1
            ? 'Sin tại góc vuông'
            : r === 0
              ? 'Maclaurin của sin'
              : r === 2
                ? 'Sin tại góc π'
                : 'Sin tại cực tiểu',
          T`Viết công thức khai triển Taylor của hàm số $f(x)=\sin(@k x)$ đến cấp ${deg} tại $x=@a$.`,
          rule,
          'Máy fx-580VN X cần đặt đơn vị góc Radian. Kiểm tra sin và cos tại góc sau khi nhân hệ số, không bấm riêng tâm.',
        );
        row(
          'Tìm đúng góc để thay',
          'Đặt',
          [T`a=@a,\quad h=x-a=${r ? 'x-@a' : 'x'}`, T`@k a=@k\cdot @a=@t,\quad\sin(@t)=@s,\quad\cos(@t)=@c`],
          'Tâm @a nằm sau chữ “tại”. Lấy x trừ tâm để có h.',
          'Bên trong sin có @k nhân x. Thế tâm vào x rồi mới tính sin, cos của @t.',
        );
        row(
          'Tính đủ bốn đạo hàm',
          'Áp dụng quy tắc đạo hàm hàm hợp,',
          [
            T`f'(x)=@k\cos(@k x)`,
            T`f''(x)=-@k\cdot @k\sin(@k x)=-@b\sin(@k x)`,
            T`f'''(x)=-@b\cdot @k\cos(@k x)=-@d\cos(@k x)`,
            T`f^{(4)}(x)=@d\cdot @k\sin(@k x)=@e\sin(@k x)`,
          ],
          'Mỗi lần nhân thêm @k vì đạo hàm phần trong là @k. Dãy hệ số về độ lớn là @k, @b, @d, @e.',
          'Nhớ vòng sin → cos → âm sin → âm cos → sin. Khi đạo hàm âm cos thì hai dấu trừ thành cộng.',
        );
        deriv.forEach((v, j) => val('v' + j, v, 'Giá trị đạo hàm cấp ' + j + ' tại tâm'));
        row(
          'Thế tâm vào từng dòng',
          'Suy ra',
          [
            T`f(a)=@v0,\quad f'(a)=@k\cdot (${cs})=@v1`,
            T`f''(a)=-@b\cdot (${sn})=@v2`,
            T`f'''(a)=-@d\cdot (${cs})=@v3,\quad f^{(4)}(a)=@e\cdot (${sn})=@v4`,
          ],
          'Các dòng bậc 0, 2, 4 dùng sin là @s. Dòng 1 và 3 dùng cos là @c.',
          'Giữ dấu của hệ số trước hàm khi nhân. Hạng có giá trị 0 chỉ bỏ ở bước rút gọn.',
        );
        row(
          'Chia cho giai thừa',
          'Khai triển tại tâm đã cho,',
          [
            T`T_4=f(a)+f'(a)h+\frac{f''(a)}{2!}h^2+\frac{f'''(a)}{3!}h^3+\frac{f^{(4)}(a)}{4!}h^4`,
            T`T_4=@v0+(@v1)h+\frac{@v2}{2}h^2+\frac{@v3}{6}h^3+\frac{@v4}{24}h^4`,
            T`f(x)=${poly}+o(h^4),\quad h\to 0`,
          ],
          'Mẫu số cố định lần lượt là 2, 2 × 3 = 6, 6 × 4 = 24. Không chia tất cả cho 4.',
          deriv
            .map((v, j) =>
              v && j >= 2
                ? T`Bậc ${j} cho $\frac{${v}}{${[1, 1, 2, 6, 24][j]}}=${frac(v, [1, 1, 2, 6, 24][j])}$.`
                : '',
            )
            .join(' ') + ' Phần o nhỏ dùng khi viết khai triển. Nếu chỉ hỏi đa thức thì dừng ở T.',
        );
        book.answer = T`$f(x)=${poly}+o(h^4)$ với $h=${r ? 'x-@a' : 'x'}$ khi $x\to @a$.`;
      } else if (kind === 2) {
        const [a, point] = { 2: [1, 1.12], 6: [2, 2.06], 9: [3, 3.18], 13: [4, 3.88] }[i],
          b = 8 - a,
          h = +(point - a).toFixed(4);
        val('a', a, 'Tâm');
        val('b', b, 'Số cộng trong căn');
        val('x', dec(point), 'Điểm cần tính');
        val('h', dec(h), 'Độ lệch');
        const approx = fix(2 + h / 12 - (h * h) / 288 + (5 * h ** 3) / 20736);
        set(
          'Căn bậc ba · gần đúng',
          T`Viết khai triển Taylor của $f(x)=\sqrt[3]{x+@b}$ tại $x_0=@a$ đến bậc 3 và tính gần đúng $f(@x)$, lấy 5 chữ số thập phân.`,
          rule,
          'Thay điểm cần tính vào căn bậc ba để kiểm tra độ lớn. Phần trình bày phải thay độ lệch vào đa thức.',
        );
        row(
          'Đổi căn thành lũy thừa',
          'Đặt',
          [T`u=x+@b,\quad f=u^{1/3},\quad u'=1`, T`u(@a)=@a+@b=8,\quad h=x-@a`],
          'Cộng tâm @a với số @b trong căn để được 8. Căn bậc ba của 8 là 2.',
          'Số cần xấp xỉ @x chưa dùng khi tính đạo hàm tại tâm.',
        );
        row(
          'Đạo hàm và thế tâm',
          'Ta có',
          [
            T`f'=\frac13 u^{-2/3},\quad f'(@a)=\frac{1}{3\cdot2^2}=\frac1{12}`,
            T`f''=\frac13\left(-\frac23\right)u^{-5/3},\quad f''(@a)=-\frac{2}{9\cdot 2^5}=-\frac1{144}`,
            T`f'''=-\frac29\left(-\frac53\right)u^{-8/3},\quad f'''(@a)=\frac{10}{27\cdot 2^8}=\frac{5}{3456}`,
          ],
          'Hạ số mũ xuống nhân rồi trừ 1 để lấy mũ mới. Cứ mỗi lần trừ 1, tử số của mũ giảm 3.',
          'Thay u bằng 8. Mũ âm chuyển xuống mẫu và lấy căn bậc ba trước, nên cơ số ở mẫu là 2.',
        );
        row(
          'Lập đa thức rồi thay độ lệch',
          'Theo công thức Taylor,',
          [
            T`f(x)=2+\frac{h}{12}-\frac{h^2}{144\cdot2}+\frac{5h^3}{3456\cdot6}+o(h^3)`,
            T`h=@x-@a=@h`,
            T`f(@x)\approx2+\frac{@h}{12}-\frac{(@h)^2}{288}+\frac{5(@h)^3}{20736}\approx ${approx}`,
          ],
          'Hệ số bậc hai chia thêm 2!, bậc ba chia thêm 3!. Nhân 144 với 2, nhân 3456 với 6.',
          'Thay @h ở cả ba vị trí. Đặt ngoặc trước khi nâng lũy thừa, đặc biệt khi điểm nằm bên trái tâm.',
        );
        book.answer = T`$T_3=2+\frac h{12}-\frac{h^2}{288}+\frac{5h^3}{20736}$ với $h=x-@a$. $f(@x)\approx ${approx}$.`;
      } else {
        const [k, m, t] = { 3: [2, 2025, 1.03], 7: [3, 2026, 1.0003], 10: [4, 50, 1.004], 14: [2, 100, 0.998] }[i],
          x = +((t - 1) / k).toFixed(10),
          v = 1 + k * m * x + (k * k * m * (m - 1) * x * x) / 2;
        val('k', k, 'Hệ số x');
        val('m', m, 'Số mũ ban đầu');
        val('t', dec(t), 'Cơ số cần xấp xỉ');
        val('x', dec(x), 'Điểm thế vào đa thức');
        val('b', m - 1, 'Số mũ sau đạo hàm một lần');
        set(
          'Maclaurin · lũy thừa lớn',
          T`Cho $y=(@k x+1)^{@m}$. Tìm đa thức Maclaurin bậc hai tại 0. Dùng đa thức đó tính gần đúng $(@t)^{@m}$.`,
          rule,
          'Đề yêu cầu giá trị theo đa thức bậc hai. Với mũ lớn, hãy bấm trực tiếp lũy thừa để xem sai số trước khi kết luận về độ chính xác.',
        );
        row(
          'Lấy đạo hàm tại 0',
          'Đặt u là biểu thức trong ngoặc.',
          [
            T`u=@k x+1,\quad u'=@k,\quad u(0)=1,\quad f(0)=1`,
            T`f'=@k\cdot @m u^{@b},\quad f'(0)=${k * m}`,
            T`f''=@k^2\cdot @m\cdot @b u^{${m - 2}},\quad f''(0)=${k * k * m * (m - 1)}`,
          ],
          'Lần đầu hạ @m, nhân @k do hàm trong. Lần sau hạ @b và nhân thêm @k.',
          'Thế 0 thì ngoặc bằng 1. Mọi lũy thừa của 1 vẫn là 1.',
        );
        row(
          'Tìm x trước khi thế',
          'Từ công thức Maclaurin,',
          [
            T`T_2=1+${k * m}x+\frac{${k * k * m * (m - 1)}}2x^2`,
            T`@k x+1=@t\Rightarrow x=\frac{@t-1}{@k}=@x`,
            T`T_2(@x)=1+${k * m}(@x)+${(k * k * m * (m - 1)) / 2}(@x)^2=${dec(v)}`,
          ],
          'Điểm cần thế là @x vì phải làm cho cả ngoặc bằng @t. Không lấy @t làm x.',
          T`Đối chiếu máy, giá trị thật xấp xỉ $${t ** m > 1e7 ? dec(t ** m / 1e25, 5) + '\\cdot10^{25}' : dec(t ** m, 7)}$. ${i === 3 ? 'Đề gốc này cho sai lệch rất lớn. Không viết dấu bằng giữa lũy thừa và kết quả đa thức.' : 'Chênh lệch do bỏ các hạng từ bậc 3 trở đi.'}`,
        );
        book.answer = T`$T_2(x)=1+${k * m}x+${(k * k * m * (m - 1)) / 2}x^2$. Theo đa thức bậc hai, giá trị nhận được là $${dec(v)}$.`;
      }
    }

    if (g === 3) {
      const [a, b, N, mode] = [
        [],
        [-3, 2, 2026, 'full'],
        [3, 4, 2026, 'rank'],
        [2, 1, 2024, 'inv'],
        [1, 3, 50, 'form'],
        [1, 2, 0, 'sign'],
        [3, 1, 2024, 'power'],
        [4, 1, 0, 'matrix'],
        [5, -2, 0, 'diff'],
        [-4, 1, 2026, 'full'],
        [5, 2, 2025, 'full'],
        [2, 2, 2026, 'full'],
        [-2, 3, 2025, 'full'],
        [4, -2, 2026, 'full'],
        [-3, -3, 2024, 'full'],
        [-1, -2, 2025, 'full'],
      ][i];
      const diff = mode === 'diff',
        d = diff ? 8 : a,
        full = mode === 'full',
        form = ['form', 'sign', 'full'].includes(mode),
        param = ['rank', 'inv'].includes(mode);
      const u = diff ? 4 : a + b,
        v = diff ? 9 : a - b,
        x = diff ? 2 : 1,
        L = x * x + 1;
      const A = mat(['@a', '@b'], ['@b', '@d']),
        M = mat(['@a', 'm'], ['m', '@a']);
      for (const [key, num, label] of [
        ['a', a, 'Hàng 1 cột 1'],
        ['d', d, 'Hàng 2 cột 2'],
        ['b', b, 'Hai ô ngoài đường chéo'],
        ['c', b * 2, 'Hệ số của tích chéo'],
        ['n', N, 'Số mũ đề yêu cầu'],
        ['u', u, 'Trị riêng đi với cột 1'],
        ['v', v, 'Trị riêng đi với cột 2'],
        ['l', L, 'Tổng bình phương hai tọa độ'],
        ['t', u * v, 'Tích hai trị riêng'],
      ])
        val(key, num, label);
      const qform = T`f(x_1,x_2)=${a === 1 ? '' : '@a'}x_1^2${b > 0 ? '+' : ''}@c x_1x_2${d === 1 ? '+' : d > 0 ? '+@d' : '@d'}x_2^2`;
      let question = form
        ? T`Cho dạng toàn phương $${qform}$. Gọi A là ma trận biểu diễn.`
        : T`Cho ma trận $A=${param ? M : A}$.`;
      if (param)
        question +=
          mode === 'rank'
            ? T`|a) Tìm m để hạng của A bằng 2.|b) Với $m=@b$,`
            : T`|a) Tìm m để A khả nghịch. Khi đó tìm X thỏa $AX=(1,-1)^T$.|b) Với $m=@b$,`;
      if (full)
        question += T`|a) Chéo hóa trực giao A. Áp dụng tính $A^{@n}$ và $\det(A^{@n})$.|b) Tìm hạng của A và xét dấu dạng toàn phương.`;
      else if (mode === 'sign') question += '|a) Viết ma trận A và xét dấu A.|b) Chéo hóa trực giao A.';
      else
        question +=
          (mode === 'form'
            ? ' Xác định A, chéo hóa A'
            : mode === 'matrix'
              ? ' Chéo hóa A'
              : param
                ? ' chéo hóa trực giao A'
                : ' Tìm ma trận trực giao P sao cho $P^{-1}AP$ là ma trận chéo') +
          (N ? T` và tính $A^{@n}$` : '') +
          (param ? T` cùng $\det(A^{@n})$` : '') +
          '.';
      const signs =
        u * v < 0
          ? 'không xác định dấu'
          : u * v === 0
            ? u + v > 0
              ? 'nửa xác định dương'
              : 'nửa xác định âm'
            : u > 0
              ? 'xác định dương'
              : 'xác định âm';
      const rank = Number(u !== 0) + Number(v !== 0);
      set(
        [
          '',
          'Chéo hóa · lũy thừa · hạng và dấu',
          'Hạng theo m rồi tính lũy thừa',
          'Khả nghịch · giải AX',
          'Lập A rồi tính lũy thừa',
          'Xét dấu và chéo hóa',
          'Từ P đến lũy thừa',
          'Chéo hóa cấp hai',
          'Hai ô chéo khác nhau',
          'Hai trị riêng âm',
          'Số mũ lẻ',
          'Một trị riêng bằng 0',
          'Hai trị riêng trái dấu',
          'Hệ số chéo âm',
          'Hạng giảm · dấu âm',
          'Trị riêng âm với mũ lẻ',
        ][i],
        question,
        T`f=ax_1^2+2bx_1x_2+dx_2^2,\quad P^TAP=D,\quad A^n=PD^nP^T`,
        T`Kiểm tra tổng $${br(u)}+${br(v)}=${a + d}$ bằng tổng hai ô chéo. Tích $${br(u)}\cdot ${br(v)}=${a * d - b * b}$ phải bằng định thức A.`,
      );
      if (form)
        row(
          'Đọc hệ số để lập A',
          'So với dạng chuẩn,',
          [
            T`f=ax_1^2+2bx_1x_2+dx_2^2`,
            T`a=@a,\quad d=@d,\quad 2b=@c\Rightarrow b=\frac{@c}{2}=@b`,
            T`A=${A}=A^T`,
          ],
          'Ô trên trái lấy hệ số của bình phương thứ nhất. Ô dưới phải lấy hệ số của bình phương thứ hai. Không thấy số trước bình phương thì hiểu là 1.',
          'Hệ số @c đứng trước tích hai ẩn. Hai ô đối xứng cùng tạo ra tích này nên mỗi ô nhận một nửa là @b, giữ cả dấu.',
        );
      if (param) {
        row(
          'Xét m trước khi thay số',
          mode === 'rank'
            ? 'Hạng bằng 2 khi và chỉ khi định thức khác 0.'
            : 'A khả nghịch khi và chỉ khi định thức khác 0.',
          [T`\det A=@a\cdot @a-m^2=(@a-m)(@a+m)`, T`\det A\ne0\iff m\ne\pm @a`],
          'Nhân hai ô chéo rồi trừ tích hai ô ngoài. Tách hiệu hai bình phương. Mỗi thừa số phải khác 0.',
        );
        if (mode === 'inv')
          row(
            'Tìm X',
            'Với các m vừa tìm,',
            [
              T`X=A^{-1}\binom{1}{-1}=\frac{1}{4-m^2}${mat([2, '-m'], ['-m', 2])}\binom{1}{-1}`,
              T`X=\frac{1}{(2-m)(2+m)}\binom{2+m}{-m-2}=\frac1{2-m}\binom1{-1}`,
            ],
            'Đổi chỗ hai ô chéo, đổi dấu hai ô ngoài rồi chia cho định thức.',
            'Nhân từng hàng với cột bên phải. Đặt 2 + m ra ngoài cả cột rồi rút gọn.',
          );
        row(
          'Thay tham số',
          'Theo ý b, ta có',
          T`m=@b\Rightarrow A=${A}`,
          'Chỉ thay @b vào hai ô có m. Giữ nguyên hai ô chéo.',
        );
      }
      row(
        'Tìm hai trị riêng',
        'Vì A đối xứng thực, ta chéo hóa trực giao. Phương trình đặc trưng là',
        [
          T`\det(A-\lambda I)=(@a-\lambda)(@d-\lambda)-(@b)^2=0`,
          diff
            ? T`\lambda^2-13\lambda+36=(\lambda-4)(\lambda-9)=0`
            : T`(@a-\lambda)^2=(@b)^2\iff @a-\lambda=\pm ${Math.abs(b)}`,
          diff ? T`\lambda_1=@u,\quad\lambda_2=@v` : T`\lambda_1=@a+( @b )=@u,\quad\lambda_2=@a-( @b )=@v`,
        ],
        'Trừ λ ở hai ô chéo. Hai ô kia giữ nguyên @b. Nhân chéo chính rồi trừ tích chéo phụ.',
        diff
          ? 'Hệ số 13 là 5 + 8. Số 36 là 5 × 8 − 4. Tìm hai số có tổng 13 và tích 36 được 4 và 9.'
          : 'Hai ô chéo giống nhau. Ghép tổng với cột có hai tọa độ bằng nhau, hiệu với cột có hai tọa độ đối nhau. Khi @b âm, trừ số âm thành cộng.',
      );

      for (const [j, lambda, X, Y] of [
        [1, u, x, 1],
        [2, v, 1, -x],
      ]) {
        const tag = j === 1 ? '@u' : '@v',
          p = a - lambda,
          q = d - lambda;
        val('x' + j, X, 'Tọa độ trên của vectơ ' + j);
        val('y' + j, Y, 'Tọa độ dưới của vectơ ' + j);
        row(
          'Tìm vectơ riêng thứ ' + j,
          T`Với $\lambda_${j}=${tag}$, giải $(A-\lambda_${j}I)X=0$.`,
          [
            T`${mat(['@a-(' + tag + ')', '@b'], ['@b', '@d-(' + tag + ')'])}${vec('x_1', 'x_2')}=${vec(0, 0)}`,
            T`${linear([p, b, 0], ['x_1', 'x_2'])}\Rightarrow ${p}x_1=${-b}x_2\Rightarrow ${j === 1 && diff ? 'x_1=2x_2' : j === 1 ? 'x_2=x_1' : 'x_2=-' + (diff ? '2' : '') + 'x_1'}`,
            T`x_1=@x${j},\quad x_2=@y${j}\Rightarrow v_${j}=${vec('@x' + j, '@y' + j)}`,
          ],
          T`Ô đầu lấy $@a-(${tag})=${p}$. Dùng dòng đầu để chọn nghiệm.`,
          X === 2
            ? 'Chọn tọa độ dưới bằng 1. Tọa độ trên gấp đôi nên bằng 2.'
            : T`Chọn tọa độ trên bằng 1 để tránh vectơ 0. Thế 1 vào hệ thức bên trên, tọa độ dưới nhận ${Y}.`,
          T`Thử lại dòng dưới $(@b)\cdot ${X}+(${q})\cdot (${Y})=0$.`,
        );
      }
      const V = mat(['@x1', '@x2'], ['@y1', '@y2']),
        D = mat(['@u', 0], [0, '@v']);
      row(
        'Chuẩn hóa từng cột',
        'Hai vectơ trực giao vì',
        [
          T`v_1^Tv_2=@x1\cdot @x2+@y1\cdot (@y2)=0`,
          T`\|v_1\|=\sqrt{@x1^2+@y1^2}=\sqrt{@l},\quad \|v_2\|=\sqrt{@x2^2+(@y2)^2}=\sqrt{@l}`,
          T`P=\left(\frac{v_1}{\|v_1\|},\frac{v_2}{\|v_2\|}\right)=\frac1{\sqrt{@l}}${V}`,
          T`P^TAP=D=${D}`,
        ],
        'Nhân hai tọa độ trên với nhau, cộng tích hai tọa độ dưới. Kết quả 0 kiểm tra hai cột vuông góc.',
        T`Cột 1 lấy @x1 ở trên, @y1 ở dưới. Dưới căn là $${x * x}+1=@l$. Cột 2 lấy @x2 và @y2. Bình phương cả dấu âm cho cùng tổng.`,
        'Hai độ dài giống nhau nên đưa một hệ số chung ra trước P. Ô đầu của D đi với cột 1 là @u. Ô cuối đi với cột 2 là @v. Hai số 0 ngoài chéo giữ nguyên.',
      );
      if (N) {
        const pow1 = '(@u)^{@n}',
          pow2 = '(@v)^{@n}';
        row(
          'Nâng lũy thừa',
          'Vì P trực giao nên',
          [
            T`A^{@n}=PD^{@n}P^T,\quad D^{@n}=${mat([pow1, 0], [0, pow2])}`,
            T`A^{@n}=\frac12${V}${mat([pow1, 0], [0, pow2])}${V}`,
            T`=\frac12${mat([pow1, pow2], [pow1, '-' + pow2])}${V}`,
            T`=\frac12${mat(['s', 't'], ['t', 's'])},\quad s=${pow1}+${pow2},\quad t=${pow1}-${pow2}`,
          ],
          'Cơ số lấy từ hai ô chéo D. Số mũ @n lấy từ yêu cầu đề. Hệ số một nửa do nhân hai lần một chia căn hai. Ở đây P đối xứng nên chuyển vị vẫn như cũ.',
          'Nhân hàng đầu với cột đầu cho tổng s, nhân hàng đầu với cột thứ hai cho hiệu t. Dòng dưới đổi chỗ hai kết quả.',
          N % 2
            ? 'Mũ lẻ giữ dấu âm của cơ số. Không bỏ ngoặc trước khi xét dấu.'
            : 'Mũ chẵn làm cơ số âm thành dương. Nếu cơ số bằng 0 thì lũy thừa vẫn bằng 0.',
        );
        if (param || full)
          row(
            'Định thức của lũy thừa',
            'Áp dụng tính chất định thức,',
            [T`\det A=@u\cdot (@v)=@t`, T`\det(A^{@n})=(\det A)^{@n}=(@t)^{@n}`],
            'Lấy tích hai trị riêng trước. Sau đó nâng cả tích lên mũ @n. Không tính trực tiếp từng số khổng lồ.',
          );
      }
      if (full || mode === 'sign')
        row(
          'Kết luận hạng và dấu',
          'Dựa vào hai trị riêng,',
          T`(\lambda_1,\lambda_2)=(@u,@v),\quad r(A)=${rank}`,
          T`Đếm số trị riêng khác 0 được ${rank}. ${u * v < 0 ? 'Hai trị riêng trái dấu.' : u * v === 0 ? 'Một trị riêng bằng 0, trị còn lại quyết định dấu không nghiêm ngặt.' : 'Cả hai cùng ' + (u > 0 ? 'dương' : 'âm') + '.'} Vậy dạng toàn phương ${signs}.`,
          'Hai dương → xác định dương, hai âm → xác định âm, trái dấu → không xác định dấu. Có số 0 thì không kết luận xác định nghiêm ngặt.',
        );
      book.answer =
        T`$P=\frac1{\sqrt{@l}}${V},\ D=${D}$.` +
        (N
          ? T`|$A^{@n}=\frac12${mat(['s', 't'], ['t', 's'])}$ với $s=(@u)^{@n}+(@v)^{@n}$ và $t=(@u)^{@n}-(@v)^{@n}$.`
          : '') +
        (mode === 'inv'
          ? T`|$m\ne\pm2,\ X=\frac1{2-m}\binom{1}{-1}$.`
          : mode === 'rank'
            ? T`|$r(A)=2\iff m\ne\pm3$.`
            : '') +
        (param || full ? T` $\det(A^{@n})=(@t)^{@n}$.` : '') +
        (full || mode === 'sign' ? T` Hạng ${rank}, dạng toàn phương ${signs}.` : '');
    }

    if (g === 4) {
      const base = [
        [
          [1, 0, 10, -31],
          [12, 1, 0, -13],
          [0, 9, 1, -16],
        ],
        [
          [-1, 1, -9, 143],
          [0, -10, 1, 81],
          [2, -8, -1, 79],
        ],
      ];
      const old = [
        base,
        [
          [
            [4, -1, -1, -2],
            [1, 4, -1, -1],
            [-1, 1, 4, -2],
          ],
          [
            [-2, 1, 1, 10],
            [1, -2, 1, 1],
            [1, 2, -2, 3],
          ],
        ],
        [
          [
            [2, 0, 0, -3],
            [0, 1, 0, -8],
            [0, 0, 7, -10],
          ],
          [
            [-4, 5, 3, 100],
            [2, -2, 3, 110],
            [1, 2, -5, 160],
          ],
        ],
        [
          [
            [1, 0, 0, -10],
            [0, 2, 0, 0],
            [0, 0, 3, -5],
          ],
          [
            [-1, 0, -1, 20],
            [0, -2, -1, 40],
            [-1, 1, -1, 10],
          ],
        ],
      ];
      const which = i <= 4 ? i - 1 : { 7: 1, 9: 3, 11: 1, 12: 3, 14: 2 }[i] || 0;
      use(which);
      const [S, D] = old[which].map((rows) => rows.map((r) => r.slice()));
      const desired = [
        null,
        null,
        null,
        null,
        null,
        [5, 6, 8],
        [3, 7, 10],
        [5, 2, 2],
        [6, 8, 7],
        [15, 8, 3],
        [6, 5, 8],
        [7, 3, 3],
        [16, 9, 4],
        [5, 8, 10],
        [90, 80, 20],
        [7, 9, 6],
      ][i];
      const priceOnly = i === 3 || i === 4 || i === 9 || i === 14;
      const cramer = [2, 4, 7, 9, 12, 13, 14].includes(i);
      if (i === 11) S[0][0] = 5;
      if (i === 12) D[1][1] = -3;
      if (i === 13) D[2][1] = -7;
      if (i === 14) D[0][2] = 2;
      if (i === 15) S[1][0] = 10;
      const dot = (r, v) => v.reduce((s, n, j) => s + n * r[j], 0);
      const A = S.map((s, j) => s.slice(0, 3).map((v, k) => v - D[j][k]));
      if (desired) D.forEach((r, j) => (r[3] = S[j][3] + dot(A[j], desired)));
      const B = S.map((r, j) => D[j][3] - r[3]);
      const rows = A.map((r, j) => [...r, B[j]]);
      const names = ['P_1', 'P_2', 'P_3'];
      const det = ([[a, b, c], [d, e, f], [g, h, j]]) =>
        a * (e * j - f * h) - b * (d * j - f * g) + c * (d * h - e * g);
      const detA = det(A),
        dets = A.map((_, c) => det(A.map((r, j) => r.map((v, k) => (k === c ? B[j] : v)))));
      const prices = dets.map((v) => frac(v, detA)),
        quant = S.map((r) => frac(dot(r, dets) + r[3] * detA, detA));
      book.audit = { A, B, detA, dets, S, D, desired };
      const coeff = (r, k, j) =>
        r
          .map((v, h) => {
            if (v === 0) return '';
            const tag = val(
              k + j + h,
              Math.abs(v),
              (k === 's' ? 'Cung' : 'Cầu') +
                ' hàng ' +
                (j + 1) +
                ' · ' +
                (h === 3 ? 'hằng số' : 'hệ số giá ' + (h + 1)) +
                ' (kèm dấu ' +
                (v < 0 ? '−' : '+') +
                ')',
            );
            return (
              (v < 0 ? '-' : r.slice(0, h).some(Boolean) ? '+' : '') +
              (Math.abs(v) === 1 && h < 3 ? '' : tag) +
              (names[h] || '')
            );
          })
          .join('');
      const lines = S.map(
        (r, j) => T`$Q_{S_${j + 1}}=${coeff(r, 's', j)},\qquad Q_{D_${j + 1}}=${coeff(D[j], 'd', j)}$`,
      );
      set(
        i >= 11
          ? [
              'Thay hệ số cung hàng 1',
              'Cầu hàng 2 dốc hơn',
              'Cramer với bộ giá và lượng',
              'Đổi hệ số giá chéo',
              'Hệ số cung thay đổi',
            ][i - 11]
          : cramer
            ? 'Cramer · ' + (priceOnly ? 'ba giá' : 'giá và lượng')
            : priceOnly
              ? 'Giải hệ ba giá'
              : 'Gauss · ba giá và ba lượng',
        'Xét thị trường có ba loại sản phẩm với hàm cung và cầu như sau.|' +
          lines.join('|') +
          '|' +
          (cramer ? 'Dùng phương pháp Cramer, xác định ' : 'Bằng một phương pháp đã học, xác định ') +
          (priceOnly ? 'bộ giá' : 'bộ giá và bộ sản lượng') +
          ' cân bằng của thị trường.',
        T`Q_{S_j}=Q_{D_j}\quad(j=1,2,3),\qquad AP=B`,
        'fx-580VN X · MENU → Phương trình/Hàm số → Hệ phương trình → 3 ẩn. Nhập từng dòng của ma trận bổ sung, mỗi ô nhấn =. Dùng phím (−) cho hệ số âm. Đọc x, y, z theo thứ tự ba giá. Thế vào cả cung lẫn cầu để so hai vế.',
      );
      const tagRow = (r, j) =>
        r.map((v, k) =>
          val('a' + j + k, v, 'Dòng ' + (j + 1) + ' · ' + (k === 3 ? 'vế phải' : 'hệ số P' + (k + 1))),
        );
      const aug = rows.map(tagRow);
      for (let j = 0; j < 3; j++) {
        const terms = rows[j].map(
          (v, k) => T`$${k === 3 ? D[j][k] : S[j][k]}-(${k === 3 ? S[j][k] : D[j][k]})=@a${j}${k}$`,
        );
        row(
          'Ghép cung và cầu hàng ' + (j + 1),
          T`Đặt $Q_{S_${j + 1}}=Q_{D_${j + 1}}$.`,
          [coeff(S[j], 's', j) + '=' + coeff(D[j], 'd', j), T`\iff ${linear(rows[j], names)}`],
          'Giữ thứ tự ba giá. Thiếu giá nào ghi 0, chữ đứng một mình có hệ số 1, dấu trừ trước chữ là −1.',
          'Bên trái lấy hệ số cung trừ hệ số cầu. ' + terms.slice(0, 3).join(', ') + '.',
          'Bên phải làm ngược lại, lấy hằng số cầu trừ hằng số cung. ' + terms[3] + '.',
        );
      }
      const taggedA = aug.map((r) => r.slice(0, 3));
      row(
        'Viết hệ dưới dạng ma trận',
        'Ta có hệ tương đương',
        [asSystem(rows, names), T`${mat(...taggedA)}${vec(...names)}=${vec(...aug.map((r) => r[3]))}`],
        'Đọc từng hàng từ trên xuống. Hệ số nhân ba giá nằm trong A. Các số sau dấu bằng đi vào cột B.',
      );
      const P = prices.map((v, j) => val('p' + j, v, 'Giá cân bằng hàng ' + (j + 1)));
      if (cramer) {
        for (let h = -1; h < 3; h++) {
          const repl = (r, j) => r.slice(0, 3).map((v, k) => (k === h ? r[3] : v));
          const m = rows.map(repl),
            t = aug.map(repl);
          const [[a, b, c], [d, e, f], [l, r, s]] = m;
          const expr = (a, b, c, d) => T`${br(a)}\cdot ${br(b)}-${br(c)}\cdot ${br(d)}`;
          const sym = h < 0 ? '\\Delta' : '\\Delta_' + (h + 1),
            res = val(
              'r' + (h + 1),
              det(m),
              h < 0 ? 'Định thức ma trận hệ số' : 'Định thức khi thay cột ' + (h + 1),
            );
          row(
            h < 0 ? 'Tính định thức hệ số' : 'Thay cột ' + (h + 1) + ' bằng B',
            h < 0 ? 'Khai triển theo dòng đầu.' : 'Giữ nguyên hai cột còn lại.',
            [
              T`${sym}=\det${mat(...t)}`,
              T`=${br(a)}[${expr(e, s, f, r)}]-${br(b)}[${expr(d, s, f, l)}]+${br(c)}[${expr(d, r, e, l)}]`,
              T`=${br(a)}(${e * s - f * r})-${br(b)}(${d * s - f * l})+${br(c)}(${d * r - e * l})=${res}`,
            ],
            h < 0
              ? 'Đọc ba số hàng đầu. Dấu đứng trước ba tích là cộng, trừ, cộng. Giữ cả dấu riêng của từng số.'
              : T`Tìm giá ${h + 1} thì thay cột ${h + 1} bằng @a03, @a13, @a23 theo thứ tự. Luôn quay lại A ban đầu trước khi thay cột tiếp theo.`,
            'Với mỗi ô hàng đầu, bỏ hàng đầu và cột của ô. Bốn số còn lại nhân chéo chính trừ tích chéo phụ. Ba ngoặc lần lượt nhận ' +
              [e * s - f * r, d * s - f * l, d * r - e * l].join(', ') +
              '.',
          );
        }
        row(
          'Chia cho định thức hệ số',
          T`Do $\Delta\ne0$, hệ có nghiệm duy nhất. Theo Cramer,`,
          P.map((t, j) => T`P_${j + 1}=\frac{\Delta_${j + 1}}{\Delta}=\frac{@r${j + 1}}{@r0}=${t}`),
          'Ba phép chia đều dùng @r0 làm mẫu. Tử lấy định thức đã thay đúng cột giá cần tìm.',
        );
      } else {
        let R = rows.map((r) => r.slice()),
          tags = aug;
        row(
          'Lập ma trận bổ sung',
          'Ghép cột B vào bên phải A.',
          T`(A\mid B)=${augmented(tags)}`,
          'Vạch dọc thay cho dấu bằng. Khi nhân hoặc cộng dòng nhớ tính cả ô sau vạch.',
        );
        for (const [j, h] of [
          [1, 0],
          [2, 0],
          [2, 1],
        ]) {
          const a = R[h][h],
            b = R[j][h];
          if (!b) continue;
          const f = gcd(a, b),
            m = Math.abs(a) / f,
            k = (-b * Math.sign(a)) / f;
          const fr = R[j],
            pivot = R[h],
            nr = fr.map((z, c) => m * z + k * pivot[c]);
          const nt = nr.map((v, c) => val('g' + j + h + c, v, 'Dòng ' + (j + 1) + ' sau khử · cột ' + (c + 1)));
          const op = T`d_${j + 1}:=${m === 1 ? '' : m}d_${j + 1}${k > 0 ? '+' : '-'}${Math.abs(k) === 1 ? '' : Math.abs(k)}d_${h + 1}`;
          const notes = nt.map(
            (s, c) =>
              T`${c === 3 ? 'Sau vạch' : 'Cột ' + (c + 1)} $${m}\cdot(${tags[j][c]})+(${k})\cdot(${tags[h][c]})=${s}$.`,
          );
          R[j] = nr;
          const next = tags.slice();
          next[j] = nt;
          row(
            'Khử ô hàng ' + (j + 1) + ', cột ' + (h + 1),
            'Thực hiện phép biến đổi dòng',
            [T`${augmented(tags)}\xrightarrow{${op}}${augmented(next)}`],
            T`Trụ là ${a}, ô cần khử là ${b}. Lấy $-\\frac{${br(b)}}{${a}}=${frac(-b, a)}$. Để tránh phân số, nhân dòng cần khử với ${m} và cộng ${k} lần dòng trụ.`.replaceAll(
              '\\\\',
              '\\',
            ),
            'Ký hiệu := nghĩa là tính vế phải từ hai dòng cũ rồi thay vào dòng bên trái. Các dòng khác chép lại.',
            ...notes,
          );
          tags = next;
        }
        row(
          'Đọc ma trận bậc thang',
          'Hệ đã cho tương đương với',
          [asSystem(R, names), T`r(A)=r(A\mid B)=3`],
          'Có ba trụ khác 0 trước vạch, bằng số ẩn nên nghiệm duy nhất. Hai hạng khác nhau thì vô nghiệm. Cùng hạng nhỏ hơn số ẩn thì vô số nghiệm.',
        );
        for (let j = 2; j >= 0; j--) {
          const rest = R[j]
            .slice(j + 1, 3)
            .map((c, k) => T`-(${tags[j][j + k + 1]})\cdot(${P[j + k + 1]})`)
            .join('');
          const numerator = frac(R[j][j] * dets[j], detA);
          row(
            'Thế ngược tìm giá ' + (j + 1),
            'Từ dòng ' + (j + 1) + ', suy ra',
            [
              T`${tags[j][j]}P_${j + 1}=${tags[j][3]}${rest}=${numerator}`,
              T`P_${j + 1}=\frac{${numerator}}{${tags[j][j]}}=${P[j]}`,
            ],
            j === 2
              ? 'Dòng cuối chỉ còn giá thứ ba. Chia vế phải cho hệ số của nó.'
              : 'Thay các giá đã tìm ở dòng dưới. Chuyển từng tích đã biết sang phải bằng cách trừ cả tích, rồi chia cho hệ số còn lại.',
          );
        }
      }
      if (!priceOnly)
        S.forEach((r, j) => {
          const sub = r
            .map((v, k) => (v === 0 ? '' : k === 3 ? br(v) : T`${br(v)}\cdot(${P[k]})`))
            .filter(Boolean)
            .join('+');
          row(
            'Tính lượng hàng ' + (j + 1),
            'Thay giá vào hàm cung ban đầu.',
            T`Q_${j + 1}=${sub}=${val('q' + j, quant[j], 'Lượng cân bằng thứ ' + (j + 1))}`,
            T`Đọc lại $Q_{S_${j + 1}}=${coeff(S[j], 's', j)}$. Chỉ thế các giá có mặt trong dòng.`,
            T`Thử ở cầu $${coeff(D[j], 'd', j)}$ phải được $${quant[j]}$.`,
          );
        });
      book.answer = T`$P^*=${vec(...P)}$.` + (!priceOnly ? T` $Q^*=${vec('@q0', '@q1', '@q2')}$.` : '');
    }

    if (g === 5) {
      const [a, b, c, d, q] = [
        [],
        [1, 2, 5, 4, 4],
        [1, 2, 6, 4, 6],
        [1, 2, 3, 4, 2],
        [1, 2, 8, 4, 8],
        [1, 2, 4, 4, 10],
        [2, 4, 5, 4, 4],
        [1, 4, 3, 4, 6],
        [3, 2, 5, 4, 4],
        [2, 2, 4, 4, 6],
        [1, 6, 7, 4, 4],
        [1, 3, 5, 4, 3],
        [2, 2, 7, 2, 5],
        [1, 2, 4, 2, 6],
        [2, 4, 8, 6, 3],
        [3, 1, 6, 4, 5],
      ][i];
      const l = a + d,
        p4 = a * q * q + b * q + 4 * c,
        h4 = p4 + d * q * q,
        R = h4 - 4 * c,
        disc = b * b + 4 * l * R,
        s = 2 * l * q + b;
      const ps = frac(4 * a * q ** 3 + 3 * b * q * q, 24),
        cs = frac(d * q ** 3, 6);
      for (const [key, v, title] of [
        ['a', frac(a, 4), 'Hệ số Q² của cung'],
        ['b', frac(b, 4), 'Hệ số Q của cung'],
        ['c', c, 'Giá cung tại 0'],
        ['d', frac(d, 4), 'Độ lớn hệ số Q² của cầu'],
        ['h', frac(h4, 4), 'Giá cầu tại 0'],
        ['l', l, 'Hệ số bậc hai sau khử mẫu'],
        ['r', R, 'Độ lớn hằng số sau chuyển vế'],
        ['t', b, 'Hệ số bậc nhất sau khử mẫu'],
        ['s', s, 'Căn của biệt thức'],
        ['q', q, 'Lượng cân bằng'],
        ['p', frac(p4, 4), 'Giá cân bằng'],
        ['m', frac(p4 - 4 * c, 4), 'Giá cân bằng trừ hằng số cung'],
        ['w', frac(h4 - p4, 4), 'Hằng số cầu trừ giá cân bằng'],
        ['u', ps, 'Thặng dư nhà sản xuất'],
        ['v', cs, 'Thặng dư người tiêu dùng'],
      ])
        val(key, v, title);
      const S = T`@a Q^2+${b === 4 ? '' : '@b'}Q+@c`,
        D = T`@h-${d === 4 ? '' : '@d'}Q^2`;
      set(
        i <= 5
          ? 'Cung và cầu bậc hai'
          : i <= 10
            ? 'Thay độ dốc đường cung'
            : [
                'Giá cân bằng phân số',
                'Cả hai hệ số bậc hai bằng nhau về độ lớn',
                'Cầu có hệ số phân số',
                'Đổi thứ tự hai thặng dư',
                'Cung có hai phân số',
              ][i - 11],
        (i === 11
          ? T`Giá người mua sẵn trả là $D(Q)=${D}$, giá người bán yêu cầu là $S(Q)=${S}$.`
          : i === 12
            ? T`Hai đường giá ngược $P_D=${D}$ và $P_S=${S}$ cắt nhau ở điểm E.`
            : i === 13
              ? T`Thị trường một sản phẩm có đường cung $P=${S}$ và đường cầu $P=${D}$.`
              : i === 15
                ? T`Với lượng giao dịch $Q\ge0$, giá bán theo cung là $${S}$ và theo cầu là $${D}$.`
                : T`Cho hàm cung và hàm cầu của một loại sản phẩm lần lượt là|$S(Q)=${S},\qquad D(Q)=${D}$.`) +
          T`|a) ${i === 12 ? 'Xác định tọa độ E theo thứ tự lượng, giá.' : 'Tìm giá cân bằng và sản lượng cân bằng thị trường.'}|b) Tính thặng dư của ${i === 14 ? 'người tiêu dùng và nhà sản xuất' : 'nhà sản xuất và người tiêu dùng'}.`,
        T`S(Q_0)=D(Q_0)=P_0,\quad PS=\int_0^{Q_0}(P_0-S)\,dQ,\quad CS=\int_0^{Q_0}(D-P_0)\,dQ`,
        T`fx-580VN X · MENU → Phương trình/Hàm số → Đa thức → bậc 2. Nhập @l, @t và $-@r$ bằng phím (−). Chọn nghiệm dương @q. Kiểm tra thêm $PS+CS=\int_0^{@q}(D-S)\,dQ=${frac(4 * a * q ** 3 + 3 * b * q * q + 4 * d * q ** 3, 24)}$.`,
      );
      row(
        'Cho cung bằng cầu',
        'Điều kiện cân bằng với lượng không âm là',
        [T`${S}=${D}`, T`\iff ${a}Q^2+@t Q+${4 * c}=${h4}-${d}Q^2`, T`\iff @l Q^2+@t Q-@r=0`],
        T`Nhân cả hai vế với 4 để hết mẫu. Bên cung, $4\cdot @a=${a}$, $4\cdot ${b === 4 ? '1' : '@b'}=@t$, $4\cdot @c=${4 * c}$.`,
        T`Bên cầu, $4\cdot @h=${h4}$, hệ số của $Q^2$ thành $-${d}$. Chuyển sang trái được $${a}+${d}=@l$ và $${4 * c}-${h4}=-@r$.`,
      );
      row(
        'Giải phương trình bậc hai',
        'Tính biệt thức và xét hai nghiệm.',
        [
          T`\Delta=@t^2-4\cdot @l\cdot(-@r)=${disc},\quad\sqrt{\Delta}=@s`,
          T`Q=\frac{-@t\pm @s}{2\cdot @l}\Rightarrow Q=@q\ \text{hoặc}\ Q=${frac(-b - s, 2 * l)}`,
        ],
        'Hệ số trước Q² là @l, trước Q là @t, hằng số là âm @r. Khi nhân hai dấu trừ, tích thành dương.',
        T`Dấu cộng cho $${s - b}\div ${2 * l}=@q$. Dấu trừ cho lượng âm nên loại.`,
      );
      row(
        'Tìm giá tương ứng',
        'Nhận lượng dương và thay vào cầu.',
        [
          T`Q_0=@q,\quad P_0=D(@q)=@h-${d === 4 ? '' : '@d\\cdot '}@q^2=@p`,
          T`S(@q)=@a\cdot @q^2+${b === 4 ? '' : '@b\\cdot '}@q+@c=@p`,
        ],
        'Thay @q vào từng Q. Bình phương trước, nhân hệ số sau. Cung và cầu phải cho cùng một giá @p.',
      );
      const psRow = () =>
        row(
          'Thặng dư nhà sản xuất',
          'Diện tích phía trên đường cung và dưới giá cân bằng là',
          [
            T`PS=\int_0^{Q_0}(P_0-S(Q))\,dQ`,
            T`=\int_0^{@q}[@p-(${S})]\,dQ`,
            T`=\int_0^{@q}(@m-@a Q^2-${b === 4 ? '' : '@b'}Q)\,dQ`,
            T`=\left[@m Q-${frac(a, 12)}Q^3-${frac(b, 8)}Q^2\right]_0^{@q}`,
            T`=@m\cdot @q-${frac(a, 12)}\cdot ${q ** 3}-${frac(b, 8)}\cdot ${q * q}-0=@u`,
          ],
          'Cận trên @q là lượng. Đặt giá @p trước dấu trừ. Mở ngoặc phải đổi dấu tất cả hạng của cung. Phần hằng còn @p trừ @c bằng @m.',
          T`Tăng số mũ thêm 1 rồi chia cho số mũ mới. $@a\div3=${frac(a, 12)}$, $${b === 4 ? '1' : '@b'}\div2=${frac(b, 8)}$.`,
          T`Ở cận trên, $@q^3=${q ** 3}$ và $@q^2=${q * q}$. Cận dưới 0 làm cả ba hạng bằng 0.`,
        );
      const csRow = () =>
        row(
          'Thặng dư người tiêu dùng',
          'Diện tích dưới đường cầu và trên giá cân bằng là',
          [
            T`CS=\int_0^{Q_0}(D(Q)-P_0)\,dQ`,
            T`=\int_0^{@q}(${D}-@p)\,dQ=\int_0^{@q}(@w-${d === 4 ? '' : '@d'}Q^2)\,dQ`,
            T`=\left[@w Q-${frac(d, 12)}Q^3\right]_0^{@q}`,
            T`=@w\cdot @q-${frac(d, 12)}\cdot ${q ** 3}-0=@v`,
          ],
          'Đường cầu nằm trên nên viết cầu trước. Lấy @h trừ @p còn @w.',
          T`Chia hệ số ${d === 4 ? '1' : '@d'} cho 3 để được $${frac(d, 12)}$. Thay @q vào Q và trừ giá trị ở 0.`,
        );
      if (i === 14) {
        csRow();
        psRow();
      } else {
        psRow();
        csRow();
      }
      book.answer = T`$Q_0=@q,\ P_0=@p,\ PS=@u,\ CS=@v$.`;
      book.audit = { a, b, c, d, q, p4, h4, ps, cs };
    }

    if (g === 6) {
      const [a, b, k] = [
        [],
        [1, 2, 1],
        [1, 3, 1],
        [2, 1, 1],
        [2, 3, 1],
        [1, 1, 1],
        [3, 2, 1],
        [4, 3, 1],
        [2, 5, 1],
        [3, 4, 1],
        [5, 2, 1],
        [1, 2, 3],
        [2, 2, 1],
        [3, 1, 2],
        [1, 4, 6],
        [4, 2, 1],
      ][i];
      const sum = a * a + b * b;
      for (const [key, v, title] of [
        ['a', a, 'Độ lớn hệ số trong mũ'],
        ['b', b, 'Hệ số góc của cos'],
        ['k', k, 'Thừa số đứng ngoài'],
        ['s', sum, 'Tổng bình phương hai hệ số'],
        ['r', frac(k * a, sum), 'Giá trị tích phân'],
      ])
        val(key, v, title);
      const E = (x) => T`e^{-${a === 1 ? '' : '@a'}${x}}`,
        C = (x) => T`\cos(${b === 1 ? '' : '@b'}${x})`,
        S = (x) => T`\sin(${b === 1 ? '' : '@b'}${x})`;
      const F = T`${E('x')}${C('x')}`,
        G = T`${E('x')}${S('x')}`;
      const changed = {
        11: T`\frac{@k\cos(@b x)}{e^x}`,
        12: T`e^{-@a x}\cos(-@b x)`,
        13: T`@k e^{-@a x}\cos x`,
        14: T`@k e^{-x}\cos(-@b x)`,
        15: T`\frac{\cos(@b x)}{(e^{2x})^2}`,
      }[i];
      set(
        i >= 11
          ? ['Mũ ở mẫu số', 'Góc âm của cos', 'Tách hệ số 2', 'Góc âm và hệ số ngoài', 'Rút gọn lũy thừa ở mẫu'][
              i - 11
            ]
          : a === b
            ? 'Hai hệ số bằng nhau'
            : 'Mũ giảm nhân cos',
        T`Tính tích phân suy rộng $I=\int_0^{+\infty}${changed || (k === 1 ? '' : '@k ') + F}\,dx$.`,
        T`\int u\,dv=uv-\int v\,du,\quad \int e^{-ax}dx=-\frac1a e^{-ax}+C`,
        T`Đối chiếu nhanh với mẫu $k\int_0^\infty e^{-ax}\cos(bx)dx=\frac{ka}{a^2+b^2}$ khi $a>0$. Bấm ${k} × ${a} ÷ ( ${a} x² + ${b} x² ) =. Đây là cách kiểm tra, bài thi vẫn trình bày giới hạn.`,
      );
      if (changed)
        row(
          'Nhận ra mẫu đề gốc',
          'Trước hết đưa hàm dưới dấu tích phân về dạng mũ giảm nhân cos.',
          T`${changed}=${k === 1 ? '' : '@k '}${F}`,
          {
            11: 'Chuyển e mũ x từ mẫu lên tử thì đổi dấu mũ thành âm x. Số 3 nhân cả tích nên đưa ra ngoài.',
            12: 'Cos là hàm chẵn. Bỏ dấu âm trong góc cos, giữ nguyên dấu âm ở mũ.',
            13: 'Số 2 đứng ngoài hàm mũ và cos. Tách 2 ra ngoài dấu tích phân, không nhân 2 vào số mũ.',
            14: 'Cos của âm 4x bằng cos của 4x. Giữ 6 làm hệ số ngoài cho đến bước cuối.',
            15: 'Lũy thừa của lũy thừa thì nhân số mũ. Hai nhân 2x được 4x. Đưa từ mẫu lên tử thành e mũ âm 4x.',
          }[i],
        );
      row(
        'Thay vô cực bằng cận hữu hạn',
        'Với t > 0, đặt',
        [T`I_t=\int_0^t ${F}\,dx,\quad J_t=\int_0^t ${G}\,dx`, T`I=${k === 1 ? '' : '@k '} \lim_{t\to+\infty}I_t`],
        T`Đọc $a=@a$ từ mũ âm, $b=@b$ từ góc của cos. Chữ x đứng một mình có hệ số 1. ${k > 1 ? 'Đưa @k ra ngoài vì đó là hằng số.' : 'Trước tích không ghi gì tức hệ số là 1.'}`,
        'Dùng cùng một t cho hai tích phân. Gọi tích phân có sin là J để lần sau thế lại. Chưa thay vô cực vào sin hoặc cos.',
      );
      row(
        'Từng phần lần 1',
        'Chọn hàm lượng giác làm u, phần mũ làm dv.',
        [
          T`u=${C('x')},\quad du=-@b ${S('x')}\,dx`,
          T`dv=${E('x')}\,dx,\quad v=-\frac{1}{@a}${E('x')}`,
          T`I_t=\left[-\frac{${E('x')}${C('x')}}{@a}\right]_0^t-\frac{@b}{@a}J_t`,
          T`I_t=\frac{1-${E('t')}${C('t')}}{@a}-\frac{@b}{@a}J_t`,
        ],
        'Nhất log, nhì đa, tam lượng, tứ mũ. Lượng giác đứng trước mũ nên chọn cos làm u. Đạo hàm cos có dấu trừ, nhân thêm @b.',
        'Nguyên hàm mũ phải chia cho âm @a. Hai dấu âm của v và du nhân thành dương. Công thức uv trừ tích phân nên trước J còn dấu trừ.',
        'Cận dưới có e mũ 0 và cos 0 đều bằng 1. Trừ giá trị âm ở cận dưới làm tử xuất hiện +1.',
      );
      row(
        'Từng phần lần 2',
        'Tương tự với tích phân chứa sin,',
        [
          T`u=${S('x')},\quad du=@b ${C('x')}\,dx,\quad v=-\frac{${E('x')}}{@a}`,
          T`J_t=\left[-\frac{${E('x')}${S('x')}}{@a}\right]_0^t+\frac{@b}{@a}I_t`,
          T`J_t=-\frac{${E('t')}${S('t')}}{@a}+\frac{@b}{@a}I_t`,
        ],
        'Đạo hàm sin cho cos dương. Nhân v âm rồi trừ đi nên trước I là dấu cộng.',
        'Cận dưới chứa sin 0 bằng 0, không còn hạng tự do. I xuất hiện lại thì dừng từng phần.',
      );
      row(
        'Thế J và gom I',
        'Thế biểu thức thứ hai vào biểu thức thứ nhất.',
        [
          T`I_t=\frac{1-${E('t')}${C('t')}}{@a}-\frac{@b}{@a}\left(-\frac{${E('t')}${S('t')}}{@a}+\frac{@b}{@a}I_t\right)`,
          T`@a^2 I_t=@a-@a ${E('t')}${C('t')}+@b ${E('t')}${S('t')}-@b^2 I_t`,
          T`(@a^2+@b^2)I_t=@a+${E('t')}(@b ${S('t')}-@a ${C('t')})`,
        ],
        'Thay cả biểu thức J vào trong ngoặc. Nhân hai vế với bình phương @a để khử mẫu.',
        'Âm nhân âm cho hạng sin dương. Chuyển hạng có I ở cuối sang trái thì cộng thêm bình phương @b.',
      );
      row(
        'Lấy giới hạn',
        'Vì sin và cos bị chặn, ta có',
        [
          T`|${E('t')}(@b ${S('t')}-@a ${C('t')})|\le (${a + b})${E('t')}\longrightarrow 0`,
          T`@a^2+@b^2=${a * a}+${b * b}=@s`,
          T`I=${k === 1 ? '' : '@k\\cdot '}\frac{@a}{@s}${k === 1 && a === 1 ? '' : '=@r'}`,
        ],
        'Giá trị tuyệt đối của sin và cos không vượt 1. Nhân với hàm mũ giảm về 0 thì cả cụm về 0.',
        'Vế phải chỉ còn @a. Chia cho tổng @s' +
          (k === 1 ? '.' : ' rồi nhân lại @k đã đưa ra ở đầu.') +
          ' Giới hạn hữu hạn nên tích phân hội tụ.',
      );
      book.answer = T`Tích phân hội tụ, $I=@r$.`;
      book.audit = { a, b, k };
    }
    return book;
  }

  // Rank within a section. Preserve the original book references when reordering.
  const order = [
    [],
    [1, 2, 5, 3, 4, 6, 7, 8, 9, 10],
    [1, 4, 5, 2, 3, 6, 7, 8, 9, 10],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    [1, 2, 5, 3, 4, 6, 7, 8, 9, 10],
    [1, 3, 2, 4, 5, 6, 7, 8, 9, 10],
    [1, 2, 5, 3, 4, 6, 7, 8, 9, 10],
  ];
  const reasons = [
    [],
    [
      'Cầu mũ, tăng giá theo phần trăm và tối đa hóa doanh thu đã cùng xuất hiện ở đề CLC. Chỉ ý đầu đổi từ co giãn sang số lượng giảm.',
      'Giữ nguyên cả hai lệnh hỏi và hàm mũ của ảnh. Xếp sau hai đề thật cùng dạng vì đây là bản thay số.',
      'Đề thật vẫn ghép co giãn với doanh thu, nhưng đổi sang cầu tuyến tính và cho trước độ co giãn.',
      'Đề thật cho cầu bậc hai. Giữ phần tìm giá từ co giãn, không có ý doanh thu.',
    ],
    [
      'Vẫn là sin bậc 4, đổi hệ số 2 thành 3 và tâm thành π/6. Góc khi thế tâm vẫn là π/2.',
      'Tăng hệ số lên 4, giữ cùng chu kỳ dấu của bốn đạo hàm. Xếp sau bài 2 theo độ lệch hệ số so với ảnh.',
      'Đề thật giữ tâm khác 0 nhưng đổi sang căn bậc ba, hạ xuống bậc 3 và hỏi gần đúng.',
      'Maclaurin là Taylor tại 0. Đề thật có thêm xấp xỉ nhưng khác cả tâm, bậc và họ hàm so với ảnh.',
    ],
    [
      'Đề đợt 2 có cùng số mũ 2026, hỏi cả hạng lẫn định thức. Khác ở tham số m.',
      'Vẫn ghép chéo hóa trực giao, lũy thừa chẵn và định thức. Có thêm điều kiện khả nghịch.',
      'Giống đầu bài từ dạng toàn phương, sau đó chéo hóa và nâng lũy thừa. Ít hơn một ý định thức.',
      'Cùng cách chia đôi hệ số tích chéo và xét dấu nhưng đề dừng ở chéo hóa.',
    ],
    [
      'Đề thật có đủ ba cặp cung cầu, hỏi cả giá lẫn lượng. Câu này bắt buộc Cramer.',
      'Giữ các hệ số trước giá của ảnh, đổi hằng số cầu. Phải giải hệ rồi tính đủ ba lượng.',
      'Đề thật yêu cầu ba giá, có hệ số chéo như ảnh nhưng không hỏi thêm lượng. Kết quả phân số được đối chiếu ở dòng 3970.',
      'Đề thật cũng hỏi ba giá, nhưng bắt buộc Cramer và không hỏi lượng.',
    ],
    [
      'Giữ nguyên các hệ số của Q và Q². Hai hằng số dịch xuống gần giá trị đề gốc nhất trong nhóm bài đổi số 2–5.',
      'Chỉ đổi hai số hạng tự do theo chiều tăng, giữ đúng hai yêu cầu.',
      'Giữ cách làm của ảnh, nhưng mức giá tại lượng 0 thay đổi nhiều hơn nên xếp sau.',
      'Cặp đường có cùng dạng, số hạng tự do của cầu lệch xa nhất trong năm bài đầu.',
    ],
    [
      'Giữ e mũ âm x và hai cận, chỉ tăng hệ số góc từ 2 lên 3. Vẫn có hai hệ số khác nhau như ảnh.',
      'Giữ phần mũ, đổi thành cos x. Hai hệ số bằng nhau nên phép gom tích phân ngắn hơn ảnh.',
      'Đổi cả hai hệ số bằng cách hoán đổi 1 và 2. Dễ nhầm số phải chia khi lấy nguyên hàm mũ.',
      'Đổi đồng thời hai hệ số, không còn hệ số 1 ẩn như ảnh. Vẫn chỉ cần từng phần hai lần.',
    ],
  ];
  function lesson(g, rank) {
    const item = build(g, order[g][rank - 1] || rank);
    item.rank = rank;
    item.why =
      rank === 1
        ? 'Đúng Câu ' +
          g +
          ' trong ảnh 26/10/2026. Giữ dữ kiện, số điểm và các ý hỏi. ' +
          (g >= 5
            ? 'Chương tích phân một biến mới thay chương hàm nhiều biến. Không dùng sự vắng mặt ở đề cũ để hạ ưu tiên.'
            : item.group.desc)
        : rank <= 5
          ? reasons[g][rank - 2]
          : item.real
            ? 'Đề thật cùng kỹ thuật nhưng ít ý trùng với câu trong ảnh hơn nhóm trọng tâm.'
            : rank <= 10
              ? 'Thay dữ kiện của đề dẫn bên dưới, giữ thao tác chính để tự kiểm tra khả năng thay số.'
              : 'Biến tấu từ đề được dẫn. ' + item.title + '. Vẫn dùng khung giải của nhóm này.';
    return item;
  }
  const pool = groups.map((_, g) => Array.from({ length: 15 }, (_, i) => lesson(g + 1, i + 1)));
  const srcName = (r) =>
    r.e ? 'Đề ' + r.e + ' · ' + sources[r.e - 1][0] + ' · Câu ' + r.q : photo + ' · Câu ' + r.q;
  const srcLink = (r) =>
    `<a target="_blank" rel="noopener" href="${r.e ? archiveMD : jpg}">${srcName(r)}${r.e ? ' · dòng ' + r.line : ''} ↗</a>`;
  const slug = (g, k) => '#de-' + g + '-' + k;
  const idOf = (e) => e.g + '-' + e.rank;
  const token = /@([a-z]\d*)/g;


  root.addEventListener('click',event=>{
    const hit=event.target.closest('.liveInk [data-caption]');
    if(!hit)return;
    const sheet=hit.closest('.liveInk');
    const cells=[...sheet.querySelectorAll('.inkFormula [data-jump]')];
    const index=cells.indexOf(hit);
    const pins=[...sheet.querySelectorAll('[data-pin]')];
    if(index<0||pins.some(p=>Number(p.dataset.pin)===index))return;
    const distance=p=>Math.abs(cells[p.dataset.pin].getBoundingClientRect().left-hit.getBoundingClientRect().left);
    const swap=pins.sort((a,b)=>distance(a)-distance(b))[0];
    swap.dataset.pin=index;
    swap.innerHTML=esc(hit.dataset.caption)+'<br>'+traceButtons([[hit.dataset.origin,hit.dataset.jump]]);
    inkDraw(sheet);
  });
  function inkDraw(sheet){
    const box=sheet.getBoundingClientRect();if(!box.width)return;
    const formula=sheet.querySelector('.inkFormula .katex-html');
    const eq=formula.closest('.eq');
    if(sheet.classList.contains('liveInk')){
      const base=formula.querySelectorAll(':scope > .base');
      const full=[...base].reduce((sum,b)=>sum+b.getBoundingClientRect().width,0);
      const min=Math.ceil(full+26)+'px';
      if(sheet.style.minWidth!==min)sheet.style.minWidth=min;
    }
    const width=formula.scrollWidth;
    if(!sheet.classList.contains("liveInk")&&width>eq.clientWidth+1 && parseFloat(getComputedStyle(eq).fontSize)>11)eq.style.fontSize=(parseFloat(getComputedStyle(eq).fontSize)*(eq.clientWidth-12)/width)+'px';
    const digits=formula.querySelectorAll('[data-jump]');
    if(sheet.classList.contains('liveInk')){
      const sheetRect=sheet.getBoundingClientRect();
      const sorted=[...sheet.querySelectorAll('[data-pin]')].sort((a,b)=>digits[a.dataset.pin].getBoundingClientRect().left-digits[b.dataset.pin].getBoundingClientRect().left);
      sorted.forEach((label,i)=>{const side=sheet.querySelector(i%2?'.south':'.north');if(side!==label.parentElement)side.append(label);label.style.order=i;});
    }
    const svg=sheet.querySelector('svg.inkLines');
    let paths='';
    for(const label of sheet.querySelectorAll('[data-pin]')){
      const [key,index]=label.dataset.pin.split(':');
      const node=digits[key]||[...formula.querySelectorAll('span')].filter(n=>!n.children.length&&n.textContent.trim().startsWith(key))[index||0];
      if(!node)continue;
      const top=label.parentElement.classList.contains('north'),d=top?-1:1;
      const r=node.getBoundingClientRect(),l=label.getBoundingClientRect();
      const x=r.left+r.width/2-box.left,y=(top?r.top:r.bottom)-box.top+d*4;
      const u=l.left+l.width/2-box.left,v=(top?l.bottom:l.top)-box.top-d*4;
      paths+=`<path d="M${x} ${y} C${x} ${y+d*26} ${u} ${v-d*28} ${u} ${v} m-4 ${-d*7} l4 ${d*7} 4 ${-d*7}"/>`;
    }
    svg.innerHTML=paths;
  }
  const inkObserver=new ResizeObserver(entries=>entries.forEach(({target})=>inkDraw(target)));

  const examRules=[
    [T`(Ae^u)'=A\,u'e^u`],
    [T`\Delta P=P\cdot\frac{r}{100}`,T`\Delta Q\approx Q'(P)\cdot\Delta P`],
    [T`R(P)=P\cdot Q(P)`,T`R'(P)=Q(P)+P\cdot Q'(P)`],
    [T`R(0)=0,\quad R(40)=10000\cdot40\,e^{-1}=\frac{400000}{e}`,T`\lim_{P\to+\infty}R(P)=0`]
  ];
  function examInk(j,form,mark,original){
    const line=t=>'<div class="eq tapMath">'+traceMath(mark(t),true)+'</div>';
    const rule=h=>'<div class="inkRule">'+line(examRules[j][h])+'</div>';
    const f=original.split('<div class="eq tapMath">').slice(1).map(v=>'<div class="eq tapMath">'+v);
    if(j===0)return rule(0)+f.join('');
    if(j===1)return '<p>a) Giá ban đầu là '+math('P=15')+' USD, mức tăng là '+math('r=2')+' (%).</p>'+rule(0)+f[0]+'<p>Dùng vi phân để ước tính mức thay đổi lượng cầu.</p>'+rule(1)+line(T`Q'(@p)=-@m e^{-@k\cdot @p}=-@m e^{-0{,}375}`)+f[1]+f[2]+'<p>Vậy lượng cầu giảm khoảng 52 sản phẩm.</p>';
    if(j===2)return rule(0)+f[0]+rule(1)+f[1]+'<p>Vì '+math('10000e^{-0{,}025P}>0')+', nên</p>'+f[2];
    return line(T`R'(P)>0\ (0<P<@z),\qquad R'(P)<0\ (P>@z)`)+rule(0)+rule(1)+f[0]+'<p>Vậy doanh thu lớn nhất khi giá bán bằng 40 USD mỗi sản phẩm.</p>';
  }
  function notebook(j,first,copy){
    const link=(key,label)=>traceButtons([[label,first[key]]]);
    const eq=t=>'<div class="eq">'+math(t,true)+'</div>';

    const lines=copy.split('<div class="eq">').slice(1);
    function draw(index,above,below){
      const labels=(list,side)=>'<div class="inkLabels '+side+'">'+list.map(([at,msg])=>'<div data-pin="'+at+'">'+msg+'</div>').join('')+'</div>';
      return '<div class="inkSheet">'+labels(above,'north')+'<div class="repeatFormula inkFormula"><div class="eq">'+lines[index]+'</div>'+labels(below,'south')+'<svg class="inkLines" aria-hidden="true"></svg></div>';
    }

    const pattern=(i,top,bottom)=>{
      const idx=lines.push(math(examRules[j][i],true)+'</div>')-1;
      return '<b>Khung ghi vào bài thi</b>'+draw(idx,top,bottom);
    };
    let next=0;
    function map(){
      const i=next++;
      if(j===0)return i===0?draw(0,[['u','Đặt u để gọi tên số mũ'],[1,'Đạo hàm P bằng 1']],[[0,'Chép cả −0,025P từ mũ của e trong '+link('k','đề bài')]]):
        draw(1,[['Q','Q′ là đạo hàm lượng cầu'],[2,'Giữ nguyên số mũ của e']],[[0,link('a','Hệ số từ đề')],[1,'Nhân với u′ vừa tính'],[3,'10000 × (−0,025)']]);
      if(j===1)return i===0?pattern(0,[['P:1',link('p','P = 15')+' sau chữ “từ mức giá”'],['r',link('r','r = 2')+' từ “tăng 2%”']],[['Δ','ΔP là số USD tăng thêm'],['100','Giữ 100 để đổi %']])+note('Điền từ trái sang phải','Giữ ΔP và dấu bằng. Thay P bằng 15. Điền 2 vào tử, giữ mẫu 100. Không nhập thêm phím % vì đã chia 100.','Bấm 15 × 2 ÷ 100 = được 0,3. Nếu máy hiện phân số, nhấn S⇔D.')+draw(0,[['Δ','ΔP là phần tăng giá'],[1,link('r','2% từ đề')+' chia 100']],[[0,link('p','Giá cũ')],[2,'15 × 0,02 = 0,3 USD']]):
        pattern(1,[['Q:1','Q′ lấy từ '+link('m','bước 1')],['Δ:1','ΔP lấy '+link('h','0,3 USD')]], [['Δ','ΔQ là số sản phẩm thay đổi'],['P','Điền giá cũ 15']])+draw(1,[[0,'Thế giá cũ vào Q′'],[2,'Giữ hệ số trong mũ'],[3,'P vẫn là 15']],[[1,link('m','Từ bước 1')],[4,link('h','ΔP vừa tính')]])+draw(2,[],[['51','Âm nghĩa là giảm khoảng 52 sản phẩm']]);
      if(j===2)return i===0?draw(0,[['P:1','Giá bán'],[0,link('a','Hệ số cầu')]], [['Q','Thay cả hàm cầu vào Q(P)'],[1,'Giữ nguyên mũ của e']]):
        draw(1,[[0,'P′ × Q, với P′ = 1'],[4,'Đưa hàm mũ ra ngoài']],[[2,'P × Q′ từ '+link('m','bước 1')],[6,'250 ÷ 10000 = 0,025']]);
      return '';
    }
    const note=(heading,...lines)=>'<section><b>'+heading+'</b><ul>'+lines.map(x=>'<li>'+x+'</li>').join('')+'</ul></section>';
    const repeat=j===2?draw(2,[[0,'Chỉ cần cho ngoặc bằng 0'],[2,'Mốc đưa sang bảng']],[[1,'Chia 1 cho hệ số của P']]):'';
    const price=()=>link('z','Bước 3 · P = 40');
    const blocks=[
    ()=>pattern(0,[['A','A là '+link('a','10000 trước e')],['u:1','u′ lấy bằng đạo hàm số mũ']],[['u','u là cả số mũ'],['u:2','Chép lại số mũ cũ']])+note('Đọc đề trước khi viết','P là giá một sản phẩm. Q là số sản phẩm bán được. D(P) cũng chỉ lượng Q khi giá bằng P.',
    'Dấu phẩy trong 0,025 là dấu thập phân. Số này nằm trên đầu chữ e. Dấu trừ đi cùng nó.')
    +map(['u','Tên tạm cho cả số mũ. Tự đặt để viết gọn.'],['-0{,}025P','Chép phần trên e từ '+link('k','đề bài')],["u'=-0{,}025",'Đạo hàm P bằng 1. Giữ hệ số và dấu trừ.'])
    +note('Ráp vào công thức đạo hàm',eq(T`Q=Ae^u\quad\Rightarrow\quad Q'=A\cdot u'\cdot e^u`),'Dấu phẩy trên Q′ đọc là “đạo hàm của Q theo giá”. Nó cho biết lượng thay đổi nhanh thế nào khi giá đổi.')
    +map(['10000','A là số đứng trước e trong '+link('a','hàm cầu')],['(-0{,}025)','Thế vào vị trí u′ từ phép tính trên.'],['e^{-0{,}025P}','Giữ nguyên e và số mũ ban đầu.'])
    +note('Nhân hai số đứng trước e',eq(T`10000\times(-0{,}025)=-250`),'Dấu âm báo giá tăng thì lượng cầu giảm. Chưa thay giá 15 ở bước này.')+repeat,
    ()=>note('Ý a · Đề hỏi giảm bao nhiêu sản phẩm','Dấu Δ đọc là “mức thay đổi”. ΔP là phần giá tăng thêm, ΔQ là phần lượng bán thay đổi.')
    +map(['15',link('p','Giá cũ trong đề')], [T`\times\frac{2}{100}`,link('r','Tăng 2%')+' nên chia 100.'],['=0{,}3','Phần tăng giá, đơn vị USD.'])
    +note('Thế giá cũ vào đạo hàm', 'Dùng '+link('m','−250 ở bước 1')+' và thay P trong số mũ bằng 15. Giá mới 15,3 không dùng làm điểm tính đạo hàm.',
    eq(T`Q'(15)=-250e^{-0{,}025\times15}=-250e^{-0{,}375}`),
    'Nhân −0,025 với 15 được −0,375. Giữ nguyên e.')
    +map([T`Q'(15)`,'Mức đổi lượng theo mỗi USD tại giá cũ.'],[T`\times\,0{,}3`,'Nhân '+link('h','phần tăng giá')+' vừa tìm.'],[T`\approx-51{,}55`,'Âm nghĩa là giảm. Bỏ dấu âm khi viết “giảm”.'])
    +note('Bấm máy kiểm tra','MENU → Tính toán. Bấm (−) 250 × SHIFT ln (−) 0.375 rồi nhấn → để ra khỏi số mũ, tiếp tục × 0.3 =.','Kết quả gần −51,5467. Vậy bán ít đi khoảng 52 sản phẩm. Giữ số chưa làm tròn khi tính.')+repeat,
    ()=>pattern(0,[['P:1','Giá đang cần tìm']],[['Q','Hàm lượng cầu từ đề']])+note('Ý b · Đổi mục tiêu sang doanh thu','R là tiền thu được. Bán Q sản phẩm, mỗi sản phẩm giá P, nên R = P × Q. Để tìm giá tốt nhất, giữ P là ẩn, không thế 15.')
    +map(['P','Giá bán, thừa số thứ nhất.'],[T`\times 10000e^{-0{,}025P}`,'Thay cả '+link('a','hàm Q từ đề')+' vào thừa số thứ hai.'])
    +pattern(1,[['Q','Giữ nguyên hàm lượng'],['Q:1','Đạo hàm từ bước 1']],[['P:2','Giữ P làm ẩn']])+note('Đạo hàm tích theo hai lượt',eq(T`R'=P'Q+PQ'=1\cdot Q+P\cdot Q'`),
    'Lượt 1 lấy đạo hàm P được 1 và giữ nguyên Q. Lượt 2 giữ P rồi nhân với '+link('m','đạo hàm Q ở bước 1')+'.',
    eq(T`R'=10000e^{-0{,}025P}-250P e^{-0{,}025P}`),
    'Cả hai hạng đều chứa e mũ −0,025P. Đưa phần này và 10000 ra ngoài. Hạng đầu chia cho chính nó còn 1, hạng sau còn −250P chia 10000.',
    eq(T`R'=10000e^{-0{,}025P}(1-0{,}025P)`))
    +map([T`10000e^{-0{,}025P}`,'Luôn dương vì 10000 và hàm mũ đều dương.'],[T`1-0{,}025P`,'Chỉ ngoặc này mới có thể bằng 0 hoặc đổi dấu.'])
    +note('Tìm mốc để kẻ bảng',eq(T`1-0{,}025P=0\iff 1=0{,}025P`),eq(T`P=\frac{1}{0{,}025}=40`),'Cộng 0,025P vào hai vế rồi chia cả hai vế cho 0,025. Bấm 1 ÷ 0.025 =. Đem 40 sang hàng P ở bước 4. Phải xét dấu mới biết đây là đỉnh.')+repeat,
    ()=>note('① Kẻ hàng P trước','Giá không âm nên đầu trái là 0. Đề không giới hạn giá cao nhất nên đầu phải ghi +∞.','Lấy nghiệm từ '+price()+'. Viết 40 ở giữa. Ngay dưới 40, hàng R′ ghi 0 vì vừa giải R′ = 0.')
    +'<div class="penAxis"><span>0</span><span>39</span><strong>40</strong><span>41</span><span>+∞</span></div>'
    +note('Chọn một giá ở mỗi khoảng','40 − 1 = 39 thuộc (0, 40).','40 + 1 = 41 thuộc (40, +∞).')
    +note('② Thử dấu hai bên mốc 40','39 và 41 là số tự chọn, không phải nghiệm. Có thể dùng 20 và 50. Không thử ngay 40 vì sẽ ra 0, không biết dấu hai bên.',
    'Ở bước 3, phần trước ngoặc luôn dương. Vì vậy chỉ thay số vào ngoặc '+math('1-0{,}025P')+'.')
    +'<div class="pressSign"><b>MENU → Tính toán · Chỉ bấm phần trong ngoặc</b><p>Nhìn hàng R′, đặt bút ở ô ngay dưới 40 và ghi 0 trước.</p>'
    +'<p><b>Bên trái 40 · khoảng (0, 40)</b><br><kbd>1 − 0.025 × 39 =</kbd><br>Máy cho '+math(T`\frac1{40}=0{,}025`)+'. Số dương → ghi <b>+</b> bên trái số 0 trên hàng R′. Ở hàng R ngay dưới dấu +, vẽ ↗ hướng lên đỉnh.</p>'
    +'<p><b>Bên phải 40 · khoảng (40, +∞)</b><br><kbd>AC</kbd> rồi <kbd>1 − 0.025 × 41 =</kbd><br>Máy cho '+math(T`-\frac1{40}=-0{,}025`)+'. Số âm → ghi <b>−</b> bên phải số 0 trên hàng R′. Ở hàng R ngay dưới dấu −, vẽ ↘ đi xuống.</p></div>'
    +'<details class="fwhy"><summary>Mở rộng · Không ghi vào bài thi</summary><p>Nếu có nhiều nghiệm, chia trục tại mỗi nghiệm và điểm không xác định. Giữa hai mốc a, b lấy (a + b) ÷ 2. Ví dụ giữa 2 và 2,4 hãy thử 2,2. Sau mốc cuối có thể cộng 1 nếu vẫn thuộc miền.</p></details>'
    +note('③ Điền doanh thu ở ba mốc',eq(T`R(P)=10000P e^{-0{,}025P}`),'Chép hàm doanh thu ở bước 3. Tại P = 0, nhân với 0 nên R(0) = 0.',
    'Tại '+price()+', thay 40 vào cả P đứng trước e và P trong mũ.',
    eq(T`R(40)=10000\cdot40\,e^{-0{,}025\cdot40}`),eq(T`=400000e^{-1}=\frac{400000}{e}`),
    '10000 là '+link('a','hệ số đề cho')+'. Nhân 10000 với 40 được 400000. Mũ −0,025 × 40 bằng −1 nên e mũ −1 là 1 chia e.',
    'Ô cuối hàng R, ngay dưới +∞, điền 0. Nhận dạng đúng mẫu P nhân e mũ âm kP với k dương. Ở đây k = 0,025. Không nhập ∞ vào máy.')
    +'<details class="fwhy"><summary>Mẫu giới hạn · Chỉ để nhớ, không cần chép</summary>'+eq(T`\\lim_{P\\to+\\infty} A P e^{-kP}=0\\quad(k>0)`.replaceAll('\\\\','\\'))+'<p>A lấy 10000 trước P, k lấy 0,025 sau dấu trừ trong mũ. Chỉ ghi giới hạn của R và kết quả 0 như cột trái.</p></details>'
    +'<b>④ Ghép từng cột vào bảng thi</b>'
    +draw(0,[['+','39 → ghi + bên trái'],[0,price()],['−','41 → ghi − bên phải']],[['↗','R tăng'],[2,'Thế 40 vào R(P) được 400000 chia e'],['↘','R giảm']])
    +note('Câu kết ghi vào bài thi','Vậy doanh thu lớn nhất khi giá bán là 40 USD mỗi sản phẩm. Đề hỏi giá nên trả lời 40, không lấy giá trị doanh thu ở hàng cuối.')
    ];
    return '<div class="penBook">'+blocks[j]()+'</div>';
  }
  function demandExample() {
    const m=s=>math(s), demand='1000e^{-0{,}125P}';
    const rule=T`\varepsilon_{yx}=Q_D'(P_0)\frac{P_0}{Q_D(P_0)},\qquad TR(P)=P\cdot Q_D(P)`;
    const q=`<p>Cho biết hàm cầu theo giá P của một loại sản phẩm cho bởi</p><div class="eq">${m('Q=D(P)=')}<span id="demandGiven">${m(demand)}</span></div><p>a) Tính hệ số co giãn của cầu theo giá tại <span id="priceGiven">${m('P=16')}</span> và nêu ý nghĩa.</p><p>b) Tìm mức giá bán để có được doanh thu lớn nhất.</p>`;
    const link=(id,label)=>`<button type="button" class="demandLink" data-demand="${id}">${label} ↗</button>`;
    const arrow=(formula,caption)=>`<div class="demandArrow"><div>${m(formula)}</div><svg width="24" height="34" aria-hidden="true"><path d="M12 1V31M5 23L12 31L19 23" fill="none" stroke="#245ccc" stroke-width="2"/></svg><div>${caption}</div></div>`;
    const extra=(title,body)=>`<details class="fwhy"><summary>${title} · không cần chép</summary>${body}</details>`;
    const calc=(formula)=>`<div class="eq demandCalc">${math(formula,true)}</div>`;
    const rows=[];
    function step(title,lines,help){
      const j=rows.length;
      const paper=lines.map(x=>Array.isArray(x)?`<div ${x[0]?`id="${x[0]}"`:""} class="eq tapMath demandCalc" tabindex="0" role="button" data-law="${j}">${math(x[1],true)}</div>`:`<p>${x}</p>`).join('');
      rows.push(`<div class="step samplePower"><div class="stepNo">${j+1}</div><div class="stepContent"><h4>${title}</h4><div class="stepColumns pair"><div class="paper">${paper}</div><div class="explain">${help}</div></div></div></div>`);
    }
    step('a) Đạo hàm của hàm cầu',[
      'Ký hiệu '+m('Q_D(P)=D(P)')+'. Ta có',
      ['dSlope',T`\begin{aligned}Q_D'(P)&=\left(1000e^{-0{,}125P}\right)'\\
      &=1000(-0{,}125)e^{-0{,}125P}\\
      &=-125e^{-0{,}125P}.\end{aligned}`]
    ],arrow(T`Q_D(P)=1000e^{-0{,}125P}`,'Từ '+link('demandGiven','hàm cầu trong đề')+', lấy đạo hàm cả cụm '+m(demand)+' theo P.')+
      calc(T`(Ce^u)'=Cu'e^u\qquad (C\text{ là hằng số})`)+
      calc(T`C=1000,\qquad u=-0{,}125P,\qquad u'=-0{,}125`)+
      calc(T`Q_D'(P)=1000\underbrace{(-0{,}125)}_{u'}\underbrace{e^{-0{,}125P}}_{e^u}=-125e^{-0{,}125P}`));
    step('Hệ số co giãn và ý nghĩa',[
      'Hệ số co giãn tại mức giá '+m('P_0=16')+' là',
      [null,T`\begin{aligned}\varepsilon_{yx}
      &=Q_D'(P_0)\frac{P_0}{Q_D(P_0)}
      =Q_D'(16)\frac{16}{Q_D(16)}\\
      &=(-125e^{-2})\frac{16}{1000e^{-2}}
      =\frac{-125\cdot16}{1000}=-2.\end{aligned}`],
      'Vậy tại mức giá 16, nếu giá tăng 1% thì lượng cầu giảm khoảng 2%.'
    ],arrow(T`\varepsilon_{yx}=Q_D'(P_0)\frac{P_0}{Q_D(P_0)}`,'Thế '+link('priceGiven','giá 16 ở ý a')+' vào cả ba vị trí của '+m('P_0')+'.')+
      calc(T`\varepsilon_{yx}=Q_D'(16)\cdot\frac{16}{Q_D(16)}`)+
      '<p>Lấy '+m(T`Q_D'(P)=-125e^{-0{,}125P}`)+' từ '+link('dSlope','kết quả bước 1')+'. Thế 16 vào P trong số mũ, rồi đưa kết quả vào chỗ '+m(T`Q_D'(16)`)+' ở trước phân số.</p>'+
      calc(T`Q_D'(16)=-125e^{-0{,}125\cdot16}=-125e^{-2}`)+
      '<p>Lấy '+m(T`Q_D(P)=1000e^{-0{,}125P}`)+' từ '+link('demandGiven','đề bài')+'. Thế 16 vào P trong số mũ, rồi đưa kết quả vào mẫu số.</p>'+
      calc(T`Q_D(16)=1000e^{-0{,}125\cdot16}=1000e^{-2}`)+
      calc(T`\varepsilon_{yx}=(-125e^{-2})\cdot\frac{16}{1000e^{-2}}=\frac{-125\cdot16}{1000}=-2`)+
      '<p>Rút gọn cùng thừa số '+m('e^{-2}')+' ở tử và mẫu. Dấu âm ghi “giảm”, độ lớn 2 ứng với 2% khi giá tăng 1%.</p>');
    step('b) Tìm mức giá cần xét',[
      'Hàm doanh thu là',
      ['dTR',T`TR(P)=P\cdot Q_D(P)=P\cdot(1000e^{-0{,}125P}),\quad P\ge0.`],
      'Áp dụng công thức '+m(T`(uv)'=u'v+uv'`)+', ta có',
      ['dPrime',T`\begin{aligned}
      TR'(P)&=P'\cdot(1000e^{-0{,}125P})+P\cdot(1000e^{-0{,}125P})'\\
      &=1000e^{-0{,}125P}+P\cdot1000(-0{,}125)e^{-0{,}125P}\\
      &=1000e^{-0{,}125P}(1-0{,}125P).
      \end{aligned}`],
      ['dEight',T`\begin{aligned}
      TR'(P)=0 &\iff 1000e^{-0{,}125P}(1-0{,}125P)=0\\
      &\iff 1-0{,}125P=0\\
      &\iff 0{,}125P=1\iff P=\frac{1}{0{,}125}=8.
      \end{aligned}`]
    ],arrow(T`TR(P)=P\cdot Q_D(P)`,'Giữ P là giá cần tìm. Thay '+m(T`Q_D(P)=1000e^{-0{,}125P}`)+' từ '+link('demandGiven','đề bài')+' vào ngay sau dấu nhân.')+
      '<ol><li><b>Dòng đạo hàm đầu tiên.</b> Trong '+m(T`(uv)'=u'v+uv'`)+', thừa số thứ nhất là '+m('P')+', thừa số thứ hai là cả cụm '+m(demand)+'. Dấu phẩy đặt lên P ở tích đầu và đặt ngoài ngoặc hàm cầu ở tích sau.'+
      calc(T`\underbrace{P'\cdot(1000e^{-0{,}125P})}_{u'v}+\underbrace{P\cdot(1000e^{-0{,}125P})'}_{uv'}`)+'</li>'+
      '<li><b>Dòng thế đạo hàm.</b> Trong tích đầu, thay '+m("P'")+' bằng 1, nên còn '+m(demand)+'. Trong tích sau, giữ P và thay phần có dấu phẩy bằng phép tính đã làm ở '+link('dSlope','bước 1')+'. Dùng dòng trước khi nhân 1000 với −0,125.'+
      calc(T`(1000e^{-0{,}125P})'=1000(-0{,}125)e^{-0{,}125P}`)+'</li>'+
      '<li><b>Dòng đặt nhân tử chung.</b> Bóc nguyên cụm '+m(demand)+' ở cả hai hạng tử. Hạng đầu còn 1. Hạng sau còn '+m(T`P\cdot(-0{,}125)=-0{,}125P`)+'. Hai phần đó đi vào ngoặc '+m(T`(1-0{,}125P)`)+'.</li>'+
      '<li><b>Dòng tìm P.</b> Chép '+link('dPrime','dòng vừa đặt nhân tử chung')+' vào phương trình '+m(T`TR'(P)=0`)+'. Chia hai vế cho '+m(demand)+' vì cụm này luôn dương. Chuyển −0,125P sang vế phải rồi chia 0,125.'+
      calc(T`1-0{,}125P=0\iff 1=0{,}125P\iff P=\frac{1}{0{,}125}=8`)+'</li></ol>');
    step('Bảng biến thiên',[
      'Vì '+m(T`1000e^{-0{,}125P}>0`)+', dấu của '+m(T`TR'(P)`)+' là dấu của '+m(T`1-0{,}125P`)+'.',
      [null,T`\begin{aligned}
      P=7\in(0,8)&:\quad 1-0{,}125\cdot7=0{,}125>0,\\
      P=9\in(8,+\infty)&:\quad 1-0{,}125\cdot9=-0{,}125<0.
      \end{aligned}`],
      [null,T`\begin{aligned}
      TR(0)&=0,\qquad TR(8)=1000\cdot8\cdot e^{-0{,}125\cdot8}=\frac{8000}{e},\\
      \lim_{P\to+\infty}TR(P)&=\lim_{P\to+\infty}\frac{1000P}{e^{0{,}125P}}=0.
      \end{aligned}`],
      'Bảng biến thiên của hàm doanh thu',
      ['dTable',T`\begin{array}{c|ccccc}P&0&&8&&+\infty\\\hline TR^\prime&&+&0&-&\\\hline TR&0&\nearrow&\dfrac{8000}{e}&\searrow&0\end{array}`],
      'Vậy doanh thu lớn nhất khi giá bán '+m('P=8')+'.'
    ],arrow(T`TR'(P)=1000e^{-0{,}125P}(1-0{,}125P)`,'Chép '+link('dPrime','kết quả đạo hàm bước 3')+'. Để điền dấu, thay số thử vào chữ P trong cụm '+m(T`1-0{,}125P`)+'.')+
      '<p>Ghi 0, '+link('dEight','nghiệm 8')+' và '+m(T`+\infty`)+' trên hàng P. Hai khoảng cần thử là '+m(T`(0,8)`)+' và '+m(T`(8,+\infty)`)+'.</p>'+
      '<ol><li>Chọn 7 vì '+m(T`0<7<8`)+'. Thay P bằng 7 trong ngoặc.'+
      calc(T`1-0{,}125P\ \longrightarrow\ 1-0{,}125\cdot7=0{,}125>0`)+
      'Điền + giữa 0 và 8 ở hàng '+m(T`TR'`)+'. Hàng TR cùng khoảng vẽ ↗.</li>'+
      '<li>Thay P bằng 8 tại mốc vừa tìm.'+calc(T`1-0{,}125\cdot8=0`)+
      'Điền 0 ngay dưới 8 ở hàng '+m(T`TR'`)+'.</li>'+
      '<li>Chọn 9 vì '+m(T`9>8`)+'. Thay P bằng 9 trong cùng ngoặc.'+
      calc(T`1-0{,}125P\ \longrightarrow\ 1-0{,}125\cdot9=-0{,}125<0`)+
      'Điền − giữa 8 và '+m(T`+\infty`)+' ở hàng '+m(T`TR'`)+'. Hàng TR cùng khoảng vẽ ↘.</li></ol>'+
      arrow(T`TR(P)=1000Pe^{-0{,}125P}`,'Lấy '+link('dTR','hàm doanh thu ở bước 3')+' để điền giá trị vào hàng TR.')+
      '<p>Thay P bằng 0 ở cả ngoài và trong số mũ. Ghi 0 ở ô đầu.</p>'+
      calc(T`TR(0)=1000\cdot0\cdot e^{-0{,}125\cdot0}=1000\cdot0\cdot1=0`)+
      '<p>Thay cả hai chữ P bằng '+link('dEight','giá 8 từ phương trình đạo hàm')+'. Hệ số 1000 và số −0,125 giữ nguyên từ hàm cầu.</p>'+
      calc(T`TR(8)=1000\cdot8\cdot e^{-0{,}125\cdot8}=8000e^{-1}=\frac{8000}{e}`)+
      '<p>Điền phân số ngay dưới 8 ở hàng TR. Ô cuối ghi 0 theo giới hạn sau.</p>'+
      calc(T`\lim_{P\to+\infty}TR(P)=\lim_{P\to+\infty}\frac{1000P}{e^{0{,}125P}}=0`)+
      '<p>Hai mũi tên gặp nhau ở cột P = 8. Đề hỏi mức giá nên kết luận P = 8.</p>'+
      extra('Bấm máy và chọn số thử khi đổi đề','<p>Vào MENU → Tính toán. Nhập 1 − 0.125 × 7 rồi bấm =. Thay 7 bằng 9 và bấm = lần nữa. Kết quả lần lượt là 0,125 và −0,125 để điền dấu + và −.</p><p>Nếu đề có nhiều mốc, sắp xếp chúng và thử một số trong từng khoảng. Với khoảng có hai đầu hữu hạn, lấy trung bình hai đầu. Với khoảng sang vô cực bên phải, lấy đầu trái cộng 1.</p>')+
      extra('Đối chiếu bài giảng','Chương 2, Ví dụ 14 dùng chỉ số yx cho hệ số co giãn. Dạng 2, dòng 792 viết TR = P · Q theo sản lượng. Bài này cho cầu theo giá nên viết TR theo P.'));
    return {q,steps:rows.join(''),rule,result:'<p>a) '+m(T`\varepsilon_{yx}=-2`)+'. Tại giá 16, giá tăng 1% thì cầu giảm khoảng 2%.</p><p>b) Giá bán tối ưu là '+m('P=8')+'.</p>',check:'<p>1 ÷ 0.125 = 8. Thay lại vào 1 − 0.125 × 8 được 0.</p>'};
  }
  root.addEventListener('click',event=>{
    const id=event.target.closest('[data-demand]')?.dataset.demand;
    if(!id)return;
    const target=document.getElementById(id);
    target?.scrollIntoView({block:'center',behavior:'smooth'});
    target?.animate([{background:'#ffdb80'},{background:'#ffdb80',offset:.7},{background:'transparent'}],2200);
  });
  function work(e) {
    if(e.g===1 && e.rank===1)return demandExample();
    const meta={},origins={};let stage=0;
    const first = {},
      slots = [];
    function mark(tex, tag = true) {
      return tex.replace(token, (_, key) => {
        const pair = e.vals[key];
        if (!pair) throw Error(e.g + ' ' + e.i + ' @' + key);
        if (!tag) return '{' + pair[0] + '}';
        const id = 'slot-f' + slots.length;
        origins[key]??=stage;
        meta[id]={key,from:origins[key]===0?'Đề bài':origins[key]===stage?'Bước này':'Bước '+origins[key]};
        slots.push(
          `<span data-for-slot="${id}" data-from-slot="${first[key] || ''}" data-slot-label="${esc(pair[1])}"></span>`,
        );
        first[key] ??= id;
        return '{' + traceTerm(id, pair[0]) + '}';
      });
    }
    function text(s, tag = false) {
      return s
        .split('$')
        .map((v, index) =>
          index % 2 ? traceMath(mark(v, tag)) : esc(v).replace(token, (_, key) => math(e.vals[key][0])),
        )
        .join('');
    }
    const para = (s, tag = false) =>
      s
        .split('|')
        .map((v) => '<p>' + text(v, tag) + '</p>')
        .join('');
    const q = para(e.q, true);
    const steps = e.steps
      .map(({ name, lead, form, notes }, j) => {
        stage=j+1;
        const heading = para(lead, true);
        let formulas = form
          .map((t) => '<div class="eq tapMath">' + traceMath(mark(t), true) + '</div>')
          .join('');
        const copy = formulas
          .replaceAll('eq tapMath', 'eq')
          .replace(/data-trace="([^"]+)"/g, 'data-jump="$1" tabindex="0" role="button"');
        if(e.g===1&&e.rank===2)formulas=examInk(j,form,mark,formulas);
        else {
          const law=inkRuleFor(name);
          if(law) formulas='<div class="inkRule"><div class="eq tapMath">'+math(law,true)+'</div></div>'+formulas;
        }
        const ns = notes
          .map(
            (s) =>
              '<li>' +
              s
                .split('$')
                .map((v, index) =>
                  index % 2
                    ? math(mark(v, false))
                    : esc(v).replace(token, (_, k) =>
                        first[k] ? traceButtons([[math(e.vals[k][0]), first[k]]]) : math(e.vals[k][0]),
                      ),
                )
                .join('') +
              '</li>',
          )
          .join('');
        return `<div class="step samplePower"><div class="stepNo">${j + 1}</div><div class="stepContent"><h4>${name}</h4><div class="stepColumns pair"><div class="paper">${heading}${formulas.replaceAll('class="eq tapMath"', 'class="eq tapMath" tabindex="0" role="button" title="Tra công thức của bước này" data-law="' + j + '"')}</div><div class="explain">${e.g===1&&e.rank===2?notebook(j,first,copy):inkCoach(e,j,copy,meta,ns)}</div></div></div></div>`;
      })
      .join('');
    return {
      q,
      steps: steps + '<div hidden>' + slots.join('') + '</div>',
      result: para(e.answer),
      check: para(e.check),
    };
  }

  function machine(e) {
    if(e.g===1 && e.rank===1)return "";
    const rows = {
      1: [
        'MENU → Tính toán. Khi kiểm tra hàm mũ, dùng SHIFT rồi ln để mở lũy thừa cơ số e. Phím (−) nhập dấu âm trong số mũ.',
        'Với giá tối ưu vừa tìm, thử một giá thấp hơn và một giá cao hơn trong miền đề. Tính giá nhân lượng ở cả ba điểm. Giá ở giữa phải cho doanh thu lớn nhất trong ba giá.',
      ],
      2: [
        e.vals.s
          ? 'SHIFT → MENU (SETUP) → Đơn vị góc → Radian. Dùng phím π trên máy, tránh thay bằng 3,14.'
          : 'MENU → Tính toán. Đặt ngoặc quanh độ lệch trước khi dùng phím x² hoặc lũy thừa.',
        e.vals.s
          ? 'Bấm sin rồi cos của cả góc sau khi thế tâm. Nếu máy hiện số rất gần 0, đối chiếu góc đặc biệt để viết đúng 0.'
          : 'Giữ đủ chữ số trên máy đến cuối. So giá trị đa thức với hàm gốc, không sửa hệ số chỉ để hai số trùng nhau.',
      ],
      3: [
        'MENU → Phương trình/Hàm số → Đa thức → bậc 2. Nhập lần lượt 1, số đối của tổng chéo, định thức. Sau mỗi hệ số bấm =. Hai nghiệm là hai trị riêng, thứ tự máy trả về có thể đổi.',
        'Thử từng vectơ bằng cách lấy hàng đầu A nhân cột v. Kết quả phải bằng trị riêng nhân tọa độ đầu. Lặp lại với hàng hai. Không nhập trực tiếp số mũ hàng nghìn.',
      ],
      4: [
        'Nhập cả số 0 ứng với ẩn bị thiếu. Không đổi vị trí giá thứ hai với giá thứ ba. Dùng S⇔D nếu muốn đối chiếu phân số với số thập phân.',
        'Máy chỉ cho ba giá. Đề yêu cầu lượng thì quay về ba hàm cung, lần lượt thay giá vào các vị trí có cùng chỉ số.',
      ],
      5: [
        'MENU → Tính toán. Dùng phím ∫, nhập giá cân bằng trừ cả ngoặc hàm cung, thay Q bằng X, cận từ 0 đến lượng cân bằng. Bấm = để kiểm tra PS.',
        'Lặp lại với hàm cầu trừ giá cân bằng để kiểm tra CS. Không thay giá vào ô cận trên.',
      ],
      6: [
        'MENU → Tính toán. Số trên tử lấy từ hệ số của x sau dấu trừ ở mũ, nhân thêm hệ số ngoài nếu có. Mẫu là tổng hai bình phương.',
        'Máy chỉ giúp kiểm tra kết quả. Không nhập một số lớn thay cho vô cực để kết luận hội tụ.',
      ],
    };
    return '<ol>' + rows[e.g].map((x) => '<li>' + x + '</li>').join('') + '</ol>';
  }
  function openRule(e, el) {
    const related = [
      [],
      [
        T`(uv)'=u'v+uv'`,
        T`\Delta Q\approx Q'(P)\Delta P,\quad \Delta P=P\frac{r}{100}`,
        T`R'=Q+PQ',\qquad R'=0\iff\eta=-1\ (Q>0)`,
      ],
      [
        T`T_4(x)=f(a)+f'(a)h+\frac{f''(a)}{2!}h^2+\frac{f'''(a)}{3!}h^3+\frac{f^{(4)}(a)}{4!}h^4`,
        e.vals.s ? T`(\sin u)'=u'\cos u,\quad(\cos u)'=-u'\sin u` : T`(u^\alpha)'=\alpha u^{\alpha-1}u'`,
      ],
      [
        T`A=\begin{pmatrix}a&b\\b&d\end{pmatrix},\quad\det(A-\lambda I)=(a-\lambda)(d-\lambda)-b^2`,
        T`(A-\lambda I)v=0,\quad e_i=\frac{v_i}{\sqrt{v_i^Tv_i}},\quad P=(e_1\ e_2)`,
        T`\det(A^n)=(\lambda_1\lambda_2)^n`,
      ],
      [
        T`(S_{\rm coef}-D_{\rm coef})P=D_{\rm const}-S_{\rm const}`,
        T`d_i:=d_i-\frac{a_{ij}}{a_{jj}}d_j\quad(a_{jj}\ne0)`,
        T`P_i=\frac{\det A_i}{\det A}\quad(\det A\ne0)`,
        T`r(A)=r(A\mid B)=n\Rightarrow\text{nghiệm duy nhất}`,
      ],
      [
        T`\Delta=b^2-4ac,\quad Q=\frac{-b\pm\sqrt{\Delta}}{2a}`,
        T`\int Q^n\,dQ=\frac{Q^{n+1}}{n+1}+C\quad(n\ne-1)`,
        T`[F(Q)]_0^{Q_0}=F(Q_0)-F(0)`,
      ],
      [
        T`\int_0^{+\infty}f(x)\,dx=\lim_{t\to+\infty}\int_0^t f(x)\,dx`,
        T`(\cos bx)'=-b\sin bx,\quad(\sin bx)'=b\cos bx`,
        T`[uv]_0^t=u(t)v(t)-u(0)v(0)`,
      ],
    ];
    const idx = +el.dataset.law;
    if(e.g===1 && e.rank===1){
      const laws=[[T`(e^u)'=u'e^u`],[T`\varepsilon_{yx}=Q_D'(P_0)\frac{P_0}{Q_D(P_0)}`],[T`TR(P)=P\cdot Q_D(P)`,T`(uv)'=u'v+uv'`],[T`TR(P)=1000Pe^{-0{,}125P}`,T`TR'(P)=1000e^{-0{,}125P}(1-0{,}125P)`]][idx];
      related[1]=laws.slice(1);
      e={...e,rule:laws[0],group:{tip:'Chương 2 · Ví dụ 14 và Dạng 2'},steps:e.steps.map((x,i)=>({...x,name:['Đạo hàm hàm cầu','Co giãn tại giá 16','Hàm doanh thu','Bảng biến thiên'][i]}))};
    }
    el.classList.add('currentFormula');
    lawDialog.innerHTML = `<div class="dialogTitle"><h2>${e.steps[idx].name}</h2><button class="iconBtn" aria-label="Đóng" autofocus>×</button></div><div class="lawBody"><div class="eq fnote">${math(el.querySelector('annotation').textContent.replace(/\\htmlData\{trace=[^}]+\}/g, ''), true)}</div><h3>Công thức liên quan</h3>${[e.rule, ...related[e.g]].map((t) => '<div class="eq">' + math(t, true) + '</div>').join('')}<p>${e.group.tip}</p></div>`;
    lawDialog.querySelector('button').onclick = () => lawDialog.close();
    lawDialog.onclose = () => el.classList.remove('currentFormula');
    lawDialog.showModal();
    lawDialog.scrollTop = 0;
  }
  // Page controls
  let memo = { done: [], saved: [], notes: true };
  const progressKey = 'toankt1-finals-26-v1';
  try {
    Object.assign(memo, JSON.parse(localStorage.getItem(progressKey) || '{}'));
  } catch {}
  const persist = () => {
    try {
      localStorage.setItem(progressKey, JSON.stringify(memo));
    } catch {
      notify('Trình duyệt không cho phép lưu tiến độ.');
    }
  };
  const hasItem = (e, f = 'done') => memo[f].includes(idOf(e));
  const badge = (e) => `<span class="ftag ${e.real ? 'original' : e.rank > 10 ? 'mutant' : ''}">${e.kind}</span>`;
  const logoBar = () =>
    `<div class="fbar"><div><a class="brand" href="#bang">${logo}<span>Toán Kinh tế <b>1</b></span></a><a href="#bang">${svg('BookOpen', 18)} Bảng dạng thi</a><a href="#thi">${svg('ClipboardList', 18)} Thi thử</a><a href="#can-cu">${svg('ChartColumn', 18)} Căn cứ</a><a href="#luu">${svg('Bookmark', 17)} Đã lưu ${memo.saved.length}</a></div></div>`;
  const archive = () =>
    `<details class="fbox fold"><summary>Học thêm · Kho 200 câu cũ</summary><p>Kho này giữ nguyên các câu hỏi, đề ôn, cách giải và tiến độ cũ. Các bài ở đây không được tính vào bảng ưu tiên 2026.</p><a href="#kho-cu" class="fbtn">Mở kho cũ →</a></details>`;
  const part = (g, k) => pool[g - 1][k - 1];
  const numbers = (g, sel = 0) =>
    `<div class="fnums">${[1, 6, 11]
      .map(
        (start, j) =>
          `<div><small>${['Ưu tiên 1 → 5', 'Đề & đổi số 6–10', 'Biến tấu 11–15'][j]}</small><div>${pool[g - 1]
            .slice(start - 1, start + 4)
            .map(
              (e) =>
                `<a href="${slug(g, e.rank)}" class="${sel === e.rank ? 'current' : ''} ${hasItem(e) ? 'passed' : ''}" title="${e.kind} · ${e.title}" aria-label="Bài ${e.rank} · ${e.kind}">${e.rank}</a>`,
            )
            .join('')}</div></div>`,
      )
      .join('')}</div>`;
  const explainPriority = `<b>Ưu tiên 1 là cao nhất trong mỗi dạng.</b> Bài 1 lấy từ ảnh. Bài 2–5 xếp theo mức trùng cách hỏi, dạng hàm và các bước cần dùng. Khi gần ngang nhau, ưu tiên đề thật. Đây là thứ tự ôn, không phải xác suất ra thi.`;
  function board() {
    return `<section class="flead"><div><div class="fk">MATH132701 &nbsp; / &nbsp; CUỐI KỲ 2026–27</div><h1>Ôn theo 6 câu cuối kỳ</h1><p>Làm bài 1 của cả sáu dạng để đi hết đề ngày 26/10/2026. Sau đó làm lần lượt bài 2 đến 5 ở từng dạng.</p></div><div class="fcounter"><b>${memo.done.length} <small>/ 90</small></b><span>câu đã làm</span><progress max="90" value="${memo.done.length}"></progress></div></section>
 <div class="fbox fbanner"><div><b>Ôn cấp tốc · 30 bài trọng tâm</b><p>${pool.flat().filter((e) => e.rank <= 5 && hasItem(e)).length}/30 đã làm &nbsp; · &nbsp; 6 bài gốc trong ảnh &nbsp; · &nbsp; 10 điểm</p></div><a class="fbtn" href="${nextPriority()}">${memo.done.length ? 'Tiếp tục' : 'Bắt đầu'} →</a></div>
 <section class="fbox ftable"><div class="frow fhead"><span>Vị trí</span><span>Dạng trong đề mới</span><span>Điểm</span><span>Ưu tiên cao nhất → thấp hơn</span></div>${groups
   .map(
     (t, j) =>
       `<div class="frow"><a class="fnum" href="${slug(j + 1, 1)}">Câu ${j + 1}</a><div><a class="ftitle" href="${slug(j + 1, 1)}">${t.name}</a><small>${j < 4 ? t.refs.length + ' đề có dạng này' : 'Chương mới · có trong ảnh'} · ${t.time} phút gợi ý</small></div><b>${number(t.pts, 1)}</b><div class="fshort">${pool[
         j
       ]
         .slice(0, 5)
         .map(
           (e) =>
             `<a href="${slug(j + 1, e.rank)}" class="${hasItem(e) ? 'passed' : ''}" title="${e.kind} · ${e.title}">${e.rank}</a>`,
         )
         .join('')}<a href="#nhom-${j + 1}">Cả 15 →</a></div></div>`,
   )
   .join('')}</section>
 <div class="fnote">${explainPriority} <a href="#can-cu">Xem cách đếm và nguồn đề ↗</a></div>
 <div class="fnote"><b>Chương mới năm 2026.</b> Bỏ hàm nhiều biến, thay bằng tích phân một biến. Câu 5 và 6 chiếm 3 điểm trong ảnh. Không hạ ưu tiên vì đề cũ chưa có hai dạng này.</div>
 ${archive()}`;
  }
  function nextPriority(current) {
    const order = Array.from({ length: 5 }, (_, r) => pool.map((group) => group[r])).flat();
    const pos = current ? order.indexOf(current) : -1;
    const next = [...order.slice(pos + 1), ...order.slice(0, pos + 1)].find((e) => e !== current && !hasItem(e));
    return next ? slug(next.g, next.rank) : '#bang';
  }
  function sourcePanel(g) {
    const t = groups[g - 1];
    return `<p>${t.why}</p><ul>${t.refs.map((r) => '<li>' + srcLink(r) + '</li>').join('')}</ul>`;
  }
  function evidence() {
    return `<a href="#bang">← Bảng dạng thi</a><h1>Vì sao chọn 6 dạng này?</h1><section class="fbox"><p>Khung câu, số điểm và thời gian 90 phút lấy từ ${srcLink(ref(0, 1, 0))}. Dùng phần II của tập bài tập, dòng 3662–4135, để đối chiếu 11 đề cũ. Mỗi đề chỉ tính một lần cho mỗi dạng, dù có nhiều ý. Số thứ tự câu của đề cũ có thể khác đề ảnh.</p>
 <p>${explainPriority}</p><p>${pool.flat().filter((e) => e.real).length} câu hoặc ý gốc được gõ lại, chuẩn hóa ký hiệu và dấu tiếng Việt. ${pool.flat().filter((e) => !e.real && e.rank <= 10).length} bài đổi số và 30 biến tấu chỉ dựa trên các câu đã dẫn. Không dùng phần bài tập rèn luyện, 10 đề tham khảo, Toán 2 hay câu hỏi trên mạng.</p>
 <blockquote>“Toán kinh tế 1 (2026) có sự thay đổi về chương trình học: bỏ Chương hàm nhiều biến thay bằng Chương tích phân hàm 1 biến, vì vậy các đề trước năm 2026 đều có câu hàm nhiều biến. Sinh viên bỏ câu này khi ôn tập.”<br><small>Thông báo của giảng viên do bạn cung cấp</small></blockquote>
 <p>Vì vậy Câu 5 và 6 chỉ so trong đề mới. Chéo hóa dạng toàn phương thuộc phần ma trận, vẫn được giữ đúng như Câu 3 trong ảnh. Lãi kép, hóa đơn và các dạng khác không thuộc sáu câu này chỉ còn trong kho cũ.</p></section>
 ${groups.map((t, j) => `<section class="fbox"><h3><a href="#nhom-${j + 1}">Câu ${j + 1} · ${t.name}</a> &nbsp; ${j < 4 ? t.refs.length + '/12 đề' : '1 đề mới'}</h3>${sourcePanel(j + 1)}</section>`).join('')}
 <details class="fbox"><summary>Đối chiếu 11 đề cũ và các bản trùng</summary><ol>${sources.map(([title, file, line]) => `<li>${title} · <a target="_blank" href="../MinerU-ket-qua/Đề thi các năm/${file}/markdown.md">${file} ↗</a> · phần II từ dòng ${line}</li>`).join('')}</ol><p>Toan_KT1_ans (1) trùng bản không có (1). ToanKT1_DT_ans là đáp án, không tính riêng. Tệp CLC và đề 10 ghi mốc năm khác nhau nhưng cùng nội dung nên chỉ tính một lần. Không suy ra tần suất từ số tệp.</p></details>${archive()}`;
  }
  function listPage(items, title) {
    return `<a href="#bang">← Bảng dạng thi</a><h1>${title}</h1>${items.map((e) => `<a class="fbox fitem" href="${slug(e.g, e.rank)}"><b>Câu ${e.g} · Bài ${e.rank} ${hasItem(e) ? '✓' : ''}</b><div><strong>${e.title}</strong><small>${e.why}</small></div>${badge(e)}</a>`).join('') || '<p>Nhấn “Lưu bài” trong một lời giải để ôn lại tại đây.</p>'}`;
  }
  function page(e) {
    const { g, rank: k, group: t } = e,
      w = work(e);
    const alt = part(g, k === 1 ? { 1: 3, 2: 2, 3: 9, 4: 3, 5: 2, 6: 2 }[g] : 1);
    return `<div class="fcrumb"><a href="#bang">← Bảng dạng thi</a><a href="#nhom-${g}">15 bài của Câu ${g} →</a></div>
 <div class="fbox ftop"><h2>Câu ${g} · ${t.name}</h2>${numbers(g, k)}</div>
 <article class="exercise fbox"><div class="fcrumb"><div class="fline"><b>Bài ${k}/15</b> ${badge(e)} ${k <= 5 ? ' <b class="frank">Ưu tiên ' + k + '</b>' : ''}</div><button data-do="saved">${svg('Bookmark', 17)} ${hasItem(e, 'saved') ? 'Đã lưu' : 'Lưu bài'}</button></div>
 <div class="fsrc">${e.real ? 'Nguồn' : 'Dựa trên'} · ${srcLink(e.ref)} ${k === 1 ? ' · ' + number(t.pts, 1) + ' điểm' : ''}</div>
 <div class="problem tracedProblem">${w.q}</div>
 <div class="fnote"><b>Nhận biết.</b> ${w.rule?'Ý a dùng giá 16. Ý b tìm giá bán nên giữ P là ẩn.':t.tip}</div>
 <details class="fwhy"><summary>${k <= 5 ? 'Vì sao xếp ưu tiên ' + k + '?' : 'Căn cứ chọn bài'} </summary><p>${e.why}</p>${k === 1 ? '' : sourcePanel(g)}</details>
 <div class="fline"><button class="fbtn" data-do="solve">Xem lời giải từng bước</button><button class="foutline" data-do="answer">Đáp án nhanh</button></div>
 <div class="result" id="fans" hidden>${w.result}</div>
 <section class="fsolution" hidden><div class="fcrumb"><h3>Trình bày bài thi</h3><label class="switch"><input type="checkbox" id="fnotes" ${memo.notes ? 'checked' : ''}><i></i> Giải thích cách ráp số</label></div>
 <details class="fwhy" open><summary>Công thức cần dùng</summary><div class="eq">${math(w.rule || e.rule, true)}</div><small>Nhấn công thức ở cột trình bày để tra công thức liên quan.</small></details>
 <div class="steps ${memo.notes ? '' : 'noNotes'}"><div class="exampleKey" style="${w.rule?'display:none':''}"><b>Khung cố định</b><strong>Số thay hoặc tính được</strong><span>Nhấn số cam bên phải để phóng to và dò nguồn.</span></div>
 <div class="copyInfo"><b>Trình bày thi</b><span>Giải thích và chỗ lấy số</span></div>${w.steps}</div>
 <div class="result"><h4>Kết luận</h4>${w.result}</div><details class="fwhy"><summary>Kiểm tra nhanh · fx-580VN X</summary>${w.check}${machine(e)}</details>
 <details class="changeExample"><summary>Thử đổi đề · Bài ${alt.rank}</summary>${work(alt).q.replace(/data-trace="[^"]*"/g, '')}<a href="${slug(g, alt.rank)}">Xem cách ráp số của bài này →</a></details></section>
 <div class="ffoot"><button class="foutline" data-do="done">${hasItem(e) ? '✓ Đã làm' : 'Đánh dấu đã làm'}</button>${k < 15 ? `<a href="${slug(g, k + 1)}">Bài ${k + 1} cùng dạng →</a>` : ''}<a href="${nextPriority(e)}">Bài trọng tâm tiếp →</a></div></article>${archive()}`;
  }

  let current, timer;
  function mock() {
    return `<a href="#bang">← Bảng dạng thi</a><section class="fbox"><h2>Đề 1 · 26/10/2026</h2><p>90 phút · 10 điểm · Được dùng một tờ A4 viết tay theo thông tin trong ảnh. <a href="${jpg}" target="_blank">Xem ảnh gốc ↗</a></p><button class="fbtn" data-do="start">Bắt đầu 90 phút</button> <b id="ftimer"></b></section>${pool.map(([e]) => `<div class="fbox"><h3>Câu ${e.g} · ${number(e.group.pts, 1)} điểm</h3><div class="problem">${work(e).q}</div><details><summary>Đối chiếu đáp án</summary>${work(e).result}<a href="${slug(e.g, 1)}">Mở bài giải →</a></details></div>`).join('')}`;
  }
  function clock() {
    const el = root.querySelector('#ftimer');
    if (!el || !memo.end) return;
    const secs = Math.max(0, Math.ceil((memo.end - Date.now()) / 1000));
    el.textContent = secs ? Math.floor(secs / 60) + ' : ' + String(secs % 60).padStart(2, '0') : 'Hết giờ';
    root.querySelector('[data-do="start"]').disabled = secs > 0;
  }
  function openPage() {
    const h = location.hash.slice(1),
      old = h === 'kho-cu' || !!byKey[h];
    document.body.classList.toggle('finalMode', !old);
    root.hidden = old;
    current = null;
    clearInterval(timer);
    if (old) {
      root.innerHTML = '';
      if (byKey[h]) {
        item = byKey[h];
        solved = true;
      }
      render();
      return;
    }
    document.body.classList.remove('drawer');
    drawer = false;
    const r = /^de-([1-6])-(1[0-5]|[1-9])$/.exec(h),
      g = /^nhom-([1-6])$/.exec(h);
    if (r) current = part(+r[1], +r[2]);
    const content = current
      ? page(current)
      : g
        ? listPage(pool[g[1] - 1], 'Câu ' + g[1] + ' · ' + groups[g[1] - 1].name)
        : h === 'can-cu'
          ? evidence()
          : h === 'thi'
            ? mock()
            : h === 'luu'
              ? listPage(
                  pool.flat().filter((e) => hasItem(e, 'saved')),
                  'Bài đã lưu',
                )
              : board();
    root.innerHTML = logoBar() + '<div class="fwrap">' + content + '</div>';
    document.title =
      'Toán Kinh tế 1 · ' + (current ? 'Câu ' + current.g + ' · Bài ' + current.rank : 'Đề cuối kỳ 2026');
    if (h === 'thi') {
      clock();
      timer = setInterval(clock, 1000);
    }
    inkObserver.disconnect();root.querySelectorAll('.inkSheet').forEach(sheet=>inkObserver.observe(sheet));
    window.scrollTo(0, 0);
  }
  root.addEventListener('click', (ev) => {
    const law = ev.target.closest('[data-law]');
    if (law && current) {
      openRule(current, law);
      return;
    }
    const btn = ev.target.closest('[data-do]');
    if (!btn) return;
    const action = btn.dataset.do;
    if (action === 'start') {
      memo.end = Date.now() + 5400000;
      persist();
      clock();
      return;
    }
    if (action === 'solve' || action === 'answer') {
      const solve = action === 'solve',
        block = root.querySelector(solve ? '.fsolution' : '#fans');
      block.hidden = !block.hidden;
      btn.textContent = block.hidden
        ? solve
          ? 'Xem lời giải từng bước'
          : 'Đáp án nhanh'
        : solve
          ? 'Ẩn lời giải'
          : 'Ẩn đáp án';
      if (solve && !block.hidden) block.scrollIntoView({ block: 'start' });
      return;
    }
    if (action === 'saved' || action === 'done') {
      const id = idOf(current),
        arr = memo[action];
      if (arr.includes(id)) arr.splice(arr.indexOf(id), 1);
      else arr.push(id);
      persist();
      btn.innerHTML =
        action === 'saved'
          ? svg('Bookmark', 17) + (hasItem(current, 'saved') ? ' Đã lưu' : ' Lưu bài')
          : hasItem(current)
            ? '✓ Đã làm'
            : 'Đánh dấu đã làm';
      root.querySelector('.fbar').outerHTML = logoBar();
      root.querySelector('.fnums').outerHTML = numbers(current.g, current.rank);
      const next = root.querySelector('.ffoot a:last-child');
      if (next) next.href = nextPriority(current);
    }
  });
  root.addEventListener('change', (ev) => {
    if (ev.target.id === 'fnotes') {
      memo.notes = ev.target.checked;
      persist();
      root.querySelector('.steps').classList.toggle('noNotes', !memo.notes);
    }
  });
  root.addEventListener('keydown', (ev) => {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[data-law]')) {
      ev.preventDefault();
      ev.target.click();
    }
  });
  window.addEventListener('hashchange', openPage);
  openPage();
})();
