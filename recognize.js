'use strict';
// Only classroom exam patterns. Never use these rows for the web reference panel.
const examSignals = T`
save
GK1;Gửi hôm nay rồi gửi thêm, cần ít nhất;Tách vốn hôm nay khỏi các khoản cuối năm. Vốn ban đầu hưởng đủ 5 kỳ, khoản cuối hưởng 0 kỳ.;B=1{,}06^5m+15(1+1{,}06+\cdots+1{,}06^4);Đặt B ≥ 100, trừ phần gửi thêm, chia cho 1,06 mũ 5. Thử 11,54 rồi 11,55.
071;Cùng số tiền, khác đầu và cuối năm;Viết phương án cuối kỳ trước. Dời từng khoản sớm hơn một năm thì toàn bộ tổng hưởng thêm một lần lãi.;T_B=12\frac{1{,}06^5-1}{0{,}06},\quad T_A=1{,}06T_B;Đề hỏi hơn bao nhiêu thì lấy 0,06 nhân số dư B.
031;Dừng gửi hoặc lãi suất đổi giữa chừng;Chốt tiền ở cuối năm 3 trước. Hai năm sau vẫn sinh lãi dù không nộp thêm.;A_3=8(1+1{,}05+1{,}05^2),\quad A_5=A_3\cdot1{,}07^2;Chỉ so sánh sau khi đưa cả A và B về cuối năm 5.
loan
041;Trả bằng nhau, hỏi mỗi kỳ hoặc tổng lãi;Vay hôm nay, lần trả đầu cuối năm 1. Quy từng khoản về hiện tại.;120=m/1{,}1+m/1{,}1^2+m/1{,}1^3+m/1{,}1^4;Giải tìm m. Hỏi tổng lãi thì lấy 4m trừ 120.
051;Thuê thiết bị, quy về trả một lần;Khoản sau tăng 5% nhưng phải lùi thêm một năm với lãi 8%.;u_1=20/1{,}08,\quad q=1{,}05/1{,}08;Dùng tổng 4 số hạng. Công bội nhỏ hơn 1 dù tiền thuê từng năm tăng.
041;Yêu cầu viết phương trình theo a;Đổi tên khoản trả m thành a theo đề. Chia hai hiện giá liên tiếp để đọc công bội.;q=\frac{a/1{,}1^2}{a/1{,}1}=1/1{,}1;Nếu đề yêu cầu lập tổng, viết các khoản trước khi áp dụng công thức trả góp.
profit
GK2;Cho MC và chi phí cố định, hỏi lãi tối đa;Đưa MC về TC. Thay Q bằng 0 để tìm hằng số. Lấy giá nhân lượng rồi trừ TC.;TC=20Q+Q^2/2+200,\quad TR=(120-2Q)Q;Đạo hàm lợi nhuận, lập bảng biến thiên. Tìm được Q thì thế ngược vào giá.
032;Cứ giảm giá thì bán thêm;Giá giảm mang dấu âm. Lấy thay đổi lượng chia thay đổi giá để khôi phục cầu tuyến tính.;Q-300=\frac{50}{-10}(P-150)\Rightarrow Q=1050-5P;Lãi một chiếc là P trừ 60. Nhân lượng rồi trừ phí cố định đã đổi ra nghìn.
062;Ngân sách quảng cáo xuất hiện trong số bán;Chỉ tối ưu biến chi quảng cáo. Đã cho lãi gộp thì nhân số bán với lãi gộp, sau đó trừ cả tiền quảng cáo.;\pi(x)=0{,}1(400+40x-2x^2)-x-20;Hỏi lợi nhuận biên lúc chưa quảng cáo thì thay 0 vào đạo hàm.
elastic
042;Cầu mũ, giá tăng 1% thì cầu thế nào;Lấy đạo hàm cầu rồi nhân giá và chia cho cầu. Rút gọn phần mũ giống nhau.;\varepsilon_{Q,P}=-0{,}02P,\quad\varepsilon(40)=-0{,}8;Kết quả âm nên lượng giảm khoảng 0,8% khi giá tăng 1%.
042;Từ cùng hàm cầu nhưng hỏi giá làm doanh thu cao nhất;Đổi hàm cần đạo hàm sang giá nhân lượng.;TR'=1200e^{-0{,}02P}(1-0{,}02P);Mũ luôn dương. Giải 1 trừ 0,02P bằng 0 rồi xét dấu hai phía 50.
072;Giá giảm theo tháng nhưng lượng bán tăng;Cả hai đều theo thời gian. Nhân hai hàm trước rồi lấy đạo hàm tích theo t.;TR=120(50+5t)e^{-0{,}04t};Đặt thừa số mũ ra ngoài, giải 5 − 0,04(50 + 5t) = 0.
stock
052;Tổng chi phí có một hạng chia cho lượng;Đưa nghịch đảo thành lũy thừa âm trước khi đạo hàm.;900/Q=900Q^{-1}\Rightarrow TC'=9-900/Q^2;Phí cố định 100 biến mất ở đạo hàm, vẫn phải cộng khi tính tổng.
052;Mức tồn kho ít tốn kém nhất;Vì Q dương, nhân hai vế với bình phương của Q để bỏ mẫu.;9Q^2=900\Rightarrow Q^2=100\Rightarrow Q=10;Loại nghiệm âm. Đạo hàm đổi từ âm sang dương. Thế 10 vào TC.
052;Tại 12 tấn, lượng tăng 3%;Ý sau cho mốc riêng. Tính lại hàm và đạo hàm tại 12.;\varepsilon_{TC,Q}=2{,}75\cdot12/283;Nhân kết quả với 3%. Nếu dùng lượng tối ưu 10 sẽ ra 0 sai mốc.
margin
TK;Số chiếc trong đề khác đơn vị nghìn trong hàm;Đổi cả mốc ban đầu lẫn phần tăng.;Q_0=4000/1000=4,\quad \Delta Q=(4100-4000)/1000=0{,}1;Lấy 0,1 nhân đạo hàm tại 4.
TK;Ước tính chi phí tăng bao nhiêu;Hỏi số tiền thay đổi, dùng vi phân. Đạo hàm tại lượng cũ trước.;\Delta TC\approx TC'(4)\cdot0{,}1=500{,}8\cdot0{,}1;Đáp số phần tăng là 50,08. Chỉ cộng TC(4) nếu hỏi mức mới.
TK;Đổi cách hỏi thành tăng bao nhiêu phần trăm;Lấy đạo hàm nhân lượng rồi chia chi phí. Dùng mức 2% riêng của ý b.;\varepsilon_{TC,Q}=\frac{4\cdot500{,}8}{2198{,}4};Nhân hệ số với 2% được khoảng 1,822%.
taylor
044;Căn của số gần 1;So khớp biểu thức trong căn với 1 + x. Tâm là 0.;1+x=1{,}08\Rightarrow x=0{,}08;Lấy hai đạo hàm tại 0. Chỉ thay 0,08 sau khi đã có đa thức.
044;Hỏi bậc 2 tại 0;Hệ số bậc hai là đạo hàm cấp hai tại 0 chia 2 giai thừa.;f''(0)=-1/4\Rightarrow f''(0)/2!=-1/8;Hạng cuối là âm x bình phương chia 8.
074;Hàm mũ bậc 3 rồi tính gần đúng;Đạo hàm các cấp của hàm mũ cơ số e tại 0 đều bằng 1.;P_3(x)=1+x+x^2/2+x^3/6;Thay 0,1 vào x. Phải tính cả số hạng bậc 3 trước khi làm tròn.
surplus
GK3;Đề cho hai hàm giá theo lượng;Đã là hàm ngược, cho hai giá bằng nhau ngay.;92-Q^2=20+6Q\iff Q^2+6Q-72=0;Loại −12. Thay 6 vào một bên được 56. Tiền giao dịch bằng 336.
073;Cung có bình phương chia 8;Nhân toàn bộ phương trình với 8 để bỏ mẫu.;110-2Q=20+Q^2/8\iff Q^2+16Q-720=0;Nhận 20, loại −36. Thế vào cầu được 70.
043;Tính thặng dư của cả bên mua và bên bán;Người mua lấy diện tích dưới cầu trừ tiền mua, người bán làm theo chiều ngược với cung.;P_0Q_0=35\cdot5=175;Tính CS và PS riêng. Nếu hỏi thêm mức chênh lệch thì lấy số lớn trừ số nhỏ.
willing
033;Có giá cố định và chỉ một đường cầu;Thay giá đã cho vào hàm cầu, giải ra lượng làm cận trên.;90-Q^2/2=72\Rightarrow Q^2=36\Rightarrow Q_0=6;Không tự lập thêm hàm cung.
053;Giá bán chứa e ở mẫu;Chia hai vế cho cùng hệ số rồi đổi nghịch đảo thành số mũ âm.;80e^{-Q/10}=80/e\iff -Q/10=-1;Suy ra Q bằng 10. Tính nguyên hàm mũ bằng cách chia cho −1/10.
033;Tổng mức sẵn lòng trả và thặng dư;Tách câu hỏi thành hai kết quả. Tích phân cầu là tổng, chưa trừ tiền mua.;W=504,\quad CS=504-72\cdot6=72;Nếu đề chỉ hỏi W, dừng ở 504.
cost
063;Cho chi phí biên, yêu cầu tìm hàm tổng;Tách hằng số và phân thức. Mẫu bậc nhất có đạo hàm bằng 1.;TC(Q)=10Q+60\ln(Q+2)+C;Chưa xác định C thì chưa có hàm chi phí đầy đủ.
063;Chi phí cố định được cho bằng lời;Hiểu đó là chi phí khi chưa sản xuất. Thay 0 vào hàm vừa tích phân.;40=60\ln2+C\Rightarrow C=40-60\ln2;Không lấy ngay 40 làm hằng số vì ln 2 khác 0.
063;Từ 2 lên 6, hỏi mức tăng chính xác;Lấy hiệu hai giá trị của hàm tổng, hằng số tự triệt tiêu.;TC(6)-TC(2)=40+60\ln(8/4);Rút còn 40 + 60 ln 2 rồi mới tính gần đúng.
sub
034;Có x đứng ngoài logarit của một biểu thức bậc hai;Đặt phần bên trong logarit, giữ lại hệ số một nửa.;t=1+x^2,\quad dt=2x\,dx,\quad x\,dx=dt/2;Hai cận 0 và 1 biến thành 1 và 2. Sau đổi biến còn ln t, dùng từng phần.
054;Tử x, mẫu là bình phương của 1 cộng x bình phương;Đặt phần trước khi bình phương. Viết mẫu thành mũ âm.;I=\frac12\int_1^2t^{-2}\,dt;Mũ −2 cho nguyên hàm −1/t, chỉ mũ −1 mới dùng logarit.
054;Hai tích phân cùng câu nhưng cách làm khác;Thử đạo hàm phần trong. Nếu khớp phần ngoài tới một hệ số thì đổi biến.;(1+x^2)'=2x,\quad(\sin x)'=\cos x;Với x cos x, đổi thành sin x vẫn còn x. Chọn từng phần cho tích phân thứ hai.
parts
064;Đa thức nhân hàm mũ;Cho đa thức vào u để đạo hàm giảm bậc. Chia cho hệ số của x khi lấy nguyên hàm mũ.;u=x,\quad dv=e^{2x}dx\Rightarrow du=dx,\ v=e^{2x}/2;Lần tích phân mũ tiếp theo lại chia 2, hệ số cuối thành 1/4.
054;Đa thức nhân cos;Chọn u là x, phần cos kèm dx giao cho dv.;u=x,\quad dv=\cos x\,dx\Rightarrow v=\sin x;Trừ tích phân sin nên xuất hiện cộng cos. Thế cả cận dưới vì cos 0 bằng 1.
GK4;Đề cho tốc độ và doanh thu ban đầu;Phải khôi phục mức cuối bằng mức đầu cộng phần thay đổi rồi mới dùng từng phần.;R(2)=80+12\int_0^2te^{t/2}dt;Chọn u bằng t, v bằng 2 lần e mũ t/2. Đừng dừng khi mới tìm ra tích phân.
improper
T2a;Hiệu hai phân thức có cận vô cực;Dùng chung cận b và gộp logarit trước khi lấy giới hạn.;\frac14\ln(b^4+1)-\ln(b+1)=\frac14\ln\frac{b^4+1}{(b+1)^4};Chia cả tử và mẫu cho b mũ 4. Không trừ hai giới hạn đều vô cực.
T2b;Chỉ hỏi hội tụ, có căn đa thức bậc 5;Lấy bậc lớn nhất ở tử trừ nửa bậc dưới căn.;x^2/\sqrt{3x^5}=1/(\sqrt3\,x^{1/2});So sánh giới hạn với 1/căn x. Tỉ số về 1/căn 3 dương hữu hạn, tích phân phân kỳ.
T2c;Tìm tham số để hội tụ;Mẫu là lũy thừa của đa thức bậc ba. Nhân bậc 3 với số mũ bên ngoài.;p=3(m+1)>1\iff m>-2/3;Tỉ số với hàm mẫu tiến đến 2 mũ −(m+1). Loại dấu bằng vì p bằng 1 phân kỳ.
eigen
GK5;Tìm trị riêng rồi chéo hóa trực giao;Chỉ trừ λ ở hai ô chéo, giữ nguyên hai ô ngoài.;P_A(\lambda)=(6-\lambda)(3-\lambda)-2^2;Giải được 2 và 7. Mỗi nghiệm dẫn tới một hệ thuần nhất.
GK5;Đã tìm λ nhưng chưa biết chọn số nào cho vectơ;Với λ bằng 2, hàng đầu cho 4x + 2y = 0. Chia 2 rồi chuyển vế.;y=-2x\Rightarrow x=1,\ y=-2;Thử hàng còn lại rồi chia từng tọa độ cho căn 5 để được cột đơn vị.
035;Có điều kiện tổng bình phương bằng 1;Dùng tọa độ trực chuẩn để giữ nguyên tổng bình phương. Trị riêng là 1 và 6.;Q=u^2+6v^2=1+5v^2;Đọc cực trị ở hai đầu 0 và 1 của v². Nếu hỏi điểm đạt, nhân cột tương ứng với ±1.
power
065;Dãy vectơ cho bằng truy hồi, hỏi biểu thức tường minh;Viết hai số hạng đầu để đếm số lần nhân A.;v_1=Av_0,\quad v_2=A^2v_0\Rightarrow v_n=A^nv_0;Vì đề cho v₀, số mũ là n. Nếu bắt đầu từ v₁ thì số mũ giảm một.
065;Hai ô chéo giống nhau, hai ô ngoài giống nhau;Thử cột tổng và cột hiệu. Hàng đầu nhân hai cột lần lượt cho 3 + 1 và 3 − 1.;A(1,1)^T=4(1,1)^T,\quad A(1,-1)^T=2(1,-1)^T;Chia cả hai cột cho căn 2 khi đề hỏi trực giao.
065;Đề cấm nhân lặp n lần;Chỉ nâng các số trên đường chéo sau khi chéo hóa.;A^n=P\operatorname{diag}(4^n,2^n)P^T;Thử n bằng 0. Kết quả phải trả lại cột (3,1).
param
055;Với mọi m, hai ô chéo cùng là 4;Dùng hiệu hai bình phương để tách phương trình đặc trưng.;(4-\lambda)^2-m^2=0\Rightarrow \lambda=4\pm m;Giữ m đến hết ý biện luận. Không chia cho m vì m có thể bằng 0.
075;Xác định dương hay nửa xác định dương;Đường chéo đầu dương nên xét định thức cấp hai.;\Delta_2=2\cdot5-m^2>0\iff -\sqrt{10}<m<\sqrt{10};Xét riêng hai đầu mút. Ở biên một trị riêng bằng 0, trị còn lại bằng 7.
055;Ý cuối cho m bằng 2 và đường tròn đơn vị;Chỉ bây giờ mới thay m vào trị riêng. Hai hệ số là 6 và 2.;Q=6u^2+2v^2=2+4u^2;Min bằng 2 khi u bằng 0. Muốn tọa độ gốc thì nhân lại P.
rank
045;Tìm m để khả nghịch;Chưa có vế phải thì chỉ khử ma trận hệ số. Trừ dòng 1 khỏi dòng 3 rồi trừ dòng 2.;(1,2,m)\to(0,1,m)\to(0,0,m-1);Định thức bằng m − 1. Khả nghịch khi m khác 1.
045;Trong trường hợp còn lại hãy xác định hạng;Thay giá trị làm định thức bằng 0 vào ma trận bậc thang.;m=1\Rightarrow d_3=(0,0,0),\quad r(A)=2;Hai dòng đầu có trụ ở cột 1 và 2. Định thức bằng 0 chưa cho biết số nghiệm.
045;Khi m bằng 2, giải hệ bằng Gauss;Đây là ý độc lập. Thay m bằng 2 trước rồi ghép vế phải.;(A_2\mid B),\quad d_3\leftarrow d_3-d_1;Mỗi lần trừ phải tính cả cột B. Đọc ẩn cuối rồi thế ngược lên.
market
GK6;Nhiều hàng hóa và giá của hàng khác xuất hiện;Ghép cung cầu cùng chỉ số. Chuyển các giá sang trái và số tiền sang phải.;2P_1-2=16-P_1+P_2\Rightarrow3P_1-P_2=18;Thiếu P₃ nên ghi hệ số 0 ở cột 3. Dòng đầu là 3, −1, 0 và vế phải 18.
046;Chỉ hằng số của cầu tăng từ 20 lên 28;Giữ nguyên hệ số của hai giá. Chỉ sửa vế phải phương trình đầu.;3P_1-P_2=20+4=24\ \longrightarrow\ 28+4=32;Phương trình thứ hai không đổi. Phải giải lại cả hai giá vì chúng phụ thuộc nhau.
046;Đã tìm giá, đề còn hỏi lượng;Thế từng giá vào hàm cung tương ứng. Dùng cầu kiểm tra.;Q_1=2\cdot11-4=18=20-11+9;Không lấy tổng hai giá làm lượng.
income
056;Có thuế suất và thu nhập khả dụng;Đổi phần trăm thành phần giữ lại trước khi nhân hệ số tiêu dùng.;Y_d=(1-0{,}25)Y=0{,}75Y,\quad C=80+0{,}6Y;Thế vào Y = C + 120 + 200. Mẫu là 1 − 0,6.
066;Cả tiêu dùng và đầu tư đều phụ thuộc Y;Gom tất cả hệ số Y về trái, hằng số về phải.;(1-0{,}6-0{,}1)Y=120+80+100;Chia 300 cho 0,3. Thay vào C và I rồi cộng lại để kiểm tra.
066;Hỏi hệ số nhân hoặc thu nhập thay đổi bao nhiêu;Khi chỉ G tăng, trừ hai phương trình cân bằng để các hằng số khác mất.;0{,}3\Delta Y=30\Rightarrow\Delta Y=100;Hệ số nhân là 100 chia 30. Không lấy Y mới chia G mới.
shop
036;Hóa đơn viết bằng lời;Cố định thứ tự A, B, C. Số lượng làm hệ số, đơn giá làm ẩn, tổng tiền ở vế phải.;2x+y+z=190\Rightarrow(2,1,1\mid190);Hóa đơn thứ hai có 2 B thì số 2 đi vào cột thứ hai.
036;Ba hóa đơn giống nhau, mỗi lần thêm một món;Trừ hai dòng để kiểm tra nhanh chênh lệch giá.;(2x+y+z)-(x+2y+z)=190-180\Rightarrow x-y=10;Nếu yêu cầu Gauss, dùng hiệu này để kiểm tra nghiệm đã khử.
036;Chỉ hàng B được giảm 10%;Tách riêng số tiền của B trước khi giảm. Các mặt hàng khác giữ nguyên.;30\cdot45\cdot0{,}1=135;Doanh thu mới bằng 20 × 55 + 30 × 45 + 40 × 35 − 135 = 3715 nghìn đồng.
`;
function sourceName(key) {
  return (
    {
      TK: 'TKT1 · Câu 2',
      T2a: 'Toán 2 · Tích phân suy rộng · dòng 10333',
      T2b: 'Toán 2 · Tích phân suy rộng · dòng 6837',
      T2c: 'Toán 2 · Tích phân suy rộng · dòng 9685',
    }[key] || (key.startsWith('GK') ? 'Giữa kỳ 2026' : 'Đề ôn ' + key.slice(0, 2)) + ' · Câu ' + key.at(-1)
  );
}
function parseSignals(data) {
  const result = {};
  let section;
  for (const row of data.trim().split('\n')) {
    if (!row.includes(';')) {
      section = result[row] = [];
      continue;
    }
    const cols = row.split(';');
    if (cols.length !== 5) throw Error('Malformed cue ' + row);
    section.push(cols);
  }
  return result;
}
const schoolCues = parseSignals(examSignals),
  internetCues = parseSignals(webSignals);
function webLink(k) {
  return `<a href="${handbookURLs[k]}" target="_blank" rel="noreferrer noopener">${esc(handbookNames[k])} ↗</a>`;
}
function cueCollection(id, online) {
  const entries = online ? internetCues[id] : schoolCues[id];
  return `<div class="cueGroup" data-origin="${online ? 'web' : 'exam'}"><p class="cueOrigin">${online ? 'Nguồn trên mạng · Ví dụ số do trang ôn tập tự đặt để minh họa phương pháp, tách riêng khỏi số liệu đề thi.' : 'Nguồn trong thư mục · Cách hỏi được viết gọn từ đề và lời giải. Các dòng hướng dẫn là cách áp dụng vào dữ kiện của đề.'}</p>${entries.map(([ref, label, what, line, last], j) => `<section class="signalCard"><small>${online ? 'Trên mạng · ' + webLink(ref) : esc(sourceName(ref))}</small><h4>${j + 1}. ${esc(label)}</h4><p>${esc(what)}</p><div class="eq">${math(line, true)}</div><p>${esc(last)}</p>${online ? '' : cueAction(id, ref)}</section>`).join('')}</div>`;
}
function recognize(id) {
  return `<details class="recognize"><summary>${svg('Search', 17)} Nhìn đề biết làm gì? <span>3 dấu hiệu từ đề · 2 mẹo trên mạng</span>${svg('ChevronDown', 15)}</summary><div class="cueContent"><button class="link cueGo" data-act="finder">Tìm theo cách hỏi trong cả 20 dạng ${svg('Search', 15)}</button><div class="methodSwitch"><button aria-pressed="true" data-act="signals:${id}:exam">Từ đề trong thư mục</button><button aria-pressed="false" data-act="signals:${id}:web">Trên mạng</button></div><div class="cueMount">${cueCollection(id, false)}</div></div></details>`;
}
function methodView(e, withNotes) {
  const [, , , , web, title] = sources[e.id];
  const other = e.online;
  const note = symbolNote(e);
  const links = refsFor(e)
    .map(
      ([i, a, b, label]) =>
        `<a target="_blank" rel="noreferrer noopener" href="../MinerU-ket-qua/Bài giảng/${encodeURIComponent(chapterFiles[i])}/markdown.md">Ch. ${['', '1', '2', '3', '4.1', '4.2', '4.3'][i]} · ${label} · dòng ${a}–${b} ↗</a>`
    )
    .join('');
  return `<section class="methodZone" data-view="${other ? 'web' : 'lecture'}">
 <div class="methodSwitch"><button aria-pressed="${!other}" data-act="method:${e.key}:lecture">Cách 1 · Bài giảng</button><button aria-pressed="${!!other}" data-act="method:${e.key}:web">Cách 2 · Trên mạng</button></div>
 ${other ? `<div class="methodSource online"><strong>Tham khảo trên mạng · ${title}</strong><p>${webLink(web)}${['eigen', 'param'].includes(e.id) ? webLink('ort') : ''}</p><p>Nguồn hướng dẫn phương pháp. Phần dưới áp dụng cho câu đang mở, dùng ký hiệu của đề. Các bước bắt buộc có thể giống cách 1.</p></div>` : `<div class="methodSource"><strong>Áp dụng theo bài giảng · ${refsFor(e)[0][3]}</strong>${note ? `<p>${note}</p>` : ''}<details><summary>Đối chiếu Markdown MinerU</summary>${links}<p>Đối chiếu phương pháp và ký hiệu. Các phép tính trung gian được tính lại theo dữ kiện câu này. ${e.variant ? 'Phần biến tấu là câu biên soạn.' : ''}</p></details></div>`}
 ${paperSteps(e, withNotes)}</section>`;
}

const chapterFiles = [
  '',
  'Chương 1- Hàm số 1 biến',
  'Chương 2- Phép tính vi phân hàm 1 biến',
  'Chương 3- Phép tính tích phân hàm 1 biến',
  'Chương 4.1- Đại số ma trận_Ma trận, định thức',
  'Chương 4.2 - Đại số ma trận_Hệ phương trình tuyến tính',
  'Chương 4.3- Đại số ma trận_Chéo hóa ma trận vuông',
];
function cueTarget(id, key) {
  if (key === 'TK') return 'margin-0';
  if (key[0] === 'T') return { T2a: 'improper-6', T2b: 'improper-7', T2c: 'improper-8' }[key];
  const exam = exams[key.startsWith('GK') ? 0 : Number(key.slice(0, 2)) - 2];
  return exam.groups[Number(key.at(-1)) - 1].find((e) => e.id === id)?.key;
}
function cueAction(id, key) {
  const target = cueTarget(id, key);
  return target
    ? `<button class="link cueGo" data-act="worked:${target}">${key[0] === 'T' ? 'Xem bài cùng dạng' : 'Xem cách làm'} · Bài ${pad(byKey[target].i + 1)} ${svg('ArrowRight', 14)}</button>`
    : '';
}
function cueFinder() {
  dialog(
    'Tìm theo cách hỏi',
    `<div class="finder"><div class="methodSwitch"><button aria-pressed="true" data-act="finderSource:exam">Đề trong thư mục</button><button aria-pressed="false" data-act="finderSource:web">Trên mạng</button></div><input aria-label="Từ khóa trong đề" id="cueText" type="search" placeholder="Thử gõ cứ giảm giá, ít nhất, tăng bao nhiêu %…" autocomplete="off"><div id="found"></div></div>`
  );
  const field = popup.querySelector('#cueText');
  field.addEventListener('input', findCues);
  field.focus();
  findCues();
}
function findCues() {
  const online = popup.querySelector('[data-act="finderSource:web"]').getAttribute('aria-pressed') === 'true';
  const words = (s) =>
    clean(s)
      .replace(/[^\w%]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter((w) => w.length >= 2 || w === '%');
  const terms = [...new Set(words(popup.querySelector('#cueText').value))];
  let list = [];
  for (const [id, cards] of Object.entries(online ? internetCues : schoolCues))
    for (const [ref, label, what, line, last] of cards) {
      const title = bank[id].title;
      const head = words(label),
        rest = words(title + ' ' + what + ' ' + last);
      const score = terms.reduce((sum, w) => sum + (head.includes(w) ? 4 : rest.includes(w) ? 1 : 0), 0);
      if (!terms.length || score)
        list.push({
          id,
          ref,
          title,
          label,
          what,
          line,
          last,
          score,
          hits: terms.filter((w) => head.includes(w) || rest.includes(w)).length,
        });
    }
  const best = Math.max(0, ...list.map((row) => row.hits));
  list = list.filter((row) => row.hits === best).sort((a, b) => b.score - a.score);
  popup.querySelector('#found').innerHTML =
    `<p class="cueOrigin">${online ? 'Trên mạng · Số liệu minh họa tự đặt.' : 'Đề trong thư mục · Tìm theo từ khóa, không phân biệt dấu.'} ${list.length} kết quả.</p><div class="cueGroup" data-origin="${online ? 'web' : 'exam'}">${list.map(({ id, ref, title, label, what, line, last }) => `<details class="signalCard"><summary><small>${esc(title)} · ${online ? 'Trên mạng' : esc(sourceName(ref))}</small><br>${esc(label)}</summary><p>${esc(what)}</p><div class="eq">${math(line, true)}</div><p>${esc(last)}</p>${online ? webLink(ref) : cueAction(id, ref)}</details>`).join('') || 'Thử một cụm ngắn như “tiền gửi”, “thay đổi”, “từng phần”.'}</div>`;
}
