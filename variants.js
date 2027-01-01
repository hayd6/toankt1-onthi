'use strict';
// One distinct change of method per problem. The six reference exams stay intact.
const origins = {
  save: 'Đề 03, 06, 07 · câu 1',
  loan: 'Đề 04, 05 · câu 1 và bài giảng 1.5',
  profit: 'Giữa kỳ 2026 và đề 03, 06 · câu 2',
  elastic: 'Đề 04, 07 · câu 2 và Toán KT1 __ · câu 1',
  stock: 'Đề 05 · câu 2 và ToanKT1_CLC_with_ans · câu 2',
  margin: 'TKT1 · câu 2 và chương 2, định nghĩa 2.6–2.7',
  taylor: 'Đề 04, 07 · câu 4 và chương 2, định nghĩa 2.8',
  surplus: 'Giữa kỳ 2026 và đề 04, 07 · câu 3',
  willing: 'Đề 03, 05 · câu 3',
  cost: 'Đề 06 · câu 3 và chương 3.4',
  sub: 'Đề 03, 05 · câu 4 và chương 3, bảng nguyên hàm hàm hợp',
  parts: 'Giữa kỳ và đề 05, 06 · câu 4',
  improper: 'Chương 3.3 và phần tích phân suy rộng Toán 2',
  eigen: 'Giữa kỳ, đề 03 · câu 5 và bài giảng 4.3',
  power: 'Đề 06 · câu 5 và bài giảng 4.3',
  param: 'Đề 05, 07 · câu 5',
  rank: 'Đề 04 · câu 5 và sách bài tập 4.3.3, 4.7.16',
  market: 'Giữa kỳ và đề 04, 07 · câu 6',
  income: 'Đề 05, 06 · câu 6 và sách bài tập 4.3.5–8',
  shop: 'Đề 03 · câu 6 và sách bài tập 4.3.4, 4.7.17',
};
const V = (id, no, label, body, answer, frame, memory, steps, source = origins[id]) => {
  const t = bank[id],
    i = no - 1;
  const e = {
    key: id + '-' + i,
    id,
    i,
    src: 'Biến tấu · ' + label,
    body,
    answer,
    asks: [],
    steps,
    tip: '',
    variant: true,
    source,
    help: {
      ref: source,
      values: T`${label}. ${steps[0][3]}|${steps[0][1]}`,
      frame,
      memory,
      variant: steps[1][3] + '|' + steps[1][1],
    },
  };
  t.items[i] = e;
};
function variant(id, no, raw) {
  const [label, body, answer, frame, memory, ...lines] = raw.trim().split('\n');
  const steps = lines.map((line) => {
    const [key, lead, work, why] = line.split('::');
    if (!why) throw Error(line);
    return step(key, lead, '@' + work, why);
  });
  V(id, no, label, body, answer, frame, memory, steps);
}
variant(
  'save',
  8,
  T`
Bỏ một kỳ gửi
Một người dự định gửi 5 triệu cuối mỗi năm trong 5 năm, lãi kép 6%/năm. Riêng cuối năm 3 không gửi. Lập tổng cấp số nhân và tính số dư cùng tiền lãi ngay sau lần gửi cuối.
Số dư khoảng ${number(5 * ((1.06 ** 5 - 1) / 0.06 - 1.06 ** 2))} triệu, lãi khoảng ${number(5 * ((1.06 ** 5 - 1) / 0.06 - 1.06 ** 2) - 20)} triệu đồng.
Tính [tổng đủ n lần]. Trừ giá trị cuối kỳ của khoản thiếu ở năm [j]. Trừ [vốn thực nộp] để tìm lãi.
Thiếu lần nào gạch đúng số mũ đó. Cuối năm 3 đến cuối năm 5 có 2 kỳ, không phải 3.
save::Nếu gửi đủ, số dư là::S=5(1{,}06^4+\cdots+1)=5\frac{1{,}06^5-1}{0{,}06}::Tạm coi có đủ năm khoản. Lãi 6% thành 0,06. Công bội là 1,06.
fv::Khoản thiếu quy đến cuối năm 5 là::F_3=5\cdot1{,}06^{5-3}=5\cdot1{,}1236=5{,}618::Khoản bị bỏ đáng lẽ có cả gốc và lãi hai năm. Trừ toàn bộ giá trị đó.
interest::Số dư thực và lãi là::S'=S-5{,}618\approx ${n(5 * ((1.06 ** 5 - 1) / 0.06 - 1.06 ** 2), 5)}|@L=S'-4\cdot5\approx ${n(5 * ((1.06 ** 5 - 1) / 0.06 - 1.06 ** 2) - 20)}::Có bốn lần gửi thật, vốn chỉ là 20 triệu. Dùng số chưa làm tròn để trừ.
`
);
variant(
  'save',
  9,
  T`
Khoản gửi tăng dần
Cuối năm thứ nhất, một người gửi 10 triệu. Cuối mỗi năm sau gửi nhiều hơn năm trước 5%. Lãi nhập gốc 8%/năm. Sau 4 lần gửi, số dư là bao nhiêu triệu đồng? Tính bằng cấp số nhân.
Số dư bằng ${number((10 * (1.08 ** 4 - 1.05 ** 4)) / 0.03, 6)} triệu đồng.
Viết khoản thứ j bằng [tiền đầu] nhân [hệ số tăng] mũ j−1. Tích lũy thêm [n−j] năm. Chia số sau cho số trước để tìm công bội.
Khoản gửi tăng nhưng số năm sinh lãi lại giảm. Từ năm 1 sang năm 2 nhân 1,05 và chia 1,08.
growth::Khoản nộp năm j là::a_j=10(1{,}05)^{j-1},\quad j=1,2,3,4::Năm 1 chưa tăng, năm 2 là 10,5 triệu, năm 3 là 11,025 triệu.
fv::Giá trị cuối năm 4 là::S=10(1{,}08^3+1{,}05\cdot1{,}08^2+1{,}05^2\cdot1{,}08+1{,}05^3)::Viết từng cặp số mũ lần lượt (0,3), (1,2), (2,1), (3,0). Tổng hai mũ luôn bằng 3.
gs::Đây là cấp số nhân với::r=1{,}05/1{,}08|@S=10\cdot1{,}08^3\frac{1-r^4}{1-r}=${n((10 * (1.08 ** 4 - 1.05 ** 4)) / 0.03, 6)}::Rút 10 và 1,08³ ở số đầu. Bấm công bội dưới dạng phân số để không sai số.
`
);
variant(
  'save',
  10,
  T`
Gửi rồi ngừng
Một sinh viên gửi đều a triệu đồng vào đầu mỗi năm trong 3 năm, sau đó ngừng gửi. Lãi suất 5%/năm. Muốn cuối năm 5 đủ 100 triệu, mỗi lần phải gửi ít nhất bao nhiêu nếu tiền gửi theo nấc 0,01 triệu?
Cần gửi ${number(Math.ceil(10000 / (1.05 ** 5 + 1.05 ** 4 + 1.05 ** 3)) / 100)} triệu đồng mỗi lần.
Chốt [số dư cuối kỳ gửi cuối]. Nhân thêm lãi của [thời gian ngừng gửi]. Giải bất đẳng thức theo [khoản gửi] rồi làm tròn lên.
Vẽ các mốc 0, 1, 2 và mốc đích 5. Số mũ phải là 5, 4, 3. Nếu có mũ 0 thì đang tính nhầm ngày.
early::Cuối năm 3, ta có::S_3=a(1{,}05^3+1{,}05^2+1{,}05)|@S_3=1{,}05a\frac{1{,}05^3-1}{0{,}05}::Ba lần gửi đầu năm đều sinh thêm một kỳ so với gửi cuối năm.
fv::Sau hai năm không gửi thêm,::S_5=S_3\cdot1{,}05^2=a(1{,}05^5+1{,}05^4+1{,}05^3)::Từ cuối năm 3 đến cuối năm 5 có 2 lần nhập lãi. Cộng 2 vào cả ba số mũ.
threshold::Điều kiện đủ tiền là::S_5\ge100\iff a\ge\frac{100}{1{,}05^5+1{,}05^4+1{,}05^3}\approx ${n(100 / (1.05 ** 5 + 1.05 ** 4 + 1.05 ** 3), 6)}::Chia cho hệ số dương nên giữ chiều. Nhân ngưỡng với 100, lấy số nguyên kế trên rồi chia lại 100.
`
);
variant(
  'loan',
  8,
  T`
Hoãn lần trả đầu
Vay 100 triệu hôm nay, lãi kép 10%/năm. Không trả trong năm đầu. Cuối các năm 2, 3, 4 trả ba khoản bằng nhau. Tính khoản trả và tổng lãi, làm tròn đến 0,01 triệu.
Mỗi lần trả ${number(11 / (1 - 1.1 ** -3))} triệu, tổng lãi ${number(33 / (1 - 1.1 ** -3) - 100)} triệu đồng.
Đưa [vốn vay] đến [một kỳ trước lần trả đầu]. Tại đó dùng công thức trả đều [số lần thực trả].
Trả lần đầu năm 2 thì đứng ở cuối năm 1. Hoãn một năm vẫn tính một năm lãi.
fv::Dư nợ cuối năm 1 là::P_1=100(1+0{,}1)=110::Chưa trả khoản nào nên cộng 10 triệu lãi vào gốc.
loan::Gọi a là khoản trả mỗi năm. Ta có::110=\frac a{1{,}1}+\frac a{1{,}1^2}+\frac a{1{,}1^3}|@110=a\frac{1-1{,}1^{-3}}{0{,}1}::Tính từ cuối năm 1, ba khoản cách lần lượt 1, 2, 3 kỳ.
repay::Suy ra::a=\frac{110\cdot0{,}1}{1-1{,}1^{-3}}\approx ${n(11 / (1 - 1.1 ** -3), 5)}|@L=3a-100\approx ${n(33 / (1 - 1.1 ** -3) - 100)}::Khi tính lãi, trừ số tiền thật sự được vay là 100. Trừ 110 sẽ bỏ sót lãi năm đầu.
`
);
variant(
  'loan',
  9,
  T`
Tất toán trước hạn
Một khoản vay 80 triệu có lãi 1%/tháng. Người vay trả 10 triệu cuối mỗi tháng trong 3 tháng đầu. Ngay sau lần trả thứ ba, cần trả thêm bao nhiêu để hết nợ? Không có phí.
Cần trả thêm 52,12308 triệu đồng.
Tại [ngày tất toán], lấy [nợ nếu chưa trả] trừ [giá trị các khoản đã trả quy tới cùng ngày].
Kiểm tra bằng cách lặp “nhân rồi trừ”. Tháng 1 còn 80 × 1,01 − 10 = 70,8 triệu.
fv::Giá trị khoản vay sau 3 tháng nếu chưa trả là::F=80\cdot1{,}01^3=82{,}42408::Lãi 1% là 0,01. Có ba lần nhập lãi.
save::Giá trị các khoản trả tại cuối tháng 3 là::S=10(1{,}01^2+1{,}01+1)=10\cdot3{,}0301=30{,}301::Khoản đầu làm giảm nợ từ tháng 1 nên còn hai kỳ. Khoản thứ ba vừa trả nên giữ nguyên.
compare::Dư nợ là::D=F-S=82{,}42408-30{,}301=52{,}12308::Khoản trả thứ ba đã nằm trong S. Không trừ 10 thêm lần nữa.
`
);
variant(
  'loan',
  10,
  T`
Trả trước và trả cuối
Thiết bị có giá trả ngay 60 triệu. Phương án khác là trả trước 12 triệu, trả a triệu cuối mỗi năm trong 3 năm và thêm 8 triệu vào cuối năm 3. Với lãi suất 8%/năm, xác định a để hai phương án tương đương.
Khoản trả đều khoảng ${number(((48 - 8 / 1.08 ** 3) * 0.08) / (1 - 1.08 ** -3))} triệu đồng mỗi năm.
Tại hôm nay, [giá ngay] bằng [trả trước] cộng [hiện giá khoản đều] cộng [hiện giá khoản cuối].
Tách khoản lẻ trước. Tiền hôm nay không chia lãi. Khoản thêm năm 3 phải chia ba lần.
pv::Hiện giá khoản thêm là::V=\frac{8}{1{,}08^3}\approx ${n(8 / 1.08 ** 3, 6)}::Lùi 3 kỳ về hiện tại, chưa làm tròn khi tính tiếp.
loan::Điều kiện tương đương là::60=12+a\frac{1-1{,}08^{-3}}{0{,}08}+V::Ba lần trả đều có hiện giá riêng. Cuối năm 3 vừa trả a vừa trả 8.
repay::Giải theo a,::a=\frac{(60-12-V)0{,}08}{1-1{,}08^{-3}}\approx ${n(((48 - 8 / 1.08 ** 3) * 0.08) / (1 - 1.08 ** -3), 5)}::Trừ 12 và V hai vế, nhân 0,08 rồi chia cho 1 trừ 1,08 mũ âm 3.
`
);
for (const t of Object.values(bank)) for (const e of t.items) if (!e.variant) attachMethods(e);
// Preserve data from the initial model and change the requested decision.
function twist(id, no, raw, cut = 0) {
  const e = bank[id].items[no - 1],
    lines = raw.trim().split('\n');
  const [label, task, answer, method, ...rows] = lines;
  const letter = 'abcd'[e.asks.length - (cut ? 1 : 0)];
  if (cut) {
    e.asks.pop();
    e.steps.splice(-cut);
    e.help.frame = e.help.frame.split('|').slice(0, e.asks.length).join('|');
    if (id === 'stock') e.help.values = e.help.values.split(', mức xét')[0] + '.';
    if (id === 'param') e.help.values = e.help.values.split(' Chỉ thay')[0];
    if (id === 'income')
      e.help.values = e.help.values
        .replace('G từ 100 lên 150.', 'G ban đầu bằng 100.')
        .replace('Thuế suất đổi từ 25% sang 50%.', 'Giữ thuế suất 25%.');
    e.help.values += ' ' + task;
    e.answer = answer;
  } else e.answer += ' ' + answer;
  e.asks.push(task);
  e.source = origins[id];
  e.variant = true;
  e.src = 'Biến tấu · ' + label;
  e.extension = method;
  e.help.frame += T`|${letter}) ${method}`;
  const firstNewIndex = e.steps.length;
  rows.forEach((row, j) => {
    const [rule, lead, calc, why] = row.split('::');
    if (!why) throw Error(row);
    e.steps.push(step(rule, (j ? '' : letter + ') ') + lead, '@' + calc, why));
  });
  const first = e.steps[firstNewIndex];
  e.help.variant = first[3] + '|' + first[1] + '|' + first[4];
  e.help.memory += '|' + label + '. ' + e.steps.at(-1)[4];
}
twist(
  'profit',
  8,
  T`
Giới hạn ngân sách
Nếu doanh nghiệp chỉ được chi tối đa 6 triệu cho quảng cáo, nên chi bao nhiêu? Lợi nhuận giảm bao nhiêu so với phương án ban đầu?
Chi 6 triệu, lãi 46,8 triệu, giảm 3,2 triệu đồng.
So [điểm cực đại cũ] với [trần mới]. Xét dấu trên đoạn còn lại, rồi so lợi nhuận.
increasing::Trên đoạn mới,::0\le x\le6\Rightarrow\Pi'(x)=4-0{,}4x\ge4-0{,}4\cdot6=1{,}6>0::Nghiệm 10 vượt trần. Vì đạo hàm giảm theo x, ngay tại 6 nó vẫn dương nên lãi tăng suốt đoạn.
profit::Vậy chọn đầu phải.::\Pi(6)=30+4\cdot6-0{,}2\cdot36=46{,}8|@\Pi(10)-\Pi(6)=50-46{,}8=3{,}2::Bình phương 6 ra 36 trước. Trừ lãi mới khỏi mức tốt nhất lúc chưa bị giới hạn.
`
);
twist(
  'profit',
  9,
  T`
Thuế đơn vị
Nếu chịu thêm thuế 20 nghìn đồng mỗi sản phẩm, tìm lượng và giá tối ưu mới.
Trước thuế bán 18 nghìn sản phẩm giá 128 nghìn, lãi 1.220 triệu. Sau thuế bán 16 nghìn sản phẩm giá 136 nghìn đồng.
Trừ [thuế một đơn vị] nhân q khỏi lợi nhuận rồi giải lại điều kiện cực đại.
profit::Lợi nhuận sau thuế là::\Pi_T=180q-5q^2-400-20q=160q-5q^2-400::Mỗi nghìn sản phẩm bị thu 20 triệu. Tổng thuế tăng theo q, không trừ một khoản cố định.
peak::Tối ưu lại, ta có::\Pi_T'=160-10q=0\iff q=16|@\Pi_T''=-10<0,\quad p=200-4\cdot16=136::Nghiệm 16 thuộc đoạn từ 0 đến 50. Giá vẫn do đường cầu cũ quyết định.
`,
  1
);
twist(
  'profit',
  10,
  T`
Mức lãi mục tiêu
Tìm khoảng giá bán để lãi ít nhất 32,8 triệu đồng/tháng.
Giá tối ưu 190 nghìn đồng, bán 440 chiếc, lãi 34,4 triệu. Giá từ 170 đến 210 nghìn đồng đạt mục tiêu.
Viết lãi thành [lãi tối đa] trừ [hệ số] nhân bình phương độ lệch so với giá tối ưu.
profit::Viết lại theo giá tối ưu,::\Pi=-4p^2+1520p-110000|@=-4(p^2-380p+190^2-190^2)-110000|@=-4(p-190)^2+4\cdot36100-110000|@=34400-4(p-190)^2::Khai triển ngược để kiểm tra. Hệ số p là 8 × 190 = 1520. Hằng số là 34400 − 4 × 190² = −110000.
squareBound::Điều kiện về lãi là::34400-4(p-190)^2\ge32800|@\iff4(p-190)^2\le34400-32800=1600|@\iff (p-190)^2\le1600/4=400|@\iff -20\le p-190\le20\iff170\le p\le210::Đổi triệu thành nghìn. Chuyển bình phương sang phải, lấy 1600 chia 4, lấy cả hai đầu ±20 rồi cộng 190.
`,
  1
);
twist(
  'elastic',
  8,
  T`
So giá theo hai mức
Nếu chỉ được đặt giá 20 hoặc 30 nghìn đồng, mức nào đem lại doanh thu cao hơn?
Giá 20 nghìn cho co giãn −0,8, giá 30 nghìn cho −1,2. Doanh thu ở giá 30 nghìn cao hơn dù cách đều giá tối ưu 25 nghìn.
Tính riêng [doanh thu tại mỗi giá] và so hai số chưa làm tròn.
revenue::Tính doanh thu tại hai giá,::R(20)=40000e^{-0{,}8}\approx17973{,}16|@R(30)=60000e^{-1{,}2}\approx18071{,}65::Thế lần lượt vào 2000p nhân e mũ −0,04p. Doanh thu tính theo nghìn đồng.
compare::Do đó,::R(30)-R(20)\approx98{,}49>0::Dương nghĩa là chọn mức 30. Doanh thu không đối xứng quanh đỉnh.
`
);
twist(
  'elastic',
  9,
  T`
Tốc độ thay đổi doanh thu
Tại tháng 10, doanh thu đang tăng hay giảm? Ước lượng tỉ lệ thay đổi trong một tháng bằng vi phân.
Tại tháng 10, doanh thu tăng khoảng 1,33% trong tháng tiếp theo.
Lấy [đạo hàm tại tháng hỏi] chia [doanh thu cùng tháng], nhân khoảng thời gian và đổi ra %.
product::Tại tháng thứ 10,::R(10)=80\cdot180e^{-0{,}2}|@R'(10)=80e^{-0{,}2}(6-0{,}02\cdot180)=80e^{-0{,}2}\cdot2{,}4::Lượng bán là 120 + 6 × 10 = 180. Cùng mốc 10 nên hai số mũ giống nhau.
diff::Với một tháng tiếp theo,::\frac{\Delta R}{R}\approx\frac{R'(10)}{R(10)}\cdot1=\frac{2{,}4}{180}\approx 0{,}01333::Khử 80 và thừa số mũ. Kết quả dương, nhân 100 ra 1,33%.
`
);
twist(
  'elastic',
  10,
  T`
Suy giá từ co giãn
Rạp muốn lượng khách giảm xấp xỉ 1,5% khi tăng giá 1% quanh giá đang bán. Tính mức giá này và so với giá tối ưu.
Giá 120 nghìn, cao hơn mức tối ưu 40 nghìn đồng.
Đổi [chiều biến động] thành dấu của E. Giải theo [giá] rồi so với giá tối ưu.
elastic::Theo yêu cầu,::E=\frac{-1{,}5\%}{1\%}=-1{,}5|@-0{,}0125p=-1{,}5\iff p=120::Lượng giảm nên tử âm. Lấy −1,5 chia −0,0125 được 120.
compare::Chênh lệch là::120-80=40::Giá cao hơn giá tối ưu không đồng nghĩa doanh thu cao hơn. Từ 80 trở đi doanh thu giảm.
`
);
twist(
  'stock',
  8,
  T`
Sức chứa hữu hạn
Kho chỉ chứa tối đa 16 tấn. Tìm mức dự trữ khả thi ít tốn kém nhất và phần chi phí phát sinh so với kho không giới hạn.
Do giới hạn kho, chọn 16 tấn, chi 468 triệu, tăng 8 triệu so với mức tối thiểu 460 triệu.
Nếu [nghiệm tối ưu] vượt [sức chứa], xét dấu C′ trên miền còn lại rồi thế đầu mút.
decreasing::Với giới hạn kho,::0<q\le16\Rightarrow C'=8-3200/q^2\le8-3200/256=-4{,}5<0::Nghiệm cũ là 20. Trên đoạn được phép, chi phí giảm khi q tăng nên lấy 16.
compare::Phần tăng chi phí là::C(16)=3200/16+8\cdot16+140=468|@C(16)-C(20)=468-460=8::Chia 3200 cho 16 được 200, nhân 8 với 16 được 128. Cộng thêm 140.
`,
  2
);
twist(
  'stock',
  9,
  T`
Đặt hàng theo lô
Nếu mỗi lô có 4 tấn và chỉ được đặt nguyên lô, nên đặt mấy lô? Tính chi phí nhỏ nhất theo điều kiện này.
Mức liên tục là 11 tấn, chi 334 triệu. Khi phải đặt nguyên lô, chọn 3 lô tức 12 tấn, chi 335 triệu.
Kẹp [nghiệm liên tục] giữa hai bội liền kề của [cỡ lô]. So sánh hai chi phí.
low::Hàm giảm trước 11 và tăng sau 11, nên xét::4\cdot2=8<11<12=4\cdot3::Vì C″ dương, các bội xa hơn không thể rẻ hơn. Không chỉ làm tròn số lô.
compare::Ta có::C(8)=1452/8+96+70=347{,}5|@C(12)=1452/12+144+70=335<347{,}5::Thế riêng 8 và 12. Chọn 12 vì tổng bé hơn, rồi chia cho 4 được ba lô.
`,
  2
);
twist(
  'stock',
  10,
  T`
Thay phí lưu kho
Khi hệ số chi phí lưu kho tăng từ 3 lên 12, các khoản khác không đổi, tìm lượng tối ưu mới và mức tăng chi phí tối thiểu.
Từ 30 tấn giá 270 triệu chuyển sang 15 tấn giá 450 triệu, tăng 180 triệu đồng.
Đổi [hệ số của q] rồi tối ưu lại, dùng hàm mới tính chi phí mới.
low::Với biểu phí mới,::C_1=2700/q+12q+90|@C_1'=12-2700/q^2=0\iff q^2=225\Rightarrow q=15|@C_1''=5400/q^3>0::Lấy 2700 chia 12 rồi lấy căn dương. Hệ số tăng bốn lần thì lượng tối ưu giảm một nửa.
compare::Mức tăng là::C_1(15)=180+180+90=450|@\Delta C=450-270=180::Hai khoản biến đổi bằng nhau tại mức tối ưu, dùng để kiểm tra kết quả.
`,
  2
);
twist(
  'margin',
  8,
  T`
Sai số vi phân
So sánh mức tăng ước tính ở ý a với mức tăng chính xác. Vi phân ước tính thừa hay thiếu?
Mức tăng đúng là 23,1048 triệu đồng. Vi phân ước tính thiếu 0,0648 triệu đồng.
Tính [C mới trừ C cũ] rồi trừ [ước tính].
compare::Tính trực tiếp,::C(12{,}2)=0{,}1(12{,}2)^3-2(12{,}2)^2+120(12{,}2)+300|@=181{,}5848-297{,}68+1464+300=1647{,}9048::Bình phương được 148,84, nhân tiếp 12,2 rồi chia 10 để có hạng bậc ba.
diff::Đối chiếu,::\Delta C=1647{,}9048-1624{,}8=23{,}1048|@\Delta C-dC=23{,}1048-23{,}04=0{,}0648::Hiệu thật trừ ước tính dương nên ước tính đang thấp hơn.
`
);
twist(
  'margin',
  9,
  T`
Suy ngược sản lượng
Nếu ngân sách chi phí chỉ tăng thêm 29 triệu từ mức ban đầu, theo vi phân có thể sản xuất thêm khoảng bao nhiêu sản phẩm?
Có thể sản xuất thêm khoảng 200 sản phẩm.
Giải ngược [mức tăng chi phí] chia [chi phí biên ở mức cũ]. Đổi về sản phẩm.
diff::Theo xấp xỉ cận biên,::29\approx C'(10)\Delta q=145\Delta q|@\Delta q\approx29/145=0{,}2::Chi phí biên đo theo một nghìn sản phẩm nên kết quả này là nghìn sản phẩm.
compare::Đổi đơn vị,::q_1\approx10+0{,}2=10{,}2|@\Delta Q=0{,}2\cdot1000=200::Đề hỏi thêm bao nhiêu, ghi 200. Tổng sau điều chỉnh mới là 10.200.
`
);
twist(
  'margin',
  10,
  T`
Chi phí bình quân
Tại sản lượng ban đầu, chi phí bình quân đang tăng hay giảm? Tính tốc độ thay đổi của nó.
Chi phí bình quân đang tăng với tốc độ 7/3 nghìn đồng mỗi sản phẩm trên mỗi nghìn sản phẩm tăng thêm.
Chia từng hạng của [tổng chi phí] cho q trước khi lấy đạo hàm.
average::Với q dương,::AC=C/q=0{,}2q^2-3q+200+150/q::Chi phí cố định khi chia cho q thành 150/q, không mất đi.
powerD::Lấy đạo hàm và thế q = 15,::AC'=0{,}4q-3-150/q^2|@AC'(15)=6-3-\frac{150}{225}=\frac73>0::Đưa q dưới mẫu lên mũ −1. Hạ −1 xuống nên phần cuối có dấu âm. Đạo hàm dương nghĩa là tăng.
`
);
variant(
  'taylor',
  8,
  T`
Đổi tâm khai triển
Lập đa thức Taylor bậc 2 của $f(x)=\sqrt{x}$ tại 4. Dùng đa thức đó tính gần đúng $\sqrt{4{,}12}$ đến 5 chữ số thập phân.
$P_2=2+(x-4)/4-(x-4)^2/64$, suy ra $\sqrt{4{,}12}\approx2{,}02978$.
Tính f và hai đạo hàm tại [tâm a]. Thay [x−a] vào đa thức.
Tâm khác 0 thì trừ tâm. Ví dụ quanh 4, muốn tính căn 4,12 thì bước dịch chỉ là 0,12.
powerD::Với x dương,::f'= \tfrac12x^{-1/2},\quad f''=-\tfrac14 x^{-3/2}|@f(4)=2,\quad f'(4)=1/4,\quad f''(4)=-1/32::Viết căn thành mũ 1/2. Hạ mũ hai lần rồi thay 4. Vì 4 mũ 3/2 bằng 8 nên mẫu cuối là 4 × 8.
taylor::Tại tâm 4,::P_2(x)=2+\frac{x-4}4+\frac{-1/32}{2!}(x-4)^2|@=2+\frac{x-4}4-\frac{(x-4)^2}{64}::Chia đạo hàm cấp hai cho 2, không chia hạng bậc nhất cho 2.
approx::Thế x = 4,12,::h=4{,}12-4=0{,}12|@\sqrt{4{,}12}\approx2+0{,}03-\frac{0{,}0144}{64}=2{,}029775\approx2{,}02978::Bình phương 0,12 được 0,0144. Chia 64 ra 0,000225. Chữ số thứ sáu là 5 nên làm tròn lên.
`
);
variant(
  'taylor',
  9,
  T`
Đối số mang hệ số
Tìm đa thức Maclaurin bậc 3 của $f(x)=e^{-2x}$. Áp dụng để tính gần đúng $e^{-0{,}1}$ đến 6 chữ số thập phân.
$P_3=1-2x+2x^2-4x^3/3$. Giá trị xấp xỉ là 0,904833.
Mỗi đạo hàm nhân [hệ số của x]. Chia từng giá trị ở 0 cho [giai thừa]. Giải [số mũ khớp đề].
Mũ −2x cho dãy hệ số 1, −2, 4, −8 trước khi chia giai thừa.
expD::Lấy đạo hàm,::f'=-2e^{-2x},\quad f''=4e^{-2x},\quad f'''=-8e^{-2x}|@f(0)=1,\ f'(0)=-2,\ f''(0)=4,\ f'''(0)=-8::Nhân −2 mỗi lần. Thay 0 làm e mũ 0 thành 1.
taylor::Theo Maclaurin,::P_3=1-2x+\frac4{2!}x^2-\frac8{3!}x^3=1-2x+2x^2-\frac43x^3::2! bằng 2, 3! bằng 6. Rút 8/6 còn 4/3.
approx::Để có số mũ cần tính,::-2x=-0{,}1\iff x=0{,}05|@e^{-0{,}1}\approx1-0{,}1+2(0{,}05)^2-\frac43(0{,}05)^3|@=0{,}905-\frac{0{,}0005}3\approx0{,}904833::Chia hai vế cho −2, không thế −0,1 trực tiếp vào x.
`
);
variant(
  'taylor',
  10,
  T`
Tích hai hàm
Cho $f(x)=xe^x$. Tìm đa thức Taylor bậc 3 tại 0 rồi tính gần đúng $0{,}1e^{0{,}1}$ đến 5 chữ số thập phân.
$P_3=x+x^2+x^3/2$, giá trị gần đúng 0,11050.
Lấy đạo hàm [tích hai hàm], thay [tâm] rồi chia theo [bậc].
Nhân thêm x làm mọi mũ tăng 1. Kiểm tra bằng x nhân đa thức bậc 2 của hàm mũ.
product::Áp dụng đạo hàm tích,::f'=e^x+xe^x=(1+x)e^x|@f''=e^x+(1+x)e^x=(2+x)e^x|@f'''=e^x+(2+x)e^x=(3+x)e^x::Mỗi lần lấy đạo hàm của ngoặc được 1. Đạo hàm của e mũ x giữ nguyên nên tăng số trong ngoặc lên 1.
taylor::Tại 0, ta có::(f(0),f'(0),f''(0),f'''(0))=(0,1,2,3)|@P_3=0+x+\frac{2x^2}{2}+\frac{3x^3}{6}=x+x^2+\frac{x^3}2::Dòng đầu có thừa số x nên bằng 0. Từ dòng hai, thay e mũ 0 bằng 1.
approx::Thế x = 0,1,::f(0{,}1)\approx0{,}1+0{,}01+0{,}001/2=0{,}11050::Tính x² và x³ trước. Chỉ hạng thứ ba chia 2. Ghi đủ năm số sau dấu phẩy.
`
);
twist(
  'surplus',
  8,
  T`
Thuế tạo hai mức giá
Chính phủ thu 21 nghìn đồng mỗi sản phẩm từ bên bán. Xác định lượng mới, giá người mua trả, giá ròng người bán nhận và tổng thuế.
Sau thuế giao dịch 7 nghìn sản phẩm, giá mua 77, giá ròng 56 nghìn, tổng thuế 147 triệu.
Đặt [cầu trừ cung] bằng [thuế]. Dùng nghiệm mới tính riêng hai giá.
tax::Cân bằng có thuế thỏa::126-q^2-(14+6q)=21|@\iff q^2+6q-91=0\iff(q-7)(q+13)=0::Thuế làm giá người mua cao hơn giá người bán đúng 21. Trừ cả ngoặc rồi chuyển vế. Loại −13.
tax::Với q = 7,::p_D=126-49=77,\quad p_S=14+6\cdot7=56|@T=21\cdot7=147::Kiểm tra 77−56=21. Thuế nghìn đồng nhân sản lượng nghìn cho triệu đồng.
`
);
twist(
  'surplus',
  9,
  T`
Ấn định giá trần
Giá trần 30 nghìn được áp dụng. Tính lượng thiếu và thặng dư tiêu dùng nếu hàng được phân cho người sẵn lòng trả cao nhất.
Thiếu $22/3$ nghìn sản phẩm. CS mới là 272 triệu đồng.
Giải [cầu bằng trần] và [cung bằng trần]. Dùng lượng nhỏ hơn làm cận trên.
cap::Tại giá 30,::76-3q_D=30\Rightarrow q_D=46/3|@22+q_S^2/8=30\Rightarrow q_S^2=64\Rightarrow q_S=8|@q_D-q_S=46/3-8=22/3::Trần 30 thấp hơn giá cân bằng 40. Lượng bán chỉ bằng 8 vì cung nhỏ hơn cầu.
cs::Thặng dư của người mua là::CS=\int_0^8(76-3q-30)dq|@=[46q-3q^2/2]_0^8=368-96=272::Dùng cận 8 vì chỉ tám nghìn sản phẩm được bán. Giả thiết phân bổ cho phép lấy đoạn đầu đường cầu.
`
);
twist(
  'surplus',
  10,
  T`
Giới hạn sản lượng
Nếu chỉ được giao dịch 4 nghìn sản phẩm, tính tổn thất tổng thặng dư so với cân bằng, giả sử phân bổ hiệu quả.
Tổn thất bằng $26/3$ triệu đồng.
Lấy tích phân [cầu trừ cung] trên [đoạn lượng bị mất].
equil::Phần giao dịch mất đi thuộc đoạn::4\le q\le5,\quad p_D-p_S=90-q^2-(25+8q)=65-8q-q^2::Lượng cũ bằng 5. Cộng CS với PS thì hai giá triệt tiêu, còn cầu trừ cung.
eval::Tổn thất là::\int_4^5(65-8q-q^2)dq=[65q-4q^2-q^3/3]_4^5|@=65-4(25-16)-(125-64)/3=29-61/3=26/3::Trừ từng hạng ở cận 5 và 4. Quy đồng 29 thành 87/3.
`
);
twist(
  'willing',
  8,
  T`
Phí tham gia cố định
Muốn bán đủ lượng trên, cửa hàng thu thêm một khoản phí chung cho toàn bộ đơn. Tính mức phí tối đa sao cho CS của đơn hàng sau phí không âm.
Phí tối đa bằng $1350(1-2/e)$ triệu đồng.
Lấy [sẵn lòng trả] trừ [tiền hàng] và [phí]. Giải bất đẳng thức theo phí.
paid::Gọi F là phí (triệu đồng).::CS_1=W-p_0q_0-F=1350(1-1/e)-1350/e-F::Phí thu một lần. Giá ban đầu 90/e nhân 15 bằng 1350/e.
compare::Để CS không âm,::CS_1\ge0\iff F\le1350(1-2/e)\approx ${n(1350 * (1 - 2 / Math.E))}::Đưa F sang phải. Khi thu đúng mức tối đa thì người mua không còn phần dư.
`
);
twist(
  'willing',
  9,
  T`
Chiết khấu theo lô
Vẫn mua đúng 9 nghìn sản phẩm. Sáu nghìn đầu giữ giá gốc, phần vượt được giảm 10%. Tính tiền trả và CS mới.
Thực trả 391,5 triệu, CS mới 175,5 triệu đồng.
Chia lượng thành [lô giá gốc] và [lô giảm]. Giữ W vì lượng không đổi.
bill::Đơn giá của lô thứ hai là::p_2=45(1-0{,}1)=40{,}5|@T=6\cdot45+(9-6)\cdot40{,}5=270+121{,}5=391{,}5::Chỉ ba nghìn sản phẩm cuối được giảm. Không nhân 90% cho toàn đơn.
paid::Do lượng không đổi,::CS_1=567-391{,}5=175{,}5::W giữ nguyên 567. Mức tiết kiệm 13,5 triệu cũng chính là phần CS tăng thêm.
`
);
twist(
  'willing',
  10,
  T`
Thay đổi mức giá
Nếu giá bán đổi thành $200/e^2$, hãy tính lượng mới và mức tăng tổng số tiền sẵn lòng trả.
Lượng mới 16 nghìn, mức sẵn lòng trả tăng $1600(e^{-1}-e^{-2})$ triệu đồng.
So số mũ để tìm [q mới]. Lấy tích phân trên đoạn [từ lượng cũ đến lượng mới].
expeq::Theo hàm cầu,::200e^{-q/8}=200e^{-2}\iff-q/8=-2\iff q=16::Chia 200 rồi so số mũ, nhân cả hai vế với −8.
delta::Phần tăng là::\Delta W=\int_8^{16}200e^{-q/8}dq=[-1600e^{-q/8}]_8^{16}|@=-1600e^{-2}+1600e^{-1}\approx ${n(1600 * (Math.exp(-1) - Math.exp(-2)))}::Cận đầu là 8 vì đó là lượng cũ. Chia 200 cho −1/8 ra −1600, trừ cận dưới nên đổi dấu.
`
);
variant(
  'cost',
  8,
  T`
Biết chi phí ở mức khác 0
Chi phí biên $MC(q)=6+2q$, biết $C(3)=70$ triệu. Tìm hàm chi phí, chi phí cố định và mức tăng chi phí từ q = 3 đến q = 8.
$C=6q+q^2+43$. Chi phí cố định 43 triệu, tăng 85 triệu.
Tích phân [MC] cộng K. Thay [mức sản lượng đã biết] để tìm K, sau đó mới tính C(0).
Đề cho C(3) thì phải thay 3. Chỉ C(0) mới là chi phí cố định.
total::Vì C′ = MC,::C(q)=\int(6+2q)dq=6q+2q^2/2+K=6q+q^2+K::Hằng số 6 thành 6q. Hệ số 2 chia 2 còn 1.
total::Dùng dữ kiện,::70=6\cdot3+3^2+K=27+K\Rightarrow K=43|@C(q)=6q+q^2+43,\quad C(0)=43::Trừ 27 ở cả hai vế rồi thay K. Khi q bằng 0 thì các hạng có q mất hết.
delta::Mức tăng là::C(8)-C(3)=48+64+43-70=85::Thế 8 vào C rồi trừ cả chi phí tại 3.
`
);
variant(
  'cost',
  9,
  T`
Chi phí biên giảm theo hàm mũ
Cho $MC(q)=10+20e^{-q/2}$, $C(0)=50$ triệu. Tìm C(q) và chi phí bình quân tại q = 4.
$C(q)=90+10q-40e^{-q/2}$, $AC(4)=32{,}5-10e^{-2}$ triệu đồng mỗi đơn vị.
Chia [hệ số hàm mũ] cho [đạo hàm số mũ]. Thay 0 tìm K rồi chia [tổng] cho [sản lượng].
Mũ tại 0 bằng 1. Hạng chứa e vẫn còn khi tính hằng số.
intExp::Lấy nguyên hàm,::C(q)=10q+\frac{20}{-1/2}e^{-q/2}+K=10q-40e^{-q/2}+K::Chia 20 cho −1/2 tức nhân −2.
total::Tại q = 0,::50=0-40e^0+K\Rightarrow K=90|@C(q)=10q-40e^{-q/2}+90::Cộng 40 hai vế vì e mũ 0 bằng 1.
average::Chi phí bình quân là::AC(4)=\frac{40-40e^{-2}+90}{4}=32{,}5-10e^{-2}::Thay 4 vào số mũ cho −2. Chia cả tổng cho 4.
`
);
variant(
  'cost',
  10,
  T`
Tìm tham số từ hai mức chi phí
Cho $MC(q)=a+6q$, $C(1)=27$, $C(3)=59$ triệu. Tìm a, hàm C và chi phí cố định.
$a=4,\ C(q)=4q+3q^2+20$. Chi phí cố định 20 triệu.
Lấy [hiệu hai mức] bằng tích phân [MC] để tìm a. Thay một dữ kiện để tìm K.
Hai hằng số chưa biết thì trừ hai mức để K mất trước.
delta::Theo công thức mức tăng,::59-27=\int_1^3(a+6q)dq=[aq+3q^2]_1^3::Cận 1 và 3 là hai mức có giá trị C đã biết.
eval::Thế cận,::32=(3a+27)-(a+3)=2a+24|@2a=8\Rightarrow a=4::Bỏ ngoặc thứ hai đổi cả hai dấu. Trừ 24 rồi chia 2.
total::Suy ra::C=4q+3q^2+K,\quad 27=4+3+K|@K=20,\quad C(0)=20::Dùng dữ kiện ở 1. Kiểm tra ở 3 được 12 + 27 + 20 = 59.
`
);
variant(
  'sub',
  8,
  T`
Đổi biến logarit
Dùng phép đổi biến tính $I=\int_1^{e^2}\frac{\ln x}{x}dx$.
$I=2$.
Đặt u = [logarit], thay dx/x bằng du, đổi [hai cận].
Có ln x cạnh dx/x thì gom dx/x trước. Ví dụ đổi cận e² được 2.
sub::Đặt biến phụ.::u=\ln x,\quad du=\frac1x dx::Đạo hàm ln x chính là 1/x. Phần còn lại trên tử được thay bằng u.
sub::Đổi cận.::x=1\Rightarrow u=0,\quad x=e^2\Rightarrow u=2::Dùng ln 1 bằng 0 và ln của e mũ 2 bằng 2.
intPow::Do đó,::I=\int_0^2u\,du=[u^2/2]_0^2=4/2-0=2::Tăng mũ 1 thành 2, chia 2 rồi lấy trên trừ dưới.
`
);
variant(
  'sub',
  9,
  T`
Đổi biến làm đảo cận
Tính $I=\int_0^{\pi/2}\sin x\sqrt{1+\cos x}\,dx$ bằng đổi biến.
$I=\frac23(2\sqrt2-1)$.
Đặt u = [phần dưới căn]. Giữ [dấu âm của du] đến lúc đổi chiều cận.
Đổi hai cận một lần thì đổi dấu một lần. Gặp cos x, nhớ đạo hàm là âm sin x.
sub::Đặt biến phụ.::u=1+\cos x\Rightarrow du=-\sin x\,dx|@\sin x\,dx=-du::Dấu trừ không có trong đề nên phải đưa nó ra ngoài tích phân.
sub::Các cận tương ứng là::u(0)=1+1=2,\quad u(\pi/2)=1+0=1|@I=-\int_2^1u^{1/2}du=\int_1^2u^{1/2}du::Chuyển 2 từ dưới lên trên đồng thời bỏ dấu trừ. Không đổi hai lần.
intPow::Thế cận,::I=\left[\frac23u^{3/2}\right]_1^2=\frac23(2\sqrt2-1)::Mũ mới là 3/2. Chia cho 3/2 tức nhân 2/3. Hai mũ 3/2 là hai nhân căn hai.
`
);
variant(
  'sub',
  10,
  T`
Tử chưa khớp vi phân
Tính $I=\int_0^1 x^3\sqrt{1+x^2}dx$ bằng đổi biến.
$I=(2\sqrt2+2)/15$.
Tách [tử] thành phần đi với dx và phần viết lại theo u. Đổi cận rồi tích phân từng hạng.
Tách x³ = x² nhân x. Giữ x dx để đổi thành du/2, phần x² còn lại bằng u−1.
sub::Đặt biến phụ.::u=1+x^2\Rightarrow du=2x\,dx|@x\,dx=du/2,\quad x^2=u-1|@x=0\Rightarrow u=1,\quad x=1\Rightarrow u=2::Đạo hàm của u là 2x. Trừ 1 ở cả hai vế để không còn x trong tích phân mới.
intPow::Khi đó,::I=\tfrac12\int_1^2(u-1)\sqrt u\,du|@=\tfrac12\int_1^2(u^{3/2}-u^{1/2})du=[u^{5/2}/5-u^{3/2}/3]_1^2::Nhân u với căn u thì cộng số mũ. Hệ số 1/2 triệt tiêu tử 2 của từng nguyên hàm.
eval::Thế hai cận,::I=\frac{4\sqrt2}5-\frac{2\sqrt2}3-\frac15+\frac13|@=\frac{12\sqrt2-10\sqrt2-3+5}{15}=\frac{2\sqrt2+2}{15}::Đổi dấu cả hai hạng của cận 1, quy đồng mẫu 15.
`
);
variant(
  'parts',
  8,
  T`
Logarit đi với đa thức
Tính $I=\int_1^e x\ln x\,dx$ bằng từng phần.
$I=(e^2+1)/4$.
Chọn u = [logarit], dv = [đa thức kèm dx]. Thế vào công thức từng phần rồi tính hai cận.
Nhất log, nhì đa. Trong x ln x, chọn ln x làm u vì khi đạo hàm sẽ có 1/x để rút gọn.
logD::Chọn u và tính v.::u=\ln x,\quad dv=x\,dx|@du=dx/x,\qquad v=x^2/2::Lấy đạo hàm ln x được 1/x. Lấy nguyên hàm của x được x² chia 2.
parts::Tích phân từng phần cho::I=[(x^2/2)\ln x]_1^e-\int_1^e\frac{x^2}{2x}dx|@=e^2/2-\tfrac12\int_1^e x\,dx::Thay ln e bằng 1, ln 1 bằng 0. Rút x² chia x còn x.
eval::Suy ra::I=e^2/2-[x^2/4]_1^e=e^2/2-(e^2-1)/4|@=(e^2+1)/4::Quy đồng về 4. Dấu trừ đứng trước ngoặc nên −1 đổi thành +1.
`
);
variant(
  'parts',
  9,
  T`
Từng phần hai lần
Tính $I=\int_0^1 x^2e^x\,dx$ bằng phương pháp từng phần.
$I=e-2$.
Chọn u = [đa thức]. Sau lần đầu, đặt J bằng [tích phân còn lại], làm tiếp rồi thế ngược.
Đa thức bậc hai nhân mũ thường cần hai lượt. Mỗi lần đạo hàm hạ một bậc.
parts::Áp dụng từng phần lần thứ nhất.::u=x^2,\ dv=e^xdx\Rightarrow du=2x\,dx,\ v=e^x|@I=[x^2e^x]_0^1-2\int_0^1xe^x dx=e-2J::Cận trên cho 1 nhân e, cận dưới cho 0. Đưa số 2 ra ngoài và gọi tích phân còn lại là J.
parts::Tính J bằng từng phần,::u=x,\ dv=e^xdx\Rightarrow du=dx,\ v=e^x|@J=[xe^x]_0^1-\int_0^1e^xdx=e-[e^x]_0^1::Lần này x thành 1. Còn tích phân của e mũ x nên dừng đặt từng phần.
eval::Thế ngược,::J=e-(e-1)=1|@I=e-2\cdot1=e-2::Cận dưới e mũ 0 bằng 1. Đề hỏi I nên phải quay lại dòng đầu.
`
);
variant(
  'parts',
  10,
  T`
Tốc độ tăng chứa hàm mũ âm
Doanh thu ban đầu là 50 triệu đồng. Tốc độ tăng sau t năm là $R'(t)=6te^{-t}$ triệu đồng/năm. Dùng từng phần tính R(2).
$R(2)=56-18e^{-2}\approx53{,}56$ triệu đồng.
Lập [mức cuối bằng ban đầu cộng tích phân]. Tách hệ số và chọn u là t, dv là [hàm mũ âm kèm dt].
Gặp mũ −t thì v có dấu trừ. Thử đạo hàm −e mũ −t để kiểm tra.
delta::Ta có::R(2)=50+6I,\quad I=\int_0^2te^{-t}dt::Tích phân R′ chỉ là phần tăng. Giữ lại 50 và đưa 6 ra ngoài.
parts::Áp dụng từng phần lần thứ nhất.::u=t,\quad dv=e^{-t}dt\Rightarrow du=dt,\quad v=-e^{-t}|@I=[-te^{-t}]_0^2+\int_0^2e^{-t}dt::Chia cho đạo hàm số mũ là −1. Dấu trừ trước tích phân v du gặp v âm nên thành cộng.
eval::Thế cận,::I=-2e^{-2}+[-e^{-t}]_0^2=-2e^{-2}-e^{-2}+1|@R(2)=50+6(1-3e^{-2})=56-18e^{-2}::Ở cận 0, −e mũ 0 bằng −1. Trừ cận đó được +1. Nhân lại 6 rồi cộng 50.
`
);
variant(
  'improper',
  8,
  T`
So sánh ở vô cực
Xét sự hội tụ của $I=\int_1^\infty\frac{x^2+1}{\sqrt{4x^5+1}}\,dx$.
Tích phân phân kỳ.
Lấy [lũy thừa cao nhất của tử] chia [lũy thừa cao nhất sau lấy căn ở mẫu]. So sánh giới hạn với [hàm mẫu].
Căn làm số mũ giảm một nửa. Ví dụ x⁵ dưới căn có bậc 5/2, trừ đi bậc 2 của tử còn 1/2.
ptest::Đặt f là hàm dưới dấu tích phân. Chọn::g(x)=x^{2-5/2}=x^{-1/2}>0::Tử và mẫu đều dương trên đoạn từ 1 đến vô cực. Chọn g theo bậc lớn nhất để tỉ số tiến đến hằng dương.
limitRatio::Ta có::\frac{f(x)}{g(x)}=\frac{(x^2+1)\sqrt x}{\sqrt{4x^5+1}}=\frac{1+1/x^2}{\sqrt{4+1/x^5}}\to\tfrac12::Chia tử và mẫu cho x mũ 5/2. Mọi nghịch đảo lũy thừa dương tiến về 0.
ptest::Vì giới hạn dương hữu hạn,::\int_1^b x^{-1/2}dx=[2\sqrt{x}]_1^b=2\sqrt b-2\to+\infty::Tích phân mẫu phân kỳ. Theo so sánh giới hạn, tích phân đã cho cũng phân kỳ.
`
);
variant(
  'improper',
  9,
  T`
Logarit ở mẫu
Với a thực, xét sự hội tụ của $I_a=\int_e^\infty\frac{dx}{x(\ln x)^a}$ và tính giá trị khi hội tụ.
Hội tụ khi $a>1$, khi đó $I_a=1/(a-1)$. Phân kỳ khi $a\le1$.
Đặt [logarit] bằng u. Tách [mũ đặc biệt cho log] trước khi lấy nguyên hàm.
Nếu a = 1 thì mẫu có u, phải dùng ln u. Đừng chia cho 1−a ở trường hợp đó.
imp::Với b > e,::I_a=\lim_{b\to\infty}I_b,\quad I_b=\int_e^b\frac{dx}{x(\ln x)^a}::Đổi cận vô hạn thành b trước để tính như tích phân thường.
sub::Đặt biến phụ.::u=\ln x,\quad du=dx/x,\quad u(e)=1,\quad u(b)=\ln b|@I_b=\int_1^{\ln b}u^{-a}du::Phần dx/x thành du, phần còn lại là u mũ −a.
intLog::Nếu a = 1,::I_b=[\ln u]_1^{\ln b}=\ln(\ln b)\to+\infty::Vì ln b tiến đến vô cực nên log của nó cũng tiến đến vô cực.
intPow::Nếu a khác 1,::I_b=\left[\frac{u^{1-a}}{1-a}\right]_1^{\ln b}=\frac{(\ln b)^{1-a}-1}{1-a}|Với $a>1$, giới hạn là $-1/(1-a)=1/(a-1)$. Với $a<1$, giới hạn bằng $+\infty$.::Khi mũ 1−a âm, viết thành nghịch đảo nên phần chứa b về 0. Khi mũ dương thì phần ấy tăng vô hạn.
`
);
variant(
  'improper',
  10,
  T`
Hai phân thức cùng phân kỳ
Xét hội tụ và tính $I=\int_0^\infty\left(\frac1{x+1}-\frac1{x+3}\right)dx$ nếu có.
Tích phân hội tụ và bằng $\ln3$.
Giữ [cùng cận trên b]. Gộp [hiệu hai log] thành log của thương rồi mới lấy giới hạn.
Không viết vô cực trừ vô cực. Giữ cùng b để hai hạng lớn triệt tiêu.
imp::Theo định nghĩa,::I=\lim_{b\to\infty}I_b,\quad I_b=\int_0^b\left(\frac1{x+1}-\frac1{x+3}\right)dx::Hai mẫu dương trên đoạn. Dùng chung b vì từng tích phân riêng có thể phân kỳ.
intLog::Ta có::I_b=[\ln(x+1)-\ln(x+3)]_0^b|@=\ln(b+1)-\ln(b+3)-(\ln1-\ln3)|@=\ln\frac{b+1}{b+3}+\ln3::Cả hai mẫu có đạo hàm 1. Tại 0, ln 1 bằng 0. Trừ số âm nên cộng ln 3.
imp::Cho b tiến ra vô cực,::\frac{b+1}{b+3}=\frac{1+1/b}{1+3/b}\to1|@I=\ln1+\ln3=\ln3::Chia cả tử lẫn mẫu cho b, hai phân số nhỏ cùng về 0. Kết quả hữu hạn nên hội tụ.
`
);
twist(
  'eigen',
  8,
  T`
Đường tròn bán kính 2
Tìm giá trị lớn nhất và nhỏ nhất của Q khi $x^2+y^2=4$. Chỉ rõ điểm đạt.
Trên đường tròn bán kính 2, giá trị nhỏ nhất 12, lớn nhất 32.
Nhân [hai trị riêng] với [bình phương bán kính]. Nhân cột riêng đơn vị tương ứng với [bán kính] để tìm điểm.
quad::Do phép đổi trực giao giữ độ dài,::u^2+v^2=4,\quad Q=3u^2+8v^2=12+5v^2|@0\le v^2\le4\Rightarrow12\le Q\le32::Thế u² = 4−v². Hệ số 5 dương, nên Q nhỏ nhất khi v² = 0, lớn nhất khi v² = 4.
circle::Quay lại tọa độ ban đầu,::Q_{\min}=12:\ X=P(\pm2,0)^T=\pm\frac2{\sqrt5}(1,2)^T|@Q_{\max}=32:\ X=P(0,\pm2)^T=\pm\frac2{\sqrt5}(-2,1)^T::Cột 1 ứng với trị riêng 3, cột 2 ứng với 8. Mỗi cột có độ dài 1 nên phải nhân 2.
`
);
twist(
  'eigen',
  9,
  T`
Dịch trị riêng
Tìm tất cả k sao cho $Q-k(x^2+y^2)$ xác định dương. Phân loại tại k lớn nhất ở biên.
Xác định dương khi $k<1$. Tại $k=1$ dạng mới bán xác định dương.
Trừ [k] khỏi từng trị riêng. Chọn k để cả hai hiệu dương.
quad::Trong hệ trục trực chuẩn,::Q_k=u^2+6v^2-k(u^2+v^2)|@=(1-k)u^2+(6-k)v^2::Vì đổi trực giao giữ tổng bình phương nên trừ k vào cả hai hệ số.
quad::Điều kiện là::1-k>0,\ 6-k>0\iff k<1|@k=1\Rightarrow Q_k=5v^2\ge0::Điều kiện chặt hơn là k nhỏ hơn 1. Tại biên, lấy u=1, v=0 được 0 dù vectơ khác 0.
`
);
twist(
  'eigen',
  10,
  T`
Nghịch đảo từ chéo hóa
Không dùng công thức phần bù, hãy suy ra $A^{-1}$ từ P và D.
$A^{-1}=\frac1{11}\begin{pmatrix}3&-4\\-4&9\end{pmatrix}$.
Đảo [các trị riêng khác 0]. Nhân P, D nghịch đảo và P chuyển vị.
power::Hai trị riêng đều khác 0 nên::A^{-1}=PD^{-1}P^T,\qquad D^{-1}=\operatorname{diag}(1,1/11)::Đảo riêng từng ô trên đường chéo D. Hai số 0 ngoài đường chéo giữ nguyên.
diag::Nhân các ma trận,::A^{-1}=\frac1{55}\begin{pmatrix}11&2\\-22&1\end{pmatrix}\begin{pmatrix}1&-2\\2&1\end{pmatrix}|@=\frac1{55}\begin{pmatrix}11+4&-22+2\\-22+2&44+1\end{pmatrix}=\frac1{11}\begin{pmatrix}3&-4\\-4&9\end{pmatrix}::Hai căn 5 cho mẫu 5. Tách thêm 1/11 từ D nghịch đảo rồi chia mọi ô của tích cho 5.
`
);
twist(
  'power',
  8,
  T`
Tổng các lũy thừa
Tính $S=I+A+\cdots+A^{100}$ bằng chéo hóa.
$S=P\operatorname{diag}((5^{101}-1)/4,(3^{101}-1)/2)P^T$.
Giữ [P và P chuyển vị] ở hai đầu. Tính [tổng cấp số nhân] cho từng ô chéo.
power::Do $I=PP^T$,::S=P(I+D+\cdots+D^{100})P^T::Mọi lũy thừa có cùng hai ma trận ngoài nên đặt chúng ra ngoài tổng.
gs::Tổng trên đường chéo là::s_1=\sum_{j=0}^{100}5^j=\frac{5^{101}-1}4,\quad s_2=\sum_{j=0}^{100}3^j=\frac{3^{101}-1}2|@S=\frac12\begin{pmatrix}s_1+s_2&s_1-s_2\\s_1-s_2&s_1+s_2\end{pmatrix}::Từ 0 đến 100 có 101 số. Hai công bội 5 và 3 cho mẫu lần lượt 4 và 2.
`
);
twist(
  'power',
  9,
  T`
Tỉ lệ dài hạn
Gọi $v_n=(x_n,y_n)^T$. Tính giới hạn $x_n/y_n$ khi n tiến ra vô cực.
Tỉ lệ hai tọa độ tiến đến 1.
Chia cả tử và mẫu cho [cơ số lớn hơn mũ n], rồi cho n tiến ra vô cực.
sequence::Từ công thức dãy,::\frac{x_n}{y_n}=\frac{8\cdot10^n+4\cdot2^n}{8\cdot10^n-4\cdot2^n}=\frac{8+4(1/5)^n}{8-4(1/5)^n}::Chia cho 10 mũ n. Tỉ số 2/10 rút gọn thành 1/5.
seqLimit::Suy ra::(1/5)^n\to0,\quad\lim_{n\to\infty}x_n/y_n=8/8=1::Mẫu tiến tới 8 khác 0 nên chia hai giới hạn được.
`
);
twist(
  'power',
  10,
  T`
Lũy thừa ma trận dịch
Cho $B=A-7I$. Tính $B^{30}$ mà không tìm lại vectơ riêng.
$B^{30}=\frac{4^{30}}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$.
Trừ [hệ số của I] trên hai ô chéo D. Giữ nguyên P.
diag::Từ chéo hóa của A,::B=P(D-7I)P^T,\quad D-7I=\operatorname{diag}(11-7,7-7)=\operatorname{diag}(4,0)::Dùng I bằng P nhân chuyển vị của P. Chỉ trừ 7 ở hai ô đường chéo.
power::Suy ra::B^{30}=P\operatorname{diag}(4^{30},0)P^T|@=\tfrac12\begin{pmatrix}4^{30}&0\\4^{30}&0\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}::Cột thứ hai triệt tiêu vì nhân 0. Nhân dòng với cột ra bốn ô đều bằng 4 mũ 30 rồi chia 2.
`
);
twist(
  'param',
  8,
  T`
Đếm nghiệm nguyên
Có bao nhiêu giá trị nguyên của m để Q xác định dương và $A_m^{-1}$ có phần tử hàng 1 cột 1 không quá 1?
Có 5 giá trị $m=-2,-1,0,1,2$.
Dùng [miền xác định dương] để biết dấu mẫu trước khi nhân bất đẳng thức.
inv::Khi Q xác định dương,::16-m^2>0,\qquad(A_m^{-1})_{11}=\frac8{16-m^2}::Ô đầu của nghịch đảo nhận ô chéo cuối là 8, chia cho định thức.
minor::Điều kiện bổ sung là::8\le16-m^2\iff m^2\le8\iff-\sqrt8\le m\le\sqrt8::Mẫu dương nên giữ chiều. Vì căn 8 nằm giữa 2 và 3 nên chỉ lấy các số nguyên từ −2 đến 2.
`
);
twist(
  'param',
  9,
  T`
Ấn định giá trị nhỏ nhất
Tìm m để giá trị nhỏ nhất của Q trên đường tròn đơn vị bằng 4.
Q xác định dương khi $-7<m<7$, bán xác định dương tại hai biên và không xác định ở ngoài. Điều kiện cực tiểu cho $m=\pm3$.
Lấy số nhỏ hơn trong [hai trị riêng phụ thuộc m] bằng cách dùng trị tuyệt đối.
circle::Trên đường tròn đơn vị,::\min Q=\min(7+m,7-m)=7-\lvert m\rvert::Nếu m âm thì 7+m nhỏ hơn. Nếu m dương thì 7−m nhỏ hơn. Công thức trị tuyệt đối gộp hai trường hợp.
quad::Theo giả thiết,::7-\lvert m\rvert=4\iff\lvert m\rvert=3\iff m=\pm3::Thử cả hai số. Hai trị riêng luôn là 4 và 10, chỉ đổi thứ tự.
`,
  1
);
twist(
  'param',
  10,
  T`
Tìm hướng triệt tiêu
Với $m=\sqrt{15}$, tìm mọi vectơ khác 0 để Q bằng 0.
$Q$ xác định dương khi $-\sqrt{15}<m<\sqrt{15}$, bán xác định dương ở biên, không xác định ở ngoài. Tại biên dương, nghiệm cần tìm là $t(-\sqrt5,\sqrt3)$ với t khác 0.
Tại [biên], viết Q thành [bình phương của một tổng] và giải biểu thức trong ngoặc bằng 0.
minor::Thế giá trị m,::Q=3x^2+2\sqrt{15}xy+5y^2=(\sqrt3x+\sqrt5y)^2::Nhận hai số hạng đầu và cuối là bình phương. Tích đôi cho đúng 2 căn 15.
minor::Do đó,::Q=0\iff\sqrt3x+\sqrt5y=0\iff x=-\frac{\sqrt5}{\sqrt3}y|@y=\sqrt3t\Rightarrow x=-\sqrt5t,\quad t\ne0::Chọn y bằng căn 3 nhân t để triệt mẫu. Loại t bằng 0 vì đề yêu cầu vectơ khác 0.
`,
  2
);
const xyz = ['x', 'y', 'z'];
function gaussTask(id, no, label, intro, sys, names, answer, extra = [], first = 'Ta có') {
  V(id, no, label, intro, answer, gaussFrame, gaussTip, [...gauss(sys, names, first), ...extra]);
}
gaussTask(
  'rank',
  8,
  'Dòng mâu thuẫn',
  T`Dùng khử Gauss tính hạng ma trận hệ số và hạng ma trận bổ sung. Từ đó xét số nghiệm.|@${asSystem(
    [
      [1, 2, -1, 2],
      [2, -1, 1, -3],
      [4, 3, -1, 2],
    ],
    xyz
  )}`,
  [
    [1, 2, -1, 2],
    [2, -1, 1, -3],
    [4, 3, -1, 2],
  ],
  xyz,
  T`Hệ vô nghiệm vì $r(A)=2<3=r(A\mid B)$.`
);
gaussTask(
  'rank',
  9,
  'Ẩn tự do',
  T`Tìm hạng và nghiệm tổng quát bằng phương pháp Gauss.|@${asSystem(
    [
      [1, 2, -1, 2],
      [2, -1, 1, -3],
      [4, 3, -1, 1],
    ],
    xyz
  )}`,
  [
    [1, 2, -1, 2],
    [2, -1, 1, -3],
    [4, 3, -1, 1],
  ],
  xyz,
  T`$(x,y,z)=((-4-t)/5,(7+3t)/5,t)$ với $t\in\mathbb R$.`,
  [
    step(
      'many',
      'Đặt z = t.',
      T`@-5y+3t=-7\Rightarrow y=\frac{7+3t}5|@x=2-2y+t=2-\frac{14+6t}5+t=\frac{-4-t}5`,
      T`Cột 3 không có trụ. Chọn t tùy ý. Nhân hai vế dòng hai với −1 rồi chia 5. Ở dòng một, quy đồng $2=10/5$ và $t=5t/5$.`
    ),
  ]
);
variant(
  'rank',
  10,
  T`
Biện luận cả ba trường hợp
Biện luận theo m số nghiệm và giải hệ khi có nghiệm bằng phương pháp Gauss.|@\begin{cases}x+y=2\\2x+(m+2)y=4+m-m^2\\x+(m+1)y=2\end{cases}
Với $m=1$ có nghiệm duy nhất $(2,0)$. Với $m=0$ có vô số nghiệm $(2-t,t)$, $t\in\mathbb R$. Còn lại vô nghiệm.
Khử trước khi chia [biểu thức chứa m]. Xét riêng m làm dòng mâu thuẫn hoặc mất trụ.
Dòng 0 = 0 được bỏ. Dòng 0 = 1 kết luận vô nghiệm ngay. Chia cho m quá sớm sẽ mất trường hợp m = 0.
matrix::Ta có::(A\mid B)=${augmented([
    [1, 1, 2],
    [2, 'm+2', '4+m-m^2'],
    [1, 'm+1', 2],
  ])}::Có hai cột ẩn và một cột vế phải. Số ẩn n bằng 2 dù có 3 dòng.
elim::Khử cột 1.::\xrightarrow{d_2\leftarrow d_2-2d_1}${augmented([
    [1, 1, 2],
    [0, 'm', 'm-m^2'],
    [1, 'm+1', 2],
  ])}::Trụ 1, ô cần khử 2. Chọn $k=-2/1=-2$ để $2-2\cdot1=0$. Cột hai còn $(m+2)-2=m$. Vế phải còn $4+m-m^2-2\cdot2=m-m^2$.
elim::Khử ô (3,1).::\xrightarrow{d_3\leftarrow d_3-d_1}${augmented([
    [1, 1, 2],
    [0, 'm', 'm-m^2'],
    [0, 'm', 0],
  ])}::Ô cần khử 1, trụ 1 nên $k=-1/1=-1$. Dòng mới có $1-1=0$, $(m+1)-1=m$, vế phải $2-2=0$.
elim::Trừ hai dòng cuối.::\xrightarrow{d_3\leftarrow d_3-d_2}${augmented([
    [1, 1, 2],
    [0, 'm', 'm-m^2'],
    [0, 0, 'm(m-1)'],
  ])}::Hai hệ số m bằng nhau. Lấy m−m=0, vế phải bằng 0−(m−m²)=m(m−1). Chưa chia cho m.
none::Nếu m khác 0 và 1,::m(m-1)\ne0,\quad r(A)=2<3=r(A\mid B)|Hệ vô nghiệm.::Dòng cuối đòi 0 bằng số khác 0. Hai dòng đầu vẫn có trụ vì m khác 0.
unique::Nếu m = 1,::r(A)=r(A\mid B)=2=n|@y=0,\quad x=2-y=2::Dòng cuối mất, dòng 2 thành y = 0. Mỗi ẩn có một trụ.
many::Nếu m = 0,::r(A)=r(A\mid B)=1<2|@x+y=2\Rightarrow y=t,\quad x=2-t,\quad t\in\mathbb R::Hai dòng cuối đều bằng 0. Còn một phương trình với hai ẩn, cần đúng một tham số.
`
);
const prices2 = ['p_1', 'p_2'];
gaussTask(
  'market',
  8,
  'Thuế trên người bán',
  T`Hai mặt hàng có giá mua p (nghìn đồng), lượng Q (nghìn sản phẩm). Cung hàng 1 phụ thuộc giá ròng sau thuế 4 nghìn, hàng 2 không chịu thuế.|@S_1=2(p_1-4)-2,\quad D_1=16-p_1+p_2|@S_2=p_2-2,\quad D_2=16+p_1-2p_2|Tìm giá mua, giá ròng, lượng cân bằng và thuế thu được bằng Gauss.`,
  [
    [3, -1, 26],
    [-1, 3, 18],
  ],
  prices2,
  T`Giá mua $(12,10)$, giá ròng $(8,10)$ nghìn, lượng $(14,8)$ nghìn. Thuế 56 triệu đồng.`,
  [
    step(
      'tax',
      'Giá ròng, lượng và thuế là',
      T`@p_{1S}=12-4=8,\quad Q_1=2\cdot8-2=14|@Q_2=10-2=8,\quad T=4\cdot14=56`,
      T`Chỉ hàng 1 tính thuế. Kiểm tra cầu 1 là 16−12+10=14 và cầu 2 là 16+12−20=8.`
    ),
  ]
);
bank.market.items[7].steps.unshift(
  step(
    'market',
    'Tại cân bằng,',
    T`@2p_1-10=16-p_1+p_2\iff3p_1-p_2=26|@p_2-2=16+p_1-2p_2\iff-p_1+3p_2=18`,
    T`Nhân 2 vào cả ngoặc để được $2p_1-8-2$. Cộng 10 vào 16. Phương trình thứ hai cộng 2 vào 16.`
  )
);
twist(
  'market',
  9,
  T`
Cú sốc đồng thời
Nếu cả ba hàm cầu đều tăng số hạng tự do thêm lần lượt 2, 2 và 2, tìm thay đổi của từng giá và lượng bằng hệ sai phân.
Ba giá cùng tăng 1 nghìn, ba lượng cùng tăng 2 nghìn sản phẩm.
Lấy [hệ mới] trừ [hệ cũ]. Giữ nguyên ma trận và thay vế phải bằng [độ tăng].
matrix::Trừ hai hệ,::M(p'-p)=B'-B\Rightarrow M\Delta p=(2,2,2)^T::Hệ số giá không thay đổi. Mỗi vế phải tăng 2 nên giải trực tiếp cho mức tăng giá.
market::Mức tăng lượng là::\Delta Q_i=2\Delta p_i=2\cdot1=2,\quad i=1,2,3::Cả ba hàm cung có hệ số 2. Khi trừ, các số hạng tự do triệt tiêu.
`
);
bank.market.items[8].steps.splice(
  -1,
  0,
  ...gauss(
    [
      [3, -1, 0, 2],
      [-1, 4, -1, 2],
      [0, -1, 3, 2],
    ],
    ['u', 'v', 'w'],
    'Gọi u, v, w là ba mức thay đổi giá.'
  )
);
gaussTask(
  'market',
  10,
  'Tìm tham số cầu',
  T`Thị trường có $S_1=2p_1-4$, $D_1=a-p_1+p_2$, $S_2=p_2-3$, $D_2=9+p_1-2p_2$. Giá tính bằng nghìn đồng, lượng tính bằng nghìn sản phẩm. Ở cân bằng, tổng hai giá là 20. Dùng Gauss tìm hai giá, a và hai lượng.`,
  [
    [1, 1, 20],
    [-1, 3, 12],
  ],
  prices2,
  T`Giá $(12,8)$ nghìn, $a=24$, lượng $(20,5)$ nghìn sản phẩm.`,
  [
    step(
      'market',
      'Thế vào thị trường 1,',
      T`@2p_1-4=a-p_1+p_2\Rightarrow a=3p_1-p_2-4|@a=36-8-4=24|@Q_1=24-4=20,\quad Q_2=8-3=5`,
      T`Dùng cung bằng cầu thứ nhất để tìm a sau khi giải giá. Kiểm tra $24-12+8=20$.`
    ),
  ]
);
bank.market.items[9].steps.unshift(
  step(
    'market',
    'Dùng tổng giá và cân bằng hàng 2,',
    T`@p_1+p_2=20,\quad p_2-3=9+p_1-2p_2|@\Rightarrow -p_1+3p_2=12`,
    T`Tạm để phương trình chứa a sang một bên. Chọn hai phương trình chỉ chứa hai giá.`
  )
);
twist(
  'income',
  8,
  T`
Mục tiêu thu nhập
Muốn đạt thu nhập cân bằng 1.400 tỷ, chính phủ phải đặt G bằng bao nhiêu? Cần tăng hay giảm so với ban đầu?
Ban đầu $(Y,C,I)=(1200,740,360)$ tỷ. Cần tăng G 50 tỷ lên 150 tỷ.
Thay [thu nhập mục tiêu] vào C và I. Lấy Y trừ hai khoản để tìm G.
income::Với Y = 1400,::C=0{,}55\cdot1400+80=850|@I=120+0{,}2\cdot1400=400::Nhân trước, cộng sau. Khi G đổi thì Y đổi nên không lấy lại C và I cũ.
compare::Suy ra::G=Y-C-I=1400-850-400=150|@\Delta G=150-100=50::Chuyển C và I sang trái. So với mức G cũ là 100.
`,
  1
);
twist(
  'income',
  9,
  T`
Thêm thuế cố định
Giữ thuế suất 25%, thu thêm khoản thuế cố định 25 tỷ. Tính Y mới và phần chênh lệch.
Ban đầu Y = 875, C = 625, thu nhập sau thuế 656,25 tỷ. Y mới là 825 tỷ, giảm 50 tỷ.
Trừ [thuế cố định] sau khi nhân Y với [tỉ lệ giữ lại] rồi thay vào tiêu dùng.
income::Thu nhập khả dụng và tiêu dùng là::Y_d=0{,}75Y-25|@C=100+0{,}8(0{,}75Y-25)=80+0{,}6Y::Phải nhân 0,8 với cả −25 được −20. Thuế cố định không đổi hệ số của Y.
compare::Tại cân bằng mới,::Y=80+0{,}6Y+100+150|@0{,}4Y=330\Rightarrow Y=825|@\Delta Y=825-875=-50::Cộng ba số đứng riêng. Lấy 1−0,6 rồi dùng 330 chia cho 0,4.
`,
  1
);
twist(
  'income',
  10,
  T`
Hai chính sách cùng đổi
Chính phủ tăng chi 80 tỷ nhưng đầu tư tự định giảm 20 tỷ. Tính thu nhập mới và chênh lệch so với ban đầu.
Ban đầu Y = 900, C = 610, I = 160 tỷ. Y mới bằng 1.050 tỷ, tăng 150 tỷ.
Cộng [các thay đổi tự định có dấu] vào tử số. Giữ hệ số của Y nếu các tỉ lệ không đổi.
income::Sau thay đổi,::G=130+80=210,\quad I=70-20+0{,}1Y|@Y=160+0{,}5Y+50+0{,}1Y+210::Chỉ trừ 20 vào hằng số 70. Hai hệ số 0,5 và 0,1 giữ nguyên.
compare::Gom các hạng theo Y,::(1-0{,}5-0{,}1)Y=160+50+210=420|@Y=420/0{,}4=1050,\quad\Delta Y=1050-900=150::Có thể kiểm tra bằng thay đổi ròng 80−20=60 chia cho 0,4.
`,
  1
);
const receipts = [
  [
    'Số lượng không đối xứng',
    [
      [2, 1, 3, 190],
      [1, 2, 2, 170],
      [3, 1, 1, 180],
    ],
    'Tính tiền mua một sản phẩm mỗi loại.',
    [1, 1, 1],
  ],
  [
    'Hóa đơn thiếu mặt hàng',
    [
      [1, 0, 2, 130],
      [0, 2, 1, 120],
      [2, 1, 0, 140],
    ],
    'Tính tiền mua 3 A và 2 B.',
    [3, 2, 0],
  ],
  [
    'Hóa đơn có giảm giá',
    [
      [1, 1, 1, 150],
      [2, 1, 1, 220],
      [1, 2, 3, 260],
    ],
    'Tính doanh thu khi bán 2 A, 3 B và 1 C với giá gốc.',
    [2, 3, 1],
  ],
];

function receipt(no, heading, rows, last, qty, values) {
  const [x, y, z] = values;
  const total = qty.reduce((s, q, i) => s + q * values[i], 0);
  const prompt =
    no === 10
      ? 'Cửa hàng bán A, B, C với giá gốc x, y, z nghìn đồng. Hóa đơn 1 gồm một món mỗi loại, giá 150 nghìn. Hóa đơn 2 gồm 2 A, 1 B, 1 C, giảm 10% trên cả hóa đơn nên chỉ thu 198 nghìn. Hóa đơn 3 gồm 1 A, 2 B, 3 C, giá 260 nghìn.'
      : T`${no === 9 ? 'Một số hóa đơn thiếu mặt hàng. ' : ''}Ba giao dịch mua A, B, C có số lượng và tổng tiền (nghìn đồng) như sau. Mỗi hàng ghi số A, B, C rồi đến số tiền.|@${augmented(rows)}`;
  gaussTask(
    'shop',
    no,
    heading,
    prompt + '|Lập hệ và dùng Gauss tìm từng đơn giá gốc. ' + last,
    rows,
    xyz,
    T`Đơn giá lần lượt ${x}, ${y}, ${z} nghìn. Tổng cần tính ${total} nghìn đồng.`,
    [
      step(
        'bill',
        'Theo số lượng cần mua,',
        T`@R=${qty.map((q, i) => q + '\\cdot ' + values[i]).join('+')}=${total}`,
        T`Tính riêng ba khoản được ${qty.map((q, i) => q * values[i]).join(', ')} nghìn. Cộng lại sau khi nhân số lượng với giá tương ứng.`
      ),
    ]
  );
  bank.shop.items[no - 1].steps.unshift(
    step(
      'bill',
      'Gọi x, y, z là ba đơn giá gốc (nghìn đồng).',
      (no === 10 ? T`@R_2=198/(1-0{,}10)=220|` : '') + T`@${asSystem(rows, xyz)}`,
      no === 10
        ? 'Sau khi giảm còn 90% giá gốc. Muốn khôi phục giá gốc, chia 198 cho 0,9 trước khi lập hệ.'
        : 'Một dòng ứng với một giao dịch. Thiếu mặt hàng thì hệ số bằng 0. Không đổi vị trí các cột khi xuống dòng.'
    )
  );
}
receipt(8, ...receipts[0], [38, 42, 24]);
receipt(9, ...receipts[1], [50, 40, 40]);
receipt(10, ...receipts[2], [70, 50, 30]);

bank.save.items[2].help.variant = T`Ví dụ gửi 10 triệu mỗi năm, lãi 5% trong 2 năm. Cuối kỳ có $10(1{,}05+1)=20{,}5$. Đầu kỳ có $20{,}5\cdot1{,}05=21{,}525$. Chênh lệch $1{,}025$ triệu.`;
bank.profit.items[2].help.variant = T`Ví dụ lãi gộp 0,2 triệu mỗi sản phẩm, bán $100+20x-x^2$ sản phẩm, chi phí khác 5 triệu. Lập $\Pi=0{,}2(100+20x-x^2)-x-5$. Suy ra $\Pi'=3-0{,}4x=0$ tại $x=7{,}5$. Vì $\Pi''=-0{,}4<0$, chọn 7,5 triệu nếu ngân sách cho phép.`;

// Add the modelling step to the reusable templates for the new systems.
for (const [e, intro] of [
  [bank.market.items[7], 'Thay [giá người mua trừ thuế] vào cung hàng chịu thuế. Cho từng cung bằng cầu.'],
  [
    bank.market.items[9],
    'Chọn [tổng giá] và [điều kiện cân bằng không chứa tham số]. Tìm giá rồi suy ngược tham số.',
  ],
  ...bank.shop.items
    .slice(7)
    .map((e) => [
      e,
      'Gọi [các đơn giá]. Lấy [tổng tiền thực thu] chia [tỉ lệ còn lại] nếu có giảm giá. Lập một phương trình cho mỗi hóa đơn.',
    ]),
]) {
  e.help.frame = intro + '|' + gaussFrame;
  e.help.values = e.steps[0][3] + '|' + e.steps[0][1];
  e.help.variant = e.steps[1][3] + '|' + e.steps[1][1] + '|' + e.steps[1][4];
}
