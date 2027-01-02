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
      'Trong các đề gốc dùng cho nhóm này, hai đề cũ yêu cầu Cramer. Đề ảnh và đề HK III 2023–24 cho tự chọn phương pháp. Các bài đổi số và biến tấu cũng cho tự chọn.',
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
          numerator = sq ? T`-2\cdot @bP^2` : '-@bP',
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
          [
            T`Q_D'(P)=${D}`,
            T`\eta(P)=Q_D'(P)\frac{P}{Q_D(P)}=\frac{(${D})P}{${f}}=\frac{${numerator}}{${f}}`,
          ],
          'Số đầu @a là hằng nên đạo hàm bằng 0.',
          sq
            ? 'Hạ mũ 2 xuống trước @b, giảm mũ còn 1. Nhân thêm P ở tử nên trở lại bình phương.'
            : 'Đạo hàm của P là 1. Giữ dấu trừ trước @b rồi nhân thêm P.',
        );
        row(
          'Giải ngược ra giá',
          T`Theo đề, ta cần tìm $P$ sao cho $\eta(P)=@t$.`,
          [
            T`\begin{aligned}
            \frac{${numerator}}{${f}}=@t &\iff ${numerator}=(@t)(${f})\\
            &\iff ${div === 2 ? '' : T`${div - 1}\cdot `}@b${pow}=@a-@b${pow}.
            \end{aligned}`,
            T`@d\cdot @b${pow}=@a\iff ${pow}=\frac{@a}{@d\cdot @b}${sq ? T`\iff P=${sol}\quad(P\ge0)` : ''}`,
            ...(!symbol ? [T`P${Number.isInteger(opt) ? '=' : '\\approx'} ${dec(opt, 4)}`] : []),
          ],
          T`Giữ nguyên tử số đã gộp $${numerator}$. Nhân hai vế với $${f}$ rồi rút gọn.`,
          T`Hệ số trước $b${pow}$ là ${div - 1} + 1 = @d. ${sq ? 'Chia rồi lấy căn dương vì P là giá.' : 'Chia hai vế cho cả hệ số của P.'}`,
        );
        if (plus) {
          const degree = sq ? 3 : 2;
          const price = sq ? T`\sqrt{\frac{@a}{3\cdot @b}}` : T`\frac{@a}{2\cdot @b}`;
          const rootEquation = sq
            ? T`P^2=\frac{@a}{3\cdot @b}\iff P=${price}\quad(P\ge0)`
            : T`P=${price}`;
          row(
            'Tối đa hóa doanh thu',
            'Hàm doanh thu là',
            [
              T`TR(P)=P\cdot Q_D(P)=P(${f})=@a P-@bP^{${degree}}`,
              T`(P^n)'=nP^{n-1}`,
              T`\begin{aligned}
              TR'(P)&=(@a P-@bP^{${degree}})'\\
              &=@a(P)'-@b(P^{${degree}})'\\
              &=@a\cdot1-@b\cdot ${degree}P^{${degree}-1}\\
              &=@a-${degree}\cdot @b${pow}.
              \end{aligned}`,
              T`\begin{aligned}
              TR'(P)=0 &\iff @a-${degree}\cdot @b${pow}=0\\
              &\iff ${degree}\cdot @b${pow}=@a\\
              &\iff ${rootEquation}.
              \end{aligned}`,
              T`TR'(P)>0\ (0\le P<${price}),\qquad TR'(P)<0\ (P>${price})`,
            ],
            T`Nhân P vào từng hạng của hàm cầu. Giữ hệ số @a và @b khi lấy đạo hàm từng lũy thừa của P.`,
            T`Thế $(P)'=1$ và $(P^{${degree}})'=${degree}P^{${degree}-1}$, rồi rút gọn. Đặt đạo hàm bằng 0 để tìm giá $P$.`,
          );
          const revenueStep = book.steps.at(-1);
          revenueStep.paperForm = [
            T`TR(P)=P(${f})=@a P-@bP^{${degree}}`,
            T`TR'(P)=@a-${degree}\cdot @b${pow}.`,
            ...revenueStep.form.slice(3),
          ];
          revenueStep.conclusion = T`Vậy doanh thu lớn nhất khi $P=${price}$.`;
        }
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
          'Đạo hàm của hàm cầu',
          'Ta có',
          [T`Q_D'(P)=\left(@a e^{-@k P}\right)'=@a(-@k)e^{-@k P}=-@m e^{-@k P}`],
          'Lấy @a trước e. Hệ số P trong mũ là âm @k, giữ cả dấu trừ.',
          'Nhân @a với @k được @m. Chép nguyên phần mũ.',
        );
        function elasticity() {
          if (rate)
            row(
              'Đổi phần trăm thành số lượng',
              T`Với $P_0=@p$ và mức tăng $r=@r$ (%), ta có`,
              [
                T`\Delta P=P_0\cdot\frac{r}{100}=@p\cdot\frac{@r}{100}=@h`,
                T`\begin{aligned}\Delta Q&\approx Q'(P_0)\Delta P=Q'(@p)\cdot @h\\
                &=-@m e^{-@k\cdot @p}\cdot @h\end{aligned}`,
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
            'Hàm doanh thu là',
            [
              T`TR(P)=P Q_D(P)=P(@a e^{-@k P})=@a P e^{-@k P}`,
              T`TR'(P)=P'(@a e^{-@k P})+P(@a e^{-@k P})'`,
              T`=1\cdot(@a e^{-@k P})+P\cdot(-@m e^{-@k P})`,
              T`TR'(P)=@a e^{-@k P}-@m P e^{-@k P}=@a e^{-@k P}(1-@k P)`,
              T`TR'(P)=0\iff @a e^{-@k P}(1-@k P)=0\iff 1-@k P=0\iff P=\frac{1}{@k}=@z`,
            ],
            'Đạo hàm tích theo hai lượt. Lượt đầu đạo hàm P được 1. Lượt sau giữ P và nhân với đạo hàm lượng vừa tính.',
            '@a và hàm mũ đều dương. Chỉ cần giải ngoặc cuối. Số 1 do đạo hàm P, chia cho @k để tìm @z.',
          );
          const revenueStep = book.steps.at(-1);
          revenueStep.paperForm = [
            revenueStep.form[0],
            T`TR'(P)=@a e^{-@k P}(1-@k P)`,
            revenueStep.form.at(-1),
          ];
          row(
            'Xét dấu và kết luận',
            'Bảng biến thiên',
            T`\begin{array}{c|ccccc}P&0&&@z&&+\infty\\\hline TR'&&+&0&-&\\\hline TR&0&\nearrow&\frac{@a\cdot @z}{e}&\searrow&0\end{array}`,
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
            [
              T`\eta(P)=Q_D'(P)\frac{P}{Q_D(P)}=-@k P`,
              T`\eta(@p)=-@k\cdot @p=@v`,
            ],
            'Khử cùng một hàm mũ ở tử và mẫu. Kết quả là tỷ số phần trăm thay đổi, khác với số sản phẩm ở ý đầu.',
          );
        const demandTitle = rate ? 'Ước lượng mức giảm của lượng cầu' : 'Tính hệ số co giãn và nêu ý nghĩa';
        const revenueTitle = 'Tìm mức giá để doanh thu lớn nhất';
        const demandAnswer = rate
          ? T`Vậy lượng cầu giảm khoảng ${number((a*k*Math.exp(el)*p*rate)/100,2)} sản phẩm.`
          : T`$\eta(@p)=@v$. Giá tăng 1% thì lượng cầu giảm xấp xỉ ${number(-el,5)}%.`;
        const revenueAnswer = T`$TR(P)=@a P e^{-@k P}$. Doanh thu lớn nhất tại $P=@z$.` +
          (i === 15 ? T` $TR_{\max}=\frac{${a*z}}{e}$.` : '');
        const reversed = i === 11;
        const demandStep = book.steps[reversed ? 3 : 1];
        const tableStep = book.steps[reversed ? 2 : 3];
        book.steps[0].part = 'a) ' + (reversed ? revenueTitle : demandTitle);
        book.steps[reversed ? 3 : 2].part = 'b) ' + (reversed ? demandTitle : revenueTitle);
        demandStep.conclusion = demandAnswer;
        tableStep.conclusion = T`Vậy doanh thu lớn nhất khi $P=@z$.`;
        book.answer = (reversed ? `a) ${revenueAnswer}|b) ${demandAnswer}` : `a) ${demandAnswer}|b) ${revenueAnswer}`) +
          (i === 14 ? T` $\eta(@p)=@v$.` : '');
      }
    }

    if (g === 2) {
      const kind = [0, 1, 2, 3, 1, 1, 2, 3, 1, 2, 3, 1, 1, 2, 3, 1][i];
      use(kind - 1);
      const rule = T`f(x)=\sum_{j=0}^n\frac{f^{(j)}(x_0)}{j!}(x-x_0)^j+R_n(x)`;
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
        const offset = r ? T`\left(x-@a\right)` : 'x';
        const poly = deriv
          .map((v, j) => {
            if (!v) return '';
            const coeff = frac(Math.abs(v), [1, 1, 2, 6, 24][j]);
            return (
              (v < 0 ? '-' : '+') + (j && coeff === '1' ? '' : coeff) + (j === 0 ? '' : offset + (j === 1 ? '' : '^' + j))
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
          'Tâm khai triển theo đề là',
          [T`x_0=@a`, T`@k x_0=@k\cdot @a=@t,\quad\sin(@t)=@s,\quad\cos(@t)=@c`],
          'Đề ghi “tại x = @a” nên x₀ = @a.',
          'Bên trong sin có @k nhân x. Thế tâm vào x rồi mới tính sin, cos của @t.',
        );
        book.steps.at(-1).paperForm = [T`x_0=@a`];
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
        book.steps.at(-1).paperForm = [
          T`\begin{aligned}
          f'(x)&=@k\cos(@k x),&f''(x)&=-@b\sin(@k x),\\
          f'''(x)&=-@d\cos(@k x),&f^{(4)}(x)&=@e\sin(@k x).
          \end{aligned}`,
        ];
        deriv.forEach((v, j) => val('v' + j, v, 'Giá trị đạo hàm cấp ' + j + ' tại tâm'));
        row(
          'Thế tâm vào từng dòng',
          'Suy ra',
          [
            T`f(@a)=\sin(@k\cdot @a)=@v0`,
            T`f'(@a)=@k\cos(@k\cdot @a)=@v1`,
            T`f''(@a)=-@b\sin(@k\cdot @a)=@v2`,
            T`f'''(@a)=-@d\cos(@k\cdot @a)=@v3`,
            T`f^{(4)}(@a)=@e\sin(@k\cdot @a)=@v4`,
          ],
          'Các dòng bậc 0, 2, 4 dùng sin là @s. Dòng 1 và 3 dùng cos là @c.',
          'Giữ dấu của hệ số trước hàm khi nhân. Hạng có giá trị 0 chỉ bỏ ở bước rút gọn.',
        );
        row(
          'Chia cho giai thừa',
          'Khai triển tại tâm đã cho,',
          [
            T`\begin{aligned}
            f(x)&=f(x_0)+\frac{f'(x_0)}{1!}(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2\\
            &\quad+\frac{f'''(x_0)}{3!}(x-x_0)^3+\frac{f^{(4)}(x_0)}{4!}(x-x_0)^4+R_4(x).
            \end{aligned}`,
            T`\begin{aligned}
            f(x)&=@v0+\frac{@v1}{1!}${offset}+\frac{@v2}{2!}${offset}^2\\
            &\quad+\frac{@v3}{3!}${offset}^3+\frac{@v4}{4!}${offset}^4+R_4(x).
            \end{aligned}`,
            T`f(x)=${poly}+R_4(x)`,
          ],
          'Mẫu số cố định lần lượt là 2, 2 × 3 = 6, 6 × 4 = 24. Không chia tất cả cho 4.',
          deriv
            .map((v, j) =>
              v && j >= 2
                ? T`Bậc ${j} cho $\frac{${v}}{${[1, 1, 2, 6, 24][j]}}=${frac(v, [1, 1, 2, 6, 24][j])}$.`
                : '',
            )
            .join(' ') + ' R₄(x) là phần dư trong công thức Taylor bậc 4 của bài giảng.',
        );
        book.answer = T`$f(x)=${poly}+R_4(x)$ tại tâm $x_0=@a$.`;
      } else if (kind === 2) {
        const [a, point] = { 2: [1, 1.12], 6: [2, 2.06], 9: [3, 3.18], 13: [4, 3.88] }[i],
          b = 8 - a,
          h = +(point - a).toFixed(4);
        val('a', a, 'Tâm');
        val('b', b, 'Số cộng trong căn');
        val('x', dec(point), 'Điểm cần tính');
        val('h', dec(h), 'Độ lệch');
        const offset = T`\left(x-@a\right)`;
        const atPoint = T`\left(@x-@a\right)`;
        const approx = fix(2 + h / 12 - (h * h) / 288 + (5 * h ** 3) / 20736);
        set(
          'Căn bậc ba · gần đúng',
          T`Viết khai triển Taylor của $f(x)=\sqrt[3]{x+@b}$ tại $x_0=@a$ đến bậc 3 và tính gần đúng $f(@x)$, lấy 5 chữ số thập phân.`,
          rule,
          'Thay điểm cần tính vào căn bậc ba để kiểm tra độ lớn. Phần trình bày phải thay độ lệch vào đa thức.',
        );
        row(
          'Đổi căn thành lũy thừa',
          'Tâm khai triển và hàm số là',
          [T`x_0=@a,\quad f(x)=\sqrt[3]{x+@b}=(x+@b)^{1/3}`, T`x_0+@b=@a+@b=8`],
          'Tâm x₀ = @a lấy từ đề. Thế x₀ vào cả cụm x + @b được 8.',
          'Số cần xấp xỉ @x chưa dùng khi tính đạo hàm tại tâm.',
        );
        book.steps.at(-1).paperForm = [T`x_0=@a,\quad f(x)=\sqrt[3]{x+@b}=(x+@b)^{1/3}`];
        row(
          'Đạo hàm và thế tâm',
          'Ta có',
          [
            T`f(@a)=\sqrt[3]{@a+@b}=2`,
            T`\begin{aligned}
            f'(x)&=\frac13(x+@b)^{-2/3},\\
            f'(@a)&=\frac13(@a+@b)^{-2/3}=\frac1{12}.
            \end{aligned}`,
            T`\begin{aligned}
            f''(x)&=-\frac29(x+@b)^{-5/3},\\
            f''(@a)&=-\frac29(@a+@b)^{-5/3}=-\frac1{144}.
            \end{aligned}`,
            T`\begin{aligned}
            f'''(x)&=\frac{10}{27}(x+@b)^{-8/3},\\
            f'''(@a)&=\frac{10}{27}(@a+@b)^{-8/3}=\frac{5}{3456}.
            \end{aligned}`,
          ],
          'Hạ số mũ xuống nhân rồi trừ 1 để lấy mũ mới. Đạo hàm của cả cụm x + @b bằng 1.',
          T`Viết đạo hàm theo $x$, rồi thế $x=x_0=@a$. Cụm $x+@b$ thành 8. Mũ âm chuyển xuống mẫu và căn bậc ba của 8 bằng 2.`,
        );
        row(
          'Lập đa thức rồi thay độ lệch',
          'Theo công thức Taylor,',
          [
            T`\begin{aligned}
            f(x)&=f(x_0)+\frac{f'(x_0)}{1!}(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2\\
            &\quad+\frac{f'''(x_0)}{3!}(x-x_0)^3+R_3(x).
            \end{aligned}`,
            T`f(x)=2+\frac{1/12}{1!}${offset}+\frac{-1/144}{2!}${offset}^2+\frac{5/3456}{3!}${offset}^3+R_3(x)`,
            T`f(x)=2+\frac{${offset}}{12}-\frac{${offset}^2}{288}+\frac{5${offset}^3}{20736}+R_3(x)`,
            T`f(@x)\approx 2+\frac{${atPoint}}{12}-\frac{${atPoint}^2}{288}+\frac{5${atPoint}^3}{20736}\approx ${approx}`,
          ],
          'Hệ số bậc hai chia thêm 2!, bậc ba chia thêm 3!. Nhân 144 với 2, nhân 3456 với 6.',
          T`Để tính gần đúng, dùng phần đa thức đã rút gọn và bỏ qua phần dư $R_3(x)$. Thế $x=@x$ và $x_0=@a$ vào cả cụm $x-x_0$, được $@x-@a=@h$. Giữ ngoặc khi nhập số âm vào lũy thừa.`,
        );
        book.answer = T`$f(x)=2+\frac{${offset}}{12}-\frac{${offset}^2}{288}+\frac{5${offset}^3}{20736}+R_3(x)$. $f(@x)\approx ${approx}$.`;
      } else {
        const [k, m, t] = { 3: [2, 2025, 1.03], 7: [3, 2026, 1.0003], 10: [4, 50, 1.004], 14: [2, 100, 0.998] }[i],
          coefficient = k * k * m * (m - 1) / 2,
          x = +((t - 1) / k).toFixed(10),
          v = 1 + k * m * x + coefficient * x * x;
        val('k', k, 'Hệ số x');
        val('m', m, 'Số mũ ban đầu');
        val('t', dec(t), 'Cơ số cần xấp xỉ');
        val('x', dec(x), 'Điểm thế vào đa thức');
        val('b', m - 1, 'Số mũ sau đạo hàm một lần');
        set(
          'Maclaurin · lũy thừa lớn',
          T`Cho $f(x)=(@k x+1)^{@m}$. Tìm đa thức Maclaurin bậc hai tại 0. Dùng đa thức đó tính gần đúng $(@t)^{@m}$.`,
          rule,
          'Đề yêu cầu giá trị theo đa thức bậc hai. Với mũ lớn, hãy bấm trực tiếp lũy thừa để xem sai số trước khi kết luận về độ chính xác.',
        );
        row(
          'Lấy đạo hàm tại 0',
          'Tâm Maclaurin theo đề là',
          [
            T`x_0=0,\qquad f(0)=(@k\cdot0+1)^{@m}=1`,
            T`\begin{aligned}
            f'(x)&=${k * m}(@k x+1)^{@b},\\
            f'(0)&=${k * m}(@k\cdot0+1)^{@b}=${k * m}.
            \end{aligned}`,
            T`\begin{aligned}
            f''(x)&=${k * k * m * (m - 1)}(@k x+1)^{${m - 2}},\\
            f''(0)&=${k * k * m * (m - 1)}(@k\cdot0+1)^{${m - 2}}=${k * k * m * (m - 1)}.
            \end{aligned}`,
          ],
          'Lần đầu hạ @m, nhân @k do hàm trong. Lần sau hạ @b và nhân thêm @k.',
          'Thế 0 thì ngoặc bằng 1. Mọi lũy thừa của 1 vẫn là 1.',
        );
        row(
          'Tìm x trước khi thế',
          'Từ công thức Maclaurin,',
          [
            T`T_2(x)=f(0)+\frac{f'(0)}{1!}x+\frac{f''(0)}{2!}x^2`,
            T`T_2(x)=1+\frac{${k * m}}{1!}x+\frac{${k * k * m * (m - 1)}}{2!}x^2=1+${k * m}x+${coefficient}x^2`,
            T`@k x+1=@t\Rightarrow x=\frac{@t-1}{@k}=@x`,
            T`T_2(@x)=1+${k * m}(@x)+${coefficient}(@x)^2=${dec(v)}`,
          ],
          T`Hai lũy thừa cùng có số mũ @m. Cho cả cơ số $@k x+1$ của hàm bằng cơ số cần tính @t, rồi tìm x.`,
          T`Đối chiếu máy, giá trị thật xấp xỉ $${t ** m > 1e7 ? dec(t ** m / 1e25, 5) + '\\cdot10^{25}' : dec(t ** m, 7)}$. ${i === 3 ? 'Đề gốc này cho sai lệch rất lớn. Không viết dấu bằng giữa lũy thừa và kết quả đa thức.' : 'Chênh lệch do bỏ các hạng từ bậc 3 trở đi.'}`,
        );
        book.answer = T`$T_2(x)=1+${k * m}x+${coefficient}x^2$. Theo đa thức bậc hai, giá trị nhận được là $${dec(v)}$.`;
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
              ? 'bán xác định dương'
              : 'bán xác định âm'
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
        (form ? T`f=ax_1^2+2bx_1x_2+dx_2^2,\quad ` : '') +
          T`D=P^{-1}AP,\quad P^{-1}=P^T,\quad A^n=PD^nP^{-1}`,
        T`Kiểm tra tổng $${br(u)}+${br(v)}=${a + d}$ bằng tổng hai ô chéo. Tích $${br(u)}\cdot ${br(v)}=${a * d - b * b}$ phải bằng định thức A.`,
      );
      if (form) {
        row(
          'Đọc hệ số để lập A',
          'So với dạng chuẩn,',
          [
            T`f(X)=X^TAX=a_{11}x_1^2+2a_{12}x_1x_2+a_{22}x_2^2`,
            T`a_{11}=@a,\quad a_{22}=@d,\quad a_{12}=a_{21}=\frac{@c}{2}=@b`,
            T`A=${A}=A^T`,
          ],
          'Ô trên trái lấy hệ số của bình phương thứ nhất. Ô dưới phải lấy hệ số của bình phương thứ hai. Không thấy số trước bình phương thì hiểu là 1.',
          'Hệ số @c đứng trước tích hai ẩn. Hai ô đối xứng cùng tạo ra tích này nên mỗi ô nhận một nửa là @b, giữ cả dấu.',
        );
        if (full) book.steps.at(-1).part = 'a) Chéo hóa trực giao và tính lũy thừa';
        if (mode === 'sign') book.steps.at(-1).part = 'a) Lập ma trận và xét dấu';
      }
      if (param) {
        row(
          'Xét m trước khi thay số',
          mode === 'rank'
            ? 'Hạng bằng 2 khi và chỉ khi định thức khác 0.'
            : 'A khả nghịch khi và chỉ khi định thức khác 0.',
          [T`\det A=@a\cdot @a-m\cdot m=(@a-m)(@a+m)`,
            mode === 'rank' ? T`r(A)=2\iff \det A\ne0\iff m\ne\pm @a` : T`\det A\ne0\iff m\ne\pm @a`],
          'Nhân hai ô chéo rồi trừ tích hai ô ngoài. Tách hiệu hai bình phương. Mỗi thừa số phải khác 0.',
        );
        book.steps.at(-1).part = mode === 'rank' ? 'a) Tìm m để hạng của A bằng 2' : 'a) Tìm m để A khả nghịch và giải hệ';
        if (mode === 'inv')
          row(
            'Tìm X',
            'Với các m vừa tìm,',
            [
              T`A^{-1}=\frac1{\det A}\begin{pmatrix}a_{22}&-a_{12}\\-a_{21}&a_{11}\end{pmatrix}`,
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
        book.steps.at(-1).part = 'b) Chéo hóa trực giao với m đã cho';
      }
      row(
        'Tìm hai trị riêng',
        'Vì A đối xứng nên A chéo hóa trực giao được.',
        [
          T`P_A(\lambda)=\det(A-\lambda I_2)=\det${mat(['@a-\lambda','@b'],['@b','@d-\lambda'])}`,
          diff
            ? T`P_A(\lambda)=\lambda^2-13\lambda+36=(\lambda-4)(\lambda-9)`
            : T`P_A(\lambda)=(@a-\lambda)^2-(@b)^2=(\lambda-(@u))(\lambda-(@v))`,
          T`P_A(\lambda)=0\iff\lambda=@u\ \text{hoặc}\ \lambda=@v`,
          T`\lambda_1=@u,\quad\lambda_2=@v`,
        ],
        'Trừ λ ở hai ô chéo. Hai ô kia giữ nguyên @b. Nhân chéo chính rồi trừ tích chéo phụ.',
        diff
          ? 'Hệ số 13 là 5 + 8. Số 36 là 5 × 8 − 4. Tìm hai số có tổng 13 và tích 36 được 4 và 9.'
          : T`Dùng hiệu hai bình phương. Từ $(@a-\lambda)^2=(@b)^2$ suy ra $@a-\lambda=\pm @b$. Lấy tổng và hiệu của @a với @b, được @u và @v.`,
      );

      const signLine = u * v < 0 ? T`\lambda_1\lambda_2=@t<0`
        : u * v === 0 ? T`(\lambda_1,\lambda_2)=(@u,@v)`
        : T`\lambda_1=@u${u > 0 ? '>' : '<'}0,\quad\lambda_2=@v${u > 0 ? '>' : '<'}0`;
      const writeSign = (includeRank) => {
        row(
          'Kết luận hạng và dấu',
          'Xét các trị riêng vừa tìm.',
          [
            ...(includeRank ? [T`r(A)=r(D)=${rank}`] : []),
            signLine,
          ],
          T`Các trị riêng là @u và @v. ${includeRank ? 'Hạng là số ô khác 0 trên đường chéo D. ' : ''}Dựa vào dấu của hai trị riêng để kết luận dấu của dạng toàn phương.`,
          'Hai trị riêng trái dấu thì dạng toàn phương không xác định dấu. Có trị riêng bằng 0 thì xét dấu của trị riêng còn lại.',
        );
        book.steps.at(-1).conclusion = 'Vậy dạng toàn phương ' + signs + '.';
      };
      if (mode === 'sign') writeSign(false);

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
          T`Với $\lambda_${j}=${tag}$, giải $(A-\lambda_${j}I_2)X=0$.`,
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
        if (mode === 'sign' && j === 1) book.steps.at(-1).part = 'b) Chéo hóa trực giao';
      }
      const V = mat(['@x1', '@x2'], ['@y1', '@y2']),
        D = mat(['@u', 0], [0, '@v']);
      row(
        'Chuẩn hóa từng cột',
        'Hai vectơ trực giao vì',
        [
          T`v_1^Tv_2=@x1\cdot @x2+@y1\cdot (@y2)=0`,
          T`\|v_1\|=\sqrt{@x1^2+@y1^2}=\sqrt{@l},\quad \|v_2\|=\sqrt{@x2^2+(@y2)^2}=\sqrt{@l}`,
          T`e_1=\frac{v_1}{\|v_1\|}=\frac1{\sqrt{@l}}${vec("@x1","@y1")},\quad e_2=\frac{v_2}{\|v_2\|}=\frac1{\sqrt{@l}}${vec("@x2","@y2")}`,
          T`P=(e_1\ e_2)=\frac1{\sqrt{@l}}${V}`,
          T`P^{-1}=P^T,\qquad D=P^{-1}AP=${D}`,
        ],
        'Nhân hai tọa độ trên với nhau, cộng tích hai tọa độ dưới. Kết quả 0 kiểm tra hai cột vuông góc.',
        T`Cột 1 lấy @x1 ở trên, @y1 ở dưới. Dưới căn là $${x * x}+1=@l$. Cột 2 lấy @x2 và @y2. Bình phương cả dấu âm cho cùng tổng.`,
        'Hai độ dài giống nhau nên đưa một hệ số chung ra trước P. Ô đầu của D đi với cột 1 là @u. Ô cuối đi với cột 2 là @v. Hai số 0 ngoài chéo giữ nguyên.',
      );
      if (N) {
        const pow1 = '(@u)^{@n}',
          pow2 = '(@v)^{@n}';
        const sum = pow1+'+'+pow2;
        const difference = pow1+'-'+pow2;
        const powerMatrix = mat([sum,difference],[difference,sum]);
        const powerDiagonal = mat([pow1, 0], [0, pow2]);
        const normalizer = T`\frac{1}{\sqrt{@l}}`;
        row(
          'Nâng lũy thừa',
          'Vì P trực giao nên',
          [
            T`A^n=PD^nP^{-1},\quad D^n=${mat([T`\lambda_1^n`,0],[0,T`\lambda_2^n`])}`,
            T`D^{@n}=${powerDiagonal}`,
            T`A^{@n}=\underbrace{${normalizer}${V}}_{P}\underbrace{${powerDiagonal}}_{D^{@n}}\underbrace{${normalizer}${V}}_{P^{-1}}`,
            T`=\underbrace{${normalizer}\cdot ${normalizer}}_{1/@l}\,${V}${powerDiagonal}${V}`,
            T`=\frac{1}{@l}${mat([pow1, pow2], [pow1, '-' + pow2])}${V}`,
            T`=\frac{1}{@l}${powerMatrix}`,
          ],
          T`Lấy P từ hai cột đã chuẩn hóa. Vì P trực giao nên $P^{-1}=P^T$. Trong bài này P đối xứng nên $P^T=P$. Hai hệ số $${normalizer}$ nhân nhau được $\frac1{@l}$.`,
          'Nhân hàng đầu với cột đầu cho tổng hai lũy thừa. Nhân hàng đầu với cột thứ hai cho hiệu. Dòng dưới đổi chỗ hai kết quả.',
          N % 2
            ? 'Mũ lẻ giữ dấu âm của cơ số. Không bỏ ngoặc trước khi xét dấu.'
            : 'Mũ chẵn làm cơ số âm thành dương. Nếu cơ số bằng 0 thì lũy thừa vẫn bằng 0.',
        );
        const powerStep = book.steps.at(-1);
        powerStep.paperForm = powerStep.form.filter((_, index) => index !== 4);
        book.powerMatrix = powerMatrix;
        if (param || full)
          row(
            'Định thức của lũy thừa',
            'Áp dụng tính chất định thức,',
            [T`\det A=\lambda_1\lambda_2=@u\cdot (@v)=@t`, T`\det(A^{@n})=(\det A)^{@n}=(@t)^{@n}`],
            'Lấy tích hai trị riêng trước. Sau đó nâng cả tích lên mũ @n. Không tính trực tiếp từng số khổng lồ.',
          );
      }
      if (full) {
        writeSign(true);
        book.steps.at(-1).part = 'b) Tìm hạng và xét dấu';
      }
      book.answer =
        T`$P=\frac1{\sqrt{@l}}${V},\ D=${D}$.` +
        (N
          ? T`|$A^{@n}=\frac{1}{@l}${book.powerMatrix}$.`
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
      // Only these two original questions explicitly require Cramer.
      const cramer = i === 2 || i === 4;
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
      book.audit = { A, B, detA, dets, S, D, desired, cramer };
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
          [
            coeff(S[j], 's', j) + '=' + coeff(D[j], 'd', j),
            T`\iff ${names.map((name,k) => T`(${S[j][k]}-(${D[j][k]}))${name}`).join('+')}=${D[j][3]}-(${S[j][3]})`,
            T`\iff ${linear(rows[j], names)}`,
          ],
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
      {
        row(
          'Quy tắc Cramer',
          'Đặt Aⱼ là ma trận nhận được khi thay cột thứ j của A bằng cột B.',
          T`\Delta=\det A,\quad\Delta_j=\det A_j,\qquad
          P_j=\frac{\Delta_j}{\Delta}\quad(\Delta\ne0,\ j=1,2,3)`,
          'Dùng lại ma trận A ban đầu mỗi lần thay cột. Chỉ thay đúng một cột bằng B.',
        );
        for (let h = -1; h < 3; h++) {
          const repl = (r) => r.slice(0, 3).map((v, k) => (k === h ? r[3] : v));
          const m = rows.map(repl),
            t = aug.map(repl);
          const [[a, b, c], [d, e, f], [l, r, s]] = m;
          const down = [[a,e,s],[b,f,l],[c,d,r]];
          const up = [[c,e,l],[a,f,r],[b,d,s]];
          const products = (triples) => triples.map(triple => triple.map(br).join(T`\cdot `)).join('+');
          const sumProducts = (triples) => triples.reduce((sum,[x,y,z]) => sum+x*y*z,0);
          const downTerms = products(down);
          const upTerms = products(up);
          const indices = [0, 1, 2];
          const candidates = ['hàng', 'cột'].flatMap(axis => indices.map(index => ({
            axis, index,
            zeros: indices.filter(other => (axis === 'hàng' ? m[index][other] : m[other][index]) === 0).length,
          })));
          const best = candidates.reduce((current, next) => next.zeros > current.zeros ? next : current);
          const expansion = best.zeros ? best : null;
          const terms = expansion ? indices.flatMap(other => {
            const [rowIndex, colIndex] = expansion.axis === 'hàng' ? [expansion.index, other] : [other, expansion.index];
            const entry = m[rowIndex][colIndex];
            if (!entry) return [];
            const minor = m.filter((_, i) => i !== rowIndex).map(row => row.filter((_, j) => j !== colIndex));
            const [[u,v],[w,z]] = minor;
            const sign = (rowIndex + colIndex) % 2 ? -1 : 1;
            return [{
              entry, sign, minor,
              calculation: T`${sign < 0 ? '-' : '+'}${br(entry)}\bigl(${br(u)}\cdot${br(z)}-${br(v)}\cdot${br(w)}\bigr)`,
              value: sign*entry*(u*z-v*w),
            }];
          }) : [];
          const sym = h < 0 ? '\\Delta' : '\\Delta_' + (h + 1),
            matrixName = h < 0 ? 'A' : 'A_' + (h + 1),
            detBars = mat(...t).replaceAll('pmatrix','vmatrix'),
            res = val(
              'r' + (h + 1),
              det(m),
              h < 0 ? 'Định thức ma trận hệ số' : 'Định thức khi thay cột ' + (h + 1),
            );
          row(
            h < 0 ? 'Tính định thức hệ số' : 'Thay cột ' + (h + 1) + ' bằng B',
            expansion ? T`Khai triển theo ${expansion.axis} ${expansion.index+1}.` : 'Tính định thức theo quy tắc sáu đường chéo Sarrus.',
            [
              ...(h < 0 ? [] : [T`${matrixName}=${mat(...t)}`]),
              T`${sym}=\det ${matrixName}=${detBars}`,
              expansion
                ? T`${sym}=${terms.map(term=>term.calculation).join('').replace(/^\+/,'')}=${res}`
                : T`\begin{aligned}
              ${sym}&=\bigl(${downTerms}\bigr)\\
              &\quad-\bigl(${upTerms}\bigr)\\
              &=${br(sumProducts(down))}-${br(sumProducts(up))}=${res}.
              \end{aligned}`,
            ],
            h < 0
              ? expansion ? 'Chọn hàng hoặc cột có nhiều số 0 để bỏ các tích ứng với hệ số 0.'
                : 'Chép lại hai cột đầu ở bên phải. Huyền đi từ trên trái xuống dưới phải, sắc đi từ dưới trái lên trên phải.'
              : T`Tìm giá ${h + 1} thì thay cột ${h + 1} bằng @a03, @a13, @a23 theo thứ tự. Luôn quay lại A ban đầu trước khi thay cột tiếp theo.`,
            expansion
              ? 'Với mỗi ô khác 0, bỏ hàng và cột chứa ô đó. Tính định thức 2×2 còn lại và giữ dấu vị trí trước tích.'
              : 'Cộng ba tích đường huyền, cộng ba tích đường sắc trong ngoặc riêng. Lấy tổng huyền trừ cả tổng sắc và giữ dấu của từng số.',
          );
          book.steps.at(-1).determinant = {
            expansion, terms,
            downTerms, upTerms,
            copied: T`\begin{array}{ccc|cc}${t.map(r => [...r,r[0],r[1]].join('&')).join('\\\\')}\end{array}`,
          };
        }
        row(
          'Chia cho định thức hệ số',
          T`Do $\Delta\ne0$, hệ có nghiệm duy nhất. Theo Cramer,`,
          P.map((t, j) => T`P_${j + 1}=\frac{\Delta_${j + 1}}{\Delta}=\frac{@r${j + 1}}{@r0}=${t}`),
          'Ba phép chia đều dùng @r0 làm mẫu. Tử lấy định thức đã thay đúng cột giá cần tìm.',
        );
      }
      const gaussStart = book.steps.length;
      {
        let R = rows.map((r) => r.slice()),
          tags = aug;
        row(
          'Lập ma trận bổ sung',
          'Ghép cột B vào bên phải A.',
          T`(A\mid B)=${augmented(tags)}`,
          'Vạch dọc thay cho dấu bằng. Khi nhân hoặc cộng dòng nhớ tính cả ô sau vạch.',
        );
        for (let h = 0; h < 2; h++) {
          if (R[h][h] === 0) {
            const swap = R.findIndex((row, i) => i > h && row[h] !== 0);
            const before = augmented(tags);
            [R[h], R[swap]] = [R[swap], R[h]];
            tags = tags.slice();
            [tags[h], tags[swap]] = [tags[swap], tags[h]];
            row('Đổi chỗ hai dòng', 'Đổi dòng để có hệ số khử khác 0.',
              T`${before}\xrightarrow{d_${h+1}\leftrightarrow d_${swap+1}}${augmented(tags)}`,
              'Đổi cả hai dòng, kể cả cột sau vạch.');
          }
          for (let j = h+1; j < 3; j++) {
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
        }
        row(
          'Đọc ma trận bậc thang',
          'Hệ đã cho tương đương với',
          [T`(R\mid B')=${augmented(tags)}`, T`r(A)=r(A\mid B)=3`, asSystem(R, names)],
          'Có ba trụ khác 0 trước vạch, bằng số ẩn nên nghiệm duy nhất. Hai hạng khác nhau thì vô nghiệm. Cùng hạng nhỏ hơn số ẩn thì vô số nghiệm.',
        );
        for (let j = 2; j >= 0; j--) {
          const terms = R[j].slice(j + 1, 3).flatMap((coefficient, k) =>
            coefficient === 0 ? [] : [[tags[j][j + k + 1], j + k + 1]]);
          const rhs = terms.map(([coefficient, index]) => T`-(${coefficient})P_${index+1}`).join('');
          const substituted = terms.map(([coefficient, index]) => T`-(${coefficient})\cdot(${P[index]})`).join('');
          const numerator = frac(R[j][j] * dets[j], detA);
          row(
            'Thế ngược tìm giá ' + (j + 1),
            'Từ dòng ' + (j + 1) + ', suy ra',
            [
              T`${tags[j][j]}P_${j + 1}=${tags[j][3]}${rhs}${terms.length ? T`=${tags[j][3]}${substituted}=${numerator}` : ''}`,
              T`P_${j + 1}=\frac{${numerator}}{${tags[j][j]}}=${P[j]}`,
            ],
            j === 2
              ? 'Dòng cuối chỉ còn giá thứ ba. Chia vế phải cho hệ số của nó.'
              : 'Thay các giá đã tìm ở dòng dưới. Chuyển từng tích đã biết sang phải bằng cách trừ cả tích, rồi chia cho hệ số còn lại.',
          );
        }
      }
      book.alternative = {
        range: [gaussStart, book.steps.length],
        title: cramer ? 'Tham khảo Gauss · Đề yêu cầu trình bày Cramer' : 'Cách phụ · Giải bằng Gauss',
      };
      if (!priceOnly)
        S.forEach((r, j) => {
          const sub = r
            .map((v, k) => (v === 0 ? '' : k === 3 ? br(v) : T`${br(v)}\cdot(${P[k]})`))
            .filter(Boolean)
            .join('+');
          row(
            'Tính lượng hàng ' + (j + 1),
            'Thay giá vào hàm cung ban đầu.',
            T`Q_${j + 1}=Q_{S_${j + 1}}(${P.join(',')})=${sub}=${val('q' + j, quant[j], 'Lượng cân bằng thứ ' + (j + 1))}`,
            T`Đọc lại $Q_{S_${j + 1}}=${coeff(S[j], 's', j)}$. Chỉ thế các giá có mặt trong dòng.`,
            T`Thử ở cầu $${coeff(D[j], 'd', j)}$ phải được $${quant[j]}$.`,
          );
        });
      book.answer = T`Bộ giá cân bằng $(P_1,P_2,P_3)^T=${vec(...P)}$.` +
        (!priceOnly ? T` Bộ lượng cân bằng $(Q_1,Q_2,Q_3)^T=${vec('@q0', '@q1', '@q2')}$.` : '');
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
        T`S^{-1}(Q_0)=D^{-1}(Q_0)=P_0,\quad PS=P_0Q_0-\int_0^{Q_0}S^{-1}(Q)\,dQ,\quad CS=\int_0^{Q_0}D^{-1}(Q)\,dQ-P_0Q_0`,
        T`fx-580VN X · MENU → Phương trình/Hàm số → Đa thức → bậc 2. Nhập @l, @t và $-@r$ bằng phím (−). Chọn nghiệm dương @q. Kiểm tra thêm $PS+CS=\int_0^{@q}(D-S)\,dQ=${frac(4 * a * q ** 3 + 3 * b * q * q + 4 * d * q ** 3, 24)}$.`,
      );
      row(
        'Cho cung bằng cầu',
        'Theo ký hiệu bài giảng, giá cung và giá cầu đã cho theo Q lần lượt là',
        [
          T`S^{-1}(Q)=${S},\qquad D^{-1}(Q)=${D}`,
          T`S^{-1}(Q)=D^{-1}(Q)\iff ${S}=${D}`,
          T`\iff ${a}Q^2+@t Q+${4 * c}=${h4}-${d}Q^2\iff @l Q^2+@t Q-@r=0`,
        ],
        T`Nhân cả hai vế với 4 để hết mẫu. Bên cung, $4\cdot @a=${a}$, $4\cdot ${b === 4 ? '1' : '@b'}=@t$, $4\cdot @c=${4 * c}$.`,
        T`Bên cầu, $4\cdot @h=${h4}$, hệ số của $Q^2$ thành $-${d}$. Chuyển sang trái được $${a}+${d}=@l$ và $${4 * c}-${h4}=-@r$.`,
      );
      book.steps.at(-1).part = 'a) Tìm giá và sản lượng cân bằng';
      row(
        'Giải phương trình bậc hai',
        'Tính biệt thức và xét hai nghiệm.',
        [
          T`\Delta=@t^2-4\cdot @l\cdot(-@r)=${disc},\qquad Q=\frac{-@t\pm\sqrt{\Delta}}{2\cdot @l}=\frac{-@t\pm @s}{2\cdot @l}`,
          T`Q=@q\ \text{hoặc}\ Q=${frac(-b - s, 2 * l)}<0\ \text{(loại)}.`,
        ],
        'Hệ số trước Q² là @l, trước Q là @t, hằng số là âm @r. Khi nhân hai dấu trừ, tích thành dương.',
        T`Dấu cộng cho $${s - b}\div ${2 * l}=@q$. Dấu trừ cho lượng âm nên loại.`,
      );
      row(
        'Tìm giá tương ứng',
        'Nhận nghiệm không âm làm sản lượng cân bằng.',
        [
          T`Q_0=@q,\qquad P_0=D^{-1}(Q_0)=D^{-1}(@q)=@h-${d === 4 ? '' : '@d\\cdot '}(@q)^2=@p`,
          T`(P_0,Q_0)=(@p,@q)`,
        ],
        T`Thay @q vào Q trong hàm cầu. Kiểm lại bằng hàm cung $S^{-1}(@q)=@a\cdot(@q)^2+@b\cdot @q+@c=@p$.`,
      );
      const psRow = () =>
        row(
          'Thặng dư nhà sản xuất',
          'Thặng dư sản xuất là',
          [
            T`PS=P_0Q_0-\int_0^{Q_0}S^{-1}(Q)\,dQ`,
            T`=@p\cdot @q-\int_0^{@q}\left(${S}\right)\,dQ`,
            T`=@p\cdot @q-\left[${frac(a,12)}Q^3+${frac(b,8)}Q^2+@c Q\right]_0^{@q}`,
            T`=@p\cdot @q-\left(${frac(a,12)}\cdot(@q)^3+${frac(b,8)}\cdot(@q)^2+@c\cdot @q-0\right)=@u`,
          ],
          'Đặt tích giá @p nhân lượng @q trước dấu trừ. Trong tích phân dùng hàm cung và cận từ 0 đến lượng @q.',
          T`Tăng số mũ thêm 1 rồi chia cho số mũ mới. $@a\div3=${frac(a, 12)}$, $${b === 4 ? '1' : '@b'}\div2=${frac(b, 8)}$.`,
          T`Ở cận trên, $@q^3=${q ** 3}$ và $@q^2=${q * q}$. Cận dưới 0 làm cả ba hạng bằng 0.`,
        );
      const csRow = () =>
        row(
          'Thặng dư người tiêu dùng',
          'Thặng dư tiêu dùng là',
          [
            T`CS=\int_0^{Q_0}D^{-1}(Q)\,dQ-P_0Q_0`,
            T`=\int_0^{@q}\left(${D}\right)\,dQ-@p\cdot @q`,
            T`=\left[@h Q-${frac(d,12)}Q^3\right]_0^{@q}-@p\cdot @q`,
            T`=\left(@h\cdot @q-${frac(d,12)}\cdot(@q)^3-0\right)-@p\cdot @q=@v`,
          ],
          'Dùng hàm cầu dưới dấu tích phân. Tính từ 0 đến lượng @q rồi trừ tích giá @p nhân lượng @q.',
          T`Chia hệ số ${d === 4 ? '1' : '@d'} cho 3 để được $${frac(d, 12)}$. Thay @q vào Q và trừ giá trị ở 0.`,
        );
      const surplusStart = book.steps.length;
      if (i === 14) {
        csRow();
        psRow();
      } else {
        psRow();
        csRow();
      }
      book.steps[surplusStart].part = 'b) Tính thặng dư';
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
      const F = T`${E('x')}${C('x')}`;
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
      const ex=E('x'), eb=E('b'), cb=C('b'), sb=S('b');
      const div=t=>a===1?t:T`\frac{${t}}{@a}`;
      const factor=b===a?'':a===1?'@b ':T`\frac{@b}{@a}`;
      const scale=k===1?'':'@k ';
      const sinInt=T`\int_0^b ${ex}${S('x')}\,dx`;
      const first=a===1?T`1-${eb}${cb}`:div(T`1-${eb}${cb}`);
      const second=T`-${div(eb+sb)}+${factor}I_1`;
      const rhs=T`${a}-${a===1?'':'@a '}${eb}${cb}+${b===1?'':'@b '}${eb}${sb}`;
      row(
        'Thay vô cực bằng cận hữu hạn','Với b > 0, đặt',
        [T`I_1=\int_0^b ${ex}${C('x')}\,dx`,T`I=${scale}\lim_{b\to+\infty}I_1`],
        'Giữ cận dưới 0, thay cận trên vô cực bằng b.',
        k===1?'Tính xong I₁ mới lấy giới hạn.':'Đưa @k ra ngoài. Nhớ nhân lại ở dòng cuối.',
      );
      const dv=T`dv=${ex}\,dx\Rightarrow v=-${div(ex)}`;
      const cosInt=T`\int_0^b ${ex}${C('x')}\,dx`;
      const rule=T`\int_0^b u\,dv=[uv]_0^b-\int_0^b v\,du`;
      const lower=fn=>div(T`e^{0}${fn}(0)`);
      row('Từng phần lần 1','Đặt',
        [T`u=${C('x')}\Rightarrow du=-${b===1?'':'@b '}${S('x')}\,dx`,dv,
         rule,
         T`I_1=\left[-${div(ex+C('x'))}\right]_0^b-\int_0^b\left(-${div(ex)}\right)\left(-${b===1?'':'@b '}${S('x')}\right)dx`,
         T`I_1=\left[-${div(ex+C('x'))}\right]_0^b-${factor}${sinInt}`,
         T`I_1=-${div(eb+cb)}-\left(-${lower('\\cos')}\right)-${factor}${sinInt}`,
         T`I_1=${first}-${factor}${sinInt}`],
        'Đạo hàm cos ra −sin, nhân thêm @b. Lấy nguyên hàm của mũ bằng cách chia cho −@a.',
        'Cận dưới có cos 0 = 1 và e mũ 0 = 1. Trừ giá trị tại 0 nên xuất hiện dấu cộng.');
      row('Từng phần lần 2','Ta còn phải tính tích phân chứa sin. Vì lấy nguyên hàm của hàm mũ được ngay, ta tiếp tục dùng từng phần. Gọi tích phân còn lại là $I_2$.',
        [T`I_2=${sinInt}`,
         T`u=${S('x')}\Rightarrow du=${b===1?'':'@b '}${C('x')}\,dx`,dv,
         T`I_2=\left[-${div(ex+S('x'))}\right]_0^b-\int_0^b\left(-${div(ex)}\right)${b===1?'':'@b '}${C('x')}\,dx`,
         T`I_2=\left[-${div(ex+S('x'))}\right]_0^b+${factor}${cosInt}`,
         T`I_2=-${div(eb+sb)}-\left(-${lower('\\sin')}\right)+${factor}I_1`,
         T`I_2=${second}`],
        'Lấy đúng tích phân sin ở dòng cuối bước trước để gọi là I₂. Giữ hệ số và dấu trừ ở ngoài. Giữ dv như lần đầu, đổi u thành sin.',
        'Sin 0 bằng 0. Tích phân cos vừa xuất hiện chính là I₁ ban đầu.');
      row('Thế I₂ vào I₁','Thay vào biểu thức của I₁, ta được',
        [T`I_1=${first}-${factor}\left(${second}\right)`,
         T`${a===1?'':a*a}I_1=${rhs}-${b===1?'':b*b}I_1`,
         T`${a===1?'':a*a}I_1+${b===1?'':b*b}I_1=${rhs}`,
         T`@s I_1=${rhs}`,
         T`I_1=\frac{${rhs}}{@s}`],
        'Thế cả vế phải của I₂ vào ngoặc.',
        'Chuyển số hạng cuối sang trái. Hệ số của I₁ là '+a*a+' + '+b*b+' = '+sum+'.');
      row('Lấy giới hạn','Suy ra',
        [T`I=${scale}\lim_{b\to+\infty}\frac{${rhs}}{@s}`,
         T`=${scale}\frac{@a-0+0}{@s}= @r`],
        T`Tử số. Khi $b\to+\infty$, $${eb}=\frac{1}{e^{${a === 1 ? '' : '@a'}b}}\to0$. Vì sin và cos luôn nằm trong $[-1,1]$, hai hạng chứa $${eb}$ đều về $0$. Tử tiến về $@a-0+0=@a$.`,
        T`Mẫu số. $@s$ là hằng số dương. Lấy giới hạn của tử chia cho giới hạn của mẫu, được $\frac{@a}{@s}$. ${k === 1 ? '' : T`Nhân lại hệ số $@k$ ở ngoài giới hạn. `}Vậy $I=@r$ là số hữu hạn nên tích phân hội tụ.`,
        T`Khi đổi đề. Nếu mẫu tiến về một số khác $0$, tử về $0$ thì thương về $0$, tử về số hữu hạn thì chia hai số, tử tiến ra vô cực thì xét dấu của tử và mẫu. Nếu mẫu về $0$ còn tử về số khác $0$, xét dấu gần cận để xác định $+\infty$ hay $-\infty$ nếu dấu ổn định. Hai dạng $\frac00$ và $\frac{\infty}{\infty}$ cần tính tiếp. Với phân thức đa thức khi $b\to+\infty$, bậc tử thấp hơn thì ra $0$, cùng bậc thì chia hệ số đầu, bậc tử cao hơn thì xét dấu hai hệ số đầu để biết $+\infty$ hay $-\infty$. Giới hạn hữu hạn thì hội tụ. Giới hạn vô cực hoặc không tồn tại thì phân kỳ.`);
      book.steps.at(-1).conclusion = 'Vậy tích phân suy rộng hội tụ.';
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
    if(g===1 && rank!==1){
      const notation = s => s.replaceAll('\\eta', '\\varepsilon_{yx}').replace(/\bR(?=[=(’′']|\b)/g,'TR').replace(/\bQ(?=[('])/g,'Q_D');
      for(const key of ['answer','check','rule'])item[key]=notation(item[key]);
      for(const step of item.steps){
        step.form=step.form.map(notation);
        if(step.paperForm) step.paperForm=step.paperForm.map(notation);
        step.lead=notation(step.lead);
        if(step.conclusion) step.conclusion=notation(step.conclusion);
      }
    }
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
    if(sheet.classList.contains('liveInk') && !sheet.classList.contains('demandInk')){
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

    function groupInk(formula, captions) {
      const mark = (tex) => traceTerm('demand-group', tex);
      const rendered = traceMath(formula(mark), true).replaceAll('data-trace="demand-group"', 'data-jump="demand-group"');
      const labels = (side, indices) => `<div class="inkLabels ${side}">${indices.map((i) =>
        `<div data-pin="${i}">${captions[i]}</div>`,
      ).join('')}</div>`;
      return `<div class="inkScroll"><div class="inkSheet liveInk demandInk">${labels('north', captions.length > 1 ? [0] : [])}<div class="inkFormula"><div class="eq">${rendered}</div></div>${labels('south', captions.length > 1 ? [1] : [0])}<svg class="inkLines" aria-hidden="true"></svg></div></div>`;
    }

  function guideDiagram(e, j, resolve, text) {
    const {name, form, notes} = e.steps[j];
    const line = i => resolve(form.at(i), false);
    const note = i => text(notes[i]);
    const diagram = (tex, caption) => groupInk(mark => mark(tex), [caption]);
    const pair = (left, right, first, second) => groupInk(
      mark => T`\begin{gathered}${mark(left)}\\${mark(right)}\end{gathered}`, [first, second]);
    const source = (i, label) => `<button type="button" class="demandLink" data-demand="${i ? 'solution-'+i : 'question-source'}">${label} ↗</button>`;
    const previous = source(j, j ? 'Bước '+j : 'Đề bài');
    const given = source(0, 'Đề bài');
    const stepOf = prefix => e.steps.findIndex(step => step.name.startsWith(prefix))+1;
    const from = prefix => {
      const i = stepOf(prefix);
      return source(i, i ? 'Bước '+i : 'Đề bài');
    };
    const tex = t => resolve(t, false);
    if(name.startsWith('Đạo hàm của hàm cầu'))
      return pair(tex(T`Q_D(P)=@a e^{-@k P}`),line(-1),
        given+' Lấy đạo hàm theo P. '+math(tex(T`u=-@k P\Rightarrow u'=-@k`)),note(1));
    if(name.startsWith('Thế giá'))
      return groupInk(mark => tex(T`\varepsilon_{yx}(P)=${mark(T`-@m e^{-@k P}`)}\frac{P}{${mark(T`@a e^{-@k P}`)}}`),
        [previous+' Đặt đạo hàm trước phân số.',given+' Đặt hàm cầu ở mẫu.'])+
        diagram(line(-1),note(1));
    if(name.startsWith('Đổi phần'))
      return pair(line(0),line(1),given+' Giá cũ nhân tỷ lệ tăng để tìm ΔP.',
        previous+' Thế giá cũ vào đạo hàm, nhân với ΔP.');
    if(name.startsWith('Lập doanh'))
      return diagram(line(0),given+' Thế cả hàm cầu vào sau P.')+
        groupInk(mark => tex(T`TR'(P)=${mark(T`P'(@a e^{-@k P})`)}+${mark(T`P(@a e^{-@k P})'`)}`),
          ['Thay cả đạo hàm P bằng 1.', from('Đạo hàm của hàm cầu')+' Thay cả đạo hàm hàm cầu.'])+
        diagram(line(2),note(0))+diagram(line(3),'Đặt cả cụm '+math(tex(T`@a e^{-@k P}`))+' làm nhân tử chung.');
    if(name.startsWith('Tối đa hóa'))
      return diagram(line(0),given+' '+note(0))+diagram(line(2),note(1));
    if(name.startsWith('Thế tâm'))
      return groupInk(mark => tex(T`${mark('@k\\cdot @a')}=${mark('@t')}`), [
        given+' Thế cả tâm x₀ vào đối số của sin và cos.',
        from('Tìm đúng góc')+' Dùng góc đã tính cho cả năm dòng. '+note(0),
      ]);
    if(name.startsWith('Đạo hàm và thế tâm'))
      return groupInk(mark => tex(T`${mark('(x+@b)')} \longrightarrow ${mark('(@a+@b)')}=8`), [
        'Cụm giữ nguyên trong các công thức đạo hàm.',
        given+' Thế tâm x₀ vào x, giữ nguyên số cộng trong căn.',
      ])+diagram(line(1), 'Mũ âm đưa 8 xuống mẫu. Căn bậc ba của 8 bằng 2.');
    if(name.startsWith('Lấy đạo hàm tại 0'))
      return groupInk(mark => tex(T`${mark('(@k x+1)')}\longrightarrow ${mark('(@k\cdot0+1)')}=1`), [
        given+' Giữ cả cụm trong ngoặc khi viết đạo hàm.',
        'Thế x₀ = 0 vào cả cụm. Lũy thừa của 1 vẫn bằng 1.',
      ])+diagram(tex(T`@k\cdot @m,\qquad @k^2\cdot @m\cdot @b`),note(0));
    if(name.startsWith('Chia cho giai'))
      return pair(line(1),line(2),from('Thế tâm')+' Thay cả bộ giá trị đạo hàm vào từng tử số.',note(1));
    if(name.startsWith('Lập đa thức'))
      return diagram(line(1),from('Đạo hàm và')+' Lấy các đạo hàm tại tâm, rồi chia cho giai thừa.')+
        groupInk(mark => tex(T`${mark('(x-x_0)')} \longrightarrow ${mark('(@x-@a)')}=@h`), [
          'Cụm xuất hiện trong cả ba hạng của đa thức đã rút gọn.',
          given+' Điền điểm cần tính trước dấu trừ, tâm sau dấu trừ.',
        ]);
    if(name.startsWith('Tìm x trước')) {
      return '<p><b>Cách nhìn đề.</b> '+note(0)+'</p>'+
        groupInk(mark => tex(T`${mark('@k x+1')}=${mark('@t')}`), [
          given+' Lấy cả cụm trong ngoặc của hàm '+math(tex(T`f(x)=(@k x+1)^{@m}`))+'.',
          given+' Lấy cơ số của số cần tính '+math(tex(T`(@t)^{@m}`))+'.',
        ])+
        diagram(line(2),'Trừ 1 ở hai vế rồi chia cho '+math(tex('@k'))+'.')+
        '<p>Thay '+math(tex('x=@x'))+' vào mọi chữ x trong đa thức '+math('T_2(x)')+', cả hạng bậc một và hạng bậc hai.</p>'+
        diagram(line(-1),math(tex(T`(@t)^{@m}=f(@x)\approx T_2(@x)`))+'.');
    }
    if(name.startsWith('Xét dấu'))
      return pair(tex(T`TR'(P)=0\iff P=@z`),tex(T`TR(@z)=@a\cdot @z\cdot e^{-@k\cdot @z}=\frac{@a\cdot @z}{e}`),
        previous+' Ghi nghiệm ở hàng P, đặt 0 ngay dưới.', 'Thế nghiệm vào cả hai chữ P của TR. Điền ở đỉnh.');
    if(name.startsWith('Tìm vectơ'))
      return pair(line(0),line(2),from('Tìm hai trị')+' '+note(0),note(1));
    if(name.startsWith('Tìm hai trị')) {
      const characteristic = pair(line(0),line(1),previous+' '+note(0),note(1));
      return e.i === 8 ? characteristic : characteristic+
        groupInk(mark => tex(T`(@a-\lambda)^2=(@b)^2
          \Longrightarrow \begin{cases}${mark(T`\lambda_1=@a+(@b)=@u`)}\\${mark(T`\lambda_2=@a-(@b)=@v`)}\end{cases}`), [
          'Cộng ô ngoài đường chéo vào ô chéo.',
          'Trừ ô ngoài đường chéo khỏi ô chéo.',
        ]);
    }
    if(name.startsWith('Kết luận hạng') || name.startsWith('Định thức của'))
      return diagram(line(-1),from('Tìm hai trị')+' '+note(0));
    if(name.startsWith('Viết hệ'))
      return diagram(line(-1),'Lấy ba phương trình ở bước 1–3. '+note(0));
    const sarrus = e.steps[j].determinant;
    if(sarrus) {
      const column = name.match(/\d+/)?.[0];
      const replacedColumn = column ? groupInk(mark => tex(T`B=${mark(vec('@a03','@a13','@a23'))},\qquad ${mark(form[0])}`), [
        from('Viết hệ')+' Đây là cả cột vế phải B.',
        'Chép B vào cột '+column+' của ma trận A. Hai cột kia giữ nguyên.',
      ]) : '';
      if (sarrus.expansion) {
        return replacedColumn+diagram(line(-1),
          'Bỏ các tích có hệ số 0 ở '+sarrus.expansion.axis+' '+(sarrus.expansion.index+1)+'.')+
          sarrus.terms.map(({entry,sign,minor,value}) =>
            groupInk(mark => T`${mark((sign < 0 ? '-' : '+')+br(entry))}\cdot
              ${mark(mat(...minor).replaceAll('pmatrix','vmatrix'))}=${value}`, [
              'Hệ số ở ô đang xét, kèm dấu vị trí.',
              'Định thức còn lại sau khi bỏ hàng và cột chứa ô đó.',
            ])).join('');
      }
      return replacedColumn+
        diagram(tex(sarrus.copied),'Chép hai cột đầu sang phải vạch để đọc sáu đường chéo.')+
        groupInk(mark => T`\begin{aligned}
          &${mark(T`(${sarrus.downTerms})`)}\\
          &-${mark(T`(${sarrus.upTerms})`)}
          \end{aligned}`, [
          'Tổng ba đường huyền ↘.',
          'Trừ cả tổng ba đường sắc ↗.',
        ]);
    }
    if(name.startsWith('Tính lượng'))
      return diagram(line(0),given+' '+note(0)+' Thế bộ giá từ '+from('Chia cho định')+'.');
    if(name.startsWith('Chuẩn hóa'))
      return pair(line(1),line(3),from('Tìm vectơ riêng thứ 1')+' và '+from('Tìm vectơ riêng thứ 2')+' Bình phương hai tọa độ từng vectơ, cộng rồi lấy căn.',
        'Chia từng cột cho độ dài vừa tính.')+
        groupInk(mark => tex(T`D=${mat([mark('@u'),0],[0,mark('@v')])}`), [
          from('Tìm vectơ riêng thứ 1')+' Trị riêng ứng với cột thứ nhất của P.',
          from('Tìm vectơ riêng thứ 2')+' Trị riêng ứng với cột thứ hai của P.',
        ]);
    if(name.startsWith('Thặng dư')) {
      const producer = name.includes('sản xuất');
      return groupInk(mark => tex(T`${producer ? 'PS=' + mark(T`@p\cdot @q`) + '-' : 'CS='}
        ${mark(form[1].slice(form[1].indexOf('\\int'), producer ? undefined : form[1].lastIndexOf('-@p')))}
        ${producer ? '' : '-' + mark(T`@p\cdot @q`)}`),
        producer
          ? [from('Tìm giá tương')+' Tích giá cân bằng nhân sản lượng cân bằng.',
            from('Cho cung')+' Dùng hàm giá cung. Cận trên là lượng cân bằng.']
          : [from('Cho cung')+' Dùng hàm giá cầu. Cận trên là lượng cân bằng.',
            from('Tìm giá tương')+' Tích giá cân bằng nhân sản lượng cân bằng.'])+
        diagram(line(2), 'Lấy nguyên hàm từng hạng. '+note(1))+
        diagram(line(-1), 'Thay lượng cân bằng vào mỗi Q trong nguyên hàm. Trừ giá trị tại 0.');
    }
    if(name.startsWith('Khử ô') || name.startsWith('Đổi chỗ hai dòng')) {
      const transform = form[0].match(/^(.*?)\\xrightarrow\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}(.*)$/);
      if (transform) {
        const [, before, operation, after] = transform;
        return groupInk(mark => tex(T`${mark(before)}\xrightarrow{${operation}}${mark(after)}`), [
          previous+' Lấy nguyên các dòng từ ma trận trước phép đổi. '+note(0),
          'Chép nguyên ma trận sau khi đổi dòng. Tính cả ô sau vạch.',
        ]);
      }
    }
    if(name.startsWith('Thế ngược'))
      return pair(line(0),line(1),from('Đọc ma trận')+' Lấy dòng tương ứng, thế các giá đã tìm từ dưới lên.',
        'Chia vế phải đã rút gọn cho hệ số của giá còn lại.');
    if(name.startsWith('Ghép cung'))
      return pair(line(0),line(1),given+' Đặt cung bằng cầu của cùng sản phẩm.',note(1));
    if(name.startsWith('Từng phần')) {
      const first = name.endsWith('1');
      return pair(line(first ? 0 : 1),line(first ? 1 : 2),from(first ? 'Thay vô' : 'Từng phần lần 1')+' '+note(0),
        'Thế cả cụm u, v và du vào công thức từng phần.')+
        groupInk(mark => T`\left.uv\right|_0^b=${mark('u(b)v(b)')}-${mark('u(0)v(0)')}`, [
          'Thế cận trên b vào cả u và v.',
          'Thế cận dưới 0 vào cả u và v. '+note(notes.length-1),
        ])+
        diagram(line(4),first?'Trong tích phân, âm nhân âm ra dương. Dấu trừ ngoài tích phân vẫn giữ nguyên.':'Trừ một tích âm thành cộng. Tích phân cos có đúng hai cận và hàm ban đầu nên thay bằng I₁.')+
        diagram(line(-2),first?'Thế cận trên và cận dưới vào cụm trong ngoặc vuông. Giữ nguyên tích phân chứa sin.':'Thay x bằng 0 ở cận dưới. Vì sin 0 = 0 nên cả cụm trong ngoặc bằng 0.');
    }
    if(name.startsWith('Thế I₂')) {
      const expression = form[0].match(/^(.*?)\\left\((.*)\\right\)$/);
      if (expression) {
        const [, prefix, replacement] = expression;
        return groupInk(mark => tex(T`${prefix}\left(${mark(replacement)}\right)`), [
          from('Từng phần lần 2')+' Thế nguyên biểu thức của I₂ vào ngoặc.',
        ])+diagram(line(1),(e.audit.a===1?'':'Khử mẫu bằng cách nhân hai vế với '+e.audit.a**2+'. ')+'Nhân hệ số âm ngoài ngoặc với từng hạng. Hạng sin mang dấu cộng, hạng I₁ mang dấu trừ.')+diagram(line(2),note(1))+diagram(line(-1),'Chia cả hai vế cho hệ số đứng trước I₁.');
      }
    }
    if(name.startsWith('Lấy giới hạn'))
      return pair(line(0),line(-1),from('Thế I₂')+' Lấy tử và mẫu từ biểu thức của I₁.',from('Thay vô')+' Dùng công thức liên hệ giữa I và giới hạn của I₁.');
    if(name.startsWith('Chia cho định'))
      return [1,2,3].map(i =>
        groupInk(mark => tex(T`P_${i}=\frac{\Delta_${i}}{\Delta}
          =\frac{${mark('@r'+i)}}{${mark('@r0')}}=@p${i-1}`), [
          from('Thay cột '+i)+' Tử số lấy định thức sau khi thay cột '+i+'.',
          from('Tính định thức hệ số')+' Mẫu số là định thức của A ban đầu.',
        ])).join('');
    if(name.startsWith('Nâng lũy'))
      return pair(line(1),line(2),from('Tìm hai trị')+' Hai trị riêng nằm trên đường chéo. Mũ lấy từ '+given+'.',
        from('Chuẩn hóa')+' '+note(0))+
        diagram(line(3),'Đưa hai hệ số của P và P⁻¹ ra ngoài rồi nhân chúng với nhau.')+
        diagram(line(4),note(1));
    const origin = /^(Tìm đúng|Đổi căn|Đọc hệ số để lập|Thay vô|Cho cung|Tính lượng|Thay tham|Lấy đạo hàm)/.test(name) ? given : previous;
    const index = /^(Chia cho giai|Đọc hệ số để lập)/.test(name) ? 1 : 0;
    if(form.length > index+1 && notes.length > 1)
      return pair(line(index),line(-1),origin+' '+note(0),note(notes.length-1));
    return diagram(line(-1),origin+' '+note(0));
  }
  function demandExample() {
    const m=s=>math(s), demand='1000e^{-0{,}125P}';
    const rule=T`\varepsilon_{yx}=Q_D'(P_0)\frac{P_0}{Q_D(P_0)},\qquad TR(P)=P\cdot Q_D(P)`;
    const q=`<p>Cho biết hàm cầu theo giá P của một loại sản phẩm cho bởi</p><div class="eq">${m('Q=D(P)=')}<span id="demandGiven">${m(demand)}</span></div><p>a) Tính hệ số co giãn của cầu theo giá tại <span id="priceGiven">${m('P=16')}</span> và nêu ý nghĩa.</p><p>b) Tìm mức giá bán để có được doanh thu lớn nhất.</p>`;
    const link=(id,label)=>`<button type="button" class="demandLink" data-demand="${id}">${label} ↗</button>`;
    const arrow = (formula, caption) => groupInk((mark) => mark(formula), [caption]);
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
      &=(-125e^{-0{,}125\cdot16})\frac{16}{1000e^{-0{,}125\cdot16}}\\
      =\frac{-125\cdot16}{1000}=-2.\end{aligned}`],
      'Vậy tại mức giá 16, nếu giá tăng 1% thì lượng cầu giảm khoảng 2%.'
    ],arrow(T`\varepsilon_{yx}=Q_D'(P_0)\frac{P_0}{Q_D(P_0)}`,'Thế '+link('priceGiven','giá 16 ở ý a')+' vào cả ba vị trí của '+m('P_0')+'.')+
      calc(T`\varepsilon_{yx}=Q_D'(16)\cdot\frac{16}{Q_D(16)}`)+
      '<p>Lấy '+m(T`Q_D'(P)=-125e^{-0{,}125P}`)+' từ '+link('dSlope','kết quả bước 1')+'. Thế 16 vào P trong số mũ, rồi đưa kết quả vào chỗ '+m(T`Q_D'(16)`)+' ở trước phân số.</p>'+
      calc(T`Q_D'(16)=-125e^{-0{,}125\cdot16}`)+
      '<p>Lấy '+m(T`Q_D(P)=1000e^{-0{,}125P}`)+' từ '+link('demandGiven','đề bài')+'. Thế 16 vào P trong số mũ, rồi đưa kết quả vào mẫu số.</p>'+
      calc(T`Q_D(16)=1000e^{-0{,}125\cdot16}`)+
      groupInk((mark) => T`\varepsilon_{yx}=(${mark(T`-125e^{-0{,}125\cdot16}`)})\cdot\frac{16}{${mark(T`1000e^{-0{,}125\cdot16}`)}}`, [
        'Cả cụm '+m(T`Q_D'(16)`)+' đặt trước phân số. '+link('dSlope','Đạo hàm ở bước 1'),
        'Cả cụm '+m(T`Q_D(16)`)+' đặt ở mẫu số. '+link('demandGiven','Hàm cầu trong đề'),
      ])+
      calc(T`\varepsilon_{yx}=\frac{-125\cdot16}{1000}=-2`)+
      '<p>Rút gọn cùng thừa số '+m(T`e^{-0{,}125\cdot16}`)+' ở tử và mẫu. Dấu âm ghi “giảm”, độ lớn 2 ứng với 2% khi giá tăng 1%.</p>');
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
      groupInk((mark) => T`TR'(P)=${mark(T`P'\cdot(1000e^{-0{,}125P})`)}+${mark(T`P\cdot(1000e^{-0{,}125P})'`)}`, [
        m(T`u'v`)+'. Đạo hàm P, giữ nguyên hàm cầu.',
        m(T`uv'`)+'. Giữ P, đạo hàm cả hàm cầu. '+link('dSlope','Bước 1'),
      ])+'</li>'+
      '<li><b>Dòng thế đạo hàm.</b> Trong tích đầu, thay '+m("P'")+' bằng 1, nên còn '+m(demand)+'. Trong tích sau, giữ P và thay phần có dấu phẩy bằng phép tính đã làm ở '+link('dSlope','bước 1')+'. Dùng dòng trước khi nhân 1000 với −0,125.'+
      calc(T`(1000e^{-0{,}125P})'=1000(-0{,}125)e^{-0{,}125P}`)+'</li>'+
      '<li><b>Dòng đặt nhân tử chung.</b> Bóc nguyên cụm '+m(demand)+' ở cả hai hạng tử. Hạng đầu còn 1. Hạng sau còn '+m(T`P\cdot(-0{,}125)=-0{,}125P`)+'. Hai phần đó đi vào ngoặc '+m(T`(1-0{,}125P)`)+'.</li>'+
      '<li><b>Dòng tìm P.</b> Chép '+link('dPrime','dòng vừa đặt nhân tử chung')+' vào phương trình '+m(T`TR'(P)=0`)+'. Chia hai vế cho '+m(demand)+' vì cụm này luôn dương. Chuyển −0,125P sang vế phải rồi chia 0,125.'+
      calc(T`1-0{,}125P=0\iff 1=0{,}125P\iff P=\frac{1}{0{,}125}=8`)+'</li></ol>');
    step('Bảng biến thiên',[
      'Bảng biến thiên của hàm doanh thu',
      ['dTable',T`\begin{array}{c|ccccc}P&0&&8&&+\infty\\\hline TR^\prime&&+&0&-&\\\hline TR&0&\nearrow&\dfrac{8000}{e}&\searrow&0\end{array}`],
      'Vậy doanh thu lớn nhất khi giá bán '+m('P=8')+'.'
    ],'<ol><li><b>Hàng P.</b> Kẻ bảng như bên trái. Ghi '+m(T`0,\ 8,\ +\infty`)+'. Số 8 lấy từ '+link('dEight',"TR′(P) = 0 ở bước 3")+'.</li>'+
      '<li><b>Hàng TR′.</b> MENU → Tính toán. Thế 7 và 9 vào chữ P trong '+m(T`1-0{,}125P`)+' ở '+link('dPrime','dòng đạo hàm')+'. Chọn 7 vì nằm giữa 0 và 8, chọn 9 vì lớn hơn 8.'+
      groupInk((mark) => T`\begin{aligned}
      ${mark(T`1-0{,}125\cdot7=0{,}125`)}\\
      ${mark(T`1-0{,}125\cdot9=-0{,}125`)}
      \end{aligned}`, ['Kết quả dương. Điền + bên trái 8.', 'Kết quả âm. Điền − bên phải 8.'])+
      'Ghi 0 ngay dưới 8 vì '+m(T`TR'(8)=0`)+'.</li>'+
      '<li><b>Hàng TR.</b> Dưới dấu + vẽ ↗, dưới dấu − vẽ ↘. Thế cả hai chữ P trong '+m(T`TR(P)=1000Pe^{-0{,}125P}`)+' từ '+link('dTR','bước 3')+'.'+
      groupInk((mark) => T`\begin{aligned}
      TR(0)&=1000\cdot0\cdot e^{-0{,}125\cdot0}=${mark('0')},\\
      TR(8)&=1000\cdot8\cdot e^{-0{,}125\cdot8}=8000e^{-1}=${mark(T`\frac{8000}{e}`)}.
      \end{aligned}`, ['Điền dưới cột P = 0.', 'Điền dưới cột P = 8. '+link('dEight','Nghiệm ở bước 3')])+
      'Ô cuối bên phải ghi 0.</li></ol>'+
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
    const mark = tex => tex.replace(token, (_, key) => '{' + e.vals[key][0] + '}');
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
    const q = para(e.q, false);
    const renderedSteps = e.steps
      .map(({ name, lead, form, notes, part, conclusion, paperForm }, j) => {
        const title = part ? `<h3 class="examPart">${part}</h3>` : '';
        const heading = para(lead, false);
        const expansion = e.steps[j].determinant?.expansion;
        const law = expansion
          ? (expansion.axis === 'hàng'
            ? T`\det M=\sum_{j=1}^{3}m_{ij}(-1)^{i+j}\det M_{ij}`
            : T`\det M=\sum_{i=1}^{3}m_{ij}(-1)^{i+j}\det M_{ij}`)
          : inkRuleFor(name);
        // Keep the source lines intact for the arrows. Some already start with the rule.
        const inlineRule = /^(Đổi căn|Đạo hàm và thế tâm|Lấy đạo hàm tại 0|Đạo hàm của hàm cầu|Lập doanh thu|Tối đa hóa doanh thu|Đổi phần|Chia cho giai|Lập đa thức|Tìm x trước|Thặng dư|Đọc hệ số để lập|Chia cho định|Từng phần|Thế I₂|Lấy giới hạn)/.test(name);
        const paperLines = paperForm ?? (law && !inlineRule && e.g !== 3 &&
          (e.g !== 5 || name === 'Giải phương trình bậc hai') ? [law, ...form] : form);
        const formulas = paperLines.map(t => '<div class="eq tapMath">'+math(mark(t,false),true)+'</div>').join('');
        const diagrams = guideDiagram(e,j,mark,text);
        const rule = law ? '<div class="eq">'+math(law,true)+'</div>' : '';
        const ns = notes.map(note => '<li>'+text(note)+'</li>').join('');
        return `${title}<div class="step samplePower"><div class="stepNo">${j + 1}</div><div class="stepContent"><h4>${name}</h4><div class="stepColumns pair"><div class="paper" id="solution-${j+1}">${heading}${formulas.replaceAll('class="eq tapMath"', 'class="eq tapMath" tabindex="0" role="button" title="Tra công thức của bước này" data-law="' + j + '"')}${conclusion ? para(conclusion) : ''}</div><div class="explain">${inkCoach(e,j,rule+diagrams,ns)}</div></div></div></div>`;
      });
    const steps = e.alternative
      ? renderedSteps.slice(0, e.alternative.range[0]).join('') +
        '<details class="fwhy"><summary>' + e.alternative.title + '</summary>' +
        renderedSteps.slice(...e.alternative.range).join('') + '</details>' +
        renderedSteps.slice(e.alternative.range[1]).join('')
      : renderedSteps.join('');
    return {
      q,
      steps,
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
        T`TR'=Q_D+PQ_D',\qquad TR'=0\iff\varepsilon_{yx}=-1\ (Q_D>0)`,
      ],
      [
        T`f(x)=\sum_{j=0}^{n}\frac{f^{(j)}(x_0)}{j!}(x-x_0)^j+R_n(x)`,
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
        T`\int_0^{+\infty}f(t)\,\mathrm dt=\lim_{x\to+\infty}\int_0^x f(t)\,\mathrm dt`,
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
  function taylorReadingGuide() {
    const m = (tex) => math(tex);
    return `<details class="fwhy" open>
      <summary>Cách nhận dạng đề Taylor và chọn số để thế</summary>
      <p>Đọc hai chỗ trước. Sau chữ “tại” là tâm ${m('x_0')}. Sau chữ “bậc” hoặc “cấp” là số lần đạo hàm cần tính. Maclaurin có tâm ${m('x_0=0')}.</p>
      <ul class="studyList">
        <li><b>Chỉ hỏi khai triển tại một tâm.</b> Thế tâm vào các đạo hàm để lấy hệ số. Giữ ${m('x-x_0')} trong kết quả. <a href="#de-2-1">Xem bài sin</a>.</li>
        <li><b>Đề hỏi trực tiếp ${m('f(1{,}12)')}.</b> Số trong ngoặc chính là ${m('x=1{,}12')}. Với tâm ${m('x_0=1')}, thay cả cụm ${m('x-x_0')} bằng ${m('1{,}12-1=0{,}12')} trong đa thức. <a href="#de-2-4">Xem bài căn bậc ba</a>.</li>
        <li><b>Đề cho một biểu thức cần tính.</b> Tìm ${m('x')} để hàm ${m('f(x)')} có đúng biểu thức đó. Với ${m(T`f(x)=(2x+1)^{2025}`)} và số cần tính ${m(T`(1{,}03)^{2025}`)}, giữ cùng số mũ và cho hai cơ số bằng nhau. Giải ${m('2x+1=1{,}03')} được ${m('x=0{,}015')}, rồi thế số này vào đa thức. <a href="#de-2-5">Xem bài Maclaurin lũy thừa</a>.</li>
      </ul>
      <p><b>Tự kiểm trước khi bấm máy.</b> Thế số ${m('x')} vừa chọn vào <em>hàm gốc</em>. Hàm phải cho đúng biểu thức đề yêu cầu. Sau đó mới thế số ấy vào <em>đa thức</em> để tính gần đúng.</p>
    </details>`;
  }
  function page(e) {
    const { g, rank: k, group: t } = e,
      w = work(e);
    const alt = part(g, k === 1 ? { 1: 3, 2: 2, 3: 9, 4: 3, 5: 2, 6: 2 }[g] : 1);
    return `<div class="fcrumb"><a href="#bang">← Bảng dạng thi</a><a href="#nhom-${g}">15 bài của Câu ${g} →</a></div>
 <div class="fbox ftop"><h2>Câu ${g} · ${t.name}</h2>${numbers(g, k)}</div>
 <article class="exercise fbox"><div class="fcrumb"><div class="fline"><b>Bài ${k}/15</b> ${badge(e)} ${k <= 5 ? ' <b class="frank">Ưu tiên ' + k + '</b>' : ''}</div><button data-do="saved">${svg('Bookmark', 17)} ${hasItem(e, 'saved') ? 'Đã lưu' : 'Lưu bài'}</button></div>
 <div class="fsrc">${e.real ? 'Nguồn' : 'Dựa trên'} · ${srcLink(e.ref)} ${k === 1 ? ' · ' + number(t.pts, 1) + ' điểm' : ''}</div>
 <div class="problem tracedProblem" id="question-source">${w.q}</div>
 ${g === 4 ? `<p><b>Phương pháp.</b> ${e.audit.cramer ? 'Đề yêu cầu Cramer. Gauss nằm ở mục tham khảo.' : 'Đề cho tự chọn. Lời giải chính dùng Cramer, Gauss nằm ở mục cách phụ.'}</p>` : ''}
 <div class="fnote"><b>Nhận biết.</b> ${w.rule?'Ý a dùng giá 16. Ý b tìm giá bán nên giữ P là ẩn.':g===3 && !e.steps.some(step=>step.name==='Đọc hệ số để lập A') ? 'Đề đã cho ma trận A. Nếu đề hỏi hạng theo m, xét định thức trước khi thế m. Khi chéo hóa, ghép mỗi cột vectơ riêng trong P với đúng trị riêng trên đường chéo của D.' : t.tip}</div>
 ${g === 2 ? taylorReadingGuide() : ''}
 <details class="fwhy"><summary>${k <= 5 ? 'Vì sao xếp ưu tiên ' + k + '?' : 'Căn cứ chọn bài'} </summary><p>${e.why}</p>${k === 1 ? '' : sourcePanel(g)}</details>
 <div class="fline"><button class="fbtn" data-do="solve">Xem lời giải từng bước</button><button class="foutline" data-do="answer">Đáp án nhanh</button></div>
 <div class="result" id="fans" hidden>${w.result}</div>
 <section class="fsolution" hidden><div class="fcrumb"><h3>Trình bày bài thi</h3><label class="switch"><input type="checkbox" id="fnotes" ${memo.notes ? 'checked' : ''}><i></i> Giải thích cách ráp số</label></div>
 <details class="fwhy" open><summary>Công thức cần dùng</summary><div class="eq">${math(w.rule || e.rule, true)}</div><small>Nhấn công thức ở cột trình bày để tra công thức liên quan.</small></details>
 <div class="steps ${memo.notes ? '' : 'noNotes'}"><div class="exampleKey" style="${w.rule?'display:none':''}"><b>Khung cố định</b><strong>Cụm đang xét</strong><span>Theo mũi tên để xem cách thế cả cụm.</span></div>
 <div class="copyInfo"><b>Trình bày thi</b><span>Giải thích · Không chép vào bài thi</span></div>${w.steps}</div>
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
