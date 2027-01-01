'use strict';
Object.assign(handbookURLs, {
  ort: 'https://math.libretexts.org/Bookshelves/Linear_Algebra/A_First_Course_in_Linear_Algebra_%28Kuttler%29/07%3A_Spectral_Theory/7.04%3A_Orthogonality',
  matrix: 'https://textbooks.math.gatech.edu/ila/parametric-form.html',
  rev: 'https://math.libretexts.org/Bookshelves/Calculus/Calculus_%28Guichard%29/06%3A_Applications_of_the_Derivative/6.01%3A_Optimization',
  seq: 'https://math.libretexts.org/Bookshelves/Scientific_Computing_Simulations_and_Modeling/Time_Series_Analysis_for_Data_Scientists_%28Forgy%29/02%3A_Background_Math/2.02%3A_Geometric_Series',
});
Object.assign(handbookNames, {
  ort: 'LibreTexts · Orthogonality',
  matrix: 'Georgia Tech · Parametric Form',
  rev: 'LibreTexts 6.1 · Optimization',
  seq: 'LibreTexts 2.2 · Geometric Series',
});
// The illustrative values below are independent of the local exercises.
const webSignals = T`
save
fv;Gửi lần đầu ngay khi ký hợp đồng;Đánh dấu mốc 0. Nếu có 3 lần gửi đầu kỳ, tại cuối kỳ 3 các số mũ là 3, 2, 1.;F=7(1{,}04^3+1{,}04^2+1{,}04);Nếu gửi cuối kỳ thì giảm cả ba số mũ đi 1.
seq;Nhìn tổng toàn số khác nhau;Chia số hạng sau cho số ngay trước để kiểm tra có cùng công bội hay không.;12/8=18/12=1{,}5;Tổng 8 + 12 + 18 bằng 8 nhân (1,5³ − 1) chia 0,5.
loan
pv;Mua trả góp nhưng có đặt cọc;Khoản trả ngay ở mốc 0. Chỉ phần còn lại mới quy về niên kim.;45-9=36=\frac{a}{1{,}02}+\frac{a}{1{,}02^2};Không chia 9 cho hệ số lãi.
pv;Khoản trả đầu bị hoãn;Lần đầu trả cuối kỳ 3 thì hiện giá của chuỗi trả đều nằm ở cuối kỳ 2.;V_2=\frac{6}{1{,}03}+\frac{6}{1{,}03^2},\quad V_0=V_2/1{,}03^2;Hai khoản thực trả ở kỳ 3 và 4. Đếm thời gian lùi từ mốc 2.
profit
opt;Đề chỉ cho lượng theo giá;Chọn giá làm biến. Nếu không có phí khác, nhân lãi một chiếc với lượng bán.;q=84-3p,\quad \pi=(p-4)(84-3p);Khai triển thành −3p² + 96p − 336. Nghiệm đạo hàm là 16.
rev;Có giới hạn công suất;Kiểm tra nghiệm có nằm trong miền. Nếu không, xét hai đầu và dấu đạo hàm.;f=18x-x^2,\quad 0\le x\le5,\quad f'=18-2x>0;Nghiệm 9 vượt trần. Hàm tăng trên đoạn nên chọn 5.
elastic
elas;Chỉ nói mức phản ứng phần trăm;Tính tỉ lệ thay đổi của lượng chia cho tỉ lệ thay đổi của giá. Ghi riêng chiều biến động.;(-6\%)/(+4\%)=-1{,}5;Theo quy ước có dấu, tăng giá 1% làm lượng giảm khoảng 1,5% gần mốc xét. Nếu sách dùng độ lớn thì ghi 1,5 kèm chữ giảm.
elas;Suy ngược mức đổi giá từ mục tiêu lượng;Dùng thay đổi tương đối nhỏ rồi chia cho hệ số có dấu.;\Delta Q/Q\approx-2\Delta P/P,\quad (-3\%)/(-2)=1{,}5\%;Muốn giảm lượng khoảng 3% thì tăng giá khoảng 1,5%.
stock
rev;Hỏi cực tiểu khi biến ở mẫu;Tìm miền dương trước, nhân với bình phương biến để bỏ mẫu.;C=72/x+2x\Rightarrow C'=2-72/x^2=0;Nghiệm dương là 6. Đạo hàm đổi từ âm sang dương.
opt;Số lô hàng phải là số nguyên;Với hàm giảm rồi tăng, so hai số nguyên kề nghiệm liên tục.;C=30/x+x,\quad x_*=\sqrt{30},\quad C(5)=C(6)=11;Cả hai cách đều tối ưu. Không tự động làm tròn xuống.
margin
diff;Hỏi tổng mới sau tăng nhẹ;Dùng hàm tuyến tính gần mốc. Tách mức gốc và phần tăng.;C(3{,}2)\approx C(3)+0{,}2C'(3)=41+0{,}2\cdot7;Phần tăng là 1,4. Tổng mới là 42,4.
diff;Sản lượng giảm thay vì tăng;Lấy mức mới trừ cũ để có bước âm.;\Delta q=8{,}7-9=-0{,}3,\quad\Delta C\approx5(-0{,}3)=-1{,}5;Kết luận giảm 1,5 đơn vị tiền.
taylor
tay;Tâm không bằng 0;Giữ cả ngoặc x trừ tâm. Tại tâm 2, lấy h = x − 2.;P_2(2+h)=f(2)+f'(2)h+f''(2)h^2/2;Nếu x bằng 1,98 thì h bằng −0,02, h² bằng 0,0004.
tay;Đối số mang hệ số âm;Khớp cả phần mũ trước khi thay vào đa thức.;f(x)=e^{-3x},\quad -3x=0{,}12\Rightarrow x=-0{,}04;Hệ số tuyến tính là −3, bậc hai là 9/2.
surplus
eco;Cho lượng theo giá nhưng muốn tích phân theo lượng;Giải mỗi phương trình theo giá trước.;Q_D=36-2P\Rightarrow P_D=18-Q/2,\quad Q_S=P-3\Rightarrow P_S=Q+3;Cho hai vế bằng nhau được Q = 10 và P = 13.
eco;Hỏi phần lợi mất đi khi giới hạn giao dịch;Lấy khoảng từ lượng được giao dịch đến lượng cân bằng, tích phân khoảng cách giữa hai đường.;\int_6^{10}[(18-Q/2)-(Q+3)]\,dQ;Lấy nguyên hàm 15Q − 0,75Q². Thế 10 trừ thế 6 được 12.
willing
eco;Phí chung tính cho cả đơn;Tiền thực trả là giá nhân lượng cộng phí một lần.;W=96,\quad T=7\cdot11+4=81,\quad CS=96-81=15;Không nhân phí 4 với số sản phẩm.
eco;Hỏi lợi ích dưới đường cầu ở giá cố định;Tìm giao của đường giá với cầu trước.;P=16-2Q,\quad 10=16-2Q\Rightarrow Q=3;Diện tích tam giác chênh lệch bằng (16 − 10) × 3 / 2 = 9.
cost
cost;Mẫu bậc hai và tử bậc nhất;So tử với đạo hàm mẫu để thấy nguyên hàm logarit.;MC=\frac{6q}{q^2+7},\quad u=q^2+7,\quad 6q\,dq=3du;Tổng chi phí là 3 ln(q² + 7) cộng hằng số.
cost;Chi phí được cho tại lượng khác 0;Thế chính lượng đã biết vào nguyên hàm.;C=2q^2+K,\quad C(5)=63\Rightarrow K=63-50=13;Kiểm tra C(5) bằng 63. Chi phí cố định là 13.
sub
sub;Tử trông khác đạo hàm mẫu;Tách hệ số còn thiếu. Đạo hàm của 3x² + 7 là 6x.;u=3x^2+7,\quad 2x\,dx=du/3;Từ x bằng 0 đến 2, cận u là 7 đến 19.
sub;Hàm đặt giảm trên đoạn;Đổi đúng cận trước. Sau đó nếu cần thì đổi chiều tích phân kèm dấu trừ.;u=7-2x,\quad \int_1^3 f(7-2x)dx=-\tfrac12\int_5^1 f(u)du;Đảo lại từ 1 đến 5 được hệ số dương 1/2.
parts
parts;Logarit đứng một mình;Xem như logarit nhân 1. Chọn dv là dx.;u=\ln x,\quad dv=dx,\quad du=dx/x,\quad v=x;Tích v du còn dx, nên nguyên hàm là x ln x − x + C.
parts;Đa thức bậc hai nhân mũ;Đạo hàm đa thức hai lượt cho đến khi còn hằng số.;\int x^2e^{3x}dx=\frac{x^2e^{3x}}3-\frac23\int xe^{3x}dx;Lượt hai đặt u = x. Nhớ giữ hệ số −2/3 bên ngoài.
improper
imp;Có điểm làm mẫu bằng 0 ở giữa hai cận;Tách thành hai giới hạn một phía. Cả hai phải hữu hạn.;\int_{-2}^3\frac{dx}{x^2}=\int_{-2}^0\frac{dx}{x^2}+\int_0^3\frac{dx}{x^2};Cận bên trái tiến đến 0 từ phía âm đã cho vô cực, kết luận phân kỳ. Đây là phần đọc thêm.
imp;Cận âm vô cực;Thay cận dưới bằng biến hữu hạn và cho biến này tiến về âm vô cực.;\int_b^0 e^{2x}dx=(1-e^{2b})/2;Khi b tiến tới âm vô cực, e mũ 2b tiến về 0. Kết quả là 1/2.
eigen
eig;Có sẵn một vectơ dự đoán;Nhân A với cột. Nếu kết quả bằng bội chung của cả cột khác 0 thì bội đó là trị riêng.;A=\begin{pmatrix}4&1\\1&4\end{pmatrix},\quad A(1,1)^T=5(1,1)^T;Thử thêm (1,−1) được trị riêng 3.
ort;Đề nhấn mạnh chữ trực giao;Kiểm tra tích vô hướng rồi chia từng cột cho độ dài.;(3,4)\cdot(-4,3)=-12+12=0;Cả hai dài 5. Chia từng tọa độ cho 5 trước khi ghép P.
power
eig;Phải nâng A lên số mũ rất lớn;Đổi sang cơ sở riêng. Lũy thừa của ma trận chéo chỉ thay đổi đường chéo.;D=\operatorname{diag}(2,-3)\Rightarrow D^{11}=\operatorname{diag}(2^{11},-3^{11});Số mũ lẻ giữ dấu âm. Ghép lại theo đúng thứ tự các cột.
eig;Hỏi tác động của ma trận lên vectơ riêng;Dùng trực tiếp hệ thức riêng thay cho nhân lặp.;Av=7v\Rightarrow A^2v=49v\Rightarrow A^nv=7^nv;Chỉ dùng khi đã xác minh v là vectơ riêng.
param
ort;Đề viết dạng đa thức thay vì ma trận;Hệ số của xy phải chia đôi rồi điền đối xứng.;5x^2-8xy+6y^2\Rightarrow A=\begin{pmatrix}5&-4\\-4&6\end{pmatrix};Kiểm tra hai ô −4 cộng lại bằng −8.
ort;Một hệ số chéo bằng 0 sau đổi biến trực giao;Thử cho biến đi kèm số 0 khác 0, biến kia bằng 0.;Q=0u^2+9v^2,\quad Q(1,0)=0;Q không âm nhưng có vectơ khác 0 làm Q bằng 0 nên chỉ bán xác định dương.
rank
matrix;Số cột ẩn nhiều hơn số trụ;Kiểm tra không có dòng mâu thuẫn trước khi đặt tham số.;x+2y=7\Rightarrow y=t,\quad x=7-2t;Hai ẩn với một trụ cho một tham số tự do.
row;Trụ xuất hiện ở cột cuối của ma trận bổ sung;Đọc dòng thành phương trình để kiểm tra.;(0,0,0\mid5)\Rightarrow 0=5;Hệ vô nghiệm. Đừng đếm trụ cột cuối như một ẩn.
market
row;Trụ đầu bằng 0;Đổi với một dòng có phần tử khác 0 ở cùng cột. Đổi cả vế phải.;(0,3\mid9),(1,-1\mid2)\Rightarrow d_1\leftrightarrow d_2;Giải 3y bằng 9 rồi thay ngược được x bằng 5.
row;Hai hệ số cùng âm;Tìm bội để tổng bằng 0, đừng cộng hai số cùng dấu.;-6+k(-2)=0\Rightarrow k=-3;Trừ ba lần dòng trụ. Nếu vế phải là 13 và 4, vế phải mới là 13 − 3 × 4 = 1.
income
row;Một phương trình cho sẵn một ẩn theo ẩn khác;Khử bằng cách chuyển vế rồi cộng hai dòng.;Y-C=45,\quad C-0{,}7Y=15\Rightarrow 0{,}3Y=60;Chia cho 0,3 được Y bằng 200. Thế lại được C bằng 155.
row;Có hệ số thập phân dễ nhầm;Nhân cả dòng với cùng một số để bỏ dấu phẩy.;C-0{,}65Y=13\Rightarrow100C-65Y=1300;Dòng mới có thể chia cả ba hệ số cho 5.
shop
row;Thiếu mặt hàng trong một hóa đơn;Ghi 0 ở đúng cột thiếu, không dồn các số qua trái.;4x+2z=58\Rightarrow(4,0,2\mid58);Nếu dòng khác có hệ số x bằng 1 thì dùng dòng đó làm trụ.
row;Hai hóa đơn là bội của nhau;So cả vế phải khi khử.;(2,4\mid30)-2(1,2\mid15)=(0,0\mid0);Dòng này không cho thông tin mới. Nếu 30 đổi thành 31 thì thành dòng mâu thuẫn.
`;
