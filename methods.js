'use strict';
// A rule is the usable result, not the intermediate lines of a proof.
// Each row in a solution carries the identifier of the rule it uses.
const rules = {};
function defineRules(ref, lines) {
  for (const row of lines.trim().split('\n')) {
    const [id, title, tex, why] = row.split('::');
    rules[id] = { id, title, tex, why, ref };
  }
}
defineRules(
  'Chương 1 · Định lý 1.2 và mục 1.5',
  T`
rate::Lãi một kỳ::i=\frac{r}{100},\quad v=1+i::r là số đứng trước dấu %. Nếu đề ghi lãi danh nghĩa năm ghép m lần, chia lãi năm dạng thập phân cho m.
fv::Giá trị sau n kỳ::F=P(1+i)^n::P nằm ở mốc đầu, F nằm ở mốc cuối. Đếm số khoảng có lãi.
pv::Quy về hôm nay::P=\frac F{(1+i)^n}::Lùi bao nhiêu kỳ thì chia bấy nhiêu lần.
gs::Tổng cấp số nhân::S_n=u_1\frac{1-r^n}{1-r}\quad(r\ne1)::u₁ là số hạng đầu, r là số sau chia số trước. Nếu r bằng 1 thì tổng bằng n lần số đầu.
save::Gửi đều cuối kỳ::S=a\frac{(1+i)^n-1}{i}::a là tiền mỗi kỳ, i khác 0. Khoản cuối vừa gửi chưa sinh lãi.
early::Gửi đều đầu kỳ::S=a(1+i)\frac{(1+i)^n-1}{i}::Mốc tính là cuối kỳ n. Mỗi khoản hưởng thêm một kỳ so với gửi cuối kỳ.
interest::Lãi tích lũy::L=S-\sum_j a_j::Lấy số dư trừ toàn bộ số tiền đã nộp.
target::Đủ vốn mục tiêu::m\ge\frac{F_{\min}-S}{(1+i)^n}::S chỉ gồm các khoản gửi đều. Làm tròn lên theo nấc tiền nếu cần đạt ít nhất một mức.
loan::Hiện giá niên kim cuối kỳ::PV=a\frac{1-(1+i)^{-n}}i::a là tiền trả đều, i khác 0. Khoản đầu sau một kỳ.
repay::Khoản trả đều::a=\frac{Pi}{1-(1+i)^{-n}},\quad L=na-P::P là khoản vay. Giữ a chưa làm tròn để tính tổng lãi.
perpetual::Rút đều vô hạn::PV=\frac ai\quad(i>0)::Chọn mốc trước lần rút đầu đúng một kỳ.
growth::Tiền trả tăng đều::a_j=a_1(1+g)^{j-1},\quad r=\frac{1+g}{1+i}::Tăng khoản trả theo g, chiết khấu theo i. r là công bội của dãy hiện giá.
compare::Mức thay đổi::\Delta X=X_1-X_0::So cùng mốc, cùng đơn vị. Kết quả âm nghĩa là giảm.
`
);
defineRules(
  'Chương 2 · Đạo hàm, cận biên và tối ưu một biến',
  T`
slope::Đường thẳng qua một điểm::q-q_0=\frac{\Delta q}{\Delta p}(p-p_0)::Giá giảm thì Δp âm. Độ dốc là lượng thay đổi chia giá thay đổi.
profit::Lợi nhuận::R=pq,\qquad \Pi=R-C::Đổi tiền về cùng đơn vị, trừ cả chi phí cố định.
peak::Cực đại trên miền xét::f'(x_*)=0,\quad f''(x)<0::Đủ nếu đạo hàm cấp hai âm trên cả khoảng và nghiệm thuộc khoảng. Trên đoạn kín cần xét cả hai đầu nếu điều kiện này không thỏa.
low::Cực tiểu trên miền xét::f'(x_*)=0,\quad f''(x)>0::Kiểm tra đạo hàm cấp hai dương trên miền và nghiệm hợp lệ.
edge::Cực trị trên đoạn::x\in\{a,b\}\cup\{x\in(a,b):f'(x)=0\}::Với hàm liên tục trên đoạn, khả vi trong khoảng, so sánh giá trị ở các điểm này.
sign::Cực đại theo dấu::f':\quad +\quad0\quad -::Trên toàn miền xét, tăng trước rồi giảm sau cho giá trị lớn nhất.
elastic::Co giãn::E_f(x)=\frac{x f'(x)}{f(x)},\quad f(x)\ne0::Đề hỏi cầu theo giá thì x là giá, f là lượng cầu. Giữ dấu khi diễn giải.
percent::Thay đổi tương đối::\frac{\Delta f}{f}\approx E_f(x)\frac{\Delta x}{x}::Nhân E với mức thay đổi tính theo phần trăm.
diff::Vi phân::\Delta f\approx f'(x_0)\Delta x::Nhân đạo hàm tại mốc cũ với phần tăng. Muốn dự báo mức mới phải cộng lại mức cũ.
powerD::Đạo hàm lũy thừa::(u^r)'=ru^{r-1}u'::Giữ hệ số, hạ số mũ, giảm mũ một đơn vị rồi nhân đạo hàm bên trong.
expD::Đạo hàm hàm mũ::(e^u)'=u'e^u::Phần mũ giữ nguyên. Đừng quên hệ số của biến trong số mũ.
logD::Đạo hàm logarit::(\ln u)'=\frac{u'}u,\quad u>0::Lấy đạo hàm của phần trong chia chính phần đó.
product::Đạo hàm tích::(uv)'=u'v+uv'::Đạo hàm lần lượt từng thừa số. Cộng hai tích.
inventory::Tồn kho tối ưu::C=A/q+Bq+F,\quad q_*=\sqrt{A/B}::Chỉ dùng khi A, B và q dương. Kiểm tra miền cho phép và tính tiền bằng C.
`
);
defineRules(
  'Chương 2 · Định nghĩa 2.8–2.9',
  T`
taylor::Đa thức Taylor::P_n(x)=\sum_{j=0}^n\frac{f^{(j)}(a)}{j!}(x-a)^j::a là tâm. Bậc n cần hàm gốc và n đạo hàm. Nếu a bằng 0 thì đây là đa thức Maclaurin.
approx::Thay đối số gần tâm::f(a+h)\approx P_n(a+h),\quad h=x-a::Tìm x sao cho f(x) khớp biểu thức cần tính. Chỉ làm tròn ở cuối.
`
);
defineRules(
  'Chương 3 · Nguyên hàm, tích phân xác định và ứng dụng',
  T`
total::Từ cận biên đến hàm tổng::C(q)=C(q_0)+\int_{q_0}^q MC(t)\,dt::C′ bằng MC. Nếu lấy nguyên hàm bất định thì thêm K và dùng dữ kiện để tìm K.
delta::Biến động chính xác::F(b)-F(a)=\int_a^b F'(t)\,dt::Tích phân của tốc độ thay đổi cho mức tăng, chưa bao gồm giá trị gốc.
equil::Cân bằng::p_D(q_*)=p_S(q_*)=p_*::Chọn nghiệm thỏa điều kiện về giá, lượng và miền đề bài.
cs::Thặng dư tiêu dùng::CS=\int_0^{q_*}(p_D(q)-p_*)\,dq::Cầu trừ giá mua. Nếu giá đã ấn định thì dùng lượng thực mua.
ps::Thặng dư sản xuất::PS=\int_0^{q_*}(p_*-p_S(q))\,dq::Giá bán trừ toàn bộ hàm cung.
wtp::Mức sẵn lòng trả::W(Q)=\int_0^Q p_D(q)\,dq::Cận trên là lượng giao dịch.
paid::Chi phí mua thực tế::T=pQ,\quad CS=W(Q)-T::Nếu đơn giá thay đổi theo lô thì cộng tiền từng lô.
sub::Đổi biến::u=g(x),\quad du=g'(x)\,dx::Cận dưới mới là g(a), cận trên mới là g(b). Giữ thứ tự dù hàm giảm.
parts::Tích phân từng phần::\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du::Đạo hàm u, lấy nguyên hàm dv. Phần còn lại cần dễ tính hơn.
intPow::Nguyên hàm lũy thừa::\int u^r\,du=\frac{u^{r+1}}{r+1}+C\quad(r\ne-1)::Tăng mũ 1 rồi chia cho số mũ mới.
intLog::Nguyên hàm nghịch đảo::\int\frac{du}u=\ln\lvert u\rvert+C::Khi mũ bằng −1 thì dùng logarit. Kiểm tra mẫu khác 0 trên đoạn.
intExp::Nguyên hàm hàm mũ::\int e^{kx}\,dx=\frac{e^{kx}}k+C\quad(k\ne0)::Chia cho đạo hàm của số mũ tuyến tính.
cos::Nguyên hàm cos::\int\cos(kx)dx=\frac{\sin(kx)}k+C\quad(k\ne0)::Máy tính dùng RAD khi cận có π.
sin::Nguyên hàm sin::\int\sin(kx)dx=-\frac{\cos(kx)}k+C\quad(k\ne0)::Dấu trừ xuất hiện vì đạo hàm của cos là âm sin.
atan::Nguyên hàm arctan::\int\frac{du}{a^2+u^2}=\frac1a\arctan\frac ua+C\quad(a>0)::Lấy a bằng căn bậc hai của số hạng không đổi.
eval::Newton–Leibniz::\int_a^b f(x)\,dx=F(b)-F(a),\quad F'=f::Thế cận trên rồi trừ toàn bộ giá trị ở cận dưới.
imp::Cận trên vô hạn::I=\lim_{b\to+\infty}\int_a^b f(x)\,dx::Giới hạn hữu hạn thì hội tụ. Nếu giới hạn vô hạn hoặc không tồn tại thì phân kỳ.
ptest::Tích phân mẫu::\int_1^\infty\frac{dx}{x^p}\ \text{hội tụ}\iff p>1::p bằng 1 vẫn phân kỳ. Chỉ dùng tiêu chuẩn này ở đuôi vô hạn.
`
);
defineRules(
  'Bài giảng 4.1 §4.3–4.4 và 4.2 §4.2–4.3 · Gauss, Kronecker–Capelli',
  T`
matrix::Ma trận bổ sung::AX=B\quad\longrightarrow\quad (A\mid B)::Cố định thứ tự ẩn. Thiếu một ẩn thì điền 0, vế phải đặt sau vạch.
swap::Đổi dòng::d_i\leftrightarrow d_j::Ưu tiên phần tử trụ 1 hoặc −1. Nếu trụ bằng 0 thì tìm dòng dưới có phần tử khác 0 ở cột đó.
scale::Nhân một dòng::d_i\leftarrow c\,d_i,\quad c\ne0::Nhân mọi ô kể cả vế phải. Phép này làm định thức nhân c.
elim::Khử một ô::d_i\leftarrow d_i+k d_j,\quad k=-\frac{a_{ic}}{a_{jc}}::Ở cột c, lấy số đối của ô cần khử chia cho trụ khác 0. Ví dụ trụ −1, cần khử 2, thì k = 2 nên cộng hai lần dòng trụ. Chỉ đổi dòng đích.
rank::Hạng của hệ::r(A)=r(A\mid B)\iff AX=B\ \text{có nghiệm}::Đếm hàng khác 0 sau khi khử. Đếm bên trái vạch trước, rồi đếm cả hàng gồm vế phải.
none::Vô nghiệm::r(A)<r(A\mid B)::Có dòng 0 … 0 bên trái nhưng vế phải khác 0. Ví dụ 0 = 3.
unique::Nghiệm duy nhất::r(A)=r(A\mid B)=n::n là số ẩn. Mỗi ẩn có một trụ.
many::Vô số nghiệm::r(A)=r(A\mid B)=r<n::Có n−r tham số tự do. Chọn ẩn ở cột không có trụ làm tham số, rồi thế ngược.
back::Thế ngược::x_i=\frac{b_i-\sum_{j>i}a_{ij}x_j}{a_{ii}}::Áp dụng với hệ tam giác có trụ khác 0. Từ dòng cuối đi lên, chuyển các hạng đã biết sang phải rồi chia cho trụ.
det::Định thức cấp hai::\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc::Tích đường chéo chính trừ tích đường chéo phụ.
tri::Định thức tam giác::\det U=\prod_i u_{ii}::Cộng bội dòng khác không đổi định thức. Đổi hai dòng đổi dấu. Nhân dòng phải tính lại hệ số.
invert::Khả nghịch::\det A\ne0\iff r(A)=n\quad(A_{n\times n})::Định thức bằng 0 chưa đủ để kết luận vô nghiệm.
inv::Nghịch đảo cấp hai::A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}::Chỉ dùng khi ad−bc khác 0. Dùng X = A⁻¹B để giải.
`
);
defineRules(
  'Bài giảng 4.3 · Trị riêng, chéo hóa và dạng toàn phương',
  T`
eig::Trị riêng::\det(A-\lambda I)=0::Trừ λ ở đường chéo chính. Với cấp hai, tổng hai nghiệm bằng vết và tích bằng định thức.
vector::Vectơ riêng::(A-\lambda I)v=0,\quad v\ne0::Thế từng λ. Chọn ẩn tự do sao cho tránh phân số và kiểm tra hàng còn lại.
normal::Chuẩn hóa::u_i=\frac{v_i}{\sqrt{v_i^Tv_i}}::Kiểm tra tích vô hướng bằng 0 giữa hai cột khác nhau trước khi ghép.
diag::Chéo hóa trực giao::P^TP=I,\quad P^TAP=D,\quad A=PDP^T::A đối xứng, P gồm các cột riêng trực chuẩn. Thứ tự trị riêng trong D khớp thứ tự cột.
power::Lũy thừa::A=PDP^{-1}\Rightarrow A^k=PD^kP^{-1}::Nếu P trực giao thì nghịch đảo bằng chuyển vị. Chỉ nâng các phần tử chéo của D lên lũy thừa.
sequence::Dãy vectơ::v_{n+1}=Av_n\Rightarrow v_n=A^nv_0::Thử n bằng 0 trước để kiểm tra.
quad::Dạng chính tắc::X=PU\Rightarrow Q=X^TAX=\sum_i\lambda_i u_i^2::Tất cả dương thì xác định dương, tất cả âm thì xác định âm. Có cả hai dấu thì không xác định. Có 0 và các số còn lại cùng dấu thì bán xác định tương ứng.
minor::Xét dấu cấp hai::Q=ax^2+2bxy+dy^2,\quad\Delta=ad-b^2::Nếu a dương thì Δ dương cho xác định dương, Δ bằng 0 cho bán xác định dương, Δ âm cho không xác định. Nếu a âm, đảo dương và âm ở hai trường hợp đầu.
circle::Trên đường tròn đơn vị::\min Q=\lambda_{\min},\quad\max Q=\lambda_{\max}::Với x²+y²=1 và A đối xứng. Dấu bằng tại vectơ riêng đơn vị tương ứng.
`
);
defineRules(
  'Ứng dụng · Bài giảng 4.2 và mẫu câu 6',
  T`
market::Cân bằng từng mặt hàng::Q_{Si}=Q_{Di}\quad(i=1,\ldots,n)::Ghép cung và cầu có cùng chỉ số. Khi tìm được giá, thay vào từng hàm cung để lấy lượng.
income::Thu nhập cân bằng::Y=C+I+G,\quad Y_d=Y-T::T là tiền thuế. Nếu thuế tỉ lệ t thì T=tY. Chi tiêu, đầu tư và tiêu dùng cùng đơn vị.
mult::Hệ số nhân::k_G=\frac{\Delta Y}{\Delta G}::Lấy mức tăng chia mức tăng, không chia hai giá trị cuối kỳ.
bill::Tiền hàng::R=\sum_i q_i p_i,\quad L=q_jp_j\frac r{100}::Nếu chỉ hàng j giảm r phần trăm thì chỉ trừ tiền giảm trên hàng đó.
`
);
const rankRules = 'rank none unique many';
const linked = {
  matrix: rankRules + ' swap scale elim',
  elim: rankRules + ' swap scale matrix back',
  swap: rankRules + ' elim scale',
  scale: rankRules + ' elim swap',
  addRow: 'elim swap scale ' + rankRules,
  invert: 'tri det inv ' + rankRules,
  tri: 'invert ' + rankRules,
  vector: 'eig normal diag ' + rankRules,
  parts: 'intExp sin cos intPow eval',
  sub: 'intPow intLog intExp eval',
  imp: 'eval ptest intLog intExp atan',
  minor: 'det quad circle',
  peak: 'edge sign low profit',
  low: 'edge sign peak',
  taylor: 'powerD expD logD approx',
  profit: 'total peak elastic',
  cs: 'equil ps wtp paid intPow eval',
  ps: 'equil cs intPow eval',
  wtp: 'paid cs intExp eval',
  total: 'delta intLog intPow eval',
  delta: 'total eval',
  eval: 'intPow intLog intExp parts sub',
  intLog: 'logD sub eval',
  intExp: 'expD parts sub eval',
  intPow: 'powerD sub eval',
  cos: 'parts sin eval',
  sin: 'parts cos eval',
  save: 'gs fv early interest',
  growth: 'gs pv fv',
  loan: 'gs pv repay',
  rate: 'fv pv save loan',
  early: 'save fv gs',
  pv: 'gs loan fv',
  fv: 'pv save early',
  expD: 'product powerD logD',
  powerD: 'product expD logD',
  elastic: 'percent diff revenue',
  diff: 'elastic percent',
  product: 'expD powerD logD',
  normal: 'vector diag',
  diag: 'normal eig power',
  power: 'diag sequence detPower',
  equil: 'quadratic cs ps',
  quantity: 'wtp paid cs',
  eig: 'quadratic vector diag',
  quadratic: 'equil eig',
  market: 'matrix elim ' + rankRules,
  income: 'matrix elim ' + rankRules,
};
for (const id of (rankRules + ' back').split(' ')) linked[id] = rankRules + ' matrix elim back';
function step(rule, lead, body, note, title) {
  if (!rules[rule]) throw Error(rule);
  return [title || rules[rule].title, body, '', lead, note, rule];
}
const baseSteps = {
  'save-3': 'save:a) Cuối năm 3, A có/fv:Cuối năm 5, A có/save:Cuối năm 5, B có/compare:b) Hiệu hai số dư là',
  'loan-8': 'rate:a) Lãi suất tháng là/loan:Hiện giá trả góp là/compare:b) Chênh lệch là',
  'loan-9': 'save:a) Chọn cuối năm 37 làm mốc./perpetual:Hiện giá tiền rút là/target:b) Để quỹ đủ chi,',
  annuity: 'pv:a) Chọn ngày vay làm mốc./loan:Áp dụng tổng cấp số nhân,/repay:b) Suy ra',
  rent: 'growth:a) Khoản trả cuối năm j được quy về hôm nay./growth:Công bội là/gs:b) Hiện giá bằng',
  producer:
    'total:a) Vì C′ = MC, ta có/profit:Doanh thu và lợi nhuận là/peak:b) Xét cực đại của lợi nhuận./profit:Thay sản lượng tối ưu, ta có/elastic:c) Từ hàm cầu, suy ra',
  retailer:
    'slope:a) Do cầu tuyến tính,/profit:b) Lợi nhuận (nghìn đồng) là/peak:Xét đạo hàm theo giá./profit:Thế giá tối ưu, ta được/elastic:c) Co giãn của cầu là',
  ads: 'profit:a) Lợi nhuận tháng (triệu đồng) là/peak:b) Xét cực đại./profit:Lợi nhuận lớn nhất bằng',
  exponential: 'expD:a) Đạo hàm của cầu là/elastic:Suy ra/product:b) Ta có/sign:Xét dấu đạo hàm.',
  trend:
    'revenue:a) Doanh thu tháng là/product:Lấy đạo hàm, ta có/sign:b) Xét dấu đạo hàm./revenue:Doanh thu lớn nhất bằng',
  stocks:
    'powerD:a) Với q dương, ta có/low:Xét cực tiểu./inventory:Chi phí nhỏ nhất là/elastic:b) Tại mức đã cho,/percent:Ước tính mức thay đổi.',
  margins:
    'compare:a) Quy về nghìn sản phẩm./powerD:Chi phí biên là/diff:Theo vi phân,/elastic:b) Tại sản lượng ban đầu,',
  taylor:
    'taylor:a) Xét hàm số/powerD:Đạo hàm cấp một là/powerD:Lấy tiếp đạo hàm, ta có/taylor:Tại tâm 0,/taylor:Theo công thức Maclaurin,/approx:b) Chọn x sao cho/approx:Thay vào đa thức, ta được',
  equilibrium:
    'equil:a) Tại cân bằng,/equil:Vì lượng không âm,/cs:b) Thặng dư tiêu dùng là/ps:Thặng dư sản xuất là/compare:So sánh, ta có',
  consumer: 'equil:a) Tại giá đã cho,/wtp:b) Tổng mức sẵn lòng trả là/paid:Suy ra thặng dư tiêu dùng.',
  costs: 'total:a) Lấy nguyên hàm của MC./total:Dùng điều kiện ban đầu,/delta:b) Mức tăng chi phí là',
  substitute: 'sub:Đặt biến phụ./sub:Đổi cận./intPow:Khi đó,/eval:Thế cận, ta được',
  trigPart: 'cos:Chọn u và tính v./parts:Theo công thức từng phần,/eval:Thế cận, ta có',
  improper: 'imp:Với b lớn hơn cận dưới, đặt/sub:Ta có/intPow:Suy ra/imp:Cho b tiến tới dương vô cực,',
  eigen:
    'eig:a) Phương trình đặc trưng là/eig:Giải ra ta được/vector:Với trị riêng thứ nhất,/vector:Với trị riêng thứ hai,/normal:Chuẩn hóa và ghép cột./quad:b) Đưa Q về dạng chính tắc./circle:Trên đường tròn đơn vị,',
  power: 'eig:a) Phương trình đặc trưng là/normal:Xét các vectơ riêng./power:b) Ta có/sequence:Suy ra',
  parameter: 'eig:a) Ta có/diag:Chọn các vectơ riêng./minor:b) Xét định thức./circle:c) Với m đã cho,',
  national:
    'income:a) Lập hệ theo thứ tự Y, C, Yd./income:Thế vào phương trình thu nhập./income:Từ đó,/compare:b) Với thuế suất mới,',
  spending: 'income:a) Chuyển vế, ta được/income:Thế C và I vào Y./income:Thế ngược, ta được/mult:b) Khi G tăng,',
};
function attachMethods(e) {
  const m = e.model || {},
    type = m.type;
  if (['invoice', 'systems', 'prices', 'twoPrices'].includes(type)) {
    gaussInContext(e);
    return;
  }
  let rows = baseSteps[type] || baseSteps[e.key];
  if (type === 'deposit')
    rows =
      'rate:a) Gọi a là tiền gửi mỗi kỳ (triệu đồng), i là lãi suất và n là số kỳ./save:Số dư theo mốc gửi cuối kỳ là/' +
      {
        end: 'interest:b) Tiền lãi là',
        start: 'early:Do gửi đầu kỳ,/interest:b) Tiền lãi là',
        both: 'early:Số dư khi gửi đầu kỳ là/compare:b) Chênh lệch là',
        target: 'target:b) Để đạt mục tiêu,/target:Thử hai mức liền kề.',
      }[m.mode];
  if (type === 'byParts')
    rows =
      (m.R ? 'delta:Từ tốc độ thay đổi doanh thu, ta có/' : '') +
      'intExp:Chọn u và tính v./parts:Tích phân từng phần cho/eval:Thế cận, ta được' +
      (m.R ? '/delta:Doanh thu cuối kỳ là' : '');
  if (type === 'parameter' && !m.match)
    rows = 'minor:a) Xét định thức./inv:b) Thay m, ta có/inv:Nhân hai vế với ma trận nghịch đảo,';
  const lines = rows.split('/');
  e.steps.forEach((s, i) => {
    const [id, lead] = lines[i].split(':');
    s[3] = lead;
    s[5] = id;
    if (type === 'taylor' && [1, 2].includes(i))
      s[5] = m.kind === 'exp' ? 'expD' : m.kind === 'ln' && i === 1 ? 'logD' : 'powerD';
    if (type === 'consumer' && i === 0) s[5] = 'quantity';
    if (type === 'trigPart' && i === 0) s[5] = m.cos ? 'cos' : 'sin';
    if (type === 'substitute' && i === 2)
      s[5] = { log: 'parts', simple: 'intLog', exp: 'intExp' }[m.kind] || 'intPow';
    if (type === 'improper') {
      if (i === 2)
        s[5] = ['intPow', 'intPow', 'intPow', 'intExp', 'atan', 'atan', 'intLog', 'intLog', 'intPow', 'intExp'][
          e.i
        ];
      if (i === 1 && e.i >= 7) s[5] = ['intLog', 'intPow', 'intExp'][e.i - 7];
    }
    if (type === 'power' && m.exponent && i === 3) s[5] = 'detPower';
  });
  if (type === 'deposit') {
    e.steps[0][4] += T`|Một kỳ có lãi $${n(m.i * 100, 6)}\%$. Dời dấu phẩy sang trái hai chữ số, $i=${n(m.i * 100, 6)}/100=${n(m.i, 7)}$.`;
    e.steps[1][4] += T`|Đọc tổng từ phải sang trái, số đầu là 1, công bội $${m.r}$. Do đó $r-1=${m.r}-1=${n(m.i, 7)}$. Kiểm tra $${m.r}^{${m.k}}\approx ${n(m.f, 7)}$ rồi trừ 1 trước khi chia.`;
  }
  if (type === 'annuity') {
    e.steps[1][1] = T`@u_1=\frac a{${m.r}},\quad r=\frac{a/${m.r}^2}{a/${m.r}}=\frac1{${m.r}}|` + e.steps[1][1];
    e.steps[1][4] += T`|Mẫu $1-1/${m.r}=(${m.r}-1)/${m.r}=${n(m.i, 6)}/${m.r}$. Chia cho phân số tức nhân nghịch đảo, nên ${m.r.replace('{,}', ',')} ở ngoài triệt tiêu.`;
  }
  if (type === 'margins') {
    e.steps[0][5] = 'units';
    e.steps[1][1] = T`@C'=${n(m.a)}\cdot3q^2-${n(m.b)}\cdot2q+${m.c}\cdot1+0|` + e.steps[1][1];
  }
  if (type === 'costs') {
    const lines = e.steps[0][1].split('|');
    lines.splice(1, 0, T`@=${m.a}\int dq+${m.b}\int\frac{dq}{q+${m.c}}`);
    e.steps[0][1] = lines.join('|');
    e.steps[0][4] += T`|Đặt $u=q+${m.c}$ thì $du=(1+0)dq=dq$. Ta có $\int du/u=\ln\lvert u\rvert+K$. Vì $q\ge0$ nên $q+${m.c}>0$ và bỏ được dấu giá trị tuyệt đối.`;
  }
  if (type === 'power') {
    const lines = e.steps[2][1].split('|'),
      p = T`${m.p}^{${m.k}}`,
      q = T`${m.q}^{${m.k}}`;
    lines.splice(2, 0, T`@=\frac12${mat([p, q], [p, '-' + q])}${mat([1, 1], [1, -1])}`);
    e.steps[2][1] = lines.join('|');
    e.steps[2][4] += T`|Lần nhân đầu, cột 1 nhân $${p}$, cột 2 nhân $${q}$. Lần sau, ô trên trái bằng $${p}\cdot1+${q}\cdot1$, ô trên phải bằng $${p}\cdot1+${q}\cdot(-1)$. Dòng dưới đổi dấu ở số thứ hai.`;
  }
  if (type === 'parameter' && m.match) {
    const lines = e.steps[0][1].split('|');
    lines.splice(1, 0, T`@\iff (${m.a}-\lambda-m)(${m.a}-\lambda+m)=0|@\iff ${m.a}-\lambda=\pm m`);
    e.steps[0][1] = lines.join('|');
  }
  if (type === 'trend') {
    const { A, B, h, k } = m;
    e.steps[1][1] = T`@R'=${A}\left[${h}e^{-${n(k)}t}+(${B}+${h}t)(-${n(k)})e^{-${n(k)}t}\right]|` + e.steps[1][1];
  }
  if (['trend', 'exponential', 'ads'].includes(type)) {
    const cur = e.steps.at(-1);
    const [head, tail] = cur[1].split('|c) ');
    cur[1] = head;
    const [start, more] = cur[4].split(' Ý c ');
    cur[4] = start;
    const note = more.charAt(0).toUpperCase() + more.slice(1);
    if (type === 'ads') {
      cur[0] = 'Thay mức chi tối ưu';
      e.steps.push(
        step(
          'diff',
          'c) Tại mức chi ban đầu bằng 0,',
          T`@\Pi'(0)=${m.d}-${n(2 * m.h)}\cdot0=${m.d}|@\Delta\Pi\approx\Pi'(0)\Delta x=${m.d}\Delta x|${tail}`,
          note
        )
      );
    } else if (type === 'exponential') {
      e.steps.push(step('elastic', 'c) ' + tail.split('|')[0], tail.split('|').slice(1).join('|'), note));
    } else {
      e.steps.push(
        step(
          'relative',
          'c) Khi t vượt mốc tối ưu,',
          T`@\frac{R'}{R}=\frac{${m.h}-${n(m.k)}(${m.B}+${m.h}t)}{${m.B}+${m.h}t}|@=\frac{${m.h}}{${m.B}+${m.h}t}-${n(m.k)}<0|${tail}`,
          note
        )
      );
    }
  }
  if (type === 'eigen') {
    e.steps[1][5] = 'quadratic';
    [m.lo, m.hi].forEach((l, i) => {
      const u = i ? -m.y : m.x,
        v = i ? m.x : m.y;
      const eq = asSystem(
        [
          [m.a - l, m.b, 0],
          [m.b, m.d - l, 0],
        ],
        ['x', 'y']
      );
      const den = Math.abs(m.b),
        num = (l - m.a) * Math.sign(m.b);
      e.steps[i + 2][3] = T`Với $\lambda_${i + 1}=${l}$, ta có`;
      e.steps[i + 2][1] =
        T`@${mat([m.a - l, m.b], [m.b, m.d - l])}${vec('x', 'y')}=${vec(0, 0)}\iff ${eq}|@${m.b}y=${l - m.a}x\Rightarrow y=${fraction(num, den)}x|Chọn $x=${u}$, suy ra $y=${fraction(num, den)}\cdot(${u})=${v}$.|@v_${i + 1}=${vec(u, v)}`;
    });
    e.steps[4][1] = e.steps[4][1].replace(
      '@P=',
      T`@u_1=\frac{v_1}{\sqrt{${m.norm}}},\quad u_2=\frac{v_2}{\sqrt{${m.norm}}}|@P=`
    );
  }
  if (type === 'national') {
    const { k, t, t2, B, C0, I0, G } = m;
    for (const [i, rate] of [
      [1, t],
      [3, t2],
    ]) {
      const z = 1 - rate;
      e.steps[i][1] =
        T`@Y_d=(1-${n(rate, 5)})Y=${n(z, 5)}Y|@C=${C0}+${n(k)}(${n(z, 5)}Y)=${C0}+${n(k * z, 5)}Y|@Y=${C0}+${n(k * z, 5)}Y+${I0}+${G}|@Y-${n(k * z, 5)}Y=${B}|@${n(1 - k * z, 5)}Y=${B}\Rightarrow Y=\frac{${B}}{${n(1 - k * z, 5)}}\approx ${n(B / (1 - k * z))}` +
        (i === 3 ? '|' + e.steps[i][1].split('|').at(-1) : '');
    }
  }
  if (type === 'producer') {
    e.steps[0][1] = e.steps[0][1].replace(
      '|@C(q)=',
      T`|@C(q)=\int (${m.c}+${m.h === 1 ? '' : m.h}q)\,dq=${m.c}q+${m.h === 1 ? '' : m.h}\frac{q^2}{2}+K|@C(q)=`
    );
    e.steps[2][1] =
      T`@\Pi'=${m.d}-2\cdot ${n(m.B)}q=${m.d}-${2 * m.B}q|@\Pi'=0\iff ${2 * m.B}q=${m.d}\Rightarrow ` +
      e.steps[2][1].split('\\Rightarrow').at(-1);
    e.steps[4][1] = T`@p=${m.A}-${m.b}q\iff ${m.b}q=${m.A}-p|` + e.steps[4][1];
  }
  if (type === 'equilibrium') {
    const h = m.b / m.c,
      d = (m.A - m.s) / m.c;
    e.steps[0][1] =
      [...new Set(e.steps[0][1].split('\\iff')[0].split('|'))].join('|') +
      T`|@\Delta=${h}^2-4(1)(-${d})=${h * h + 4 * d}|@q=\frac{-${h}\pm ${Math.sqrt(h * h + 4 * d)}}2\Rightarrow q_1=${m.q},\quad q_2=-${m.q + h}`;
  }
  if (type === 'byParts' || type === 'trigPart') {
    const z = type === 'trigPart' ? 0 : m.R ? 1 : 0;
    const x = m.x || 'x',
      fn = m.func || T`e^{${m.m}}`,
      v = m.v || T`${m.factor}e^{${m.m}}`;
    e.steps[z][1] = T`@u=${x},\quad dv=${fn}\,d${x}|@du=d${x},\quad v=\int ${fn}\,d${x}=${v}`;
    if (type === 'trigPart')
      e.steps[1][1] = e.steps[1][1].replace(
        '|@I=',
        T`|@I=\left[x\left(${v}\right)\right]_0^{${m.top}}-\int_0^{${m.top}}(${v})dx|@I=`
      );
  }
}
defineRules(
  'Bài giảng 4.1 · Định thức',
  T`
detPower::Định thức lũy thừa::\det(A^k)=(\det A)^k::Tính định thức trước, nâng lên lũy thừa sau.
`
);

defineRules(
  'Công thức áp dụng · Chương 2 và 3',
  T`
average::Chi phí bình quân::AC(q)=C(q)/q,\quad q>0::Chia tổng chi phí cho sản lượng, giữ cả phần chi phí cố định.
tax::Thuế mỗi đơn vị::p_D(q)-p_S(q)=t::Giá mua bằng giá bán ròng cộng thuế. Tổng thuế bằng t nhân lượng giao dịch.
cap::Giới hạn giao dịch::Q=\min(Q_D,Q_S)::Nếu giá bị ấn định và không có mua dự trữ, giao dịch bằng bên ít hơn.
limitRatio::So sánh giới hạn::\lim_{x\to\infty}f(x)/g(x)=L,\quad 0<L<\infty::Với hai hàm không âm từ một mốc trở đi, hai tích phân cùng hội tụ hoặc cùng phân kỳ.
`
);
defineRules(
  'Chương 1 · Mục 1.3 và hàm mũ',
  T`
seqLimit::Giới hạn lũy thừa::\lvert r\rvert<1\Rightarrow\lim_{n\to\infty}r^n=0::Đưa cơ số lớn nhất ra ngoài rồi rút gọn.
expeq::So sánh số mũ::e^u=e^v\iff u=v::Chia cả hai vế cho hệ số đứng trước e trước khi so số mũ.
`
);

defineRules(
  'Công thức áp dụng · Chương 2 và 3',
  T`
revenue::Doanh thu::R=pQ::Lấy đơn giá nhân lượng bán cùng kỳ.
quantity::Lượng mua tại giá cho trước::p_D(q_0)=p_0,\quad q_0\ge0::Thay giá đã biết vào hàm cầu rồi giải theo lượng. Kiểm tra miền giá trị.
`
);
defineRules(
  'Đại số cơ bản · Dùng khi giải phương trình bậc hai',
  T`
quadratic::Nghiệm bậc hai::\begin{gathered}ax^2+bx+c=0,\quad a\ne0\\\Delta=b^2-4ac,\quad x_{1,2}=\frac{-b\pm\sqrt\Delta}{2a}\end{gathered}::Khi Δ âm, phương trình vô nghiệm thực. Δ bằng 0 cho nghiệm kép. Khi Δ dương, tính cả dấu cộng và dấu trừ.
`
);

defineRules(
  'Công thức áp dụng · Chương 1 và 2',
  T`
units::Đổi đơn vị::q_{\text{nghìn}}=\frac{q_{\text{đơn vị}}}{1000}::Đổi cả sản lượng ban đầu và phần tăng về đơn vị của biến trong hàm.
relative::Tốc độ tăng tương đối::R=pQ\ \Rightarrow\ \frac{R'}R=\frac{p'}p+\frac{Q'}Q::Khi p và Q dương, chia đạo hàm của tích cho tích ban đầu rồi rút gọn.
threshold::Tìm khoản tối thiểu::F=Ka\ge M\iff a\ge M/K,\quad K>0::K là tổng các hệ số tích lũy của một đồng. Chỉ làm tròn sau khi chia.
`
);
defineRules(
  'Bài giảng 4.1 và 4.2 · Biến đổi sơ cấp',
  T`
addRow::Tạo trụ đơn giản::d_i\leftarrow d_i+k d_j,\quad i\ne j::Muốn tạo số t ở cột c, chọn k bằng t trừ ô hiện tại, rồi chia hiệu cho phần tử khác 0 của dòng j tại cột c.
`
);

defineRules(
  'Chương 2 · Tính đơn điệu và điều kiện biên',
  T`
increasing::Hàm tăng trên đoạn::f'>0\ \Rightarrow\ \max_{[a,b]} f=f(b)::Trên đoạn xét, đạo hàm dương trong khoảng và hàm liên tục ở hai đầu. Chọn đầu phải.
decreasing::Hàm giảm đến biên phải::f'<0\ \Rightarrow\ \min_{(0,b]} f=f(b)::Khi hàm giảm trên toàn miền và liên tục tại b, giá trị nhỏ nhất đạt ở đầu phải.
squareBound::Bất đẳng thức bình phương::u^2\le a^2\iff -a\le u\le a\quad (a\ge0)::Lấy cả hai đầu. Cộng cùng một số cho ba vế để tách ẩn.
`
);
