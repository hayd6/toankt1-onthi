'use strict';
function deposit(a, i, k, unit, story, src, mode = 'end', target = 0) {
  const r = n(1 + i, 5),
    f = (1 + i) ** k;
  const S = (a * (f - 1)) / i,
    early = S * (1 + i);
  const first = mode === 'start';
  let asks = [
    'Lập tổng cấp số nhân biểu diễn số dư ngay sau lần gửi cuối.',
    'Tính số dư và tổng tiền lãi, làm tròn đến 0,01 triệu đồng.',
  ];
  let answer = T`Số dư ${number(S)} triệu đồng, trong đó lãi ${number(S - a * k)} triệu đồng.`;
  const steps = [
    [
      'Ghi dữ kiện theo một kỳ',
      T`$a=${n(a)}$ triệu đồng, $i=${n(i, 5)}$, $n=${k}$.|$1+i=${r}$. Tổng tiền gửi đều là $${n(a)}\cdot ${k}=${n(a * k)}$ triệu đồng.`,
      T`Chia ${number(i * 100, 3)} cho 100 để đổi lãi suất sang số thập phân. Một kỳ là một ${unit}.`,
    ],
    [
      'Lập tổng cho các khoản gửi cuối kỳ',
      T`@S=${n(a)}(${r}^{${k - 1}}+${r}^{${k - 2}}+\cdots+${r}+1)|@S=${n(a)}\cdot\frac{${r}^{${k}}-1}{${n(i, 5)}}\approx ${n(S, 5)}`,
      T`Khoản đầu sinh lãi ${k - 1} kỳ, khoản cuối sinh lãi 0 kỳ. ${first ? 'Tạm tính theo cuối kỳ, rồi dịch tất cả sớm một kỳ.' : 'Bấm cả biểu thức trong một lần để giữ đủ chữ số.'}`,
    ],
  ];
  if (mode === 'target') {
    const principal = (target - S) / f;
    const required = Math.ceil(principal * 100) / 100;
    asks = [
      T`Gọi $m$ là tiền gửi hôm nay. Biểu diễn số dư cuối ${unit} thứ ${k} bằng tổng cấp số nhân.`,
      T`Tìm $m$ tối thiểu để đạt ${target} triệu đồng. Nếu chỉ gửi được theo bội số 0,01 triệu, phải gửi bao nhiêu?`,
    ];
    steps.push(
      [
        'Thêm tiền gửi hôm nay',
        T`@F=m\cdot ${r}^{${k}}+S\ge ${target}|@m\ge\frac{${target}-${n(a)}(${r}^{${k}}-1)/${n(i, 5)}}{${r}^{${k}}}\approx ${n(principal, 6)}`,
        'Khoản m có mặt ngay từ đầu nên hưởng đủ n kỳ. Trừ phần gửi đều rồi chia cho hệ số của m.',
      ],
      [
        'Kiểm tra mức gửi tối thiểu',
        T`Gửi ${number(required - 0.01)} triệu thì nhận khoảng ${number((required - 0.01) * f + S, 5)} triệu. Gửi ${number(required)} triệu thì nhận khoảng ${number(required * f + S, 5)} triệu.`,
        'Thử hai mức sát nhau để chứng minh mức dưới chưa đủ.',
      ]
    );
    answer = T`Ngưỡng $m\approx ${n(principal, 6)}$ triệu đồng. Mức gửi theo nấc là ${number(required)} triệu đồng.`;
  } else if (mode === 'both' || first) {
    asks = [
      first
        ? 'Biểu diễn số dư cuối kỳ cuối cùng dưới dạng cấp số nhân.'
        : 'Lập tổng cấp số nhân cho mỗi phương án tại ngày cuối năm cuối cùng.',
      first
        ? 'Tính tổng tiền tích lũy và tiền lãi, làm tròn đến 0,001 triệu đồng.'
        : 'So sánh hai số dư, tính chênh lệch đến 0,01 triệu đồng.',
    ];
    steps.push(
      [
        'Dịch về đầu kỳ',
        T`@S_A=${r}S=${n(a)}\cdot ${r}\cdot\frac{${r}^{${k}}-1}{${n(i, 5)}}\approx ${n(early, 5)}`,
        'Mọi khoản đều hưởng thêm đúng một lần lãi nên nhân toàn bộ tổng với 1+i.',
      ],
      [
        'Tính phần chênh',
        first
          ? T`Lãi $=S_A-${n(a * k)}\approx ${n(early - a * k, 3)}$ triệu đồng.`
          : T`$S_B=S$ và $S_A-S_B=${n(i, 5)}S\approx ${n(early - S)}$ triệu đồng.`,
        first
          ? 'Lấy số dư trừ tổng số tiền đã chuyển vào ngân hàng.'
          : 'So với cách gửi cuối năm, phần hơn bằng tiền lãi của một kỳ trên S.',
      ]
    );
    answer = first
      ? T`Tích lũy ${number(early, 3)} triệu đồng, lãi ${number(early - a * k, 3)} triệu đồng.`
      : T`A có ${number(early)} triệu, B có ${number(S)} triệu. A hơn ${number(early - S)} triệu đồng.`;
  } else
    steps.push([
      'Tách vốn và lãi',
      T`@L=S-${n(a * k)}\approx ${n(S, 5)}-${n(a * k)}\approx ${n(S - a * k)}`,
      'Tiền lãi là phần vượt quá tổng tiền tự bỏ vào.',
    ]);
  exercise(
    'save',
    src,
    story,
    asks,
    steps,
    answer,
    T`Trên máy tính, nhập ${number(a)} × (${number(1 + i, 5)} ^ ${k} − 1) ÷ ${number(i, 5)}. Giữ kết quả trong Ans để làm ý sau.`
  );
  bank.save.items.at(-1).model = { type: 'deposit', a, i, k, unit, mode, target, r, f, S, early };
}
deposit(
  2,
  0.005,
  24,
  'tháng',
  'Một người gửi đều 2 triệu đồng vào cuối mỗi tháng trong 24 tháng liên tiếp, bắt đầu từ cuối tháng thứ nhất. Lãi suất 0,5%/tháng, ghép lãi cuối tháng. Người đó không rút tiền.',
  source(6, 1)
);
deposit(
  15,
  0.06,
  5,
  'năm',
  'Hôm nay một người gửi một khoản tiền vào ngân hàng. Cuối mỗi năm từ năm thứ 1 đến hết năm thứ 5, người đó gửi thêm 15 triệu đồng. Lãi suất cố định 6%/năm, lãi nhập gốc hằng năm.',
  source('GK', 1),
  'target',
  100
);
deposit(
  12,
  0.06,
  5,
  'năm',
  'Hai phương án cùng gửi 12 triệu đồng mỗi năm trong 5 năm, lãi kép 6%/năm. A gửi đầu mỗi năm từ năm thứ nhất, B gửi cuối mỗi năm từ năm thứ nhất.',
  source(7, 1),
  'both'
);
exercise(
  'save',
  source(3, 1),
  'A gửi 8 triệu đồng vào cuối các năm 1, 2, 3. B gửi 8 triệu đồng vào cuối các năm 3, 4, 5. Lãi nhập gốc cuối năm, ba năm đầu 5%/năm, hai năm sau 7%/năm. Cả hai đều không rút tiền.',
  [
    'Biểu diễn số dư từng người ngay cuối năm 5.',
    'Ai có nhiều tiền hơn và hơn bao nhiêu? Làm tròn đến 0,01 triệu đồng.',
  ],
  [
    [
      'Chốt số dư A ở cuối năm 3',
      T`@A_3=8(1{,}05^2+1{,}05+1)=25{,}22`,
      'Ba khoản lần lượt hưởng 2, 1 và 0 kỳ lãi 5%.',
    ],
    [
      'Chuyển A qua hai năm sau',
      T`@A_5=25{,}22\cdot1{,}07^2=${n(25.22 * 1.07 ** 2, 6)}`,
      'Từ cuối năm 3 đến cuối năm 5 có hai lần nhập lãi 7%.',
    ],
    [
      'Tính cho B',
      T`@B_5=8(1{,}07^2+1{,}07+1)=${n(8 * (1.07 ** 2 + 2.07), 5)}`,
      'Khoản đầu gửi cuối năm 3 nên chỉ bắt đầu hưởng lãi từ năm 4.',
    ],
    ['So sánh', T`@A_5-B_5\approx ${n(25.22 * 1.07 ** 2 - 8 * (1.07 ** 2 + 2.07))}`, 'Trừ trước khi làm tròn.'],
  ],
  T`A có ${number(25.22 * 1.07 ** 2)} triệu, B có ${number(8 * (1.07 ** 2 + 2.07))} triệu. A hơn ${number(25.22 * 1.07 ** 2 - 8 * (1.07 ** 2 + 2.07))} triệu đồng.`
);
deposit(
  20,
  0.08,
  18,
  'năm',
  'Ba mẹ mở sổ tiết kiệm ngay khi con chào đời, mỗi sinh nhật từ 1 đến 18 tuổi gửi thêm 20 triệu đồng. Ngân hàng nhập lãi 8% mỗi năm. Mốc cần tiền là ngay sau sinh nhật thứ 18.',
  'Phỏng theo Toan KT1_ · Câu 1',
  'target',
  1000
);
deposit(
  100,
  0.07,
  10,
  'năm',
  'Một gia đình gửi tiết kiệm du học 100 triệu đồng vào cuối mỗi năm, liên tục 10 năm. Lãi suất 7%/năm, nhập gốc cuối năm.',
  'Phỏng theo Toán KT1_CLC · Câu 1'
);
deposit(
  1.4,
  0.003,
  36,
  'tháng',
  'Một nhân viên nhận 7 triệu đồng đầu mỗi tháng và chuyển ngay 20% lương, tức 1,4 triệu đồng, vào sổ tiết kiệm. Lãi kép 0,3%/tháng. Tính đến hết 36 tháng, trước lần tăng lương đầu tiên.',
  'Phỏng theo Toán KT1_DT · Câu 1',
  'start'
);
deposit(
  3,
  0.006,
  12,
  'tháng',
  'Một tiểu thương dành 3 triệu đồng từ tiền bán hàng cuối mỗi tháng trong một năm. Ngân hàng trả lãi 0,6% mỗi tháng và nhập lãi ngay cuối tháng.'
);
deposit(
  10,
  0.05,
  8,
  'năm',
  'Một quỹ học bổng tích lũy 8 khoản, mỗi khoản 10 triệu đồng. Phương án A đóng đầu mỗi năm, B đóng cuối mỗi năm. Quỹ được hưởng lãi kép 5%/năm.',
  '',
  'both'
);
deposit(
  6,
  0.04,
  6,
  'năm',
  'Một người có tiền đặt cọc ban đầu và dự định tích lũy thêm 6 triệu đồng cuối mỗi năm, liên tục 6 năm. Lãi suất kép cố định 4%/năm.',
  '',
  'target',
  80
);

function annuity(P, i, k, story, src) {
  const r = n(1 + i, 5),
    v = (1 - (1 + i) ** -k) / i,
    a = P / v;
  exercise(
    'loan',
    src,
    story,
    [
      'Viết phương trình giá trị hiện tại của các khoản trả dưới dạng tổng cấp số nhân.',
      'Tính khoản trả đều mỗi kỳ và tổng tiền lãi, làm tròn đến 0,01 triệu đồng.',
    ],
    [
      [
        'Chọn mốc nhận tiền vay',
        T`Gọi $a$ là số triệu đồng trả mỗi kỳ. Ta có $i=${n(i, 5)}$ và $n=${k}$.|@${P}=\frac a{${r}}+\frac a{${r}^2}+\cdots+\frac a{${r}^{${k}}}`,
        'Lùi một kỳ thì chia cho 1+i. Lần trả đầu ở cuối kỳ 1.',
      ],
      [
        'Thu gọn tổng',
        T`@${P}=\frac{a}{${r}}\cdot\frac{1-(1/${r})^{${k}}}{1-1/${r}}|@${P}=a\frac{1-${r}^{-${k}}}{${n(i, 5)}}\approx ${n(v, 6)}a`,
        'Công bội là 1/(1+i). Lấy số hạng đầu nhân (1 trừ công bội mũ n), chia cho (1 trừ công bội).',
      ],
      [
        'Tìm khoản trả và tiền lãi',
        T`@a=\frac{${P}\cdot ${n(i, 5)}}{1-${r}^{-${k}}}\approx ${n(a, 5)}|@L=${k}a-${P}\approx ${n(k * a - P)}`,
        'Nhân số kỳ với khoản trả chưa làm tròn, sau đó trừ gốc.',
      ],
    ],
    T`Trả ${number(a)} triệu đồng mỗi kỳ. Tổng lãi ${number(k * a - P)} triệu đồng.`
  );
  bank.loan.items.at(-1).model = { type: 'annuity', P, i, k, r, v, a };
}
function rent(a, g, i, k, story, src) {
  const r = (1 + g) / (1 + i),
    v = ((a / (1 + i)) * (1 - r ** k)) / (1 - r),
    d = n(1 + i, 4),
    b = n(1 + g, 4);
  exercise(
    'loan',
    src,
    story,
    [
      'Lập tổng cấp số nhân biểu diễn giá trị hiện tại của hợp đồng.',
      'Tính số tiền tương đương phải trả ngay hôm nay, làm tròn đến 0,01 triệu đồng.',
    ],
    [
      [
        'Viết dòng tiền',
        T`Khoản thứ $j$ là $${a}\cdot ${b}^{j-1}$ triệu đồng.|@PV=\frac{${a}}{${d}}+\frac{${a}\cdot ${b}}{${d}^2}+\cdots+\frac{${a}\cdot ${b}^{${k - 1}}}{${d}^{${k}}}`,
        'Khoản thứ nhất chưa tăng, nhưng cần lùi về hiện tại một kỳ.',
      ],
      [
        'Tìm công bội',
        T`@r=\frac{${b}}{${d}}\approx ${n(r, 6)}`,
        'Chia số hạng thứ hai cho số hạng đầu. Tử dùng tốc độ tăng khoản trả, mẫu dùng lãi chiết khấu.',
      ],
      [
        'Thế vào tổng',
        T`@PV=\frac{${a}}{${d}}\cdot\frac{1-(${b}/${d})^{${k}}}{1-${b}/${d}}\approx ${n(v)}`,
        'Giữ nguyên phân số trong dấu ngoặc khi bấm máy.',
      ],
    ],
    T`Giá trị hiện tại là ${number(v)} triệu đồng.`
  );
  bank.loan.items.at(-1).model = { type: 'rent', a, g, i, k, r, v };
}
annuity(
  120,
  0.1,
  4,
  'Một người vay 120 triệu đồng, trả một số tiền như nhau vào cuối mỗi năm trong 4 năm. Lãi kép 10%/năm, không có phí khác.',
  source(4, 1)
);
rent(
  20,
  0.05,
  0.08,
  4,
  'Hợp đồng thuê thiết bị thanh toán cuối năm trong 4 năm. Khoản đầu là 20 triệu đồng, mỗi năm sau tăng 5%. Lãi chiết khấu là 8%/năm.',
  source(5, 1)
);
annuity(
  240,
  0.08,
  6,
  'Một xưởng vay 240 triệu đồng để mua máy, hoàn trả bằng 6 khoản bằng nhau vào cuối các năm 1 đến 6. Lãi suất kép là 8%/năm.'
);
annuity(
  60,
  0.008,
  18,
  'Ngân hàng cho vay 60 triệu đồng trong 18 tháng, trả đều cuối từng tháng với lãi suất 0,8%/tháng.'
);
rent(
  15,
  0.03,
  0.07,
  5,
  'Một hợp đồng bảo dưỡng thu 15 triệu vào cuối năm đầu rồi tăng 3% mỗi năm. Thời hạn 5 năm, suất chiết khấu 7%/năm.'
);
rent(
  50,
  0.08,
  0.06,
  6,
  'Tiền thuê mặt bằng trả cuối mỗi năm trong 6 năm, lần đầu 50 triệu đồng, các lần sau tăng 8% so với lần trước. Lãi suất chiết khấu 6%/năm.'
);
annuity(
  350,
  0.09,
  7,
  'Một hộ gia đình vay 350 triệu đồng sửa nhà, cam kết tất toán sau 7 lần trả bằng nhau vào cuối mỗi năm, lãi suất kép 9%/năm.'
);
rent(
  12,
  0.02,
  0.05,
  8,
  'Một doanh nghiệp trả tiền bản quyền cuối mỗi năm trong 8 năm. Khoản đầu 12 triệu đồng, mức tăng mỗi năm 2%. Chi phí sử dụng vốn 5%/năm.'
);
const motor = (2 * (1 - 1.0075 ** -24)) / 0.0075;
exercise(
  'loan',
  'Phỏng theo ToanKT1_CLC_with_ans · Câu 1',
  'Mua xe giá 42 triệu đồng hôm nay hoặc trả 2 triệu cuối mỗi tháng trong 24 tháng. Lãi suất danh nghĩa 9%/năm, ghép lãi hằng tháng.',
  ['Quy đổi các khoản trả góp về ngày nhận xe.', 'Chọn cách trả ít tốn tiền hơn và tính chênh lệch.'],
  [
    ['Đổi lãi về tháng', T`@i=0{,}09/12=0{,}0075`, 'Mỗi khoản trả cách nhau một tháng.'],
    [
      'Tính hiện giá',
      T`@PV=\sum_{j=1}^{24}\frac{2}{1{,}0075^j}|@PV=2\cdot\frac{1-1{,}0075^{-24}}{0{,}0075}\approx ${n(motor)}`,
      'Đây là tổng cuối kỳ, lấy tiền mỗi tháng nhân hệ số hiện giá.',
    ],
    [
      'So cùng thời điểm',
      T`$PV-42\approx ${n(motor - 42)}$ triệu đồng, dương.`,
      'Chi phí thấp hơn là phương án có giá trị hiện tại nhỏ hơn.',
    ],
  ],
  T`Trả ngay có lợi hơn khoảng ${number(motor - 42)} triệu đồng.`
);
const fund = (1800 * 0.05) / (1.05 ** 37 - 1);
exercise(
  'loan',
  'Phỏng theo TKT1 · Câu 1',
  'Một công nhân gửi đều x triệu đồng vào cuối mỗi năm trong 37 năm. Từ cuối năm 38, người đó muốn rút 90 triệu đồng mỗi năm, mãi mãi. Lãi suất kép cố định 5%/năm.',
  [
    'Lập tổng số tiền đã tích lũy và hiện giá các khoản rút tại cuối năm 37.',
    'Tính mức gửi tối thiểu mỗi năm theo bội số 0,01 triệu đồng.',
  ],
  [
    [
      'Tích lũy đến năm 37',
      T`@FV=x(1+1{,}05+\cdots+1{,}05^{36})=x\frac{1{,}05^{37}-1}{0{,}05}`,
      'Mốc cuối năm 37 ngay sau lần gửi cuối.',
    ],
    [
      'Quy tiền rút về cùng mốc',
      T`@PV=\frac{90}{1{,}05}+\frac{90}{1{,}05^2}+\cdots|@PV=\frac{90/1{,}05}{1-1/1{,}05}=\frac{90}{0{,}05}=1800`,
      'Công bội 1/1,05 nhỏ hơn 1. Tổng vô hạn bằng số hạng đầu chia cho 1 trừ công bội.',
    ],
    [
      'Buộc số dư đủ chi',
      T`@FV\ge PV\Rightarrow x\ge\frac{1800\cdot0{,}05}{1{,}05^{37}-1}\approx ${n(fund, 6)}`,
      'Làm tròn lên ở chữ số thứ hai sau dấu phẩy.',
    ],
  ],
  T`Gửi tối thiểu ${number(Math.ceil(fund * 100) / 100)} triệu đồng mỗi năm.`
);
