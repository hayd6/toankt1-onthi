'use strict';
const T = String.raw;
const bank = {};
const units = ['', 'Hàm số một biến', 'Vi phân một biến', 'Tích phân một biến', 'Đại số ma trận'];
const marks = [0, 1.5, 2, 1.5, 1, 2, 2];
const minutes = [0, 10, 18, 14, 8, 15, 20];
const core = ['save', 'profit', 'surplus', 'parts', 'eigen', 'market'];
const number = (x, k = 2) => (+x.toFixed(k)).toString().replace('.', ',');
const n = (x, k = 2) => number(x, k).replace(',', '{,}');
const pct = (r) => number(100 * r, 4) + '%';
const round = (x) => +x.toFixed(9);
const newSource = 'Biên soạn theo mẫu';
const source = (exam, q) => (exam === 'GK' ? 'Giữa kỳ 2026' : 'Đề ôn 0' + exam) + ' · Câu ' + q;
const mat = (...rows) => T`\begin{pmatrix}${rows.map((row) => row.join('&')).join('\\\\')}\end{pmatrix}`;
const vec = (...values) => mat(...values.map((x) => [x]));
function topic(id, chapter, slot, title, signal, frequency, reason, formula, trick, trap) {
  bank[id] = { id, chapter, slot, title, signal, frequency, reason, formula, trick, trap, items: [] };
}
function exercise(id, src, body, asks, steps, answer, tip = '') {
  const topic = bank[id];
  const i = topic.items.length;
  topic.items.push({ id, key: id + '-' + i, i, src: src || newSource, body, asks, steps, answer, tip });
}
function gcd(a, b) {
  return b ? gcd(b, a % b) : Math.abs(a);
}
function fraction(a, b) {
  const k = gcd(a, b);
  return a % b === 0 ? String(a / b) : T`${a < 0 ? '-' : ''}\frac{${Math.abs(a) / k}}{${b / k}}`;
}

topic(
  'save',
  1,
  1,
  'Gửi tiền định kỳ',
  'Có nhiều lần gửi tiền, đề hỏi số dư tương lai hoặc số tiền cần gửi ban đầu.',
  4,
  'Đề 03, 06, 07 và giữa kỳ. Câu 1 cả sáu đề đều dùng dòng tiền theo cấp số nhân.',
  T`S=a\frac{(1+i)^n-1}{i}`,
  'Vẽ mốc nhận tiền. Ghi lên mỗi khoản số kỳ từ lúc gửi tới mốc đó. Khoản gửi ngay tại mốc có số mũ 0.',
  'Lãi theo tháng thì đếm tháng. Gửi đầu kỳ nhân thêm 1+i. Khi đề hỏi tối thiểu theo từng nấc tiền, làm tròn lên.'
);
topic(
  'loan',
  1,
  1,
  'Trả góp và hiện giá',
  'Có khoản vay, tiền thuê hoặc quỹ hưu trí. Đề hỏi giá trị tại thời điểm hiện tại.',
  2,
  'Đề 04 hỏi trả đều, đề 05 hỏi tiền thuê tăng dần. Đề cũ TKT1 còn có quỹ hưu trí.',
  T`PV=\frac{a}{1+i}\frac{1-r^n}{1-r},\quad r=\frac{1+g}{1+i}`,
  'Khoản cuối kỳ 1 phải chia một lần cho 1+i. Không tăng tiền thì lấy g=0.',
  'Nếu r=1, cộng n khoản bằng nhau. Tổng lãi bằng tổng trả trừ vốn vay, tính bằng số chưa làm tròn.'
);
topic(
  'profit',
  2,
  2,
  'Tối đa hóa lợi nhuận',
  'Tìm giá bán, sản lượng hoặc ngân sách để lãi nhiều nhất.',
  3,
  'Giữa kỳ, đề 03 và 06. Cả sáu câu 2 đều yêu cầu tối ưu một biến, ba câu còn lại tối ưu doanh thu hoặc chi phí.',
  T`\Pi=pq-C,\quad \Pi'=0,\quad \Pi''<0`,
  'Gạch chân biến cần tối ưu. Đưa cả doanh thu lẫn chi phí về đúng biến đó rồi mới lấy đạo hàm.',
  'Nếu nghiệm ngoài miền cho phép, so sánh các đầu mút. Chi phí cố định vẫn phải trừ khi tính lãi.'
);
topic(
  'elastic',
  2,
  2,
  'Doanh thu và co giãn',
  'Đề cho lượng cầu theo giá hoặc giá và lượng theo thời gian. Tìm doanh thu lớn nhất.',
  2,
  'Đề 04 và 07. Ý co giãn còn được ghép vào lợi nhuận và chi phí ở đề 03, 05, giữa kỳ.',
  T`R=pQ,\quad E=\frac{pQ'}{Q}`,
  'Gặp tích với hàm mũ, đạo hàm theo quy tắc tích rồi đặt hàm mũ ra ngoài. Hàm mũ luôn dương.',
  'Giữ dấu âm khi giải thích cầu giảm. Biến thời gian t khác biến giá p.'
);
topic(
  'stock',
  2,
  2,
  'Chi phí tồn kho',
  'Tìm mức dự trữ tiết kiệm nhất khi chi phí có một số hạng chia cho lượng hàng.',
  1,
  'Đề 05 và đề cũ CLC có đáp án dùng cùng mẫu. Đây là một nhánh của tối ưu chi phí.',
  T`C=A/q+Bq+F,\quad q_*=\sqrt{A/B}`,
  'Ghi điều kiện q dương trước khi giải. Thay lại nghiệm, hai khoản A/q và Bq phải bằng nhau.',
  'Hệ số co giãn phải tính tại mức đề hỏi. Tại điểm tối ưu, đạo hàm bằng 0.'
);
topic(
  'margin',
  2,
  2,
  'Cận biên và vi phân',
  'Đề hỏi tăng thêm một lượng nhỏ hoặc thay đổi bao nhiêu phần trăm.',
  0,
  'Không có câu độc lập trong sáu đề. Đề 06 hỏi thêm lợi nhuận biên, TKT1 câu 2 hỏi riêng ước tính và co giãn.',
  T`\Delta C\approx C'(q)\Delta q,\quad E=\frac{qC'(q)}{C(q)}`,
  'Thay mức sản lượng cũ vào đạo hàm. Thay phần tăng vào Δq. Đổi về cùng đơn vị trước.',
  'Tăng 3% thì Δq=0,03q. Nếu hỏi tăng chính xác, tính hiệu hai giá trị hàm.'
);
topic(
  'taylor',
  2,
  4,
  'Taylor và tính gần đúng',
  'Tìm đa thức bậc 2 hoặc 3 quanh 0, rồi thay một số nhỏ để xấp xỉ.',
  2,
  'Đề 04 và 07. Đề cũ TKT1 và Toan_KT1_ans cũng có Taylor một biến.',
  T`P_3=f(0)+f'(0)x+\frac{f''(0)}2 x^2+\frac{f'''(0)}6 x^3`,
  'Xác định x nhỏ từ biểu thức đề bài. Gần đúng căn của 1,08 thì x=0,08.',
  'Bậc 2 dừng ở x². Tâm khác 0 thì thay x bằng x trừ tâm và tính đạo hàm tại tâm.'
);
topic(
  'surplus',
  3,
  3,
  'Cân bằng và thặng dư',
  'Đề cho cả cung lẫn cầu ngược, yêu cầu tính CS và PS tại cân bằng.',
  3,
  'Giữa kỳ, đề 04 và 07. Tính cả trường hợp giá cố định thì thặng dư xuất hiện ở 5/6 đề.',
  T`CS=\int_0^{q_*}(p_D-p_*)\,dq,\quad PS=\int_0^{q_*}(p_*-p_S)\,dq`,
  'Cầu ở trên, cung ở dưới. Cứ lấy trên trừ dưới. Hai tích phân cùng cận từ 0 đến lượng cân bằng.',
  'Hai thặng dư phải không âm. Nghìn đồng nhân nghìn sản phẩm cho triệu đồng.'
);
topic(
  'willing',
  3,
  3,
  'Thặng dư khi biết giá',
  'Đề cho sẵn giá bán cùng hàm cầu. Tìm tổng sẵn lòng chi trả và CS.',
  2,
  'Đề 03 và 05 cùng cho giá bán cố định. Câu hỏi không cần lập thêm đường cung.',
  T`W=\int_0^{q_0}p_D(q)\,dq,\quad CS=W-p_0q_0`,
  'Giải pD(q)=giá đã cho. Tô khung W trước khi trừ số tiền thực trả.',
  'Giữ nguyên e, phân số hoặc căn cho tới bước cuối. Cận trên là lượng, không phải giá.'
);
topic(
  'cost',
  3,
  3,
  'Từ chi phí biên đến tổng',
  'Có chi phí biên và chi phí cố định. Đề hỏi hàm tổng hoặc mức tăng chính xác.',
  1,
  'Đề 06 câu 3. Giữa kỳ còn ghép bước tìm tổng chi phí vào câu 2.',
  T`C(q)=C(0)+\int_0^q MC(x)\,dx`,
  'Nếu chỉ cần mức tăng từ a đến b thì lấy tích phân từ a đến b ngay.',
  'Hằng số cộng phải thỏa C(0). Với phân thức nhớ trừ giá trị log tại cận dưới.'
);
topic(
  'sub',
  3,
  4,
  'Tích phân đổi biến',
  'Thấy một biểu thức trong ngoặc và đạo hàm của nó nằm gần bên ngoài.',
  2,
  'Đề 03 và phần đầu câu 4 đề 05. Đề 05 còn ghép một tích phân từng phần.',
  T`u=g(x),\quad du=g'(x)dx,\quad a,b\mapsto g(a),g(b)`,
  'Đặt cả cụm trong ngoặc bằng u. Tính du, cô lập đúng phần đi cùng dx, đổi hai cận.',
  'Đã đổi cận sang u thì thế cận u. Nếu còn x trong tích phân mới, kiểm tra lại bước đổi biến.'
);
topic(
  'parts',
  3,
  4,
  'Tích phân từng phần',
  'Gặp x nhân hàm mũ, lượng giác hoặc tốc độ thay đổi cần cộng dồn.',
  3,
  'Giữa kỳ, đề 05 và 06. Có thể xuất hiện cùng bài doanh thu hoặc chung câu với đổi biến.',
  T`\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du`,
  'Với x nhân hàm mũ, lấy u=x. Viết đủ bốn dòng u, du, dv, v rồi mới thay.',
  'Trừ toàn bộ giá trị ở cận dưới. Tính doanh thu cuối kỳ phải cộng doanh thu ban đầu.'
);
topic(
  'improper',
  3,
  4,
  'Tích phân suy rộng',
  'Cận trên là vô cực. Đề yêu cầu xét hội tụ hoặc tính giá trị nếu hội tụ.',
  0,
  'Chưa thấy trong sáu đề. Đề cương 2026 mục 3.4 ghi cận vô hạn. Chỉ lấy các bài đúng phạm vi này từ Toán 2.',
  T`I=\lim_{b\to+\infty}\int_a^b f(x)\,dx`,
  'Đặt b hữu hạn, tính tích phân như thường, sau đó mới lấy giới hạn. Kết luận bằng chữ hội tụ hoặc phân kỳ.',
  'Không thế số vô cực. Với hiệu hai log cùng tiến ra vô cực, gộp log rồi mới lấy giới hạn.'
);
topic(
  'eigen',
  4,
  5,
  'Chéo hóa trực giao',
  'Ma trận đối xứng, đề hỏi trị riêng, vectơ riêng và dấu của dạng toàn phương.',
  2,
  'Giữa kỳ và đề 03 hỏi trực tiếp với ma trận số. Đề 05, 06 cũng dùng chéo hóa trong câu tham số hoặc dãy vectơ.',
  T`\det(A-\lambda I)=0,\quad P^TAP=D`,
  'Mỗi trị riêng cho một cột của P. Chia từng vectơ cho độ dài của nó. Xếp D theo đúng thứ tự các cột.',
  'Hệ số của xy phải chia đôi khi đưa vào ma trận. Đổi thứ tự cột P phải đổi thứ tự trên D.'
);
topic(
  'power',
  4,
  5,
  'Lũy thừa và dãy vectơ',
  'Đề yêu cầu tính lũy thừa lớn hoặc cho dãy vectơ lặp bằng một ma trận.',
  1,
  'Đề 06 hỏi dãy vectơ. Đề cũ Toan KT1_ và Toán KT1 __ có lũy thừa ma trận.',
  T`A^n=PD^nP^T,\quad v_n=A^n v_0`,
  'Với hai đường chéo bằng nhau và hai ô ngoài bằng nhau, thử ngay (1,1) và (1,−1).',
  'Chỉ nâng từng phần tử trên đường chéo của D lên lũy thừa. Thử lại bằng n=0 và n=1.'
);
topic(
  'param',
  4,
  5,
  'Xét dấu theo tham số',
  'Đề cho dạng toàn phương có m. Tìm khoảng xác định dương, nửa xác định hoặc không xác định.',
  2,
  'Đề 05 và 07. Ý sau có thể hỏi nghịch đảo, nghiệm hệ hoặc giá trị nhỏ nhất trên đường tròn đơn vị.',
  T`A=\begin{pmatrix}a&m\\m&d\end{pmatrix},\quad \Delta=ad-m^2`,
  'Khi a,d đều dương, xét ba dấu của định thức. Dương → xác định dương, bằng 0 → nửa xác định dương, âm → không xác định.',
  'Không bỏ hai đầu mút. Khi định thức bằng 0, ma trận không có nghịch đảo.'
);
topic(
  'rank',
  4,
  5,
  'Hạng và khả nghịch',
  'Có ma trận chứa m, đề hỏi khi nào khả nghịch rồi yêu cầu giải hệ.',
  1,
  'Đề 04 hỏi trọn câu. Đề 07 hỏi nghịch đảo 2×2. Nhiều đề cũ dùng hạng, định thức và tham số.',
  T`\det A\ne0\iff \operatorname{rank}(A)=n\quad(A_{n\times n})`,
  'Khử dòng cuối để lộ m. Khi định thức bằng 0, đếm số dòng khác 0 sau khi khử xong.',
  'Định thức bằng 0 chỉ cho biết hạng chưa đầy đủ. Phải chỉ ra các dòng độc lập còn lại.'
);
topic(
  'market',
  4,
  6,
  'Hệ cân bằng thị trường',
  'Hai hoặc ba hàng hóa phụ thuộc giá lẫn nhau. Tìm đủ giá và lượng cân bằng.',
  3,
  'Giữa kỳ, đề 04 và 07. Câu 6 cả sáu đề đều yêu cầu lập và giải hệ kinh tế.',
  T`Q_{Si}=Q_{Di}\quad\Rightarrow\quad M\mathbf p=\mathbf b`,
  'Mỗi hàng hóa cho một phương trình. Chuyển biến về trái, số về phải. Tính lượng bằng hàm cung vì thường ngắn hơn.',
  'Khi viết ma trận, thiếu biến nào ghi hệ số 0. Thử lại cung bằng cầu cho từng mặt hàng.'
);
topic(
  'income',
  4,
  6,
  'Thu nhập quốc dân',
  'Cho Y, C, đầu tư, thuế hoặc chi tiêu chính phủ. Tìm cân bằng và mức thay đổi.',
  2,
  'Đề 05, 06 và đề cũ TKT1 câu 3. Đề 05 đổi thuế suất, đề 06 đổi chi tiêu.',
  T`Y=C+I+G,\qquad Y_d=(1-t)Y`,
  'Thế các phương trình ngắn vào phương trình Y. Gom mọi số hạng chứa Y về trái.',
  'Thu nhập sau thuế dùng 1−t. Hỏi mức thay đổi thì lấy mới trừ cũ, giữ dấu.'
);
topic(
  'shop',
  4,
  6,
  'Hệ giá bán và doanh thu',
  'Ba giao dịch, ba giá chưa biết. Tìm từng giá rồi tính doanh thu có giảm giá.',
  1,
  'Đề 03 câu 6 và Toán KT1_CLC câu 5. Cùng kỹ thuật lập hệ với cân bằng thị trường.',
  T`R=q_Ap_A+q_Bp_B+q_Cp_C`,
  'Nếu mỗi dòng có cùng phần x+y+z, cộng ba dòng để tìm tổng này rồi trừ ngược từng dòng.',
  'Giảm 10% riêng B thì nhân doanh thu B với 0,9. Kiểm tra đơn vị nghìn đồng.'
);
