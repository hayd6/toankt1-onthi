'use strict';
// Teaching layer. The paper solution and the calculator checks stay independent.
const beginner = (() => {
  const docs = 'https://support.casio.com/global/vi/fx/manual/fx-580VNX_VI/';
  const refs = {
    CALC: 'function_calculations/using_calc/',
    Table: 'using_calculation_modes/creating_number/',
    'Bất phương trình': 'using_calculation_modes/inequality_calculations/',
    'Equation/Func': 'using_calculation_modes/equation_calculations/',
    'Tích phân': 'function_calculations/integration_calculations/integration.html',
    'Đạo hàm': 'function_calculations/differential_calculations/examples.html',
    'Thiết lập': 'calculation_calculator/configuring_calculator/available.html',
    'Lũy thừa': 'function_calculations/exponential_functions/exponentia.html',
  };
  const num = (x) => (typeof x === 'number' ? String(+x.toFixed(9)) : x);
  const show = (x) => String(num(x)).replaceAll('.', ',').replaceAll('-', '−');
  const paren = (x) => (x < 0 ? '(' + num(x) + ')' : num(x));
  const input = (s) =>
    '<code>' + esc(String(s).replaceAll('*', '×').replaceAll('/', '÷').replaceAll('-', '−')) + '</code>';
  const keys = (s) =>
    s
      .split(' ')
      .map((x) => '<kbd>' + x + '</kbd>')
      .join(' ');
  const screen = {
    Calculate: 'Ptính thường',
    Table: 'Bảng giá trị',
    Inequality: 'Bất Ptrình',
    'Equation/Func': 'Ptrình/HệPtrình',
  };
  const mode = (s) => keys('MENU') + ' → dùng phím mũi tên chọn <b>' + screen[s] + '</b> → ' + keys('=');
  const vietnameseMenu = 'https://bitexedu.com/sachhd/SLIDE-TOAN-THPT-fx580vnx.pdf#page=20';
  const home = mode('Calculate');
  const neg = 'Dấu âm đầu số dùng ' + keys('(−)') + '. Phép trừ giữa hai số dùng ' + keys('−') + '.';
  const rad =
    'Với góc, bấm ' +
    keys('SHIFT MENU') +
    ' (SETUP) → mục đơn vị góc → chọn radian. Nhập π bằng ' +
    keys('SHIFT') +
    ' và phím có chữ π màu vàng. Sau bài này có thể đổi lại đơn vị góc cũ.';
  function shortcuts(txt) {
    const hints = [];
    if (txt.includes('-')) hints.push(neg);
    if (/[.]\d/.test(txt)) hints.push('Dấu phẩy thập phân trên giấy nhập bằng phím chấm.');
    if (txt.includes('e^'))
      hints.push('Gõ e mũ bằng ' + keys('SHIFT ln') + ', nhập cả số mũ rồi bấm ' + keys('→') + ' để ra ngoài.');
    if (txt.replaceAll('e^', '').includes('^'))
      hints.push(
        'Dấu ^ là phím lũy thừa ' +
          keys('x^□') +
          '. Gõ mũ xong bấm ' +
          keys('→') +
          '. Với ^2 dùng luôn ' +
          keys('x²') +
          '.'
      );
    if (txt.includes('√'))
      hints.push('Bấm ' + keys('√') + ' rồi điền cả phần dưới căn và bấm ' + keys('→') + ' để ra ngoài.');
    if (txt.includes('ln('))
      hints.push('Nhấn ' + keys('ln') + ' rồi điền số trong ngoặc, đóng ngoặc bằng ' + keys(')') + '.');
    if (txt.includes('atan')) hints.push('atan là arctan, nhập bằng ' + keys('SHIFT tan') + '.');
    if (/sin|cos|π|atan/.test(txt)) hints.unshift(rad);
    return hints.join(' ');
  }
  function create(e) {
    const notes = e.steps.map(() => ({ help: [], fx: [] }));
    const last = notes.length - 1;
    const find = (...ids) => e.steps.findIndex((s) => ids.includes(s[5]));
    const pos = (i) => {
      if (!notes[i]) throw Error('Thiếu bước ' + e.key + ' / ' + i);
      return i;
    };
    const tips = (i, t) => notes[pos(i)].help.push(t);
    function fx(i, title, body, refsUsed = []) {
      const links = refsUsed
        .map((k) => `<a href="${docs + refs[k]}" target="_blank" rel="noopener noreferrer">${k} ↗</a>`)
        .join(' · ');
      notes[pos(i)].fx.push(
        `<details class="fx"><summary>fx-580VN X · ${esc(title)}</summary><div class="fxGuide">${body}<footer>Thao tác máy · <a href="${docs}" target="_blank" rel="noopener noreferrer">Casio ↗</a> · <a href="${vietnameseMenu}" target="_blank" rel="noopener noreferrer">Menu tiếng Việt (BITEX) ↗</a>${links ? ' · ' + links : ''}</footer></div></details>`
      );
    }
    function calc(i, title, ...lines) {
      const raw = lines.map((l) => l[0]).join(' ');
      const content = lines
        .map(
          ([v, r, why]) =>
            `<li>${why ? inline(why) : ''}<div>${input(v)} ${keys('=')} <strong>→ ${esc(show(r))}</strong></div></li>`
        )
        .join('');
      fx(
        i,
        title,
        `<p>${home}. ${lines.length > 1 ? 'Mỗi dòng là một phép riêng. Bấm <kbd>AC</kbd> trước dòng tiếp theo.' : ''}</p><p>${shortcuts(raw)}</p><ol>${content}</ol><p>Nếu hiện phân số hoặc căn, bấm ${keys('S⇔D')} để so phần thập phân. Giữ nguyên kết quả trong máy đến khi làm tròn theo đề.</p>`,
        raw.includes('^') ? ['Lũy thừa'] : []
      );
    }
    function integral(i, f, l, r, out, after = '') {
      fx(
        i,
        'Kiểm tra tích phân bằng cận gốc',
        `<p>${home}. ${shortcuts(f + l + r)}</p><ol><li>Bấm <kbd>∫</kbd> để mở mẫu tích phân. Nếu màn hình chỉ hiện một dòng, vào <kbd>SHIFT</kbd> <kbd>MENU</kbd> → mục nhập/xuất → chọn dòng đầu (MathI/MathO) rồi mở lại mẫu.</li><li>Dùng các phím mũi tên tới ô hàm, gõ ${input(f)}. Gõ <kbd>x</kbd> tại mọi vị trí của biến tích phân, kể cả khi đề ghi Q hay t. Máy đã có dx.</li><li>Điền ô nhỏ <b>dưới</b> dấu ∫ là ${input(l)}, ô <b>trên</b> là ${input(r)}. Nhấn <kbd>=</kbd> và đợi. Giá trị cần thấy khoảng <strong>${show(out)}</strong>.</li></ol><p>${after} Ghi nguyên hàm và bước thế cận trên giấy. Máy chỉ cho giá trị số.</p>`,
        ['Tích phân', 'Thiết lập']
      );
    }
    function polynomial(i, a, b, c, x1, x2, why) {
      const list = [a, b, c].map((v) => input(num(v)) + ' <kbd>=</kbd>').join(' ');
      fx(
        i,
        'Tìm hai nghiệm bậc hai',
        `<p>${mode('Equation/Func')} → <kbd>2</kbd> Đa thức → <kbd>2</kbd> bậc hai. ${neg}</p><ol><li>Chuyển hết sang trái để bên phải bằng 0. Theo thứ tự bình phương, bậc nhất, số tự do, nhập<div>${list}</div></li><li>Nhấn <kbd>=</kbd> để xem nghiệm rồi <kbd>=</kbd> để xem nghiệm tiếp. Tìm hai giá trị <strong>${show(x1)}</strong> và <strong>${show(x2)}</strong> theo thứ tự bất kỳ.</li><li>${inline(why)}</li></ol>`,
        ['Equation/Func']
      );
    }
    function sign(z, fn, f, letter, upper, reason, minimum = false) {
      const i = alt ? -1 : e.steps.findIndex((s) => s[1].includes('\\nearrow'));
      const idx = i < 0 ? find('peak', 'low', 'sign') : i;
      const [a, b] = [z - 1, z + 1],
        L = show(a),
        R = show(b),
        Z = show(z);
      const pairs = [a, z, b].map((x) => [num(x), show(f(x))]);
      const tested = pairs
        .map(
          ([x, v]) =>
            fn
              .replaceAll('x', '(' + show(x) + ')')
              .replaceAll('*', ' × ')
              .replaceAll('/', ' ÷ ')
              .replaceAll('^2', '²')
              .replaceAll('.', ',')
              .replaceAll('-', ' − ') +
            ' = ' +
            v
        )
        .join(' | ');
      const signs = minimum ? ['−', '+', '↘', '↗', 'nhỏ'] : ['+', '−', '↗', '↘', 'lớn'];
      const [ls, rs, la, ra, ext] = signs;
      tips(
        idx,
        `Kẻ 3 hàng. Hàng đầu ghi ${letter} từ ${minimum ? 'sát 0 bên phải (0 làm mẫu bằng 0)' : '0'} đến ${upper}. Chèn ${Z} ở giữa vì đạo hàm bằng 0 tại đây. ${reason}|Hàng thứ hai dành cho dấu đạo hàm. ${L} = ${Z} − 1 được chọn vì 0 < ${L} < ${Z}. ${R} = ${Z} + 1 được chọn vì ${Z} < ${R} < ${upper}. Chọn hai số cách nghiệm 1 đơn vị chỉ để tính nhanh, vì cả hai đều nằm trong khoảng cần thử. Thay vào ${fn.replaceAll('x', letter).replaceAll('*', '×').replaceAll('/', '÷').replaceAll('^2', '²').replaceAll('.', ',')}.|Thử từng số theo thứ tự từ trái sang phải.|${tested}|Ghi ${ls} ở khoảng bên trái, 0 ngay dưới ${Z} rồi ${rs} ở khoảng bên phải. Các số thử chỉ để dò dấu, không thêm cột cho chúng.|Hàng cuối vẽ ${la} dưới dấu ${ls} rồi ${ra} dưới dấu ${rs}. Dấu dương đi lên, dấu âm đi xuống. Vậy giá trị ${ext} nhất ở ${letter} = ${Z}. Muốn biết giá trị ấy, thay ${Z} vào hàm ban đầu, không thay vào đạo hàm.`
      );
      tips(
        idx,
        'Nếu đề đổi số, xếp tất cả nghiệm của đạo hàm và điểm cần tách miền theo thứ tự tăng dần. Ghi đầu mút trước rồi chọn một số trong từng khoảng. Với hai đầu hữu hạn a và b, dùng (a + b) ÷ 2. Với khoảng kéo dài về bên trái hoặc phải vô cực, lấy mốc hữu hạn trừ 1 hoặc cộng 1. Nếu có nhiều khoảng, CALC từng số thử sẽ dễ hơn vì khoảng cách giữa các số thử có thể khác nhau.'
      );
      tips(
        idx,
        'Ví dụ đổi đề trên đoạn [0, 10], đạo hàm là (x − 2)(x − 5). Hai nghiệm 2 và 5 chia thành (0, 2), (2, 5), (5, 10). Chọn lần lượt (0 + 2) ÷ 2 = 1, (2 + 5) ÷ 2 = 3,5 và (5 + 10) ÷ 2 = 7,5.|Thử 1 được (−1) × (−4) = 4, ghi +. Thử 3,5 được 1,5 × (−1,5) = −2,25, ghi −. Thử 7,5 được 5,5 × 2,5 = 13,75, ghi +. Ghi 0 tại 2 và 5, vẽ lần lượt ↗ ↘ ↗.|Nếu điểm nằm trong miền của hàm nhưng đạo hàm không có tại đó, tách khoảng ở điểm ấy và ghi dấu gạch ở hàng đạo hàm. Nếu chính hàm không có tại đó, tách miền và dùng giới hạn một phía khi cần. Khi tìm lớn nhất hoặc nhỏ nhất trên đoạn kín, so giá trị hàm tại hai đầu với mọi điểm bên trong có thể là cực trị.'
      );
      fx(
        idx,
        'Thử dấu bằng CALC hoặc Bảng giá trị',
        `<p><b>Cách nhanh với CALC</b></p><p>${home}. Phím <kbd>x</kbd> thay cho ${letter}. ${shortcuts(fn + ' ' + a)}</p><ol><li>Nhập ${input(fn)}. Đừng bấm dấu bằng ngay.</li><li>Nhấn <kbd>CALC</kbd>. Khi thấy x?, gõ số bên trái rồi bấm <kbd>=</kbd>. Lặp lại <kbd>CALC</kbd> cho từng dòng.</li></ol>${pairs.map(([x, v], j) => `<div>${keys('CALC')} ${input(x)} ${keys('=')} → <strong>${v}</strong> · ghi ${[ls, '0', rs][j]}</div>`).join('')}<p><b>Muốn xem cả ba dòng</b></p><p>${mode('Table')}. Tại f(x) nhập ${input(fn)} rồi <kbd>=</kbd>. Nếu hỏi g(x), nhập 0 rồi <kbd>=</kbd>. Điền ô bắt đầu ${input(a)} <kbd>=</kbd>, ô kết thúc ${input(b)} <kbd>=</kbd>, ô bước nhảy <code>1</code> <kbd>=</kbd>. Đọc cột f(x). Trở lại Ptính thường khi tính tiếp.</p><p>Giá trị thử chỉ đại diện cho khoảng đã tách đủ nghiệm và điểm không xác định, trên đó biểu thức xét dấu liên tục.</p>`,
        ['CALC', 'Table']
      );
      if (e.key === 'profit-0')
        fx(
          idx,
          'Khi đạo hàm có hai nghiệm · Bất Ptrình',
          `<ol><li>Ví dụ đổi đề ở trên có đạo hàm (x − 2)(x − 5). Nhân ra x² − 5x + 10. Muốn tìm đoạn mang dấu âm thì đặt x² − 5x + 10 &lt; 0.</li><li>${mode('Inequality')} → chọn bậc <kbd>2</kbd> → chọn dòng có dạng ax² + bx + c &lt; 0.</li><li>Nhập <kbd>1</kbd> <kbd>=</kbd> <kbd>(−)</kbd> <kbd>5</kbd> <kbd>=</kbd> <kbd>1</kbd> <kbd>0</kbd> <kbd>=</kbd>. Nếu còn ở bảng hệ số, nhấn thêm <kbd>=</kbd>. Máy cho <strong>2 &lt; x &lt; 5</strong>.</li><li>Chép dấu − vào giữa 2 và 5. Hai nghiệm vẫn ghi 0. Thử một số ở mỗi khoảng còn lại hoặc xét dấu hai thừa số để điền +. Chỉ giữ phần nằm trong miền đề cho.</li></ol>`,
          ['Bất phương trình']
        );
    }
    const { id, key } = e,
      m = e.model || {},
      alt = e.online;
    const Q = alt && id !== 'elastic' ? 'q' : 'Q',
      P = alt ? 'p' : 'P',
      C = alt ? 'C' : 'TC',
      R = alt ? 'R' : 'TR';
    let read = '';
    const kit = { e, m, alt, Q, P, C, R, calc, integral, sign, fx, polynomial, find, tips, last };
    if (['save', 'loan'].includes(id)) read = money(kit);
    if (['profit', 'elastic', 'stock', 'margin', 'taylor'].includes(id)) read = derivative(kit);
    if (['cost', 'surplus', 'willing', 'improper', 'sub', 'parts'].includes(id)) read = area(kit);
    if (['market', 'income', 'shop', 'rank', 'eigen', 'power', 'param'].includes(id) || !id) read = algebra(kit);
    slots(kit);
    conversionSteps(kit);
    const extra = special[key];
    if (extra) {
      if (!read) read = extra[0];
      else tips(extra[3] ?? last, extra[0]);
      if (extra[1]) calc(extra[3] ?? last, extra[1], ...extra[2]);
    }
    const html = `<aside class="readProblem"><b>Đọc đề và lấy số</b>${studyList(read)}${e.help?.values && !e.help.values.includes('|@') ? ' <div class="given">' + studyList(e.help.values) + '</div>' : ''}${examConversionSource(id)}<small class="fxHint">Nhấn vào dòng fx-580VN X trong từng bước để xem phím bấm và kết quả kiểm tra.</small></aside>`;
    return {
      html,
      at(i) {
        const s = notes[i];
        return (s.help.length ? '<div class="walk">' + noteText(s.help.join('|')) + '</div>' : '') + s.fx.join('');
      },
    };
  }
  function money({ m, alt, tips, calc, find, last }) {
    const { a, i, k, unit, mode, target, S, early, P, g, v } = m;
    if (!m.type) return '';
    const r = num(1 + i),
      pay = alt ? 'a' : 'm',
      rate = alt ? 'i' : 'r';
    tips(
      0,
      `Lấy ${show(100 * i)} trên đề chia 100 được ${show(i)}. Đó là ${rate}, phần lãi của một kỳ. Cộng 1 phần vốn được ${show(r)}. Đếm ${k} kỳ cùng đơn vị với lãi suất. Tích lũy về sau thì nhân, quy về hôm nay thì chia cho ${show(r)} mũ số kỳ cách nhau.`
    );
    if (m.type === 'deposit') {
      const start = mode === 'start',
        goal = mode === 'target',
        total = start ? early : S;
      const sum = `${a}*(${r}^${k}-1)/${i}`,
        full = sum + (start ? '*' + r : '');
      tips(
        1,
        `Nhìn lần gửi cuối. ${start ? 'Đầu kỳ nên còn 1 kỳ sinh lãi, số mũ nhỏ nhất là 1. Tính như cuối kỳ rồi nhân thêm ' + show(r) + '.' : 'Cuối kỳ nên còn 0 kỳ, số mũ nhỏ nhất là 0. Khoản ngay trước có 1 kỳ.'} Lần đầu có ${start ? k : k - 1} kỳ sinh lãi. Trong công thức tổng, mũ ${k} đếm số khoản, không lấy mũ lớn nhất của từng khoản.`
      );
      calc(1, 'Tính số dư ' + (start ? 'đầu' : 'cuối') + ' kỳ', [
        full,
        total,
        `${show(a)} là tiền mỗi lần. Trong ngoặc, lấy hệ số tích lũy mũ số lần gửi rồi trừ 1. Chia cho lãi suất đã đổi.`,
      ]);
      if (goal) {
        const val = (target - S) / m.f,
          up = Math.ceil(val * 100) / 100;
        calc(
          last,
          'Kiểm tra hai nấc gửi liền nhau',
          [`(${target}-${sum})/${r}^${k}`, val, 'Mục tiêu trừ số tích lũy đều, chia hệ số tăng của khoản hôm nay.'],
          ...[up - 0.01, up].map((x) => [
            `${num(x)}*${r}^${k}+${sum}`,
            x * m.f + S,
            'So với mục tiêu ' + target + ' triệu.',
          ])
        );
      } else if (mode === 'both')
        calc(
          last,
          'So sánh hai thời điểm gửi',
          [sum + '*' + r, early, 'Số dư đầu kỳ.'],
          [sum + '*' + i, early - S, 'Lấy phần lãi của đúng một kỳ trên số dư cuối kỳ.']
        );
      else
        calc(last, 'Tách riêng tiền lãi', [
          full + '-' + a + '*' + k,
          total - a * k,
          'Lấy số dư trừ số tiền tự nộp.',
        ]);
      return `“${goal ? 'Gửi hôm nay' : start ? 'Đầu mỗi kỳ' : mode === 'both' ? 'Đầu và cuối kỳ' : 'Cuối mỗi kỳ'}” quyết định số kỳ tính lãi. ${goal ? 'Tách hai dòng tiền. Khoản hôm nay chưa biết, còn ' + show(a) + ' triệu là khoản gửi lặp lại.' : pay + ' là số tiền một lần gửi.'} n là số lần gửi đều, mỗi kỳ dài một ${unit}. ${goal ? 'Lấy mục tiêu trừ số dư gửi đều trước khi tìm khoản còn thiếu.' : 'Cộng cả gốc và lãi trước. Đề hỏi riêng lãi thì trừ vốn.'}`;
    }
    if (m.type === 'annuity') {
      const term = `${P}*${i}/(1-1/${r}^${k})`;
      tips(
        find('payment', 'loan'),
        `Tổng giá trị của ${k} khoản trả phải vừa bằng vốn ${P}. Để tìm một khoản, lấy ${P} chia cho hệ số của ${pay}. Số mũ âm nghĩa là nghịch đảo, nên ${show(r)} mũ −${k} nhập thành 1 chia ${show(r)} mũ ${k}.`
      );
      calc(find('payment', 'loan'), 'Tìm tiền trả mỗi kỳ', [
        term,
        a,
        'Gõ cả ngoặc ở mẫu, thiếu ngoặc sẽ chia sai.',
      ]);
      calc(last, 'Kiểm tra tổng lãi', [
        `${k}*(${term})-${P}`,
        k * a - P,
        'Số kỳ nhân khoản trả chưa làm tròn rồi trừ nợ gốc.',
      ]);
      return `Đề cho vay ${P} triệu hôm nay. Đây là vốn gốc, đặt bên trái phương trình. “Trả đều cuối kỳ” nghĩa là ${pay} chưa biết, xuất hiện ${k} lần. Khoản đầu lùi 1 kỳ, khoản cuối lùi ${k} kỳ.`;
    }
    const ratio = `(${num(1 + g)}/${r})`;
    tips(
      1,
      `Mỗi khoản tăng ${show(100 * g)}% nên nhân ${show(1 + g)}, nhưng xa hôm nay thêm một năm nên chia ${show(r)}. Ghép hai thao tác thành công bội. Khoản thứ nhất chưa tăng, chỉ chia ${show(r)} một lần.`
    );
    calc(
      last,
      'Quy tiền thuê về hôm nay',
      [ratio, m.r, 'Công bội bằng hệ số tăng tiền thuê chia hệ số chiết khấu.'],
      [
        `${a}/${r}*(1-${ratio}^${k})/(1-${ratio})`,
        v,
        'Gõ lại tỉ số đầy đủ ở cả hai chỗ. Hai hiệu cùng âm vẫn cho thương dương.',
      ]
    );
    return `Tìm giá trị trả ngay tương đương. Số ${a} là khoản đầu, không phải tổng tiền thuê. ${show(100 * g)}% làm thay đổi tiền trả từng năm, còn ${show(i * 100)}% dùng để quy tiền tương lai về hiện tại.`;
  }
  function derivative({ e, m, alt, tips, calc, find, fx, sign, Q, P, C, R, last }) {
    const { A, b, B, c, F, d, h, k, p, q, l, z, x, r } = m;
    const { type } = m;
    if (e.id === 'profit') {
      const prod = type === 'producer',
        ads = type === 'ads',
        variable = prod ? Q : ads ? 'x' : P;
      const root = prod ? q : ads ? x : p,
        slope = prod ? 2 * B : ads ? 2 * h : 2 * b,
        intercept = prod || ads ? d : B;
      const i = find('peak');
      const eq = `${intercept}-${num(slope)}*x`;
      tips(
        i,
        `Dấu phẩy trên π chỉ đạo hàm theo ${variable}. Số ${intercept} lấy từ hạng chứa ${variable} mũ 1. Hệ số của bình phương là −${show(slope / 2)}, nhân với 2 được −${show(slope)}. Chuyển hạng âm sang phải thành dương rồi chia cho ${show(slope)}.`
      );
      calc(i, 'Tìm mốc chia khoảng', [
        `${intercept}/${num(slope)}`,
        root,
        'Lấy hằng số dương chia cho độ lớn của hệ số đi với ' + variable + '.',
      ]);
      sign(
        root,
        eq,
        (y) => intercept - slope * y,
        variable,
        show(ads ? m.limit : A / b),
        'Đạo hàm là đường thẳng đi xuống, chỉ cắt mức 0 một lần.'
      );
      const out = e.steps.findIndex((s, j) => j > i && s[5] === 'profit');
      if (ads) {
        tips(
          0,
          `Mỗi sản phẩm lãi 0,1 triệu nên nhân lần lượt với ${A}, ${b}, −${c}. Bớt x nghĩa là bớt 1 lần x, vậy hệ số x còn ${show(b / 10)} − 1 = ${d}. Bớt ${F} ở nhóm số tự do, không trừ thêm vào hệ số x.`
        );
        calc(
          out,
          'Đối chiếu từ số sản phẩm',
          [`${A}+${b}*${x}-${c}*${x}^2`, A + b * x - c * x * x, 'Thay chi quảng cáo vào số bán.'],
          [`0.1*(${A}+${b}*${x}-${c}*${x}^2)-${x}-${F}`, l, 'Nhân lãi một sản phẩm rồi trừ cả hai khoản chi.']
        );
        return 'x là tiền quảng cáo, còn số sản phẩm bán được là kết quả của hàm lượng. Tối ưu tiền lãi π theo x. “Biên tại 0” yêu cầu thay 0 vào đạo hàm, khác với tìm nơi đạo hàm bằng 0.';
      }
      if (prod) {
        tips(
          0,
          `MC là chi phí của phần tăng thêm. ${C} là tổng chi phí, nên muốn đi ngược từ MC phải lấy nguyên hàm. ${F} vẫn phải trả khi sản lượng bằng 0. Vì thế chỉ thay 0 sau khi tích phân để lấy hằng số.`
        );
        calc(
          out,
          'Tính giá và thử lại lãi',
          [`${A}-${b}*${q}`, p, 'Thế lượng vừa tìm vào giá bán.'],
          [`${p}*${q}-(${c}*${q}+${h}/2*${q}^2+${F})`, l, 'Doanh thu trừ cả ngoặc tổng chi phí.']
        );
      } else {
        tips(
          0,
          `Lấy thay đổi lượng chia thay đổi giá, tức ${m.gain} chia (−${m.step}). Tại giá ${m.p0} phải ra ${m.q0} chiếc nên số đầu bằng ${m.q0} + ${b} × ${m.p0} = ${A}. Đổi ${F} triệu thành ${1000 * F} nghìn để trừ cùng đơn vị.`
        );
        calc(
          out,
          'Thử giá vừa tìm',
          [`${A}-${b}*${p}`, q, 'Thế giá vào hàm cầu để lấy số chiếc.'],
          [
            `((${p}-${c})*${q}-${F * 1000})/1000`,
            l / 1000,
            'Lãi một chiếc nhân lượng rồi trừ chi phí cố định. Chia 1000 để ra triệu.',
          ]
        );
      }
      const el = find('elastic');
      if (el >= 0)
        calc(el, 'Đọc độ co giãn', [
          `(-1)${prod ? '/' : '*'}${b}*${p}/${q}`,
          ((prod ? -1 / b : -b) * p) / q,
          `Đề hỏi lượng theo giá. Dùng đạo hàm lượng theo giá ${prod ? '−1/' + b : '−' + b}, nhân với giá ${p} rồi chia lượng ${q}. Dấu âm báo giá tăng thì lượng giảm.`,
        ]);
      return `${P} là giá một sản phẩm, ${Q} là lượng bán. ${R} là doanh thu, ${C} là tổng chi phí, π là lợi nhuận. ${prod ? 'Đề viết giá theo lượng nên giữ lượng làm ẩn.' : 'Đề cho giá thay đổi kéo theo số bán, hãy viết lượng theo giá.'} Lấy giá nhân lượng, trừ tất cả chi phí rồi mới tìm đỉnh.`;
    }
    if (type === 'exponential' || type === 'trend') {
      const time = type === 'trend',
        t = time ? m.t : z;
      const eq = time ? `${h}-${k}*(${B}+${h}*x)` : `1-${k}*x`;
      sign(
        t,
        eq,
        (y) => (time ? h - k * (B + h * y) : 1 - k * y),
        time ? 't' : P,
        '+∞',
        `${A} và hàm mũ luôn dương. Bỏ hai thừa số dương khi xét dấu, phần trong ngoặc là bậc nhất nên chỉ có một nghiệm.`
      );
      tips(
        find('product'),
        `Doanh thu là tích hai thừa số. Lượt đầu lấy đạo hàm thừa số đầu, giữ thừa số sau. Lượt hai giữ thừa số đầu, đạo hàm thừa số sau rồi cộng hai lượt. Đạo hàm phần mũ mang theo −${show(k)} vì đó là hệ số của ${time ? 't' : P} trong số mũ.`
      );
      if (time) {
        calc(
          find('sign'),
          'Kiểm tra tháng và doanh thu',
          [`1/${k}-${B}/${h}`, t, 'Giải ngoặc bằng 0 để lấy tháng.'],
          [`${A}*e^(-${k}*${t})*(${B}+${h}*${t})`, m.v, 'Dùng tháng đó cho cả giá và lượng.']
        );
        return `t là số tháng kể từ đầu. Số ${A} là giá khi t bằng 0, ${B} là lượng khi t bằng 0. Lượng tăng ${h} mỗi tháng. Muốn biết tháng thu nhiều nhất, xét tích của giá và lượng, không xét riêng giá.`;
      }
      calc(
        find('elastic'),
        'So hai mức giá',
        [`(-${k})*${m.p0}`, -k * m.p0, 'Co giãn tại giá đề cho, số âm chỉ chiều ngược nhau.'],
        [`1/${k}`, z, 'Giá làm doanh thu lớn nhất.'],
        [`(-${k})*${z}`, -1, 'Tại giá tối ưu, kiểm tra co giãn bằng −1.']
      );
      return `${Q} là lượng cầu, ${P} là giá. Đọc số ${show(k)} ngay sau dấu trừ trên mũ. Đề hỏi co giãn tại một giá thì dùng chính giá đó. Đề hỏi giá tối ưu thì lập ${R} = giá × lượng và tìm nơi đạo hàm doanh thu đổi từ dương sang âm.`;
    }
    if (type === 'stocks') {
      calc(1, 'Lấy nghiệm dương', [`√(${A}/${B})`, z, 'Đặt cả thương dưới căn. Lượng phải dương.']);
      sign(
        z,
        `${B}-${A}/x^2`,
        (y) => B - A / y ** 2,
        Q,
        '+∞',
        `Trên miền dương chỉ có một nghiệm. Mẫu bình phương và thừa số (${Q} + ${z}) luôn dương. Dấu còn lại phụ thuộc ${Q} − ${z}.`,
        true
      );
      const f = (u) => `${A}/${u}+${B}*${u}+${F}`;
      calc(find('inventory'), 'Thử chi phí ở đáy', [
        f(z),
        A / z + B * z + F,
        'Điền cùng một lượng vào cả mẫu số và thừa số sau dấu cộng.',
      ]);
      if (find('elastic') >= 0) {
        tips(
          find('elastic'),
          `Bắt đầu lại ở ${q} tấn theo câu hỏi. Tử số dùng chi phí biên nhân lượng, mẫu dùng tổng chi phí. ${F} chỉ có trong mẫu vì đạo hàm hằng số bằng 0. Hệ số ${m.E < 0 ? 'âm nghĩa là chi phí giảm' : 'dương nghĩa là chi phí tăng'} khi tăng lượng một chút.`
        );
        calc(
          find('elastic'),
          'Từ chi phí sang phần trăm',
          [`${B}-${A}/${q}^2`, m.m, 'Tốc độ thay đổi.'],
          [f(q), m.cost, 'Tổng chi phí tại cùng lượng.'],
          [
            `(${B}-${A}/${q}^2)*${q}/(${f(q)})*${r}`,
            m.E * r,
            `Nhân luôn với ${r}. Đọc kết quả theo %, không nhân thêm 100.`,
          ]
        );
      }
      return `“Ít tốn nhất” là tìm đáy. A là tử số của khoản chia cho lượng, B là số nhân với lượng, F là số đứng riêng. Mức tối ưu tìm từ đạo hàm. ${find('elastic') >= 0 ? 'Ý co giãn dùng lượng đề cho, có thể khác mức tối ưu.' : 'Xử lý điều kiện mới sau khi có phương án ban đầu.'}`;
    }
    if (type === 'margins') {
      const cost = (u) => `${m.a}*${u}^3-${b}*${u}^2+${c}*${u}+${F}`,
        slope = `3*${m.a}*${q}^2-2*${b}*${q}+${c}`;
      tips(
        1,
        `Ở hạng bậc ba lấy 3 nhân ${show(m.a)} được ${show(3 * m.a)}, giữ bình phương. Hạng bậc hai mang dấu trừ nên lấy −2 nhân ${show(b)} được −${show(2 * b)}. Hạng bậc nhất chỉ còn ${c}. Số ${F} đứng riêng mất đi.`
      );
      fx(
        1,
        'Kiểm tra đạo hàm tại mức ban đầu',
        `<p>${home}. Nếu cần mẫu có ô riêng, bấm <kbd>SHIFT</kbd> <kbd>MENU</kbd> → mục nhập/xuất → dòng đầu (MathI/MathO).</p><ol><li>Nhấn ${keys('SHIFT ∫')} để mở mẫu d/dx.</li><li>Ô hàm nhập ${input(cost('x'))}. Dùng phím x thay ${Q}. ${shortcuts(cost('x'))}</li><li>Di chuyển sang ô x =, điền ${q} rồi <kbd>=</kbd>. So với <strong>${show(m.m)}</strong>. Đây là tốc độ, chưa phải số tiền tăng.</li></ol>`,
        ['Đạo hàm']
      );
      calc(
        2,
        'Nhân đúng phần tăng',
        [slope, m.m, 'Thay lượng cũ vào đạo hàm.'],
        [
          `(${slope})*${d}`,
          m.m * d,
          `Nhân với ${show(d * 1000)} ÷ 1000 = ${show(d)} nghìn sản phẩm. Đọc ra triệu đồng.`,
        ]
      );
      calc(
        3,
        'Đổi co giãn ra %',
        [cost(q), m.C, 'Hàm gốc giữ cả số đứng riêng.'],
        [`(${slope})*${q}/(${cost(q)})`, m.E, 'Đạo hàm nhân lượng cũ chia tổng chi phí cũ.'],
        [`(${slope})*${q}/(${cost(q)})*${r}`, r * m.E, `Tăng ${r}% nên nhân ${r} và ghi % sau kết quả.`]
      );
      return `${Q} đếm nghìn sản phẩm. Lấy ${q * 1000} chia 1000 được ${q}. Ký hiệu Δ là mới trừ cũ. Đề cho mức mới thì trừ ${q * 1000} trước, đề cho số tăng thêm thì dùng ngay phần tăng. Hỏi bao nhiêu tiền dùng vi phân, hỏi bao nhiêu % dùng co giãn.`;
    }
    if (type === 'taylor') {
      const u = paren(x),
        sq = m.kind === 'sqrt',
        log = m.kind === 'ln';
      const expr = sq ? `1+${u}/2-${u}^2/8` : log ? `${u}-${u}^2/2+${u}^3/3` : `1+${u}+${u}^2/2+${u}^3/6`;
      tips(
        alt ? 5 : 4,
        `Lắp từng ô theo thứ tự hàm gốc, đạo hàm một, hai${k === 3 ? ', ba' : ''}. ${sq ? 'Ô bình phương lấy −1/4 chia 2, mẫu thành 4 × 2 = 8.' : log ? 'Ô bình phương lấy −1 chia 2. Ô lập phương lấy 2 chia 6, rút còn 1/3.' : 'Các giá trị tại 0 đều là 1. Riêng mẫu lần lượt là 1, 1, 2 và 6.'} Chưa thay số cần tính ở bước này.`
      );
      calc(
        last,
        'So đa thức với giá trị thật',
        [
          expr,
          m.result,
          `Đây là số phải làm tròn đến ${m.places} chữ số sau dấu phẩy. Thay mọi x bằng ${show(x)} kể cả trong lũy thừa.`,
        ],
        [
          sq ? `√(${num(1 + x)})` : log ? `ln(${num(1 + x)})` : `e^(${x})`,
          sq ? Math.sqrt(1 + x) : log ? Math.log(1 + x) : Math.exp(x),
          'Dòng này chỉ để kiểm tra độ gần. Đề yêu cầu dùng đa thức nên chép kết quả dòng đầu.',
        ]
      );
      return `Tâm là điểm tính đạo hàm, ở đây là 0. Bậc ${k} nghĩa là dừng tại đạo hàm cấp ${k}. ${sq || log ? 'Trong ' + (sq ? 'căn' : 'logarit') + ' có 1 + x, lấy ' + show(1 + x) + ' trừ 1' : 'Đọc nguyên số mũ của e'} được ${show(x)}. Giữ số này đến cuối mới thế vào đa thức.`;
    }
    return '';
  }
  function area({ e, m, alt, Q, C, tips, integral, calc, polynomial, find, last }) {
    const { A, q, s, b, c, d, a, x, y, k, p } = m;
    const j = e.i;
    if (e.id === 'surplus') {
      const u = m.demandSquared,
        D = `${A}-${u ? c + '*x^2' : b + '*x'}`,
        S = `${s}+${u ? b + '*x' : c + '*x^2'}`;
      tips(
        0,
        `Chọn vế có bình phương dương sau khi thu gọn. Viết cung trừ cầu bằng 0. Hệ số bình phương là ${show(c)}, hệ số bậc nhất là ${b}. Hằng số bằng ${s} − ${A} = ${s - A}. Nếu đã nhân cả dòng để khử mẫu, cả ba số cùng thay đổi, nghiệm vẫn như nhau.`
      );
      polynomial(
        0,
        c,
        b,
        s - A,
        q,
        -b / c - q,
        `Ẩn là lượng giao dịch. Bỏ nghiệm âm. Thay ${q} vào cả cung lẫn cầu, cả hai phải ra giá ${p}.`
      );
      tips(
        2,
        `CS thuộc người mua. Ở lượng 0, giá sẵn trả là ${A}, cao hơn giá mua ${p}. Đặt cầu trước dấu trừ để hiệu dương. Điền cận trên bằng lượng ${q}, không điền giá ${p}.`
      );
      tips(
        3,
        `PS thuộc người bán. Tại 0, lấy giá bán ${p} trừ giá cung ${s}. Vì trừ cả hàm cung nên dấu cộng trong hàm chuyển thành trừ. Tại ${q} cả hai hiệu giá phải bằng 0.`
      );
      integral(2, D + '-' + p, 0, q, m.cs, 'Đây là CS, đơn vị triệu đồng.');
      integral(3, p + '-(' + S + ')', 0, q, m.ps, 'Đây là PS, đơn vị triệu đồng.');
      return 'D là cầu của người mua, S là cung của người bán. Hai hàm cùng cho giá theo lượng. “Cân bằng” nghĩa là cùng một lượng phải cho cùng giá. Lấy lượng giao điểm làm cận, giá giao điểm làm đường ngang để tính thặng dư.';
    }
    if (e.id === 'willing') {
      const f = m.exp ? `${A}*e^(-x/${q})` : `${A}-x^2/${d}`;
      tips(
        0,
        m.exp
          ? `Chia cả hai vế cho ${A}. Viết 1/e thành e mũ −1. Cùng cơ số e nên −${Q}/${q} = −1. Nhân hai vế với −${q} được ${Q} = ${q}.`
          : `Đưa giá ${p} sang phía ${A} rồi lấy ${A} − ${p} = ${A - p}. Nhân ${d} để bỏ mẫu, được ${q * q}. Lấy căn dương vì đây là lượng.`
      );
      integral(1, f, 0, q, m.W, 'W cộng mức sẵn lòng trả cho từng đơn vị.');
      calc(
        2,
        'Từ tiền sẵn trả sang phần dư',
        [m.exp ? `${A}/e^(1)*${q}` : `${p}*${q}`, m.paid, 'Tiền thực trả bằng giá cố định nhân lượng.'],
        [
          m.exp ? `${A}*${q}*(1-2/e^(1))` : `${A}*${q}-${q}^3/(3*${d})-${p}*${q}`,
          m.W - m.paid,
          'CS là mức sẵn lòng trả W trừ tiền thực trả.',
        ]
      );
      return 'Giá đã cho cố định. Tìm lượng bằng cách cho hàm cầu ngược bằng giá ấy. “Sẵn lòng trả” là toàn bộ diện tích dưới cầu. “Thực trả” là hình chữ nhật giá nhân lượng. “Thặng dư” là phần còn lại.';
    }
    if (m.type === 'costs') {
      tips(
        1,
        `Thay ${Q} = 0 vào nguyên hàm. Phần ${a} nhân 0 mất, nhưng trong ln vẫn còn 0 + ${c}. Đưa ${b} ln(${c}) sang phải bằng dấu trừ để cô lập hằng số.`
      );
      tips(
        2,
        `Lấy mức mới ${y} thay trước, mức cũ ${x} thay sau và trừ cả ngoặc. Khoản cố định ${m.F} xuất hiện hai lần trái dấu nên mất. Hiệu hai ln là ln của thương, tử ${y + c} lấy từ ${y} + ${c}, mẫu ${x + c} lấy từ ${x} + ${c}.`
      );
      integral(last, `${a}+${b}/(x+${c})`, x, y, m.v, 'Kết quả chỉ là tiền tăng thêm.');
      return `MC là đạo hàm của ${C}. Đề hỏi tổng chi phí thì lấy nguyên hàm, gắn hằng số nhờ chi phí tại 0. Đề hỏi tăng thêm từ ${x} lên ${y} thì tích phân trực tiếp MC giữa hai mức đó.`;
    }
    if (e.id === 'sub') {
      if (!m.type) {
        const checks = [
          ['ln(x)/x', 1, 'e^(2)', 2],
          ['sin(x)*√(1+cos(x))', 0, 'π/2', (2 * (2 * Math.SQRT2 - 1)) / 3],
          ['x^3*√(1+x^2)', 0, 1, (2 * Math.SQRT2 + 2) / 15],
        ];
        integral(last, ...checks[j - 7]);
        return [
          'Khoanh ln x. Bên cạnh có dx chia x vừa đủ làm vi phân của ln x. Đổi luôn hai đầu 1 và e² bằng cách lấy ln.',
          'Khoanh phần dưới căn 1 + cos x. Đạo hàm là âm sin x, đề có sin x dương nên thiếu dấu trừ. Đổi thứ tự hai cận để dùng hết dấu trừ.',
          'Tách x³ thành x² nhân x. Ghép x với dx để thay bằng nửa vi phân. Với x² còn dư, lấy biểu thức trong căn trừ 1.',
        ][j - 7];
      }
      const v = alt ? 'u' : 't',
        inside = `(${a}+x^2)`,
        f = {
          log: 'x*ln' + inside,
          inverse: 'x/' + inside + '^2',
          simple: 'x/' + inside,
          root: 'x*√' + inside,
          exp: 'x*e^' + inside,
        }[m.kind];
      tips(
        0,
        `Số ${a} cố định có đạo hàm 0. Bình phương x hạ số 2 xuống còn 2x. Vậy d${v} thay được 2x dx. Đề chỉ có x dx nên chia cả hai bên cho 2. Viết 1/2 ngoài dấu tích phân để khỏi quên.`
      );
      tips(
        1,
        `Lập hai cột, mỗi cột lấy x ở trên thay vào ${a} + x². Cột trái ${a} + 0² = ${a}. Cột phải ${a} + ${b}² = ${m.end}. Khi đã viết d${v}, dùng cặp số mới. Đừng thay x lần nữa.`
      );
      integral(last, f, 0, b, m.result, 'Dùng hàm gốc nên giữ cận gốc, không nhân thêm 1/2.');
      return `Đánh dấu cụm ${a} + x². Xem phần ngoài, có x dx khớp với đạo hàm cụm ấy sau khi chia 2. Gọi cả cụm là ${v}. Giữ nguyên phép toán bọc ngoài cụm, thay ruột trước rồi đổi cận.`;
    }
    if (e.id === 'parts') {
      if (!m.type) {
        integral(
          last,
          ...[
            ['x*ln(x)', 1, 'e^(1)', (Math.exp(2) + 1) / 4],
            ['x^2*e^(x)', 0, 1, Math.E - 2],
            ['6*x*e^(-x)', 0, 2, 6 - 18 * Math.exp(-2), 'Cộng thêm 50 triệu ban đầu được khoảng 53,56 triệu.'],
          ][j - 7]
        );
        return [
          'Có ln x nên ưu tiên chọn nó làm u. Còn x dx là dv. Lấy nguyên hàm x được x²/2, nhân với 1/x còn x/2.',
          'Đạo hàm x² lần đầu còn 2x nên chưa xong. Chọn tiếp 2x làm u, đạo hàm lần hai còn 2. Giữ dấu trừ bên ngoài cả kết quả lần hai.',
          '50 là tiền đã có. Tách 6 ra ngoài tích phân. Lấy t làm u. Phần mũ −t có hệ số −1, chia cho −1 khi lấy nguyên hàm nên v mang dấu âm.',
        ][j - 7];
      }
      const trig = m.type === 'trigPart',
        rev = !!m.R;
      tips(
        find('parts'),
        `Viết hai cột. Bên trái u đi xuống du bằng đạo hàm. Bên phải dv đi xuống v bằng nguyên hàm. Nhân chéo u với v để viết phần trước dấu trừ. Phần sau lấy v nhân du rồi tích phân tiếp. ${trig ? (m.cos ? 'Nguyên hàm cos là sin. Nguyên hàm sin lại là âm cos, chú ý hai dấu trừ.' : 'Nguyên hàm sin là âm cos, nên khi trừ tích phân còn lại sẽ thành cộng.') : 'Trong mũ, hệ số là ' + show(k) + '. Mỗi lần lấy nguyên hàm chia cho ' + show(k) + ' một lần. Vì thế lần hai có mẫu là bình phương hệ số.'}`
      );
      integral(
        last,
        trig ? (m.cos ? 'x*cos(x)' : 'x*sin(x)') : `${m.A}*x*e^(${k}*x)`,
        0,
        trig ? 'π/2' : b,
        trig ? (m.cos ? Math.PI / 2 - 1 : 1) : m.result - m.R,
        rev ? `Đây là phần tăng. Cộng ${m.R} ban đầu để ra ${show(m.result)} triệu.` : ''
      );
      return `${rev ? 'Tốc độ thay đổi phải tích phân từ 0 đến ' + b + ' rồi cộng số ban đầu. ' : ''}Nhớ “nhất log, nhì đa, tam lượng, tứ mũ” để thử chọn u trong tích. Ở đây ${rev ? 't' : 'x'} là đa thức đứng trước ${trig ? 'lượng giác' : 'hàm mũ'} theo thứ tự ưu tiên. Chọn nó làm u để đạo hàm còn 1. Phần kia kèm vi phân làm dv.`;
    }
    if (e.id === 'improper') {
      const phrases = [
        'Đạo hàm của 1 + x² là 2x. Có x dx trên tử nên chia vi phân cho 2. Mẫu bình phương biến thành lũy thừa −2.',
        'Thấy ln x đi kèm dx/x thì gom ngay dx/x làm vi phân. Cận dưới 2 trở thành ln 2, không phải 0.',
        'Lấy cả tổng ở mẫu làm biến. Đạo hàm của số 2 cuối là 0, còn đạo hàm e mũ 2x sinh thêm hệ số 2 nên phải chia 2.',
        'Trong mũ có 1 − x². Nếu đặt cả mũ thì vi phân là −2x dx. Khi x lớn, mũ đi về âm vô cực, phần mũ tiến tới 0.',
        'Thấy e mũ x trên tử và e mũ 2x ở mẫu. Lấy e mũ x làm biến vì bình phương của nó vừa khớp e mũ 2x. Số 4 là 2² trong mẫu arctan.',
        'Gom dx/x thành vi phân ln x. Cận dưới ln của e² bằng 2. Mẫu mới là bình phương biến cộng 2².',
        'Hai số hạng đều có phần giống 1/x ở vô cực. Dùng cùng một cận, ghép hai ln trước khi lấy giới hạn để tránh vô cực trừ vô cực.',
        'Giữ bậc cao nhất. Tử bậc 2, dưới căn bậc 5 nên sau căn là 5/2. Trừ số mũ được −1/2. So sánh với 1 chia căn x.',
        'Gom dx/x thành vi phân của ln x. Cận e thành 1. Mũ mới là −a. Khi a bằng 1 phải tách riêng vì không được chia cho 1 − a bằng 0.',
        'Mỗi mẫu là x cộng một số. Lấy ln từng mẫu rồi ghép hiệu thành ln của thương. Cận trên dùng cùng một chữ, cận dưới thay x bằng 0.',
      ];
      if (j < 7 || j === 9)
        tips(
          0,
          'Dấu ∞ không phải một con số để thay. Tạm chặn ở một số hữu hạn, lấy nguyên hàm rồi lấy giá trị cận trên trừ cả cụm cận dưới. Cuối cùng mới cho cận trên tăng mãi.'
        );
      const checks = [
        ['(1-1/(1+10^2))/2', 50 / 101, 'Chặn tại 10 được gần 0,5. Phần thiếu là 1/(2 × 101).'],
        ['1/ln(2)-1/ln(100)', 1 / Math.log(2) - 1 / Math.log(100), 'Chặn ở 100 vẫn thiếu 1/ln(100).'],
        ['1/(8*3^4)', 1 / 648, 'Mẫu dưới mới bằng 1 + 2. Mũ −4 chuyển xuống mẫu.'],
        ['e^(1)/2', Math.E / 2, 'Phần ở vô cực mất, còn một nửa giá trị mũ tại 0.'],
        ['π/4-atan(1/2)/2', Math.PI / 4 - Math.atan(0.5) / 2, 'Dùng radian cho arctan.'],
        ['π/8', Math.PI / 8, 'Nửa hiệu giữa π/2 và π/4.'],
        ['3*ln(2)/4', 0.75 * Math.log(2), 'Tại cận dưới có 1/4 ln 2 trừ ln 2. Đổi dấu khi trừ cận dưới.'],
        [
          '(100^2+1)*√(100)/√(4*100^5+1)',
          100010 / Math.sqrt(4e10 + 1),
          'Thử tỉ số ở 100 thấy gần 1/2. Kết luận bằng so sánh giới hạn, không suy ra từ một điểm.',
        ],
        ['1/(2-1)', 1, 'Thử a = 2 thuộc nhánh hội tụ. Với a = 1 dùng ln, không bấm chia 0.'],
        ['ln(3)', Math.log(3), 'Cận trên cho ln 1, cận dưới cho ln(1/3).'],
      ];
      calc(last, 'Kiểm tra số sau khi xử lý giới hạn', checks[j]);
      return (
        phrases[j] +
        '|Máy không kết luận hội tụ. Trên giấy phải ghi giới hạn hoặc tiêu chuẩn so sánh rồi mới kết luận.'
      );
    }
  }
  function algebra({ e, m, alt, find, tips, calc, fx, polynomial, last }) {
    const { a, b, d, x, y, p, q, r, k, t, G, h } = m;
    if (e.id === 'eigen') {
      tips(
        0,
        `A là cả bảng số. Trừ λ ở hai ô chéo từ trái trên xuống phải dưới, hai ô kia giữ nguyên. Nhân chéo chính rồi trừ tích chéo phụ. Hệ số đứng trước λ là số đối của ${a} + ${d}. Hằng số là ${a} × ${d} trừ bình phương của ${show(b)}.`
      );
      polynomial(
        1,
        1,
        -m.trace,
        m.det,
        m.lo,
        m.hi,
        'Cả hai nghiệm đều là trị riêng. Giữ cả giá trị âm hoặc 0 nếu có. Mỗi nghiệm phải ghép đúng cột vectơ của nó.'
      );
      const vi = find('vector');
      tips(
        vi,
        'Vectơ riêng có thể nhân với bất kỳ số khác 0. Để thử một cặp, lấy từng hàng của A nhân cột đó. So với cùng cột được nhân từng ô với trị riêng tương ứng.'
      );
      calc(
        vi,
        'Thử vectơ của trị riêng nhỏ',
        [`${a}*${paren(x)}+${paren(b)}*${paren(y)}`, m.lo * x, `Hàng một phải bằng ${show(m.lo)} nhân ${show(x)}.`],
        [`${paren(b)}*${paren(x)}+${d}*${paren(y)}`, m.lo * y, `Hàng hai phải bằng ${show(m.lo)} nhân ${show(y)}.`],
        [
          `√(${paren(x)}^2+${paren(y)}^2)`,
          Math.sqrt(m.norm),
          'Độ dài là số dùng để chia cả hai tọa độ khi chuẩn hóa.',
        ]
      );
      return 'λ là số cần tìm đầu tiên. Với mỗi λ, tìm một cột khác 0, chia cột cho độ dài của chính nó rồi ghép thành P. D ghi các λ theo cùng thứ tự cột. Chữ T nhỏ phía trên P nghĩa là đổi hàng thành cột.';
    }
    if (e.id === 'power') {
      calc(
        0,
        'Kiểm tra hai trị riêng',
        [`${a}+${b}`, p, 'Đi với cột hai số cùng dấu.'],
        [`${a}-${b}`, q, 'Đi với cột hai số trái dấu.']
      );
      tips(
        2,
        `Số mũ chỉ đặt vào hai giá trị ${p} và ${q} trên đường chéo của D. Hai lần chia căn 2 khi nhân P và chuyển vị tạo hệ số 1/2. Ô trên trái lấy tổng hai lũy thừa chia 2, ô trên phải lấy hiệu chia 2.`
      );
      calc(
        2,
        'Thử công thức với mũ 2',
        ...[1, -1].map((s, i) => [
          `(${p}^2${i ? '-' : '+'}${q}^2)/2`,
          (p * p + s * q * q) / 2,
          i ? `Ô ngoài phải bằng 2 × ${a} × ${b}.` : `Ô trên trái phải bằng ${a}² + ${b}².`,
        ])
      );
      if (!m.exponent)
        calc(
          3,
          'Thử dãy tại n = 1',
          [`${a}*${x}+${b}*${y}`, a * x + b * y, 'Hàng 1 nhân vectơ đầu.'],
          [
            `${b}*${x}+${a}*${y}`,
            b * x + a * y,
            'Hàng 2 nhân vectơ đầu. So hai số với công thức dãy khi cho n bằng 1.',
          ]
        );
      return (
        'Kiểm tra trước khi dùng mẹo cộng trừ. Hai ô trên đường chéo chính phải bằng nhau và hai ô còn lại cũng bằng nhau. ' +
        (m.exponent
          ? 'Mũ lớn giữ nguyên dưới dạng lũy thừa. Máy có thể báo tràn nếu cố tính hết.'
          : 'Dãy khởi đầu ở 0. Đi từ 0 đến n phải nhân A đúng n lần rồi nhân cột đầu.')
      );
    }
    if (e.id === 'param') {
      const i = find('minor', 'quad'),
        z = Math.sqrt(r),
        w = Math.floor(z) + 1;
      tips(
        i,
        `Hạng chứa xy trong Q có hệ số 2m do hai ô ngoài cùng góp m. Tích chéo chính ${a} × ${d} = ${r}, chéo phụ m × m = m². Lấy hiệu được ${r} − m². Kẻ trục m, đánh dấu hai mốc âm và dương của căn ${r}.|Thử −${w}, 0 và ${w} lần lượt được ${r - w * w}, ${r} và ${r - w * w}. Ghi −, 0, +, 0, −. Ô đầu ${a} dương nên ở giữa là xác định dương, hai biên bán xác định dương, ngoài hai biên nhận cả hai dấu.`
      );
      calc(
        i,
        'Lấy mốc và thử ba khoảng',
        [`√(${r})`, z, 'Giữ dạng căn chính xác trên giấy, lấy thêm số đối làm mốc trái.'],
        ...[-w, 0, w].map((v) => [`${r}-${paren(v)}^2`, r - v * v, `Thay m = ${v}. Bình phương cả dấu âm nếu có.`])
      );
      if (!m.match && e.i !== 9)
        calc(
          find('inv'),
          'Kiểm tra hai ẩn',
          [
            `(${d}*${m.u}-${m.m}*${m.v})/${m.det}`,
            x,
            'Đổi vị trí hai ô chéo, đổi dấu hai ô ngoài. Lấy hàng đầu nhân vế phải rồi chia định thức.',
          ],
          [`(${a}*${m.v}-${m.m}*${m.u})/${m.det}`, y, 'Làm tương tự hàng thứ hai.']
        );
      return 'm là tham số, x và y là hai biến của dạng toàn phương. Đề hỏi “với m nào” thì giữ chữ m đến khi chia xong khoảng. Chỉ dùng số m cụ thể khi chuyển sang ý cho giá trị ấy.';
    }
    if (e.id === 'income') {
      tips(
        0,
        'Đọc Y = E là thu nhập bằng tổng chi tiêu. Mỗi hàng của hệ ứng với một phương trình. Xếp các ẩn theo cùng thứ tự, viết 0 ở vị trí bị thiếu. Ví dụ Y trừ C cho cặp hệ số 1 và −1.'
      );
      const tax = m.type === 'national',
        tot = tax ? m.B : m.base,
        Y = tax ? m.Y : m.y;
      const eq = tax ? `(${m.C0}+${m.I0}+${G})/(1-${k}*(1-${t}))` : `(${a}+${b}+${G})/(1-${k}-${h})`;
      tips(
        1,
        tax
          ? `Một đồng thu nhập giữ lại ${show(1 - t)} đồng sau thuế. Mỗi đồng giữ lại tiêu ${show(k)}, nên hệ số đi với Y là ${show(1 - t)} × ${show(k)}. Chuyển sang trái bằng phép trừ khỏi 1.`
          : `Y đứng một mình nghĩa là 1 lần Y. Bên phải có ${show(k)} lần Y từ C và ${show(h)} lần Y từ I. Chuyển cả hai sang trái nên lấy 1 − ${show(k)} − ${show(h)} = ${show(m.m)}.`
      );
      calc(1, 'Tìm thu nhập cân bằng', [
        eq,
        Y,
        `Tử là các số đứng riêng cộng thành ${tot}. Mẫu là hệ số Y sau chuyển vế. Phải bọc ngoặc cả tử lẫn mẫu.`,
      ]);
      const v = tax ? (1 - t) * Y : b + h * Y;
      calc(
        2,
        'Thế ngược từng đại lượng',
        [tax ? `(1-${t})*${num(Y)}` : `${b}+${h}*${num(Y)}`, v, tax ? 'Tính thu nhập sau thuế.' : 'Tính đầu tư.'],
        [
          `${tax ? m.C0 : a}+${k}*${num(tax ? v : Y)}`,
          tax ? m.C : a + k * Y,
          'Tính tiêu dùng C. Lấy C cộng đầu tư và G phải trở về Y.',
        ]
      );
      if (e.i < 7)
        calc(
          last,
          'Thay đúng dữ kiện mới',
          tax
            ? [
                `${tot}/(1-${k}*(1-${m.t2}))`,
                m.newY,
                'Chỉ thay thuế suất trong mẫu. Lấy kết quả mới trừ Y cũ để biết tăng giảm.',
              ]
            : [`${m.increase}/${m.m}`, m.increase / m.m, 'Mức tăng G chia hệ số bên trái bằng mức tăng Y.']
        );
      return `Y là thu nhập, C là tiêu dùng, I là đầu tư, G là chi chính phủ. ${tax ? 't là thuế suất. Tính thu nhập sau thuế rồi mới thay vào tiêu dùng.' : 'Cả tiêu dùng và đầu tư phụ thuộc Y. Thế cả hai vào dòng Y trước.'} Các số đứng riêng đi vào tử số, các số đi cùng Y quyết định mẫu số.`;
    }
    e.steps.forEach((s, i) => {
      if (!s.echelon) return;
      const { input: rows, unique, rows: tri, names } = s.echelon;
      const N = names.length;
      const labels = names.map((name) => (!alt && name.startsWith('p_') ? name.toUpperCase() : name));
      const sol = Array(N);
      if (unique)
        for (let z = N - 1; z >= 0; z--) {
          let v = tri[z][N];
          for (let t = z + 1; t < N; t++) v -= tri[z][t] * sol[t];
          sol[z] = v / tri[z][z];
        }
      const fields = rows
        .map((row, z) => `<li>Hàng ${z + 1}<div>${row.map((v) => input(v) + ' <kbd>=</kbd>').join(' ')}</div></li>`)
        .join('');
      const answer = unique
        ? `<p>Nhấn <kbd>=</kbd> sau khi nhập đủ bảng rồi <kbd>=</kbd> để xem tiếp. Đọc theo thứ tự cột, kể cả khi máy đặt tên khác.</p><strong>${labels.map((label, z) => inline('$' + label + '$') + ' = ' + show(sol[z])).join(' · ')}</strong>`
        : '<p>Hệ này không có nghiệm duy nhất. Đọc lại dòng cuối trên giấy để phân biệt vô nghiệm và vô số nghiệm. Máy không trình bày hạng hay đặt tham số thay bạn.</p>';
      tips(
        i,
        `Ở dạng bậc thang, dùng tay che cột sau vạch để đếm hạng A. Mở cột cuối để đếm lại hạng bổ sung. ${unique ? 'Hai hạng bằng số ẩn ' + N + ' nên mỗi ẩn có đúng một giá trị.' : tri.at(-1).at(-1) ? 'Dòng cuối nói 0 bằng ' + tri.at(-1).at(-1) + ', vô lý nên hệ vô nghiệm.' : 'Dòng 0 = 0 không ràng buộc gì. Còn 2 dòng cho 3 ẩn nên chọn một ẩn tự do.'}`
      );
      fx(
        i,
        'Nhập hệ ' + N + ' ẩn theo từng hàng',
        `<p>${mode('Equation/Func')} → <kbd>1</kbd> Hệ phương trình → <kbd>${N}</kbd> ẩn. ${neg}</p><p>Quay về hệ trước khi khử. Nhập hệ số theo thứ tự ${labels.map((v) => inline('$' + v + '$')).join(', ')}, rồi đến số sau dấu bằng. Vắng ẩn gõ 0, chỉ có chữ gõ 1, dấu trừ trước chữ gõ −1.</p><ol>${fields}</ol>${answer}`,
        ['Equation/Func']
      );
      if (unique)
        calc(
          i,
          'Thế nghiệm vào dòng gốc',
          ...rows.map((row, j) => [
            row
              .slice(0, N)
              .map((v, z) => paren(v) + '*' + paren(sol[z]))
              .join('+'),
            row[N],
            `Dòng ${j + 1} phải ra đúng số sau vạch.`,
          ])
        );
    });
    if (e.id === 'shop') {
      if (m.type)
        calc(
          last,
          'Kiểm tiền giảm và doanh thu',
          [`${b}*${y}*${r}/100`, m.cut, 'Chỉ B được giảm. Lấy số B nhân giá B rồi nhân tỉ lệ giảm.'],
          [
            `${a}*${x}+${b}*${y}+${m.c}*${m.z}-${m.cut}`,
            m.full - m.cut,
            'Tổng giá gốc của cả ba loại trừ tiền giảm.',
          ]
        );
      return 'x, y, z là giá một món A, B, C theo đúng thứ tự. Mỗi hóa đơn tạo một dòng. Số món là hệ số, số tiền là vế phải. Đổi về cùng giá gốc trước khi khử.';
    }
    if (m.type === 'prices') {
      calc(
        e.i === 8 ? e.steps.findIndex((s, i) => i > 1 && s[5] === 'market') : last,
        'Từ giá chuyển sang lượng',
        ...[p, q, r].map((v, i) => [
          `2*${v}-${[m.a, m.b, m.c][i]}`,
          [m.s1, m.s2, m.s3][i],
          `Hàng ${i + 1} dùng giá thứ ${i + 1} là ${v}. Thế vào cung rồi so với cầu.`,
        ])
      );
    }
    if (e.id === 'market')
      return 'S là lượng cung, D là lượng cầu, chỉ số nhỏ chỉ mặt hàng. Ghép S và D cùng chỉ số. Dồn các giá sang trái, số đứng riêng sang phải. Đổi vế là đổi dấu. Giải ra giá trước rồi thay vào cung để lấy lượng.';
    if (m.type === 'systems')
      return `A chứa hệ số, m là một ô chưa biết. Khi hỏi khả nghịch, giữ m và khử đến ô cuối để tìm khi nào định thức khác 0. Khi hỏi nghiệm, mới thay m bằng ${m.m} rồi ghép cột vế phải.`;
    return e.i === 9
      ? 'Đây là 3 phương trình nhưng chỉ 2 ẩn. Giữ m như một số cố định. Dùng dòng cuối để loại trường hợp m gây mâu thuẫn, sau đó xét tiếp dòng còn lại.'
      : 'Ghi đúng thứ tự ẩn, ghép vế phải vào cột cuối. Chọn một ô khác 0 làm trụ, dùng dòng chứa trụ để xóa các số bên dưới. Làm phép tính cho cả dòng, kể cả ô sau vạch.';
  }
  // A changed constraint can require different numbers even within the same topic.

  // Explain a symbol where it is first used, then keep repeated steps compact.
  function slots({ e, m, alt, tips, find, Q, P, C, R }) {
    const { a, b, A, B, c, d, q, p, k, F, h } = m;
    const first = (rule, text) => {
      const i = find(rule);
      if (i >= 0) tips(i, text);
    };
    if (!alt) {
      if (m.type === 'deposit') {
        const start = m.mode === 'start';
        first(
          'rate',
          `p trong p% là số trước dấu %, ở đây p = ${show(m.i * 100)}. ${m.mode === 'target' ? 'm₁ là tiền đều, m là khoản bổ sung hôm nay.' : 'm là tiền gửi một lần, T là số dư, L là tiền lãi.'}`
        );
        const u = start ? show(a) + ' × ' + show(1 + m.i) : show(a);
        first(
          start ? 'firstPay' : 'sumQ',
          `Trong tổng cấp số nhân, u₁ là hạng viết đầu tiên, điền ${u}. q là số nhân để chuyển sang hạng kế, điền ${show(1 + m.i)}. n là số hạng, điền ${k}. Số 1 trong 1 − q là hằng số, giữ nguyên.`
        );
      }
      first(
        'present',
        'B là một khoản trả trong tương lai, n đếm số kỳ từ hôm nay đến lúc trả khoản ấy. A có chỉ số B là giá trị hôm nay của riêng khoản B. Dấu âm trên mũ nghĩa là lấy nghịch đảo. Mỗi lần trả có số mũ riêng.'
      );
      if (m.type === 'annuity') {
        first(
          'sumQ',
          `Viết u₁ bằng m chia ${show(1 + m.i)}. Công bội q bằng 1 chia ${show(1 + m.i)} vì mỗi lần trả xa thêm một kỳ. Số hạng n = ${k}. Tổng hiện giá phải bằng số tiền thực vay T = ${m.P}.`
        );
      }
      first(
        'payment',
        'Khoanh cả tử và mẫu. T là gốc tại mốc ngay trước kỳ trả nợ đầu tiên, r là lãi mỗi kỳ đã chia 100, n đếm số khoản thực trả. Hai chỗ (1 + r) mũ n phải giống hệt nhau.'
      );
    }
    if (e.id === 'profit') {
      if (m.type === 'producer')
        first(
          'profit',
          `Đọc chi phí biên như ${c} + ${h} × ${Q}. Sau tích phân, hệ số bình phương của chi phí là ${h} ÷ 2 = ${show(h / 2)}. Trừ chi phí khỏi doanh thu, hệ số bình phương của lãi là −${b} − ${show(h / 2)} = −${show(B)}. Số cuối −${F} mang dấu trừ vì đó là khoản chi.`
        );
      if (m.type === 'retailer')
        first(
          'profit',
          `Giá bán bớt giá vốn ${c} là lãi gộp một chiếc. Nhân với cả ngoặc lượng. Hai phần đi cùng giá có hệ số ${A} và ${c} × ${b}. Phần thứ hai dương vì âm nhân âm. Cộng được ${B}.`
        );
      first(
        'elastic',
        `Ở công thức co giãn, x là giá ${P}, y là lượng ${Q}. Vị trí x₀ điền giá ${p}. Vị trí f(x₀) điền lượng ${q}. Vị trí f′(x₀) dùng tốc độ thay đổi lượng theo giá, không lấy đạo hàm lợi nhuận bằng 0.`
      );
    }
    if (m.type === 'exponential')
      first(
        'elastic',
        `Trong phân số, tử là giá ${m.p0} nhân đạo hàm cầu tại ${m.p0}. Mẫu là lượng cầu tại cùng giá. Cả tử và mẫu đều có ${A} nhân phần mũ giống nhau nên xóa chung, giữ lại −${show(k)} nhân ${m.p0}.`
      );
    if (m.type === 'trend')
      first(
        'relative',
        `Ký hiệu ${R}′/${R} là lấy tốc độ chia cho doanh thu cùng tháng. Phần ${h} chia cho (${B} + ${h}t) luôn nhỏ dần. Sau tháng ${m.t} nó nhỏ hơn ${show(k)} nên hiệu mang dấu âm.`
      );
    if (m.type === 'stocks')
      first(
        'inventory',
        `A chia lượng nghĩa là lấy ${A} chia ${m.z}. B nhân lượng nghĩa là ${B} nhân ${m.z}. Hai số phải bằng nhau ở đáy liên tục của mẫu này. Cuối cùng cộng F = ${F}.`
      );
    if (m.type === 'margins') {
      first(
        'diff',
        `Đọc Δf là tiền tăng, f′ là chi phí biên, x₀ là mức cũ ${q}, Δx là lượng tăng ${show(d)}. Ghép hai thừa số ${show(m.m)} và ${show(d)}. Dấu ≈ nghĩa là chỉ ước lượng vì dùng tốc độ ở mức cũ.`
      );
      first(
        'elastic',
        `Đổi sang câu hỏi phần trăm. Trong công thức, x₀ = ${q}, f(x₀) = ${show(m.C)}, f′(x₀) = ${show(m.m)}. Tử là ${show(m.m)} × ${q}, mẫu là ${show(m.C)}. Dùng ${m.r}% ở ý này thay cho lượng tăng tuyệt đối ý đầu.`
      );
    }
    if (e.id === 'taylor') {
      first(
        'taylor',
        'P là đa thức gần đúng. Chỉ số dưới P là bậc cao nhất cần giữ. Một dấu phẩy trên f là đạo hàm một lần, hai dấu là hai lần. Dấu ! sau số nghĩa là nhân các số nguyên từ 1 đến số đó.'
      );
      if (e.i === 7)
        tips(
          0,
          'Viết căn x là x mũ 1/2. Hạ 1/2 rồi trừ 1 còn −1/2. Lặp lại, hệ số là 1/2 nhân −1/2 bằng −1/4. Mũ còn −3/2. Thay 4 vào được 4 mũ −3/2 bằng 1 chia 2³, nên đạo hàm hai là −1/32.'
        );
      if (e.i === 8)
        tips(
          0,
          'Tại 0, phần mũ bằng 1. Từ 1 nhân −2 ra −2, nhân tiếp −2 ra 4, nhân lần nữa ra −8. Điền hệ số lần lượt 1, −2, 4 chia 2 và −8 chia 6.'
        );
      if (e.i === 9)
        tips(
          0,
          'Mỗi lần đạo hàm tích có dạng (số + x) nhân e mũ x, đạo hàm ngoặc cho 1, phần còn lại vẫn giữ ngoặc cũ. Vì vậy số trong ngoặc tăng thêm 1. Tại 0 thu được 0, 1, 2, 3. Chia lần lượt cho 1, 1, 2, 6.'
        );
    }
    if (['surplus', 'willing'].includes(e.id)) {
      tips(
        0,
        `Hàm cầu ngược cho biết giá khi biết lượng. Nếu gặp ký hiệu D mũ −1, đọc là hàm cầu ngược, đừng lấy 1 chia cho D. Chỉ số 0 đánh dấu cặp lượng ${q} và giá ${show(p)} đang xét, không phải thay lượng bằng 0.`
      );
      if (e.id === 'surplus')
        tips(
          2,
          `Ở tích giá nhân lượng, điền ${p} × ${q} = ${p * q}. Đây là tiền bên mua thực trả và bên bán thực nhận trước thuế. CS trừ khoản này khỏi mức sẵn trả. PS lấy chính khoản này trừ phần dưới đường cung.`
        );
    }
    if (['parts', 'sub', 'improper', 'cost'].includes(e.id)) {
      first(
        'eval',
        'Đọc ngoặc vuông có hai cận là làm hai bản sao của biểu thức bên trong. Bản đầu thay tất cả biến bằng số trên. Bản sau thay bằng số dưới rồi trừ cả bản sau. Nếu cận dưới là 0 vẫn phải tính vì e mũ 0 bằng 1.'
      );
      first(
        'intPow',
        'Gọi số mũ đang thấy là r. Cộng 1 được mũ mới. Chép mũ mới xuống làm mẫu số. Mẫu mới âm thì giữ dấu âm. Nếu mũ cũ bằng −1, chuyển sang ln vì mẫu mới sẽ bằng 0.'
      );
      first(
        'intLog',
        'Tìm phần làm mẫu số. Nếu tử kèm vi phân đúng bằng vi phân mẫu, nguyên hàm là ln trị tuyệt đối của mẫu. Trên đoạn đang tính, đối số dương thì bỏ dấu trị tuyệt đối.'
      );
      first(
        'atan',
        'Trong mẫu tổng hai bình phương, 4 là 2² nên a là 2. Điền cùng số 2 ở hệ số 1/2 và mẫu của đối số trong arctan. Dùng arctan của số rất lớn tiến tới π/2.'
      );
      if (m.type === 'substitute' && m.kind === 'log')
        first(
          'parts',
          'Sau đổi biến chỉ còn ln của biến mới nhân 1. Chọn phần ln để đạo hàm, phần 1 để lấy nguyên hàm. Biến mới nhân nghịch đảo của nó bằng 1 nên tích phân còn lại chỉ là tích phân của 1.'
        );
    }
    if (e.id === 'eigen') {
      first(
        'quadratic',
        `Đổi tên ẩn x trong mẫu thành λ. Đọc theo thứ tự λ², λ, số đứng một mình. a = 1, b = −${m.trace}, c = ${show(m.det)}. Chữ b trong công thức nghiệm là cả hệ số đứng trước λ, khác với số ${show(b)} ở ô ngoài của ma trận.`
      );
      first(
        'normal',
        `Hai vạch hai bên vectơ là độ dài. Lấy căn của tổng hai bình phương. P là bảng ghép các cột đã chia độ dài, cột đầu đi với ${show(m.lo)}, cột sau đi với ${show(m.hi)} trong D.`
      );
    }
    if (e.id === 'power')
      first(
        'normal',
        'P là ma trận ghép các vectơ riêng đã đưa về độ dài 1. D có các trị riêng cùng thứ tự trên đường chéo. Chữ I là ma trận đơn vị, gồm các số 1 trên đường chéo chính và 0 ở chỗ khác.'
      );
    if (e.id === 'param')
      first(
        'inv',
        'Mũ −1 ở A là ma trận nghịch đảo. Trước hết kiểm tra định thức khác 0. Với bảng hai hàng hai cột, đổi chỗ hai số trên chéo chính, đổi dấu hai số còn lại rồi chia mọi ô cho định thức.'
      );
    first(
      'matrix',
      'A là bảng các số nhân với ẩn, X là cột tên ẩn, B là cột kết quả phải thu được. Vạch dọc trong ma trận bổ sung chỉ ngăn cột B. Khi nhân, cộng hoặc đổi dòng phải làm cả phần bên phải vạch.'
    );
    first(
      'elim',
      'Với mũi tên ←, tính phần bên phải rồi điền kết quả vào dòng bên trái. Dòng trụ giữ nguyên. Lấy số đối của ô cần xóa chia cho số trụ cùng cột để ra hệ số cộng. Thử riêng ô đó trước, được 0 mới tính tiếp các ô cùng hàng.'
    );
    first(
      'back',
      'Bắt đầu từ phương trình ít ẩn nhất. Khi đã biết một ẩn, thay đúng giá trị đó vào dòng trên. Trừ các tích đã biết khỏi vế phải rồi chia cho hệ số của ẩn còn lại, kể cả khi hệ số âm.'
    );
    first(
      'mult',
      'Chữ Δ nghĩa là mới trừ cũ. Hệ số nhân cho biết tăng 1 đơn vị G làm Y tăng bao nhiêu đơn vị. Lấy phần tăng thu nhập chia phần tăng chi tiêu, không chia hai mức tổng.'
    );
  }

  const special = {
    'save-3': [
      'Kẻ trục cuối năm 1 đến 5. Đưa tiền A về cuối năm 3 bằng lãi 5%, rồi chuyển cả nhóm qua hai năm 7%. Tiền đầu của B vừa gửi cuối năm 3, chỉ hưởng 7% hai lần.',
      'So tại cùng cuối năm 5',
      [
        ['8*(1.05^2+1.05+1)*1.07^2', 8 * (1.05 ** 2 + 1.05 + 1) * 1.07 ** 2, 'Ba khoản của A.'],
        ['8*(1.07^2+1.07+1)', 8 * (1.07 ** 2 + 1.07 + 1), 'Ba khoản của B. Trừ trước khi làm tròn.'],
      ],
    ],
    'save-7': [
      'Khoanh chữ “không gửi”. Mũ của khoản thiếu bằng năm chốt 5 trừ năm bỏ 3. Bỏ cả gốc và lãi của đúng khoản đó.',
      'Bỏ khoản năm 3',
      [['5*(1.06^5-1)/0.06-5*1.06^2', 22.5674648, 'Còn 4 khoản. Lấy kết quả trừ 4 × 5 để ra lãi.']],
    ],
    'save-8': [
      '5% làm tăng số nộp, còn 8% làm tăng tiền trong tài khoản. Mỗi lần đi sang phải tăng một lần 5% và mất một lần 8%.',
      'Cộng riêng bốn khoản',
      [['10*(1.08^3+1.05*1.08^2+1.05^2*1.08+1.05^3)', 48.32757, 'Mỗi số hạng có tổng hai số mũ bằng 3.']],
    ],
    'save-9': [
      'Đầu năm 1, 2, 3 là các mốc 0, 1, 2. Lấy 5 trừ từng mốc được số mũ 5, 4, 3. Không có lần gửi năm 4 và 5.',
      'Tìm số tối thiểu',
      [
        [
          '100/(1.05^5+1.05^4+1.05^3)',
          100 / (1.05 ** 5 + 1.05 ** 4 + 1.05 ** 3),
          'Ngưỡng nằm giữa hai nấc. Chọn nấc trên để đủ 100.',
        ],
      ],
    ],
    'loan-7': [
      'Năm đầu vẫn sinh lãi dù chưa trả. Đưa nợ đến cuối năm 1. Từ đó còn đúng ba lần trả cuối kỳ.',
      'Đổi mốc vay',
      [['100*1.1*0.1/(1-1/1.1^3)', 11 / (1 - 1 / 1.1 ** 3), 'Lấy tiền trả một lần nhân 3 rồi trừ 100 để ra lãi.']],
    ],
    'loan-8': [
      'Cuối tháng mới trả. Mỗi tháng nhân nợ cũ với 1,01 trước, trừ 10 sau. Lấy kết quả làm nợ đầu tháng kế tiếp.',
      'Lặp ba tháng',
      [
        ['80*1.01-10', 70.8, 'Sau tháng 1.'],
        ['70.8*1.01-10', 61.508, 'Sau tháng 2.'],
        ['61.508*1.01-10', 52.12308, 'Sau lần trả 3. Không trừ 10 lần nữa.'],
      ],
    ],
    'loan-9': [
      'Tiền trả trước 12 đã ở hôm nay nên trừ thẳng. Khoản 8 trả sau 3 năm phải chia cho 1,08 mũ 3 trước khi trừ.',
      'Loại hai khoản riêng',
      [
        [
          '(60-12-8/1.08^3)*0.08/(1-1/1.08^3)',
          ((48 - 8 / 1.08 ** 3) * 0.08) / (1 - 1 / 1.08 ** 3),
          'Số còn lại được chia cho hệ số của ba lần trả đều.',
        ],
      ],
    ],
    'profit-7': [
      'Đỉnh tại 10 nhưng trần mới là 6. Đoạn 0 đến 6 nằm trọn trên nhánh đi lên nên dùng đầu phải.',
      'Thử mức trần',
      [['30+4*6-0.2*6^2', 46.8, 'Lấy 50 trừ số vừa nhận để tính phần mất.']],
    ],
    'profit-8': [
      'Thuế theo từng sản phẩm làm hệ số bậc nhất giảm từ 180 xuống 160. Bảng mới vẫn từ 0 đến 50. Thử 15 và 17 hai bên 16, ghi +, 0, − và vẽ lên rồi xuống.',
      'Xét lại sau thuế',
      [
        ['160-10*15', 10, 'Bên trái đỉnh.'],
        ['160-10*16', 0, 'Đỉnh mới.'],
        ['160-10*17', -10, 'Bên phải đỉnh.'],
        ['200-4*16', 136, 'Giá mới.'],
      ],
    ],
    'profit-9': [
      '“Ít nhất” là lớn hơn hoặc bằng. Chuyển khoản trừ bình phương sang phải thành cộng. Lấy căn ra độ lệch tối đa, trừ và cộng độ lệch vào giá đỉnh.',
      'Tìm hai đầu khoảng',
      [['√((34400-32800)/4)', 20, 'Lấy 190 trừ 20 và 190 cộng 20. Giữ cả hai đầu.']],
    ],
    'elastic-7': [
      'Giá bị giới hạn vào hai lựa chọn nên tính doanh thu ở từng giá. Hai mức cách đều đỉnh chưa chắc cho doanh thu bằng nhau.',
      'So trực tiếp',
      [
        [
          '2000*(30*e^(-1.2)-20*e^(-0.8))',
          2000 * (30 * Math.exp(-1.2) - 20 * Math.exp(-0.8)),
          'Giá 30 trừ giá 20. Hiệu dương thì chọn 30.',
        ],
      ],
    ],
    'elastic-8': [
      'Một tháng là phần tăng thời gian bằng 1. Chia tốc độ cho mức hiện tại, rút gọn thừa số mũ chung rồi nhân 100 để ghi %.',
      'Kiểm tra tỉ lệ',
      [['(6-0.02*(120+6*10))/(120+6*10)*100', 4 / 3, 'Dương nên doanh thu đang tăng.']],
    ],
    'elastic-9': [
      'Khách giảm ghi âm, giá tăng ghi dương. Lấy −1,5 chia 1 làm co giãn mục tiêu.',
      'Suy giá từ co giãn',
      [['(-1.5)/(-0.0125)', 120, 'Lấy giá này trừ 80 để biết chênh lệch.']],
    ],
    'stock-7': [
      '16 nhỏ hơn 20 nên chỉ còn nhánh chi phí giảm. Dùng hết sức chứa.',
      'Thử giới hạn kho',
      [['3200/16+8*16+140-460', 8, 'Trừ chi phí thấp nhất cũ.']],
    ],
    'stock-8': [
      '11 chia 4 được 2,75. So chi phí của cả 2 và 3 lô vì làm tròn số lô chưa chắc chọn đúng.',
      'So hai phương án',
      [
        ['1452/8+12*8+70', 347.5, '2 lô.'],
        ['1452/12+12*12+70', 335, '3 lô. Chọn chi phí bé hơn.'],
      ],
    ],
    'stock-9': [
      'Thay hệ số 3 bằng 12 ở cả đạo hàm và hàm chi phí. Đừng dùng lại lượng cũ.',
      'Tìm đáy mới',
      [
        ['√(2700/12)', 15, 'Lượng mới.'],
        ['2700/15+12*15+90-270', 180, 'So chi phí mới với 270.'],
      ],
    ],
    'margin-7': [
      'Tính chính xác phải dùng hàm gốc tại 12 + 0,2 và tại 12. Lấy mức tăng thật trừ vi phân, dương nghĩa là ước lượng thiếu.',
      'Đo sai lệch',
      [
        ['0.1*(12.2^3-12^3)-2*(12.2^2-12^2)+120*0.2', 23.1048, 'Hằng số 300 tự triệt tiêu.'],
        ['23.1048-23.04', 0.0648, 'Số triệu ước lượng thiếu.'],
      ],
    ],
    'margin-8': [
      'Ẩn bây giờ là lượng tăng. Đảo phép nhân bằng cách chia ngân sách cho chi phí biên.',
      'Đổi ra sản phẩm',
      [['29/145*1000', 200, 'Kết quả ban đầu là nghìn nên nhân 1000.']],
    ],
    'margin-9': [
      'Bình quân là tổng chia lượng. Chia từng hạng trước rồi đạo hàm. Phần cố định chia lượng có đạo hàm âm.',
      'Thử tốc độ bình quân',
      [['0.4*15-3-150/15^2', 7 / 3, 'Số dương nên bình quân tăng.']],
    ],
    'taylor-7': [
      'Tâm 4 dùng để tính các đạo hàm. Số đặt vào từng lũy thừa là độ lệch 4,12 − 4 = 0,12.',
      'Dùng đúng độ lệch',
      [['2+0.12/4-0.12^2/64', 2.029775, 'Giữ 5 chữ số sau dấu phẩy thành 2,02978.']],
    ],
    'taylor-8': [
      'Mỗi lần đạo hàm e mũ −2x nhân thêm −2. Khi thế số, so hai số mũ rồi chia −0,1 cho −2.',
      'Kiểm tra đa thức',
      [['1-2*0.05+2*0.05^2-4*0.05^3/3', 0.90483333333, 'Dùng x = 0,05 ở cả ba hạng.']],
    ],
    'taylor-9': [
      'Hàm có thừa số x nên tại 0 số hạng tự do bằng 0. X đã góp một bậc, chỉ cần giữ phần e mũ x đến bậc hai khi nhân kiểm tra.',
      'Thử đủ ba hạng',
      [['0.1+0.1^2+0.1^3/2', 0.1105, 'Ghi 0,11050 để đủ 5 chữ số.']],
    ],
    'cost-7': [
      'C(3) là tổng tại lượng 3. Thay 3 vào nguyên hàm để tìm hằng số. Chỉ C(0) mới là chi phí cố định.',
      'Tìm số đứng riêng và phần tăng',
      [
        ['70-6*3-3^2', 43, 'Hằng số.'],
        ['6*(8-3)+8^2-3^2', 85, 'Mới trừ cũ, hằng số mất.'],
      ],
    ],
    'cost-8': [
      'Chia 20 cho −1/2 được −40. Ở 0, e mũ 0 bằng 1 nên hằng số phải bù thêm 40 để được 50. Bình quân thì chia cả tổng cho 4.',
      'Tính chi phí mỗi đơn vị',
      [['(90+10*4-40*e^(-4/2))/4', 32.5 - 10 * Math.exp(-2), 'Trong ngoặc là tổng chi phí.']],
    ],
    'cost-9': [
      'Hai mức tổng cho phép trừ để mất hằng số. Lấy 59 trừ 27, bỏ phần do 3 lần bình phương rồi chia cho độ tăng lượng.',
      'Tìm hai số chưa biết',
      [
        ['(59-27-3*(3^2-1^2))/(3-1)', 4, 'Hệ số a.'],
        ['27-4*1-3*1^2', 20, 'Thay lại mức 1 để tìm chi phí cố định.'],
      ],
    ],
    'surplus-7': [
      'Bên bán mất 21 mỗi đơn vị. Giá người mua phải cao hơn giá cung 21. Dùng lượng sau thuế cho cả hai giá.',
      'Kiểm tra chênh giá',
      [
        ['126-7^2-(14+6*7)', 21, 'Cầu trừ cung phải đúng thuế mỗi đơn vị.'],
        ['21*7', 147, 'Nhân lượng mới để ra tổng thuế.'],
      ],
    ],
    'surplus-8': [
      'Giá trần thấp hơn giá cân bằng. Người bán chỉ cung ứng 8 nên lấy 8 làm cận, dù lượng muốn mua lớn hơn.',
      'Tính thiếu hụt và CS',
      [
        ['(76-30)/3-√((30-22)*8)', 22 / 3, 'Cầu trừ cung tại giá 30.'],
        ['46*8-3*8^2/2', 272, '46 là 76 trừ giá trần.'],
      ],
    ],
    'surplus-9': [
      'Tổn thất là phần giao dịch mất đi từ 4 đến 5. Tích phân cầu trừ cung trên đúng đoạn này.',
      'Kiểm phần bị mất',
      [['65*(5-4)-4*(5^2-4^2)-(5^3-4^3)/3', 26 / 3, 'Trừ cận trên và dưới theo từng hạng.']],
    ],
    'willing-7': [
      'Phí chung chỉ trừ đúng một lần khỏi CS. Phí tối đa làm CS còn 0. Không nhân phí với số sản phẩm.',
    ],
    'willing-8': [
      'Chia 9 thành 6 nguyên giá và 3 giảm giá. Chỉ 3 đơn vị cuối nhân 0,9.',
      'Tính tiền trả mới',
      [
        ['6*45+3*45*0.9', 391.5, 'Tiền thực trả.'],
        ['567-391.5', 175.5, 'Giữ nguyên W vì lượng không đổi.'],
      ],
    ],
    'willing-9': [
      'Mũ từ −1 thành −2 nên lượng từ 8 lên 16. Mức tăng W chỉ tính từ 8 đến 16.',
      'Thay hai cận mới',
      [
        [
          '1600*(e^(-1)-e^(-2))',
          1600 * (Math.exp(-1) - Math.exp(-2)),
          'Dấu âm của nguyên hàm đổi thứ tự hai số mũ.',
        ],
      ],
    ],
    'eigen-7': [
      'Đổi bán kính từ 1 thành 2 làm mọi bình phương tăng 4 lần. Nhân hai trị riêng với 4, còn vectơ đơn vị chỉ nhân 2. Lấy cả hai chiều.',
    ],
    'eigen-8': [
      'Trừ k lần tổng bình phương là trừ k khỏi cả hai trị riêng. Giữ số nhỏ hơn dương là đủ. Bằng 0 chỉ còn bán xác định.',
    ],
    'eigen-9': [
      'Nghịch đảo D bằng cách lấy 1 chia từng trị riêng khác 0. Giữ đúng thứ tự cột của P.',
      'Kiểm tích bằng ma trận đơn vị',
      [
        ['(9*3-4*4)/11', 1, 'Ô đầu của tích.'],
        ['(9*(-4)+4*9)/11', 0, 'Ô bên cạnh của tích.'],
      ],
    ],
    'power-7': [
      'I là lũy thừa 0. Từ 0 đến 100 có 101 số hạng. Cộng riêng hai cấp số nhân công bội 5 và 3, giữ nguyên P.',
    ],
    'power-8': [
      'Chia cả tử và mẫu cho 10 mũ n. Tỉ số 2/10 nhỏ hơn 1 nên lũy thừa của nó tiến về 0.',
      'Thử ở n = 5',
      [
        [
          '(8+4*0.2^5)/(8-4*0.2^5)',
          (8 + 4 * 0.2 ** 5) / (8 - 4 * 0.2 ** 5),
          'Chỉ kiểm tra độ gần 1, vẫn cần lấy giới hạn.',
        ],
      ],
    ],
    'power-9': [
      'Trừ 7I làm mỗi trị riêng giảm 7. Từ 11 và 7 còn 4 và 0. Giữ vectơ cũ rồi nâng riêng 4 và 0 lên mũ 30.',
    ],
    'param-7': [
      'Điều kiện dương bảo đảm mẫu dương nên nhân chéo giữ chiều. Căn 8 nằm giữa 2 và 3. Đếm cả 0 và hai cặp số đối.',
    ],
    'param-8': [
      'Giá trị nhỏ nhất lấy số bé hơn giữa 7 + m và 7 − m. Viết thành 7 trừ trị tuyệt đối của m nên phải xét hai dấu.',
    ],
    'param-9': ['Chọn y bằng căn 3 nhân t để khử mẫu căn 3 trong x. Bỏ t = 0 vì đề loại vectơ 0.'],
    'rank-7': [
      'Gấp đôi dòng 1 rồi cộng dòng 2 phải có cùng vế trái với dòng 3.',
      'Phát hiện mâu thuẫn',
      [['2*2+(-3)', 1, 'Vế phải buộc bằng 1, trong khi đề cho 2.']],
    ],
    'rank-8': [
      'Dòng 3 bằng hai lần dòng 1 cộng dòng 2. Đặt z tự do vì cột này không có trụ.',
      'Thử một nghiệm',
      [
        ['(-4-1)/5', -1, 'Chọn t = 1 để thử x.'],
        ['(7+3*1)/5', 2, 'Thử y. Bộ (−1, 2, 1) phải thỏa cả ba dòng.'],
      ],
    ],
    'rank-9': [
      'Khi còn 0 bằng một biểu thức theo m, bắt biểu thức bên phải bằng 0 trước. Chưa chia cho m vì có thể mất m = 0.',
      'Thử ba trường hợp',
      [
        ['2-2^2', -2, 'Thử m = 2 cho mâu thuẫn 0 bằng −2.'],
        ['1-1^2', 0, 'm = 1 còn trụ ở cột y.'],
        ['0-0^2', 0, 'm = 0 mất luôn trụ ở cột y. Thử số chỉ để so với biện luận.'],
      ],
      4,
    ],
    'income-7': [
      'Y mục tiêu đã biết. Tính lại C, I theo 1400 trước rồi lấy Y trừ cả hai.',
      'Suy chi tiêu cần thiết',
      [['1400-(80+0.55*1400)-(120+0.2*1400)', 150, 'So với G cũ là 100.']],
    ],
    'income-8': [
      'Thuế cố định làm phần tiêu dùng tự định giảm 0,8 nhân 25. Thuế suất giữ nguyên nên mẫu giữ nguyên.',
      'Kiểm mức mới',
      [['(350-0.8*25)/(1-0.8*0.75)', 825, 'So với 875 cũ.']],
    ],
    'income-9': [
      'Chi tăng ghi +80, đầu tư giảm ghi −20. Gộp hai thay đổi trước khi nhân hệ số.',
      'Kiểm mức tăng',
      [['(80-20)/(1-0.5-0.1)', 150, 'Cộng 150 vào 900.']],
    ],
    'market-7': [
      'Dùng giá ròng 12 − 4 để tính cung 1. Thuế chỉ đánh vào hàng 1.',
      'Tính thuế',
      [['4*(2*(12-4)-2)', 56, 'Nhân 4 với lượng hàng 1.']],
    ],
    'market-8': [
      'Hệ thứ hai giải mức thay đổi. Cộng từng thay đổi vào giá ban đầu nếu cần giá mới. Khi trừ hai hàm cung, số đứng riêng triệt tiêu.',
    ],
    'market-9': [
      'Giữ lại phương trình chứa a. Dùng tổng giá cùng phương trình hàng 2 để tìm giá trước rồi quay lại tìm a.',
      'Thế ngược vào hàng 1',
      [['3*12-8-4', 24, 'Phải có 24 − 12 + 8 bằng 2 × 12 − 4.']],
    ],
    'shop-7': [
      'Mỗi món một chiếc nghĩa là cả ba hệ số đều bằng 1.',
      'Tính giỏ mới',
      [['38+42+24', 104, 'Cộng ba giá.']],
    ],
    'shop-8': [
      'Dòng thiếu mặt hàng có hệ số bằng 0 ở cột tương ứng.',
      'Tính giỏ mới',
      [['3*50+2*40', 230, 'Không mua C nên bỏ phần C.']],
    ],
    'shop-9': [
      'Giảm 10% tức còn 90%. Chia số thu được cho 0,9 để khôi phục vế phải trước khi lập hệ.',
      'Khôi phục hóa đơn 2',
      [['198/0.9', 220, 'Dùng 220 thay 198 trong hệ.']],
      0,
    ],
  };
  return create;
})();
