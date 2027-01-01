'use strict';

const examConversionLinks = {
  power: ['Toan KT1_', 9, 'Đề cuối kỳ 2023–2024 · Câu 4'],
  param: ['Toán KT1_CLC', 25, 'Đề Toán KT1_CLC · Câu 6b'],
  eigen: ['Toán KT1', 19, 'Đề Toán KT1 · Câu 3'],
};
function examConversionSource(id) {
  const source = examConversionLinks[id];
  if (!source) return '';
  const [folder, line, title] = source;
  return (
    '<small>Nguồn câu hỏi · <a href="../MinerU-ket-qua/' +
    encodeURIComponent('Đề thi các năm') +
    '/' +
    encodeURIComponent(folder) +
    '/markdown.md#L' +
    line +
    '">' +
    esc(title) +
    '</a></small>'
  );
}

function conversionSteps({ e, m, Q, P, C, R, alt, tips, find }) {
  const { a, b, c, d, A, B, F, q, p, k, h } = m;
  const put = (text, ...rules) => {
    const i = find(...rules);
    tips(i < 0 ? 0 : i, text);
  };
  switch (e.id) {
    case 'save':
      put(
        'Nếu đề kể theo tuổi, lấy tuổi ở ngày cần tiền trừ tuổi lúc nộp để ra số mũ. Ví dụ ngày chốt 18 tuổi, nộp lúc 1 tuổi thì mũ 17, nộp lúc 18 tuổi thì mũ 0. Khoản ở tuổi 0 có mũ 18 và viết riêng nếu số tiền khác khoản đều.',
        'sumQ',
        'save',
        'firstPay'
      );
      break;
    case 'loan':
      put(
        'Đổi câu chữ thành các mốc trên trục thời gian. Giá mua ngay là tại mốc 0. Trả trước cũng ở mốc 0 nên giá trị giữ nguyên. Khoản ghi “cuối năm thứ j” phải chia cho (1 + lãi mỗi năm) mũ j nếu quy về hôm nay.',
        'present',
        'pv',
        'debt'
      );
      break;
    case 'profit':
      if (m.type === 'retailer')
        put(
          `Viết hai dòng Δ${P} = −${m.step} và Δ${Q} = +${m.gain}. Số âm lấy từ chữ “giảm”. Chia hai dòng để tìm hệ số −${b}. Điền điểm gốc (${m.p0}, ${m.q0}) vào $${Q}-${m.q0}=-${b}(${P}-${m.p0})$. Mở ngoặc rồi cộng ${m.q0} ra $${Q}=${A}-${b}${P}$. Nếu đề hỏi lượng, thế giá vừa tìm vào hàm này. Nếu đề cho lượng để suy giá, chuyển vế thành $${P}=(${A}-${Q})/${b}$.`,
          'slope'
        );
      if (m.type === 'producer')
        put(
          `Nếu đề cho hàm giá, lấy giá nhân lượng. Nếu đề cho cầu trực tiếp $${Q}=(${A}-${P})/${b}$, nhân cả hai vế với ${b}, chuyển giá sang trái, được $${P}=${A}-${b}${Q}$. Dùng dòng vừa đổi cho ${R}. “Chi phí cố định ${F}” viết thành $${C}(0)=${F}$.`,
          'total'
        );
      if (m.type === 'ads')
        put(
          'Đổi câu “mỗi sản phẩm đem lại 0,1 triệu lãi gộp” thành 0,1 nhân cả hàm số bán. Mỗi tháng tốn x triệu quảng cáo nên trừ thêm x. Trừ tiếp chi cố định. Giữ x làm số cần tối ưu.',
          'profit'
        );
      break;
    case 'elastic':
      put(
        m.type === 'exponential'
          ? `Nếu câu hỏi nói “giá tăng 1% thì lượng thay đổi thế nào”, viết % thay đổi lượng ≈ co giãn × 1%. Đọc dấu trừ ngay trong mũ của hàm cầu. Bài này mũ là −${n(k)} nhân giá nên co giãn bằng −${n(k)} nhân giá. Nếu đề cho co giãn trước, chia nó cho −${n(k)} để tìm giá.`
          : 'Hai dòng giá và lượng đều theo tháng t. “Bán hết” cho phép nhân hai dòng tại cùng t để có doanh thu. Nếu hỏi % doanh thu thay đổi, chia đạo hàm doanh thu cho doanh thu ở đúng tháng được cho rồi nhân số tháng tăng thêm.',
        'expD',
        'revenue'
      );
      break;
    case 'stock':
      put(
        `Khi đề chỉ cho lời văn, khoản “tỉ lệ nghịch” đi thành ${A}/${Q}, khoản “tỉ lệ thuận” thành ${B} × ${Q}, khoản cố định thành +${F}. Lượng đặt phải dương. Từ ${B} = ${A}/${Q}², nhân cả hai vế với ${Q}² rồi chia ${B}. Tỉ số này là bình phương lượng, cần lấy căn dương thêm một lần.`,
        'powerD'
      );
      break;
    case 'margin':
      put(
        `Tách hai yêu cầu. Nếu đề ghi “sản xuất thêm ${Math.round(d * 1000)} sản phẩm”, đó là phần tăng, chia 1000 ra ${n(d)}. Nếu đề ghi “nâng lên ${Math.round((q + d) * 1000)} sản phẩm”, lấy mức mới trừ ${q * 1000} trước rồi chia 1000. Hai cách đều cho cùng Δ${Q}. Nếu đề hỏi mức tổng mới theo vi phân, lấy tổng cũ cộng phần tăng ước lượng.`,
        'units'
      );
      break;
    case 'taylor':
      put(
        'Nếu đề ghi Maclaurin, ghi tâm 0. Nếu ghi “lân cận a”, mọi đạo hàm dùng giá trị tại a và mỗi lũy thừa dùng x − a. Khi số cần tính nằm dưới căn, trong ln hay trong mũ, cho phần bên trong bằng số cần khớp rồi giải x. Sau đó mới tính x − a.',
        'approx'
      );
      break;
    case 'surplus':
      put(
        `Nếu đề gọi cầu và cung là hàm giá, dùng chung ẩn lượng. Với bài này lấy cung trừ cầu được hằng số ${m.s} − ${A} = ${m.s - A}. Hệ số ${n(c)} đứng trước bình phương và ${b} đứng trước lượng. Nếu cả hai hàm lại cho lượng theo giá, cho hai lượng bằng nhau để tìm giá trước. Để tính diện tích theo lượng, giải từng hàm ra giá theo lượng trên nhánh kinh tế.`
      );
      break;
    case 'willing':
      put(
        'Nếu giá đã cho, viết giá đó vào vế phải của phương trình cầu. Nếu lượng đã cho, đọc ngay cận trên và lấy giá riêng theo điều kiện bán. Đơn giá theo từng bậc thì cộng tiền của từng bậc. Phần sẵn lòng trả vẫn lấy từ hàm cầu trên toàn lượng mua.',
        'quantity'
      );
      break;
    case 'cost':
      put(
        'Nhận diện ba cách ghi cùng một dữ kiện. “Chi phí biên” cho đạo hàm. “Chi phí cố định” cho tổng tại lượng 0. “Chi phí tại lượng k” cho tổng tại k. Trước hết viết nguyên hàm cộng hằng số, rồi thế đúng lượng vào cả biểu thức. Nếu đề chỉ hỏi tăng thêm, giữ cận dưới là lượng cũ, cận trên là lượng mới.',
        'total',
        'delta'
      );
      break;
    case 'sub':
      put(
        'Đổi từng phần theo thứ tự như trong vở. Khoanh cụm lặp lại, gọi là biến mới. Đạo hàm cụm ấy rồi giải ra phần có dx trên đề. Ví dụ có x³ dx mà vi phân chứa 2x dx thì tách x³ dx = x²·x dx. Thay x dx trước, rồi viết lại x² bằng biến mới. Đổi hai cận, kiểm tra trong tích phân mới chỉ còn một loại biến.',
        'sub'
      );
      break;
    case 'parts':
      put(
        'Viết riêng hai cặp u → du và dv → v như trong vở. Chọn dv gồm cả dx. Xong mới viết dòng uv trừ tích phân v du. Nếu v du vẫn là đa thức nhân mũ, làm lại trên tích phân còn lại. Trong bài có tốc độ, trước đó đổi đề thành mức ban đầu cộng tích phân tốc độ.',
        'parts'
      );
      break;
    case 'improper':
      put(
        'Đề cho cận vô hạn thì giữ một chữ làm cận tạm. Nếu đề đổi thành mẫu bằng 0 ngay đầu mút hữu hạn, đặt cận tạm gần đầu đó và lấy giới hạn một phía. Có chỗ mẫu bằng 0 bên trong thì tách làm hai tích phân và xét riêng từng bên. Nếu chỉ hỏi hội tụ và có thể so sánh, ở vô cực lấy số mũ của mẫu trừ số mũ của tử để chọn 1/x mũ p. Kết luận theo tiêu chuẩn sau khi kiểm tra điều kiện so sánh.',
        'imp',
        'ptest'
      );
      break;
    case 'eigen':
    case 'power':
    case 'param':
      quadraticConversion({ e, m, put });
      break;
    case 'rank':
    case 'market':
    case 'shop':
      systemConversion({ e, m, alt, tips, put });
      break;
    case 'income':
      put(
        'Đổi lời văn thành ba dòng có cùng thứ tự ẩn. Ví dụ với (Y, C, I), viết Y − C − I = G thì hàng hệ số là (1, −1, −1) và vế phải là G. Nếu câu tiếp theo đổi G hoặc thuế, đánh dấu đúng chỗ đó trước khi tính lại. Nếu đổi thuế cố định, nó làm thay đổi số đứng riêng trong tiêu dùng. Nếu đổi thuế suất, nó làm thay đổi hệ số đi với Y.',
        'income'
      );
      break;
  }
}

function quadraticConversion({ e, m, put }) {
  const { a, b, d } = m;
  const off = e.id === 'param' ? 'm' : n(b);
  const diag = e.id === 'power' ? a : d;
  const cross = e.id === 'param' ? '2m' : n(2 * b);
  put(
    T`Đổi hai chiều ngay với số bài này.|$${a}$ đi cùng $x_1^2$ nên đặt vào ô (1,1). $${diag}$ đi cùng $x_2^2$ nên đặt vào ô (2,2).|Hệ số của $x_1x_2$ là $${cross}$. Hai ô đối xứng cùng góp vào hạng đó nên chia đôi, điền $${off}$ vào cả ô (1,2) và (2,1).|@A=\begin{pmatrix}${a}&${off}\\${off}&${diag}\end{pmatrix}|Đổi ngược, chép hai ô chéo làm hệ số của hai bình phương. Cộng $${off}+ (${off})$ để ra hệ số $${cross}$ của tích $x_1x_2$. Với ma trận đối xứng, mỗi cặp ô chéo phụ đều được xử lý theo cách này.`,
    'eig',
    'minor'
  );
  if (e.id === 'power')
    put(
      T`Đề cuối kỳ 2023–2024, câu 4, cho $x_1^2+6x_1x_2+x_2^2$. Hai ô chéo đều là 1. Hai ô ngoài đều là $6/2=3$.|@A=\begin{pmatrix}1&3\\3&1\end{pmatrix}|Đây là ma trận hai ô chéo bằng nhau. Lấy $1+3=4$ và $1-3=-2$ làm hai trị riêng. Ở $A^{50}$, giữ hai cột vectơ riêng rồi nâng riêng $4$ và $-2$ lên mũ 50.`,
      'power'
    );
  if (e.id === 'param')
    put(
      T`Đề CLC, câu 6b, cho $5x_1^2+x_2^2+mx_3^2+2x_1x_2-4x_1x_3-2x_2x_3$. Chép ba hệ số bình phương 5, 1, m xuống đường chéo.|Chia từng hệ số tích cho 2. Cặp (1,2) điền 1 vào hai ô, cặp (1,3) điền −2, cặp (2,3) điền −1.|@A=\begin{pmatrix}5&1&-2\\1&1&-1\\-2&-1&m\end{pmatrix}|Hỏi xác định dương nên xét ba định thức góc trên trái. Số thứ nhất là 5. Số thứ hai là $5\cdot1-1^2=4$.|@\Delta_3=5(m-1)-(m-2)+(-2)(-1+2)=4m-5|Hai số đầu dương. Số thứ ba dương khi $4m>5$, tức $m>5/4$. Ở bài khác, hạng tích không xuất hiện thì điền 0 vào cả cặp ô.`,
      'minor',
      'quad'
    );
  if (e.id === 'eigen' && m.x !== undefined)
    put(
      T`Theo cách trong vở, viết $(A-\lambda I_2)X=0$ rồi đọc thành hai phương trình. Với trị riêng $${n(m.lo)}$, ô đầu là $${a}-${n(m.lo)}=${n(a - m.lo)}$. Ô bên cạnh giữ $${n(b)}$.|Phương trình hàng đầu có hệ số $${n(a - m.lo)}$ đi với $x_1$ và $${n(b)}$ đi với $x_2$. Nếu muốn tránh phân số, thử lấy $x_1$ bằng hệ số của $x_2$ và $x_2$ bằng số đối của hệ số $x_1$. Hai tích sẽ triệt tiêu. Có thể chia cả cặp cho ước chung hoặc đổi dấu cả cặp. Thế vào hàng còn lại để kiểm tra.|Trong bài này lời giải chọn cặp $(${m.x},${m.y})$. Viết mọi vectơ trong không gian riêng là $t(${m.x},${m.y})$. Khi chọn vectơ riêng, lấy $t\ne 0$.`,
      'vector'
    );
}

function systemConversion({ e, m, alt, tips, put }) {
  if (e.id === 'market')
    put(
      'Mỗi mặt hàng có đúng một điều kiện cung bằng cầu. Viết nguyên hai vế trước. Nếu cùng một giá xuất hiện bên phải và bên trái, chuyển sang cùng vế rồi cộng hệ số. Mặt hàng nào thiếu một giá thì ô của giá đó bằng 0. Cột cuối lấy số tự do bên phải trừ số tự do ban đầu ở bên trái.',
      'market'
    );
  if (e.id === 'shop')
    put(
      'Mỗi hóa đơn đổi thành một phép cộng số món nhân giá một món. Khi một loại không có, viết hệ số 0 vào đúng cột. Nếu hóa đơn đã giảm đều cả giỏ, lấy số thu chia cho phần trăm còn trả để khôi phục tổng gốc trước khi lập hệ.',
      'bill',
      'matrix'
    );
  put(
    'Nếu thấy kích thước 3 × 2, đọc là ba hàng và hai cột. Trong hệ tuyến tính, ba hàng ứng với ba phương trình, hai cột ứng với hai ẩn. Cột vế phải ghép thêm ở cuối nên bảng bổ sung có ba hàng và ba cột. Muốn đổi ngược, đọc đủ ba hàng theo cùng thứ tự ẩn. Ma trận của dạng toàn phương luôn vuông, hai biến cho bảng 2 × 2, ba biến cho bảng 3 × 3.',
    'matrix'
  );
  let matrixStart = -1;
  e.steps.forEach((step, i) => {
    if (step[1].startsWith('@(A\\mid B)=')) matrixStart = i;
    if (!step.echelon || matrixStart < 0) return;
    const { input, names } = step.echelon;
    const vars = names.map((v) => (!alt && v.startsWith('p_') ? v.toUpperCase() : v));
    const row = input[0],
      coefficients = row.slice(0, -1);
    tips(
      matrixStart,
      T`Đọc qua lại hàng đầu của ma trận.|$${linear(row, vars)}$ cho hàng $[${coefficients.join('\\quad ')}\mid ${row.at(-1)}]$.|${coefficients.map((coefficient, j) => 'Cột ' + (j + 1) + ' gắn với $' + vars[j] + '$. Điền ' + coefficient + (coefficient === 0 ? ' vì phương trình thiếu ẩn này.' : Math.abs(coefficient) === 1 ? ' vì dấu trước chữ cho biết hệ số ' + coefficient + '.' : ' từ số đứng ngay trước ẩn.')).join('|')}|Số ${row.at(-1)} sau vạch là vế phải. Đổi ngược, nhân số từng cột với đúng ẩn rồi cộng lại. Chép cột sau vạch sau dấu bằng.`
    );
    matrixStart = -1;
  });
}
