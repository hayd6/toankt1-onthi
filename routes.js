'use strict';
// Independent mini problems. The numbers here never enter the exercise's trace graph.
const swaps = {
  save: [
    'Gửi 3 triệu cuối mỗi năm, 2 năm, lãi 5%/năm.',
    'Mỗi lần gửi thay bằng 3, số kỳ thay bằng 2. Chia 5 cho 100 rồi cộng 1 được 1,05.',
    'T=3(1{,}05)+3=6{,}15',
    'Khoản đầu hưởng một kỳ, khoản cuối chưa hưởng lãi. Nếu cả hai gửi đầu kỳ, nhân cả tổng với 1,05.',
  ],
  loan: [
    'Vay 21 triệu, trả đều vào cuối 2 năm, lãi 10%/năm.',
    'Gọi mỗi khoản trả là m. Đưa khoản thứ nhất về hôm nay bằng cách chia 1,1. Khoản thứ hai chia hai lần.',
    '21=\\frac m{1{,}1}+\\frac m{1{,}1^2}\\Rightarrow 25{,}41=2{,}1m\\Rightarrow m=12{,}1',
    'Nhân cả hai vế với 1,21 để bỏ mẫu. Kiểm tra sau năm đầu còn 21 × 1,1 − 12,1 = 11. Năm sau 11 × 1,1 vừa đủ trả.',
  ],
  profit: [
    'Giá bằng 50 − 2Q, tổng chi phí bằng 10Q + 30. Tìm lượng tối ưu.',
    'Nhân giá với Q rồi trừ cả chi phí. Lấy 50 trừ 10 được 40. Hạ mũ 2 nhân với −2 được −4.',
    '\\pi=40Q-2Q^2-30,\\quad\\pi’=40-4Q=0\\Rightarrow Q=10',
    'Thử tại 9 và 11 vì hai số này nằm hai bên nghiệm duy nhất 10. Đạo hàm lần lượt là 4 và −4, nên lợi nhuận tăng rồi giảm.',
  ],
  elastic: [
    'Lượng cầu Q = 80 − 2P. Xét giá 10.',
    'Thay 10 vào P được 80 − 20 = 60. Đạo hàm theo giá bằng hệ số −2.',
    '\\varepsilon=Q’(P)\\frac P Q=(-2)\\frac{10}{60}=-\\frac13',
    'Giá nằm trên, lượng nằm dưới vì đề hỏi lượng theo giá. Giá tăng 3% thì lượng giảm xấp xỉ 1%.',
  ],
  stock: [
    'Chi phí là 100/Q + 4Q + 7 với Q dương.',
    'Lấy 100 từ tử số, 4 từ trước Q. Hằng số 7 có đạo hàm bằng 0.',
    'TC’=-\\frac{100}{Q^2}+4=0\\Rightarrow Q^2=25\\Rightarrow Q=5',
    'Bỏ −5 vì lượng dương. Thử 4 và 6 vào tử 4Q² − 100 được −36 và 44. Chi phí giảm rồi tăng.',
  ],
  margin: [
    'C = 2Q² + 3Q + 8. Tăng từ 4 lên 4,1.',
    'Lấy mốc cũ 4 để tính đạo hàm. Phần tăng là 4,1 − 4 = 0,1.',
    'C’(4)=2\\cdot2\\cdot4+3=19,\\quad dC=19\\cdot0{,}1=1{,}9',
    'Đây là mức tăng gần đúng. Nếu hỏi chính xác, tính C(4,1) − C(4) = 53,92 − 52 = 1,92.',
  ],
  taylor: [
    'Dùng Taylor bậc 2 tại 4 để tính căn của 4,2.',
    'Tâm là 4, độ lệch là 4,2 − 4 = 0,2. Với hàm căn, giá trị tại tâm là 2, đạo hàm là 1 chia 4, đạo hàm cấp hai là −1 chia 32.',
    '\\sqrt{4{,}2}\\approx2+\\frac14(0{,}2)+\\frac{-1/32}{2!}(0{,}2)^2=2{,}049375',
    'Giữ 2! vì đây là hạng bậc hai. Khi tâm khác 0 phải dùng độ lệch, không lấy 4,2 làm cơ số.',
  ],
  surplus: [
    'Cầu 20 − Q, cung 4 + Q. Tính thặng dư.',
    'Cho hai giá bằng nhau. Chuyển 4 sang trái được 16, chuyển −Q sang phải được 2Q. Vậy Q = 8 và P = 12.',
    'CS=\\int_0^8(20-Q-12)dQ=32,\\quad PS=\\int_0^8(12-4-Q)dQ=32',
    'Cận trên lấy lượng 8. Với cầu lấy hàm trừ giá, với cung lấy giá trừ hàm. Cả hai tam giác có đáy 8 và chiều cao 8.',
  ],
  willing: [
    'Giá cầu 30 − 2Q, bán giá 20.',
    'Giải 30 − 2Q = 20 được Q = 5. Dùng 5 làm cận trên và 20 làm giá thực trả.',
    'W=[30Q-Q^2]_0^5=150-25=125,\\quad CS=125-20\\cdot5=25',
    'Nếu chỉ hỏi sẵn lòng trả thì dừng ở 125. Khoản 100 là tiền thật sự trả.',
  ],
  cost: [
    'Chi phí biên 4 + 2Q, biết C(2) = 30.',
    'Lấy nguyên hàm được 4Q + Q² + K. Thay 2 vào mọi Q và đặt cả biểu thức bằng 30.',
    '30=4\\cdot2+2^2+K\\Rightarrow K=18,\\quad C(Q)=4Q+Q^2+18',
    'Chi phí cố định là C(0) = 18. Chỉ khi đề cho C(0) mới chép ngay giá trị đó vào K.',
  ],
  sub: [
    'Tính tích phân từ 1 đến 2 của x nhân căn của 3 + x².',
    'Đặt t = 3 + x², suy ra dt = 2x dx. Chia hai vế cho 2 để thay x dx. Cận 1 thành 4, cận 2 thành 7.',
    '\\frac12\\int_4^7\\sqrt t\\,dt=\\frac13[t^{3/2}]_4^7=\\frac{7\\sqrt7-8}3',
    'Hệ số một phần ba do lấy một nửa nhân với hai phần ba. Đã đổi cận thì thế 7 và 4 trực tiếp vào t.',
  ],
  parts: [
    'Tính tích phân của x nhân e mũ 3x từ 0 đến 1.',
    'Nhất log, nhì đa, tam lượng, tứ mũ. Đa thức x đứng trước hàm mũ nên chọn u = x, du = dx. Lấy nguyên hàm phần mũ phải chia 3.',
    'v=\\frac{e^{3x}}3,\\quad I=\\left[\\frac{xe^{3x}}3-\\frac{e^{3x}}9\\right]_0^1=\\frac{2e^3+1}9',
    'Lần lấy nguyên hàm thứ hai lại chia 3 nên mẫu là 9. Cận dưới cho −1 phần 9, trừ số âm thành cộng.',
  ],
  improper: [
    'Đổi cận dưới thành 2 và hàm thành x mũ −3.',
    'Thay vô cực bằng b. Tăng mũ −3 lên −2 và chia cho −2.',
    '\\lim_{b\\to\\infty}\\left[-\\frac1{2x^2}\\right]_2^b=\\lim_{b\\to\\infty}\\left(-\\frac1{2b^2}+\\frac18\\right)=\\frac18',
    'Số 8 bằng 2 nhân 2 bình phương. Giới hạn hữu hạn nên hội tụ. Nếu thay bằng một trên x thì nguyên hàm log tăng vô hạn.',
  ],
  eigen: [
    'Chuẩn hóa vectơ có tọa độ trên 3, dưới −4.',
    'Đặt 3 vào ô đầu dưới căn và −4 vào ô sau. Giữ nguyên hai mũ 2, đặt số âm trong ngoặc.',
    '\\lVert v\\rVert=\\sqrt{3^2+(-4)^2}=5,\\quad e=\\binom{3/5}{-4/5}',
    'Chia cả hai tọa độ cho 5. Kiểm tra bình phương hai tọa độ mới cộng lại bằng 1.',
  ],
  power: [
    'Hai ô chéo bằng 5 và hai ô ngoài bằng 2.',
    'Giữ cột (1, 1) cho tổng 5 + 2 và cột (1, −1) cho hiệu 5 − 2. Mỗi cột đều phải chia cho căn 2.',
    'D=\\begin{pmatrix}7&0\\\\0&3\\end{pmatrix},\\quad A^2=\\frac12\\begin{pmatrix}49+9&49-9\\\\49-9&49+9\\end{pmatrix}',
    'Số 49 là 7 bình phương, 9 là 3 bình phương. Hai ô chéo bằng 29 và hai ô ngoài bằng 20.',
  ],
  param: [
    'Xét xác định dương cho 3x² + 2mxy + 12y².',
    'Đặt 3 và 12 lên đường chéo. Chia hệ số 2m của xy cho 2, ghi m vào cả hai ô ngoài.',
    '\\Delta_1=3>0,\\quad\\Delta_2=3\\cdot12-m^2>0\\iff -6<m<6',
    'Hai đầu ±6 cho định thức bằng 0 nên loại. Nếu hệ số xy chỉ là m thì mỗi ô ngoài nhận một nửa m.',
  ],
  rank: [
    'Xét x + y = 3 và 2x + my = b.',
    'Trụ là 1, ô cần xóa là 2. Lấy −2 chia 1 được −2, cộng −2 lần dòng đầu vào dòng sau, kể cả sau vạch.',
    '\\left(\\begin{array}{rr|r}1&1&3\\\\2&m&b\\end{array}\\right)\\to\\left(\\begin{array}{rr|r}1&1&3\\\\0&m-2&b-6\\end{array}\\right)',
    'Nếu m khác 2 thì hai trụ cho nghiệm duy nhất. Khi m = 2, b = 6 cho vô số nghiệm, b khác 6 cho vô nghiệm.',
  ],
  market: [
    'Cung 2P − 3 và cầu 15 − P.',
    'Đặt cung bằng cầu. Cộng P vào hai vế để gom giá, cộng 3 để gom số.',
    '2P-3=15-P\\Rightarrow 3P=18\\Rightarrow P=6,\\quad Q=2\\cdot6-3=9',
    'Thử lại cầu 15 − 6 = 9. Nếu có nhiều giá, mỗi hàng hóa cho một dòng, các cột giá phải cùng thứ tự.',
  ],
  income: [
    'C = 40 + 0,6Y, I = 30, G = 10.',
    'Thế ba biểu thức vào Y = C + I + G. Cộng các số tự định 40 + 30 + 10 được 80.',
    'Y=80+0{,}6Y\\Rightarrow (1-0{,}6)Y=80\\Rightarrow Y=200',
    'Số 1 là hệ số ẩn trước Y bên trái. Nếu tăng G thêm 4, thu nhập tăng 4 chia 0,4 bằng 10.',
  ],
  shop: [
    'Hai món A và một B giá 70. Một A và một B giá 45.',
    'Gọi đơn giá là x, y. Viết giá theo thứ tự A rồi B. Trừ dòng sau khỏi dòng đầu để mất y.',
    '2x+y=70,\\quad x+y=45\\Rightarrow x=70-45=25,\\quad y=45-25=20',
    'Nếu chỉ B giảm 10%, lấy 20 nhân 0,9 được 18. Kiểm tra hóa đơn cũ bằng giá gốc.',
  ],
};
function changedTask(e) {
  const [q, start, tex, end] = swaps[e.id];
  return `<details class="changeExample"><summary>Thử đổi đề · Ví dụ riêng</summary><p><b>${q}</b></p><ol><li>${start}</li><li class="eq">${math(tex.replaceAll('’', "'").replaceAll('-1/32', '-\\frac{1}{32}').replaceAll('3/5', '\\frac35').replaceAll('4/5', '\\frac45'), true)}</li><li>${end}</li></ol></details>`;
}
const fieldNames = {
  deposit:
    'a tiền gửi mỗi kỳ|i lãi suất sau khi chia 100|k số kỳ|target số tiền mục tiêu|S tổng cuối kỳ|early tổng đầu kỳ',
  annuity: 'P vốn vay|i lãi một kỳ|k số lần trả|a tiền mỗi lần trả',
  rent: 'a khoản thuê đầu|g mức tăng mỗi kỳ|i lãi chiết khấu|k số kỳ|r công bội sau chiết khấu',
  producer:
    'A số đầu của giá cầu|b hệ số giảm giá|c phần hằng của chi phí biên|h hệ số Q của chi phí biên|F chi phí cố định|d hệ số Q sau khi trừ chi phí|B độ lớn hệ số Q² trong lợi nhuận|q lượng tối ưu|p giá ứng với lượng tối ưu|l lợi nhuận tối đa',
  retailer:
    'p0 giá ban đầu|q0 lượng ban đầu|step mức giảm giá|gain lượng tăng|c giá vốn mỗi món|F chi phí cố định theo triệu|b lượng tăng chia mức giảm giá|A lượng tại giá bằng 0|p giá tối ưu|q lượng bán tương ứng|l lợi nhuận tối đa',
  ads: 'A lượng khi chưa quảng cáo|b hệ số x của lượng bán|c độ lớn hệ số x²|F chi phí cố định|limit trần chi quảng cáo|x mức chi tối ưu|l lợi nhuận tối đa',
  exponential: 'A lượng khi giá bằng 0|k độ lớn hệ số giá trong mũ|p0 giá cần xét|z giá tối ưu',
  trend:
    'A giá lúc đầu|k tốc độ giảm trong mũ|B lượng ban đầu|h lượng tăng mỗi tháng|t thời điểm cực đại|q lượng tại cực đại',
  stocks:
    'A tử của hạng chia cho Q|B hệ số nhân Q|F chi phí cố định|q lượng tại điểm khảo sát|r phần trăm thay đổi|z lượng tối ưu|cost chi phí tại điểm xét|m chi phí biên tại điểm xét',
  margins:
    'a hệ số bậc ba|b độ lớn hệ số bậc hai|c hệ số bậc nhất|F chi phí cố định|q lượng cũ sau đổi đơn vị|d phần tăng sau đổi đơn vị|r mức tăng theo phần trăm|m đạo hàm tại lượng cũ|C chi phí tại lượng cũ',
  taylor: 'x giá trị thay vào đa thức tại tâm 0|k bậc cần giữ|places số chữ số thập phân',
  equilibrium:
    'A giá cầu tại lượng 0|s giá cung tại lượng 0|q lượng cân bằng|p giá cân bằng|cs thặng dư tiêu dùng|ps thặng dư sản xuất',
  consumer:
    'A giá cầu lúc lượng bằng 0|p giá đề cho|d mẫu của hạng bình phương|q lượng tìm từ giá|W tổng sẵn lòng trả|paid giá nhân lượng',
  costs:
    'a phần hằng trong chi phí biên|b tử của phân thức|c số cộng với Q ở mẫu|F chi phí tại 0|x sản lượng cũ|y sản lượng mới',
  substitute: 'a số cộng với x²|b cận trên cũ|end cận trên mới',
  byParts: 'k hệ số của x trong mũ|b cận trên|den nghịch đảo hệ số mũ',
  trigPart: 'k hệ số của x trong góc',
  eigen:
    'a ô trên trái|b ô ngoài đường chéo|d ô dưới phải|trace tổng hai ô chéo|det tích hai ô chéo trừ bình phương ô ngoài|gap căn của biệt thức|lo trị riêng nhỏ|hi trị riêng lớn|norm tổng bình phương hai tọa độ',
  power:
    'a ô chéo của A|b ô ngoài của A|p tổng hai số cùng hàng|q hiệu ô chéo và ô ngoài|x tọa độ trên ban đầu|y tọa độ dưới ban đầu|u nửa tổng hai tọa độ|v nửa hiệu hai tọa độ|exponent số mũ đề cho',
  parameter: 'a hệ số x²|d hệ số y²|m giá trị m ở ý thay số|r tích hai ô chéo|det định thức sau thay m',
  systems:
    'a hàng 1 cột 2|b hàng 2 cột 3|m tham số ở ý giải hệ|p vế phải dòng 1|q vế phải dòng 2|s vế phải dòng 3|x nghiệm thứ nhất|y nghiệm thứ hai|z nghiệm thứ ba',
  prices: 'L vế phải dòng 1|M vế phải dòng 2|N vế phải dòng 3|p giá thứ nhất|q giá thứ hai|r giá thứ ba',
  twoPrices:
    'L vế phải dòng 1|M vế phải dòng 2|x giá đầu tiên|y giá thứ hai|newX giá mới thứ nhất|newY giá mới thứ hai',
  national:
    'C0 tiêu dùng tự định|I0 đầu tư|G chi chính phủ|k hệ số tiêu dùng|t thuế suất cũ|t2 thuế suất mới|B tổng chi tự định|Y thu nhập cân bằng|d thu nhập sau thuế|C tiêu dùng tại cân bằng|newY thu nhập mới',
  spending:
    'a phần hằng của tiêu dùng|b phần hằng của đầu tư|k hệ số Y trong tiêu dùng|h hệ số Y trong đầu tư|G chi chính phủ|increase mức tăng chi|m hệ số Y sau chuyển vế|base tổng các hằng số|y thu nhập cân bằng',
  invoice:
    'A tổng hóa đơn 1|B tổng hóa đơn 2|C tổng hóa đơn 3|x đơn giá A|y đơn giá B|z đơn giá C|a số món A mua sau|b số món B mua sau|c số món C mua sau|r phần trăm giảm giá|full tổng trước giảm|cut tiền được giảm',
};
const routeHints = {
  rate: 'Lấy số đứng trước % chia 100. Cộng 1 để được hệ số nhân sau một kỳ.',
  sumQ: 'Khoanh số hạng đầu, lấy hạng sau chia hạng trước để tìm công bội. Số mũ trong công thức tổng đếm số khoản, kể cả khoản không sinh lãi.',
  interest: 'Đưa các khoản về cùng đơn vị. Tiền lãi là phần chênh giữa tổng thu và tổng tiền đã bỏ ra.',
  present: 'Đếm số kỳ từ hôm nay đến ngày trả. Mỗi kỳ đi lùi chia thêm một lần cho 1 cộng lãi suất.',
  payment: 'Giữ nguyên tiền vay bên trái. Tách số nhân với khoản trả ở vế phải, chia hai vế cho số ấy.',
  amount: 'Chọn cùng mốc thời gian. Số mũ bằng số kỳ khoản tiền thực sự sinh lãi.',
  profit: 'Thế giá vào giá nhân lượng. Khi trừ chi phí, đổi dấu từng hạng trong cả ngoặc.',
  sign: 'Đặt nghiệm đạo hàm và các điểm không xác định theo thứ tự trên trục. Trong mỗi khoảng lấy một điểm thuộc miền đề bài. Giữa hai mốc lấy trung bình, ngoài cùng có thể lùi hoặc tiến 1 nếu vẫn trong miền. Thay vào đạo hàm, điền dấu rồi vẽ mũi tên lên với +, xuống với −.',
  minSign:
    'Thử một lượng dương nhỏ hơn nghiệm và một lượng lớn hơn nghiệm. Thế vào đạo hàm. Dấu âm rồi dương nghĩa là đi xuống rồi đi lên.',
  elastic:
    'Lấy đạo hàm theo biến mà đề cho thay đổi. Nhân với giá trị biến đó rồi chia cho giá trị hàm tại cùng một điểm. Giữ dấu âm nếu có.',
  diff: 'Mức tăng là mới trừ cũ. Lấy đạo hàm tại số cũ nhân mức tăng, không dùng số mới làm điểm thế.',
  powerD: 'Với mỗi lũy thừa, nhân hệ số cũ với số mũ, rồi trừ số mũ đi 1. Đạo hàm của hằng số bằng 0.',
  taylor:
    'Xếp các giá trị tại tâm theo thứ tự hàm, đạo hàm một, hai, ba. Ở hạng thứ k chia cho k! và nhân độ lệch mũ k.',
  approx: 'Lấy điểm cần tính trừ tâm. Thế cùng độ lệch vào mọi lũy thừa và chỉ làm tròn ở cuối.',
  equil: 'Đặt cung bằng cầu. Thử nghiệm vào cả hai hàm để kiểm tra giá trùng nhau và loại lượng không phù hợp.',
  cs0: 'Lấy giá cầu trừ giá thực trả. Dùng lượng mua làm cận trên, không dùng giá làm cận.',
  ps0: 'Lấy giá nhận được trừ giá cung. Cận trên lấy lượng giao dịch.',
  wtp: 'Lấy hàm giá cầu làm hàm dưới dấu tích phân. Muốn tìm thặng dư mới trừ tiếp tiền đã trả.',
  total: 'Nếu đề cho chi phí biên, lấy nguyên hàm rồi dùng chi phí tại lượng đã biết để tìm hằng số.',
  sub: 'Khoanh cụm chọn làm biến mới, đạo hàm cả cụm rồi cô lập phần có dx. Thay lần lượt cận cũ vào cụm vừa khoanh.',
  parts:
    'Ghi riêng u và dv. Đạo hàm u để có du, lấy nguyên hàm dv để có v. Viết tích uv trước, sau dấu trừ chỉ còn tích phân v du.',
  eval: 'Thay cận trên vào mọi chỗ của biến, rồi trừ cả ngoặc ứng với cận dưới. Cận bằng 0 vẫn phải thế.',
  imp: 'Thay đầu mút suy rộng bằng mốc hữu hạn. Giữ dấu giới hạn đến khi đã thế cả hai cận.',
  eig: 'Chỉ trừ λ ở các ô chéo. Với ma trận cấp hai, nhân chéo chính rồi trừ tích chéo phụ.',
  normal:
    'Lấy từng tọa độ của cùng một cột, bình phương, cộng rồi lấy căn. Chia từng ô của cột cho độ dài vừa tìm.',
  vector:
    'Thay đúng một trị riêng vào hai ô chéo của A − λI. Đọc một dòng khác 0 thành phương trình, chọn ẩn tự do sao cho vectơ khác 0 và thử lại dòng còn lại.',
  power:
    'Giữ thứ tự cột của P. Chỉ nâng từng trị riêng trên đường chéo D lên số mũ yêu cầu rồi nhân lại theo thứ tự.',
  minor:
    'Bắt đầu từ ô trên trái. Định thức cấp hai bằng tích hai ô chéo trừ tích hai ô còn lại. Tách riêng trường hợp bằng 0.',
  matrix:
    'Đọc từ trái sang phải theo cùng thứ tự ẩn. Thiếu ẩn ghi 0, chỉ có dấu trừ trước ẩn ghi −1. Vế phải đặt sau vạch.',
  back: 'Đọc từ dòng cuối lên. Thế nghiệm vừa biết, chuyển các hạng đã biết sang phải rồi chia cho hệ số của ẩn còn lại.',
  unique:
    'Đếm số dòng khác 0 trước vạch và cả vạch. Hai hạng bằng số ẩn thì nghiệm duy nhất. Hai hạng bằng nhau nhưng nhỏ hơn số ẩn thì có ẩn tự do. Hai hạng khác nhau thì vô nghiệm.',
  market: 'Ghép cung và cầu của cùng một mặt hàng. Giá cùng chỉ số phải nằm cùng cột sau chuyển vế.',
  income:
    'Thay thu nhập khả dụng vào tiêu dùng nếu có thuế. Gom hệ số Y về trái và các khoản độc lập với Y về phải.',
  bill: 'Nhân số lượng từng mặt hàng với đúng đơn giá của nó. Chỉ nhân tỷ lệ còn lại với mặt hàng được giảm.',
};
function prettyFractions(tex) {
  return tex
    .replace(/\\(?:t|d)?frac(\d)(\d)/g, '\\frac{$1}{$2}')
    .replace(/\\frac(\d)\{/g, '\\frac{$1}{')
    .replace(/\\frac\{([^{}]+)\}(\d)/g, '\\frac{$1}{$2}')
    .replace(
      /(?<![\d.,^_])(\d+(?:\{,\}\d+)?|[xQ]\^\d|du|dt|[mqQ])\/(\d+(?:\{,\}\d+)?(?:\^\d)?)(?![\d.,a-zA-Z^]|\{,\})/g,
      (all, a, b, pos, src) => {
        if ((/\\[a-zA-Z]*$/.test(src.slice(0, pos)) && /^[a-z]/i.test(a)) || src.slice(0, pos).endsWith('{,}'))
          return all;
        return '\\frac{' + a + '}{' + b + '}';
      },
    );
}
function fractionText(s) {
  return esc(s).replace(/(?<![\d.,])(\d+)\/(\d+)(?![\d.,%])/g, (_, a, b) => math('\\frac{' + a + '}{' + b + '}'));
}
function routeIdInfo(id) {
  const r = id.match(/^line-(\d+)-r(\d+)c(\d+)$/);
  if (r) return 'Ma trận · hàng ' + (+r[2] + 1) + ', cột ' + (+r[3] + 1);
  return positionName(id);
}
const digitRE =
  /\\htmlData\{trace=[\w-]+\}\{(?:[^{}]|\{[^{}]*\})*\}|\\(?:begin|end|text|operatorname|hspace)\{[^{}]*\}|\\(?:t|d)?frac\d\d|_\{[A-Za-z]+\d+\}|[0-9]+(?:\{,\}\d+|[.]\d+)?/g;
const asNum = (v) => Number(v.replace('{,}', '.'));
function routeBook(e) {
  const m = e.model || {},
    names = (fieldNames[m.type] || '')
      .split('|')
      .filter(Boolean)
      .map((s) => s.split(/ (.*)/));
  const siblings = bank[e.id].items
    .filter(
      (o) =>
        m.type && o.key !== e.key && o.model?.type === m.type && o.model.kind === m.kind && o.model.exp === m.exp,
    )
    .map((o) => (e.online ? alternatives[o.key] : o));
  let serial = 0;
  const points = [],
    groups = [];
  function paint(original, i, line, slot, peers = [], plain = false) {
    const tex = plain ? original : prettyFractions(original);
    const similar = peers
      .filter(Boolean)
      .map(([p, s]) => [p, plain ? s : prettyFractions(s)])
      .filter(([, s]) => s.replace(digitRE, '#') === tex.replace(digitRE, '#'))
      .map(([p, s]) => [p, s.match(digitRE)]);
    let j = -1;
    const marked = tex.replace(digitRE, (v, pos) => {
      ++j;
      if (!/^\d/.test(v)) return v;
      const left = tex.slice(0, pos),
        right = tex.slice(pos + v.length);
      if (
        !plain &&
        /(?:[A-Za-zλ]_|[A-Za-zλ]_\{|\{[A-Za-z]_|\\(?:t|d)?frac|\\sqrt\[|\\[a-z]+_?\{?[a-zA-Z]+)$/.test(left) &&
        !/(?:\\cdot|\\times|\\approx|\\pi|\\ln|\\le|\\ge|\\sqrt)$/.test(left)
      )
        return v;
      if (
        !plain &&
        (/\\(?:t|d)?frac(?:\{[^{}]*\}|\\[a-z]+|[a-zA-Z])$/.test(left) ||
          /^\s*(?:pt|em|mm|cm|ex)\b/.test(right) ||
          /\\(?:t|d)?frac\{[^{}]*\}\d*$/.test(left))
      )
        return v;
      const n = asNum(v),
        diff = similar.filter(([, a]) => a?.[j] !== v);
      const matrix = left.lastIndexOf('\\begin{pmatrix}') > left.lastIndexOf('\\end{pmatrix}');
      const power = /\^\{?$/.test(left),
        bound = /_\{?$/.test(left);
      const neg = left.endsWith('-') || left.endsWith('−');
      const ans = /(?:=|\\approx)\s*$/.test(left) && /^(?:$|,|\\(?:quad|Rightarrow|iff|approx)|=)/.test(right);
      const given = i < 0;
      if (
        !plain &&
        !diff.length &&
        ((power && !/\\int[^=]*$/.test(left)) ||
          (/(?:^|[=+(-])$/.test(left) && n === 1 && /^[+-]/.test(right)) ||
          (!matrix && n === 0 && !ans && !bound) ||
          (/\\frac\{$/.test(left) && n === 1) ||
          /^[!]/.test(right))
      )
        return v;
      if (!plain && /[_^]$/.test(left) && v.length > 1 && !v.includes(',')) return v;
      if (
        !plain &&
        !diff.length &&
        n === 2 &&
        /\\frac\{[^{}]*\}\{$/.test(left) &&
        /^(power|param|eigen|taylor)$/.test(e.id)
      )
        return v;
      const id =
        e.id === 'power' && given && tex.startsWith('A=') && j <= 4
          ? 'given-' + 'abcd'[j - 1]
          : 'slot-' + (given ? 'q' : i) + '-' + line + '-' + slot + '-' + j;
      const raw = v.replace('{,}', ',');
      const fields = names.filter(
        ([key]) =>
          typeof m[key] === 'number' &&
          Math.abs(m[key] - n) < 1e-8 &&
          diff.every(([p, a]) => Math.abs(p.model[key] - asNum(a[j])) < 1e-8),
      );
      let role = fields.length === 1 && (diff.length || (given && n > 3)) ? fields[0][1] : '';
      let label = ans
        ? 'kết quả'
        : power
          ? 'số mũ'
          : bound
            ? 'cận dưới'
            : /\\(?:d|t)?frac\{[^{}]*\}\{[^{}]*$/.test(left)
              ? 'mẫu số'
              : /\\(?:d|t)?frac\{[^{}]*$/.test(left)
                ? 'tử số'
                : /\\sqrt\{[^{}]*$/.test(left)
                  ? 'dưới căn'
                  : /^[a-zA-Z]/.test(right)
                    ? 'hệ số của ' + right[0]
                    : '';
      if (
        !diff.length &&
        !given &&
        /^(profit|taylor|margin|cost|elastic|eigen|parts|sub)$/.test(e.id) &&
        n === 2 &&
        /\\(?:t|d)?frac\{[^{}]*\}\{$/.test(left) &&
        !role
      )
        return v;
      if (matrix) {
        const rows = left.split('\\begin{pmatrix}').pop().split('\\\\');
        label = 'hàng ' + rows.length + ', cột ' + rows.at(-1).split('&').length;
      }
      if (!plain && /\\(?:t|d)?frac[^{]*$/.test(left) && left.endsWith('\\frac')) return v;
      if (
        !given &&
        !diff.length &&
        !ans &&
        !matrix &&
        !role &&
        n <= 1 &&
        !bound &&
        !power &&
        !neg &&
        !/\\(?:int|sqrt)/.test(tex) &&
        !tex.includes('=')
      )
        return v;
      const signature = Object.fromEntries(similar.map(([p, a]) => [p.key, a[j]]));
      const point = { id, raw, role, label, i, line, n, neg, ans, serial: ++serial, slot, signature };
      points.push(point);
      if (plain) return '<span data-trace="' + id + '">' + v + '</span>';
      return '{' + traceTerm(id, v) + '}';
    });
    if (plain) return marked;
    return marked;
  }
  function question() {
    return [e.body, ...e.asks]
      .map((s, a) => {
        const base = a * 100;
        const html = s
          .split('|')
          .map((row, l) => {
            const display = row.startsWith('@');
            const bits = display ? ['', row.slice(1)] : row.split('$');
            const body = bits
              .map((v, b) => {
                const peers = siblings.map((p) => {
                  const t = [p.body, ...p.asks][a]?.split('|')[l] || '';
                  return [p, display ? t.slice(1) : t.split('$')[b] || ''];
                });
                if (b % 2) return traceMath(paint(v, -1, l + base, b, peers), display);
                return paint(esc(v), -1, l + base, b, peers, true).replace(
                  /(lớn nhất|nhỏ nhất|chi phí cố định|chi phí biên|hàm cầu ngược|cuối mỗi|đầu mỗi|khả nghịch|chéo hóa|xác định dương|cân bằng|hội tụ|vô nghiệm)/giu,
                  '<mark>$1</mark>',
                );
              })
              .join('');
            return display ? '<span class="eq">' + body + '</div>' : '<p>' + body + '</p>';
          })
          .join('');
        return a ? '<div class="ask"><b>' + 'abcd'[a - 1] + ')</b><div>' + html + '</div></div>' : html;
      })
      .join('');
  }
  function render(i, body) {
    const from = points.length;
    const block = formulaBlock(e, i, body, '', (line, slot, tex, display) => {
      let t = markEigenVector(e, i, tex);
      if (display && e.steps[i].traceRows) t = traceMatrix(t, 'line-' + i, e.steps[i].traceRows);
      if (e.id === 'power' && i === 0) return paperMath(e, i, line, tex, display, '');
      const peers = siblings
        .filter((p) => p.steps[i]?.[5] === e.steps[i][5])
        .map((p) => {
          const v = p.steps[i][1].split('|')[line] || '';
          return [p, display ? v.slice(1) : v.split('$')[slot] || ''];
        });
      return traceMath(rowNotation(paint(t, i, line, slot, peers)), display);
    });
    groups[i] = points.slice(from);
    return block;
  }
  function explain(i) {
    const current = groups[i] || [];

    return current
      .map((pt) => {
        let earlier = points.filter(
          (x) => x.serial < pt.serial && x.n === pt.n && (x.i !== i || x.line !== pt.line),
        );

        const matches = earlier.filter((x) => {
          const keys = Object.keys(pt.signature).filter((k) => k in x.signature);
          return (
            keys.some((k) => pt.signature[k].replace('{,}', ',') !== pt.raw) &&
            keys.every((k) => x.signature[k] === pt.signature[k])
          );
        });
        const sameCell = matches.find((x) => x.i < 0 && x.label === pt.label && pt.label.startsWith('hàng'));
        const sources = matches.filter((x) => x.i < 0);
        const origin = sameCell || (sources.length === 1 ? sources[0] : matches.filter((x) => x.ans).at(-1));

        const label =
          pt.label || 'số thứ ' + current.filter((x) => x.line === pt.line && x.serial <= pt.serial).length;

        const btn = (x, s) => traceButtons([[s, x.id]]);
        const to = btn(pt, 'Dòng ' + (pt.line + 1) + ' · ' + pt.raw + ' · ' + label);
        const src = origin
          ? btn(origin, (origin.i < 0 ? 'Đề bài' : 'Bước ' + (origin.i + 1)) + ' · ' + origin.raw) + ' → '
          : '';
        return (
          '<li data-for-slot="' +
          pt.id +
          '" data-from-slot="' +
          (origin?.id || '') +
          '" data-slot-label="' +
          esc('Dòng ' + (pt.line + 1) + ' · ' + label + (pt.role ? ' · ' + pt.role : '')) +
          '">' +
          src +
          to +
          (pt.role ? ' · ' + pt.role : '') +
          '</li>'
        );
      })
      .join('');
  }
  return { render, question, explain };
}
function mirrored(block) {
  return (
    '<div class="repeatFormula">' +
    block
      .replace(/<button[^>]*class="eq[^>]*>/g, '<span class="eq">')
      .replace(/<button[^>]*>/g, '<span class="inlineEcho">')
      .replaceAll('</button>', '</span>')
      .replace(/data-trace="([\w-]+)"/g, 'data-jump="$1" tabindex="0" role="button"') +
    '</div>'
  );
}
function lessonRow(e, i, book, mapped, coach, lead, show, rule, count) {
  const [, body, , , detail, id] = e.steps[i];
  const html = book.render(i, mapped?.paper || body);
  const links = book.explain(i);
  const hint = routeHints[id];
  return `<div class="step samplePower allRoutes"><div class="stepNo">${count}</div><div class="stepContent">${headingForStep(e, i)}
 <div class="stepColumns pair"><div class="paper" data-trace="paper-step-${i}">${format(lead)}${show ? formulaBlock(e, i, '@' + rule.tex, 'general') : ''}${html}</div>
 <div class="explain">${mirrored(html)}${hint ? '<p class="slotHint">' + hint + '</p>' : ''}${mapped?.explain || ''}${noteText(detail, fractionText)}
 ${links ? '<details class="slotList" ' + (links.length < 900 ? 'open' : '') + '><summary>Vị trí từng số · nhấn để phóng to</summary><ul>' + links + '</ul></details>' : ''}
 ${coach.at(i)}</div></div></div></div>`;
}
const specialRead = {
  'save-3':
    'Tại cuối năm 3, đếm số năm sinh lãi từ lúc gửi. Khoản năm 1 có mũ 3 − 1 = 2, năm 2 có mũ 1, năm 3 có mũ 0. Mỗi số 8 là một lần gửi, không phải tiền lãi.',
  'save-7':
    'Lập tổng đủ 5 lần trước. Khoản bị thiếu phải trừ cả gốc lẫn phần lãi của nó. Số mũ của khoản ấy bằng 5 trừ số thứ tự năm bỏ gửi.',
  'save-8':
    'Tách hai tỷ lệ. Mức tăng tiền gửi dùng để tính số tiền mỗi lần. Lãi ngân hàng dùng để chuyển khoản đó đến năm 4. Khoản thứ j tăng j − 1 lần trước khi gửi và hưởng lãi 4 − j lần sau đó.',
  'save-9':
    'Đầu năm 1, 2, 3 lần lượt là các mốc 0, 1, 2. So với cuối năm 3, số lần sinh lãi là 3 − 0, 3 − 1, 3 − 2. Sau khi ngừng gửi chỉ nhân lãi trên số dư.',
  'loan-7':
    'Năm 1 chưa trả nên 100 triệu còn nguyên. Nhân 100 với 10% được 10 tiền lãi, cộng vào gốc được 110. Lấy 110 làm gốc ngay trước chuỗi trả nợ.',
  'loan-8':
    'Sau lần trả thứ ba, gốc 80 đã qua 3 kỳ. Ba lần trả 10 được tính đến mốc đó với các mũ 2, 1, 0. Trừ giá trị cả ba lần khỏi số nợ đã sinh lãi.',
  'loan-9':
    'Khoản trả trước 12 ở hôm nay nên giữ nguyên. Khoản 8 ở cuối năm 3 phải chia cho 1,08 ba lần. Lấy giá 60 trừ hai phần này mới ra hiện giá của nhóm khoản trả đều.',
  'taylor-7':
    'Số 4 là tâm vì đề có chữ “tại 4”. Điền 4 vào hàm và từng đạo hàm. Khi thế số cần tính vào đa thức, mỗi lần gặp x − 4 đều trừ 4 trước khi bình phương.',
  'taylor-8':
    'Maclaurin nghĩa là tâm 0. Hệ số trong mũ là −2 nên qua mỗi lần đạo hàm, hệ số lần lượt là 1 × (−2), (−2) × (−2), 4 × (−2).',
  'taylor-9':
    'Mỗi lần đạo hàm tích, đạo hàm ngoặc trước cho 1, đạo hàm hàm mũ giữ nguyên hàm mũ. Vì vậy số trong ngoặc tăng từ 1 lên 2 rồi 3. Thế 0 vào x mới chia cho giai thừa.',
  'cost-7':
    'C(3) = 70 yêu cầu thay 3 vào mọi Q sau khi lấy nguyên hàm. Tính 6 × 3 + 3² = 27. Lấy 70 − 27 = 43 làm chi phí cố định.',
  'cost-8':
    'Hệ số của Q trong mũ là âm một nửa, nên nguyên hàm biến 20 thành −40. Tại Q = 0, hàm mũ bằng 1. Giải −40 + C = 50 được C = 90. Đây là hằng số tích phân, chi phí cố định vẫn là 50.',
  'cost-9':
    'Lấy chi phí ở lượng 3 trừ chi phí ở lượng 1 để mất hằng số. Hiệu là 59 − 27 = 32. Phần 3Q² cho 3 × (9 − 1) = 24. Còn 8 chia cho chênh lệch lượng 2 được a = 4.',
  'sub-7':
    'Lấy ln của từng cận. Cận 1 thành 0 do e mũ 0 bằng 1. Cận e² thành 2. Phần dx chia x đổi thành dt, phần ln x còn lại đổi thành t.',
  'sub-8':
    'Tại 0, cos bằng 1 nên cận mới là 2. Tại π chia 2, cos bằng 0 nên cận mới là 1. Đảo 2 và 1 để triệt dấu âm do đạo hàm cos.',
  'sub-9':
    'Tách x³ dx thành x² nhân x dx. Phần x² lấy từ t − 1, còn x dx lấy từ dt chia 2. Không để sót x sau khi đổi cận.',
  'parts-7':
    'Chọn log làm u để sau đạo hàm còn nghịch đảo của x. Phần x dx cho v bằng x bình phương chia 2. Khi nhân v với du, một x ở tử triệt tiêu x ở mẫu.',
  'parts-8':
    'Lần đầu hạ x² xuống 2x. Đưa 2 ra ngoài, giữ dấu trừ của công thức từng phần. Tích phân còn lại có x nên lặp lại một lần để đạo hàm x thành 1.',
  'parts-9':
    'Số 50 là doanh thu tại mốc 0. Số 6 đứng ngoài vì không phụ thuộc thời gian. Mốc 2 là cận trên, không thay 2 vào tốc độ rồi cộng thẳng vào 50.',
  'improper-7':
    'Tử bậc 2. Mẫu có x mũ 5 trong căn nên lấy 5 chia 2. Trừ hai số mũ được âm một nửa. Hệ số đầu dưới căn là 4 nên khi ra ngoài thành 2.',
  'improper-8':
    'Đặt t bằng ln x để ghép dx chia x thành dt. Cận e thành 1. Cận b thành ln b. Phải tách a = 1 trước khi chia cho 1 − a.',
  'improper-9':
    'Dùng cùng một cận b ở cả hai phân thức. Mẫu thứ nhất có số cộng 1, mẫu thứ hai có 3. Ở cận 0 nhận ln 1 − ln 3. Trừ cả ngoặc này nên còn cộng ln 3.',
  'rank-7':
    'Các cột theo thứ tự x, y, z và vế phải. Dòng 3 có các hệ số bằng 2 lần dòng 1 cộng dòng 2. Vế phải theo phép đó phải là 2 × 2 − 3 = 1 nhưng đề ghi 2, nên xuất hiện dòng mâu thuẫn.',
  'rank-8':
    'Lấy 2 lần dòng 1 cộng dòng 2 được (4, 3, −1) và vế phải 2 × 2 − 3 = 1. Dòng này trùng dòng 3, nên sau khử chỉ còn hai dòng độc lập cho ba ẩn.',
  'rank-9':
    'Dòng 2 trừ 2 lần dòng 1 làm hệ số đầu bằng 0. Hệ số sau còn m + 2 − 2 = m. Vế phải còn 4 + m − m² − 4 = m − m². Chưa được chia cho m khi chưa xét m = 0.',
  'market-7':
    'Nhân 2 với từng hạng trong ngoặc cung. Hai phần −8 và −2 cộng thành −10. Chuyển sang phải được 16 + 10 = 26. Dòng sau chuyển −2 sang phải được 16 + 2 = 18.',
  'market-9':
    'Tổng hai giá là 20, cho dòng đầu với hai hệ số 1. Dùng hàng hóa thứ hai để tránh a. Số 3 trước giá thứ hai bằng 1 + 2, vế phải là 9 + 3 = 12.',
  'shop-7':
    'Đọc dòng đầu của bảng theo A, B, C được 2, 1, 3. Nhân lần lượt với x, y, z. Tổng 190 đặt sau dấu bằng. Lặp với 170 và 180 theo đúng thứ tự dòng.',
  'shop-8':
    'Không mua thì giữ ô 0. Ba dòng số lượng là (1, 0, 2), (0, 2, 1), (2, 1, 0). Cột sau vạch lần lượt là 130, 120, 140.',
  'shop-9':
    'Hóa đơn 2 chỉ còn 100% − 10% = 90% giá gốc. Chia 198 cho 0,9 được 220, đặt 220 sau vạch dòng 2. Các dòng còn lại giữ 150 và 260.',
};
function firstSubstitution(e) {
  if (e.online || !e.model) return '';
  const m = e.model,
    { a, b, c, d, A, B, F, k, h, q, p, x, y, r } = m;
  const n = (v) => String(+v.toFixed(9)).replace('.', ',');
  let note = '';
  switch (m.type) {
    case 'annuity':
    case 'deposit':
    case 'rent':
      note = `Đọc ${n(m.i * 100)}% theo một kỳ → chia 100 được ${n(m.i)} → cộng 1 được ${n(1 + m.i)}. Số ${k} đếm các kỳ.`;
      if (m.type === 'rent')
        note += ` Tiền thuê tăng ${n(100 * m.g)}% nên lấy ${n(1 + m.g)} chia ${n(1 + m.i)} để có công bội sau chiết khấu.`;
      if (m.type === 'annuity')
        note += ` Đặt ${m.P} ở vế tổng giá trị hôm nay. Mỗi lần lùi một kỳ phải chia thêm cho ${n(1 + m.i)}.`;
      if (m.type === 'deposit')
        note += ` Mỗi khoản ${n(a)} nhân hệ số trên một lần cho mỗi kỳ thực gửi. Cuối kỳ cuối dùng mũ 0, đầu kỳ cuối dùng mũ 1.`;
      break;
    case 'producer':
      note = `Giá có số đầu ${A}, chi phí biên có số đầu ${c}. Lấy ${A} − ${c} = ${m.d} làm hệ số của Q trong lợi nhuận. Hạng bậc hai lấy −${b} − ${h} ÷ 2 = −${n(B)}. Số 2 ở mẫu do nguyên hàm của Q.`;
      break;
    case 'retailer':
      note = `Lượng tăng ${m.gain} khi giá đổi −${m.step}, nên hệ số của giá là −${b}. Thay cặp ban đầu để tìm số đứng riêng ${m.q0} + ${b} × ${m.p0} = ${A}. Đổi ${F} triệu thành ${F * 1000} nghìn trước khi trừ.`;
      break;
    case 'ads':
      note = `Mỗi sản phẩm lãi 0,1. Nhân 0,1 với ${b} rồi trừ 1 vì mỗi đơn vị x cũng tốn 1 tiền quảng cáo. Hệ số x còn ${n(m.d)}. Hệ số x² bằng −0,1 × ${c} = −${n(h)}.`;
      break;
    case 'exponential':
      note = `Đọc ${A} trước e. Hệ số trong mũ là −${n(k)} nên hệ số đạo hàm là ${A} × (−${n(k)}) = −${n(A * k)}. Khi giá bằng ${m.p0}, số mũ là −${n(k)} × ${m.p0} = −${n(k * m.p0)}.`;
      break;
    case 'trend':
      note = `Giá ban đầu ${A} nhân cả ngoặc lượng ${B} + ${h}t. Đạo hàm ngoặc lượng được ${h}. Đạo hàm phần mũ làm xuất hiện hệ số −${n(k)} nhân cả ngoặc ấy.`;
      break;
    case 'stocks':
      note = `Trong đạo hàm, ${A} ở tử đổi dấu thành −${A}, mẫu thành Q². Hệ số ${B} giữ lại, hằng số ${F} mất đi. Cho bằng 0 được Q² = ${A} ÷ ${B} = ${n(A / B)}. Kiểm tra giới hạn lượng trước khi chọn nghiệm.`;
      break;
    case 'margins':
      note = `Đổi ${q * 1000} sản phẩm thành ${n(q)} nghìn trước khi thế. Hạ hai số mũ 3 và 2, được ${n(a)} × 3 = ${n(a * 3)} và −${n(b)} × 2 = −${n(2 * b)}. Số ${c} nhân Q thành hằng số ${c}.`;
      break;
    case 'taylor':
      note = `Tâm bằng 0. Thay x bằng ${n(x)} nên độ lệch cũng là ${n(x)}. Đề yêu cầu bậc ${k}, chỉ giữ đến lũy thừa ${k}. Con số ${m.places} dùng ở bước làm tròn.`;
      break;
    case 'equilibrium':
      note = `Hàm cầu bắt đầu ở ${A}, hàm cung bắt đầu ở ${m.s}. Khi đặt hai giá bằng nhau, gom các số riêng được ${A} − ${m.s} = ${n(A - m.s)}. Thử lượng cân bằng ${q} vào cả hai hàm phải được cùng giá ${p} trước khi xét thay đổi chính sách.`;
      break;
    case 'consumer':
      note = m.exp
        ? `Lấy cả hai vế chia ${A} để bỏ hệ số trước e. So hai số mũ để tìm lượng. Dùng lượng vừa tìm làm cận trên.`
        : `Lấy ${A} − ${p} = ${A - p}. Nhân cả hai vế với mẫu ${d} được Q² = ${d * (A - p)}. Chọn căn không âm ${q}.`;
      break;
    case 'costs':
      note = `Khi thế 0, mẫu Q + ${c} còn ${c}. Phần ${a}Q bằng 0. Lấy chi phí ban đầu ${F} trừ ${b} lần log tự nhiên của ${c} để có hằng số tích phân.`;
      break;
    case 'substitute':
      note = `Cụm ${a} + x² nhận cận 0 thành ${a} + 0² = ${a}. Ở cận trên, thay ${b} được ${a} + ${b}² = ${m.end}. Số 2 trong vi phân đến từ mũ của x, không lấy từ cận.`;
      break;
    case 'byParts':
      note = `Đọc hệ số trong mũ là ${n(k)}. Mỗi lần lấy nguyên hàm phần mũ chia thêm cho ${n(k)}. Cận trên ${b} làm số mũ thành ${n(k)} × ${b} = ${n(k * b)}.`;
      break;
    case 'trigPart':
      note = m.cos
        ? 'Chọn x làm u để du chỉ còn dx. Nguyên hàm cos là sin. Ở cận trên sin bằng 1, ở cận 0 sin bằng 0.'
        : 'Chọn x làm u để du chỉ còn dx. Nguyên hàm sin là âm cos. Ở cận trên cos bằng 0, ở cận 0 cos bằng 1.';
      break;
    case 'improper':
      note = [
        'Tử x ghép với dx. Đạo hàm 1 + x² cho 2x, nên chia 2 để khớp tử. Cận 0 thành 1.',
        'Ghép dx với x ở mẫu để có vi phân của ln x. Cận 2 thành ln 2. Số mũ 2 của log đi xuống mẫu của biến mới.',
        'Đạo hàm phần trong ngoặc có thêm hệ số 2 trước hàm mũ. Chia 2 để khớp tử. Tại 0, e mũ 0 cộng 2 được 3.',
        'Đạo hàm 1 − x² bằng −2x. Chia vi phân cho −2 để còn x dx. Cận 0 thành 1.',
        'Đặt t là e mũ x. Tử nhân dx thành dt, e mũ 2x thành t². Số 4 là 2² nên dùng hệ số 2 trong công thức arctan.',
        'Đặt t bằng ln x. Cận e² thành 2. Số 4 trong mẫu là 2², do đó đối số arctan ở cận này bằng 2 chia 2.',
        'Đạo hàm x⁴ + 1 được 4x³, nên log đầu có hệ số một phần tư. Dùng cùng mốc b cho cả hai phần trước khi lấy giới hạn.',
      ][e.i];
      break;
    case 'eigen':
      note = `Cộng hai ô chéo ${a} + ${d} = ${m.trace}. Nhân chéo rồi trừ ${a} × ${d} − (${b})² = ${m.det}. Số đầu đứng sau dấu trừ trước λ, số sau là hằng số trong đa thức đặc trưng.`;
      break;
    case 'power':
      note = `Hai ô chéo cùng bằng ${a}, hai ô còn lại cùng bằng ${b}. Cột có hai tọa độ bằng nhau đi với ${a} + ${b} = ${p}. Cột có hai tọa độ đối nhau đi với ${a} − ${b} = ${q}. Giữ thứ tự này khi lập D.`;
      break;
    case 'parameter':
      note = `Hệ số x² là ${a}, y² là ${d}. Mỗi ô ngoài là m vì khi nhân ma trận, hai ô ấy cùng đóng góp vào xy. Tích chéo chính ${a} × ${d} = ${r}, trừ tích chéo phụ m².`;
      break;
    case 'systems':
      note = `Ở ý giải hệ, đặt ${m.m} vào ô có m. Viết ${p}, ${q}, ${m.s} sau vạch theo thứ tự dòng. Đừng thay m ở ý đang hỏi điều kiện theo tham số.`;
      break;
    case 'prices':
    case 'twoPrices':
      note = `Đọc từng cặp cung và cầu cùng chỉ số. Sau chuyển vế, các số độc lập ở cột sau vạch lần lượt là ${[m.L, m.M, m.N].filter((v) => v !== undefined).join(', ')}. Mỗi lần đổi dòng phải mang theo số sau vạch.`;
      break;
    case 'national':
      note = `Từ mỗi đồng thu nhập còn 1 − ${n(m.t)} = ${n(1 - m.t)} sau thuế. Nhân số còn lại với ${n(k)} được hệ số ${n(k * (1 - m.t))} của Y trong tiêu dùng. Cộng ${m.C0} + ${m.I0} + ${m.G} = ${B} ở vế phải.`;
      break;
    case 'spending':
      note = `Cộng ${a} + ${b} + ${m.G} = ${m.base} ở vế phải. Chuyển hai hạng chứa Y sang trái còn 1 − ${n(k)} − ${n(h)} = ${n(m.m)}. Lấy ${m.base} chia ${n(m.m)}.`;
      break;
    case 'invoice':
      note = `Tổng từng hóa đơn ${A}, ${B}, ${m.C} đặt sau vạch. Các số ${a}, ${b}, ${c} là lượng mua sau, chỉ dùng khi đã tìm được ba đơn giá.`;
      break;
  }
  return note ? '<aside class="readProblem mapNote"><b>Nhìn đề → ráp số</b>' + studyList(note) + '</aside>' : '';
}
