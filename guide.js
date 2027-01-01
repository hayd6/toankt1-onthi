'use strict';
// Mỗi hàng tương ứng một câu hoặc một ý độc lập trong bộ đề nguồn.
const grading = {
  'save-1': [
    ['Mốc và tổng tiền gửi', 0.5],
    ['Bất đẳng thức tìm m', 0.5],
    ['Số tiền, làm tròn và đơn vị', 0.5],
  ],
  'profit-0': [
    ['Chi phí và lợi nhuận', 0.5],
    ['Cực đại và sản lượng', 0.5],
    ['Giá và lãi', 0.5],
    ['Co giãn và ý nghĩa', 0.5],
  ],
  'surplus-0': [
    ['Cân bằng', 0.5],
    ['Tích phân CS', 0.5],
    ['Tích phân PS và so sánh', 0.5],
  ],
  'parts-1': [
    ['Lập tích phân', 0.25],
    ['Từng phần và thế cận', 0.5],
    ['Cộng R(0), kết luận', 0.25],
  ],
  'eigen-0': [
    ['Trị riêng, vectơ riêng và chéo hóa', 1.5],
    ['Dấu của Q', 0.5],
  ],
  'market-0': [
    ['Hệ và dạng ma trận', 0.5],
    ['Khử và tìm giá', 1],
    ['Tìm lượng và ghi đơn vị', 0.5],
  ],
  'save-3': [
    ['Hai biểu thức theo mốc', 0.75],
    ['Hai số dư và hiệu', 0.75],
  ],
  'profit-1': [
    ['Hàm cầu', 0.5],
    ['Tối ưu và tính lãi', 1],
    ['Co giãn và ý nghĩa', 0.5],
  ],
  'willing-0': [
    ['Tìm lượng', 0.5],
    ['Tính W', 0.5],
    ['Tiền thực trả và CS', 0.5],
  ],
  'sub-0': [
    ['Đặt u và đổi cận', 0.5],
    ['Nguyên hàm và kết quả', 0.5],
  ],
  'eigen-1': [
    ['Trị riêng, vectơ riêng và chéo hóa', 1.5],
    ['Xét dấu và giá trị nhỏ nhất', 0.5],
  ],
  'shop-0': [
    ['Hệ và dạng ma trận', 0.5],
    ['Giải đúng giá', 0.75],
    ['Tiền giảm và doanh thu', 0.75],
  ],
  'loan-0': [
    ['Lập phương trình', 0.75],
    ['Tính khoản trả và lãi', 0.75],
  ],
  'elastic-0': [
    ['Co giãn tại giá cho trước', 0.5],
    ['Doanh thu và cực đại', 1],
    ['Co giãn tại giá tối ưu', 0.5],
  ],
  'surplus-1': [
    ['Cân bằng', 0.5],
    ['CS', 0.5],
    ['PS', 0.5],
  ],
  'taylor-0': [
    ['Đa thức', 0.5],
    ['Thay số và làm tròn', 0.5],
  ],
  'rank-0': [
    ['Khả nghịch và hạng', 1],
    ['Giải hệ', 1],
  ],
  'market-2': [
    ['Lập hệ', 0.5],
    ['Giá và lượng ban đầu', 0.5],
    ['Cân bằng mới và so sánh', 1],
  ],
  'loan-1': [
    ['Dòng tiền và công bội', 0.75],
    ['Tổng hiện giá', 0.75],
  ],
  'stock-0': [
    ['Mức tồn kho và chi phí nhỏ nhất', 1],
    ['Co giãn và mức thay đổi', 1],
  ],
  'willing-1': [
    ['Tìm lượng', 0.5],
    ['Tính W', 0.5],
    ['Tiền thực trả và CS', 0.5],
  ],
  'sub-1': [['Ý a · Đổi biến và tính I', 0.5]],
  'parts-2': [['Ý b · Từng phần và tính J', 0.5]],
  'param-0': [
    ['Chéo hóa', 1],
    ['Biện luận dấu', 0.5],
    ['Giá trị nhỏ nhất', 0.5],
  ],
  'income-0': [
    ['Hệ và dạng ma trận', 0.75],
    ['Cân bằng ban đầu', 0.5],
    ['Thuế mới và mức giảm', 0.75],
  ],
  'save-0': [
    ['Lập tổng cấp số nhân', 0.75],
    ['Số dư và lãi', 0.75],
  ],
  'profit-2': [
    ['Lập hàm lợi nhuận', 0.5],
    ['Tối ưu và lợi nhuận lớn nhất', 1],
    ['Lợi nhuận biên và ý nghĩa', 0.5],
  ],
  'cost-0': [
    ['Hàm chi phí và hằng số', 0.75],
    ['Mức tăng chính xác và gần đúng', 0.75],
  ],
  'parts-0': [
    ['Đặt từng phần', 0.5],
    ['Tính tích phân và thế cận', 0.5],
  ],
  'power-0': [
    ['Trị riêng và chéo hóa', 1],
    ['Công thức dãy vectơ', 1],
  ],
  'income-1': [
    ['Lập hệ', 0.5],
    ['Giải cân bằng', 0.5],
    ['Thay đổi và hệ số nhân', 1],
  ],
  'save-2': [
    ['Hai tổng cấp số nhân', 0.75],
    ['Tính và so sánh', 0.75],
  ],
  'elastic-1': [
    ['Doanh thu và đạo hàm', 0.75],
    ['Thời điểm và doanh thu lớn nhất', 0.75],
    ['Giải thích sau cực đại', 0.5],
  ],
  'surplus-2': [
    ['Cân bằng', 0.5],
    ['CS', 0.5],
    ['PS và so sánh', 0.5],
  ],
  'taylor-1': [
    ['Đa thức', 0.5],
    ['Thay số và làm tròn', 0.5],
  ],
  'param-1': [
    ['Biện luận dấu', 1],
    ['Nghịch đảo và giải hệ', 1],
  ],
  'market-1': [
    ['Lập hệ và ma trận', 0.75],
    ['Giải giá', 0.75],
    ['Tìm lượng', 0.5],
  ],
};
const recipes = {
  save: 'Gạch dưới số tiền mỗi lần gửi a, số lần n và lãi mỗi kỳ i. Khoanh chữ “đầu” hoặc “cuối”. Nếu có thêm tiền hôm nay, cộng riêng m(1+i)ⁿ. Nếu lãi đổi giữa chừng, chốt số dư đúng lúc đổi.',
  loan: 'Chọn ngày nhận tiền làm mốc 0. Dòng thứ nhất là khoản trả lần đầu chia cho 1+i. Khoản sau tăng g mỗi kỳ thì nhân dòng trước với (1+g)/(1+i). Vay trả đều thì g=0.',
  profit:
    'Tìm thứ được phép thay đổi. Đề hỏi tối ưu theo giá thì viết q theo p. Đề cho p theo q thì giữ biến q. Gặp MC, lấy nguyên hàm và dùng C(0). Viết lợi nhuận trước khi đạo hàm.',
  elastic:
    'Nếu đề cho Q(p), tính Q′, rồi nhân Q′ với p và chia cho Q. Nếu cho p(t) và q(t), đặt R(t)=p(t)q(t). Dùng đạo hàm tích, đặt thừa số mũ ra ngoài rồi giải phần còn lại bằng 0.',
  stock:
    'Đọc A ở tử phân số, B đứng trước q, F là số đứng riêng. Tìm q dương bằng cách lấy căn bậc hai của cả phân số A/B, rồi kiểm tra đạo hàm bậc hai. Phần co giãn dùng mức tồn kho được hỏi riêng.',
  margin:
    'Ghi q cũ, q mới, lấy mới trừ cũ. Tính C′ tại q cũ. Hỏi tăng bao nhiêu tiền thì nhân với phần tăng. Hỏi tăng bao nhiêu phần trăm thì tính E trước rồi nhân với phần trăm đề cho.',
  taylor:
    'Kẻ ba cột gồm bậc, đạo hàm và giá trị tại 0. Dòng đầu là chính hàm f. Dòng bậc 1, 2, 3 chia lần lượt cho 1, 2, 6. Viết x, x², x³ đi cùng từng dòng.',
  surplus:
    'Viết pD=pS. Chọn q không âm, thế để tìm p. Vẽ hai dòng tích phân cùng cận 0 đến q vừa tìm. Dòng CS ghi cầu trừ giá, dòng PS ghi giá trừ cung.',
  willing:
    'Thế giá đã cho vào vế trái hàm cầu để tìm lượng q. Tính W bằng tích phân hàm cầu từ 0 tới q. Tính số tiền thật sự đã trả bằng giá nhân lượng. Lấy W trừ tiền đó.',
  cost: 'Viết C′=MC. Tách số hạng đứng riêng và phân thức để lấy nguyên hàm. Thêm K, thay q=0 để tìm K. Với mức tăng từ a lên b, ghi rõ C(b)−C(a).',
  sub: 'Khoanh phần trong ngoặc. Đạo hàm phần đó để tìm du. Nếu còn thiếu hệ số thì bù bằng cách chia. Lập hai dòng x=cận cũ → u=cận mới trước khi tính.',
  parts:
    'Chia tích thành u và dv. Chọn u là biến bậc nhất, dv là phần còn lại kể cả dx. Đạo hàm u để có du, lấy nguyên hàm dv để có v. Chép đúng thứ tự uv trừ tích phân v du.',
  improper:
    'Viết giới hạn với b tiến đến dương vô cực ngay dòng đầu. Gặp dx/x kèm log thì đặt u=ln x. Gặp mũ với đạo hàm bên cạnh thì đặt cả số mũ hoặc cả mẫu trong ngoặc làm u.',
  eigen:
    'Viết ma trận trừ λ trên hai ô chéo chính. Tính định thức rồi giải bậc hai. Thay lần lượt từng nghiệm vào dòng đầu, chọn một cặp tọa độ khác vectơ 0. Chuẩn hóa xong mới ghép cột.',
  power:
    'Nhìn hai ô chéo chính bằng nhau và hai ô còn lại bằng nhau. Lấy tổng và hiệu hai số trên hàng đầu làm hai trị riêng. Ghép cột (1,1) rồi (1,−1), mỗi cột chia căn 2.',
  param:
    'Lấy hai hệ số của x², y² làm đường chéo chính. Chia hệ số xy cho 2 để điền hai ô còn lại. Tính định thức. Với hai ô chính dương, xét đủ ba trường hợp lớn hơn, bằng và nhỏ hơn 0.',
  rank: 'So dòng cuối với hai dòng đầu. Khử từ cột trái sang phải. Ghi từng phép trừ dòng. Nếu còn ẩn m ở ô cuối, tách trường hợp ô đó bằng 0 và khác 0 trước khi chia.',
  market:
    'Viết từng cặp cung bằng cầu. Chuyển mọi giá sang trái và số sang phải, mỗi lần qua dấu bằng thì đổi dấu. Có thể dùng chức năng giải hệ trên máy để kiểm tra bộ giá sau khi khử.',
  income:
    'Khoanh ba ẩn. Viết từng phương trình theo cùng thứ tự. Nếu có thuế, tính 1−t rồi nhân với Y. Thế lần lượt vào Y=C+I+G, gom Y về một phía.',
  shop: 'Lấy mỗi hóa đơn làm một dòng. Mỗi mặt hàng làm một cột. Hệ số là số lượng, vế phải là tiền của cả hóa đơn. Chỉ giảm giá đúng sản phẩm ghi trong yêu cầu.',
};
// Các cách hỏi dùng cùng phép tính, giữ nguyên dữ kiện ở phần đề và lời giải.
function varyTask(id, part, first, variants) {
  variants.forEach((text, i) => {
    bank[id].items[first + i].asks[part] = text;
  });
}
varyTask('surplus', 1, 3, [
  'Dùng tích phân xác định để tính phần lợi ích của người mua và người bán. Bên nào hưởng nhiều hơn và chênh bao nhiêu triệu đồng?',
  'Tại giá cân bằng, hãy lập và tính hai tích phân biểu diễn CS, PS. So sánh hai kết quả.',
  'Có ý kiến cho rằng người bán hưởng thặng dư nhiều hơn người mua. Hãy tính CS và PS bằng tích phân để kiểm tra.',
  'Tính thặng dư của mỗi bên khi toàn bộ lượng cân bằng được giao dịch. Dùng tích phân và nêu mức chênh lệch.',
  'Viết công thức diện tích cho phần thặng dư tiêu dùng và sản xuất. Tính bằng tích phân rồi xác định phần lớn hơn.',
  'Nhà phân tích cần so sánh CS với PS tại điểm cung bằng cầu. Hãy tính cả hai bằng tích phân, đơn vị triệu đồng.',
  'Xét nhận định hai bên có thặng dư bằng nhau tại cân bằng. Hãy dùng tích phân xác định giá trị của mỗi bên để kết luận.',
]);
varyTask('willing', 1, 2, [
  'Tổng số tiền người mua sẵn lòng chi là bao nhiêu? Tính bằng tích phân rồi so với số tiền thực trả.',
  'Tính diện tích dưới đường cầu đến lượng mua được. Bao nhiêu triệu đồng trong số đó là thặng dư của người mua?',
  'Nếu mọi khách hàng đều mua với giá đã công bố, hãy dùng tích phân tính W và phần lợi ích ròng CS.',
  'Một báo cáo dùng tổng mức sẵn lòng trả làm thặng dư tiêu dùng. Hãy tính riêng hai đại lượng này bằng tích phân.',
  'Tìm tổng giá trị hàng hóa theo mức sẵn lòng trả. Sau khi trừ tiền mua hàng, người mua còn được lợi bao nhiêu?',
  'Tính bằng tích phân tổng mức chi tối đa mà khách hàng chấp nhận. Xác định số tiền họ tiết kiệm được so với mức đó.',
  'Với mức giá trên, tính W và CS theo triệu đồng. Trình bày rõ tích phân và số tiền thực trả.',
  'Hãy xác định tổng mức sẵn lòng trả bằng tích phân xác định. Khoản chênh lệch so với doanh thu của bên bán bằng bao nhiêu?',
]);
varyTask('cost', 0, 1, [
  'Khôi phục C(q) từ MC, chỉ rõ hằng số tìm được từ chi phí cố định.',
  'Lập biểu thức tổng chi phí tại sản lượng q bằng cách lấy nguyên hàm.',
  'Tìm hàm C thỏa đồng thời điều kiện về chi phí biên và chi phí ở sản lượng 0.',
  'Dùng tích phân xác định chi phí sản xuất q nghìn sản phẩm, gồm cả khoản cố định.',
  'Từ dữ liệu biên, hãy tính tổng chi phí dưới dạng một hàm của q.',
  'Tính tổng chi phí C(q), biết chi phí cố định nêu trên.',
  'Hãy tìm C(q) sao cho đạo hàm của nó là MC đã cho và chi phí ban đầu đúng đề bài.',
  'Nhà quản lý cần dự toán tổng chi phí cho mức sản lượng bất kỳ. Hãy lập hàm dự toán từ MC.',
  'Dùng phương pháp tích phân, viết công thức C(q) với hằng số đã xác định.',
]);
varyTask('stock', 0, 2, [
  'Nhà quản lý nên dự trữ bao nhiêu tấn để tiết kiệm nhất? Tính chi phí tại đó.',
  'Dùng đạo hàm xác định lượng tồn kho tối ưu và chi phí tương ứng.',
  'Tìm q dương để C(q) đạt giá trị nhỏ nhất. Mức chi phí thấp nhất là bao nhiêu triệu đồng?',
  'Xác định điểm dừng của hàm chi phí, kiểm tra cực tiểu rồi tính giá trị tối thiểu.',
  'Nếu được tự chọn mức dự trữ, đại lý sẽ chọn q nào để tổng chi thấp nhất? Xác định số tiền phải chi.',
  'Xác định phương án tồn kho ít tốn kém nhất theo mô hình liên tục. Nêu rõ lượng và chi phí.',
  'Lượng hàng nào làm chi phí dự trữ đạt cực tiểu? Dùng đạo hàm bậc hai để kiểm tra và tính chi phí.',
  'Giải bài toán tối thiểu hóa C trên miền q dương. Báo cáo kết quả bằng tấn và triệu đồng.',
]);
varyTask('rank', 0, 1, [
  'Với giá trị nào của m thì ma trận có nghịch đảo? Tính hạng tại giá trị làm định thức triệt tiêu.',
  'Tìm m để ba dòng của ma trận độc lập tuyến tính. Khi chúng phụ thuộc, hạng của ma trận là bao nhiêu?',
  'Biện luận hạng theo m và suy ra điều kiện khả nghịch.',
  'Dùng phép biến đổi dòng tìm tham số làm ma trận suy biến. Kết luận hạng trong từng trường hợp.',
  'Xác định m để định thức khác 0. Khi định thức bằng 0, hãy xác định hạng.',
  'Khi nào hệ với ma trận hệ số đã cho có nghiệm duy nhất với mọi vế phải? Xét hạng ở trường hợp còn lại.',
  'Xét sự tồn tại ma trận nghịch đảo theo m. Nếu nghịch đảo không tồn tại, tìm số hàng độc lập lớn nhất.',
  'Tìm m để ma trận có hạng 3. Với các m còn lại, kết luận hạng và khả năng tìm nghịch đảo.',
  'Dùng khử Gauss xác định giá trị ngoại lệ của m làm ma trận mất khả nghịch, rồi tính hạng tại đó.',
]);
varyTask('shop', 0, 1, [
  'Viết hệ dưới dạng ma trận. Từ ba hóa đơn, suy ra đơn giá của A, B và C.',
  'Xem các đơn giá là ẩn số. Lập phương trình ma trận và dùng phép khử để giải.',
  'Một nhân viên quên bảng đơn giá. Hãy khôi phục bảng bằng cách lập và giải hệ tuyến tính dạng ma trận.',
  'Lập ma trận số lượng của ba đơn hàng. Dùng tổng tiền mỗi đơn để xác định giá niêm yết.',
  'Biểu diễn ba giao dịch bằng hệ ma trận và tính giá của một đơn vị từng mặt hàng.',
  'Xác định giá chưa giảm của ba loại hàng. Viết rõ hệ số theo đúng thứ tự A, B, C trong ma trận.',
  'Hãy tìm bộ giá phù hợp đồng thời với cả ba lần bán. Trình bày phép khử từ hệ ma trận.',
  'Sử dụng phương pháp ma trận, xác định ba đơn giá tính theo nghìn đồng từ số liệu trên.',
  'Kế toán cần tách giá riêng từng mặt hàng từ các hóa đơn gộp. Hãy lập hệ dạng ma trận và giải.',
]);
varyTask('market', 0, 3, [
  'Từ điều kiện cung bằng cầu ở từng thị trường, thiết lập phương trình ma trận xác định các giá.',
  'Xác định các phương trình cân bằng rồi tính bộ giá và bộ lượng ban đầu.',
  'Viết mô hình cân bằng dưới dạng Mp=b, chỉ rõ ma trận hệ số và vectơ vế phải.',
  'Mỗi mặt hàng phải bán hết lượng cung. Lập hệ tuyến tính dạng ma trận theo ba giá.',
  'Tìm giá và lượng để cả hai thị trường cùng cân bằng. Trình bày hệ phương trình đã dùng.',
  'Thiết lập hệ cân bằng ba mặt hàng. Sắp xếp các cột ma trận theo thứ tự giá hàng 1, 2, 3.',
  'Lập và giải mô hình cân bằng trước khi có sự thay đổi của cầu. Tính đủ giá và lượng.',
]);
varyTask('eigen', 0, 2, [
  'Tìm một hệ vectơ riêng trực chuẩn của A và ma trận chéo tương ứng.',
  'Xác định trị riêng rồi lập ma trận trực giao P để đưa A về dạng chéo.',
  'Tìm các số λ và hai vectơ đơn vị vuông góc tương ứng. Viết đẳng thức chéo hóa A.',
  'Tìm P trực giao và D chéo để A=PDPᵀ. Trình bày cách tìm từng cột của P.',
  'Tính các trị riêng của A và đưa dạng toàn phương về dạng chính tắc bằng phép đổi biến trực giao.',
  'Tìm hai vectơ riêng vuông góc, chuẩn hóa chúng rồi viết PᵀAP.',
  'Từ phương trình đặc trưng, xác định ma trận trực giao chéo hóa A và ma trận đường chéo thu được.',
  'Hãy xác định trị riêng và một cơ sở trực chuẩn gồm các vectơ riêng. Dùng cơ sở đó để chéo hóa A.',
]);

// Các đề gốc giữ nguyên yêu cầu. Thay lời dẫn cho các biến thể cùng phương pháp.
function varyIntegral(id, prompts) {
  for (const [index, prompt] of Object.entries(prompts)) {
    const question = bank[id].items[index];
    question.body = prompt + question.body.slice(question.body.indexOf('|@'));
  }
}
varyIntegral('sub', {
  2: 'Dùng phép đổi biến thích hợp để tính chính xác tích phân chứa căn sau.',
  3: 'Bằng cách đặt mẫu số làm biến mới, hãy tính I.',
  4: 'Tính I bằng phương pháp đổi biến. Ghi rõ hai cận mới của tích phân.',
  5: 'Tính I bằng cách đổi biến, sau đó lấy tích phân từng phần đối với hàm logarit.',
  6: 'Hãy chọn số mũ làm biến mới rồi xác định giá trị của I.',
  7: 'Tính giá trị chính xác của I bằng phương pháp đổi biến dưới dấu căn.',
  8: 'Đặt biến phụ để đưa I về tích phân của một hàm lũy thừa rồi tính kết quả.',
  9: 'Thực hiện phép đổi biến thích hợp, biểu diễn kết quả của I theo logarit tự nhiên.',
});
varyIntegral('parts', {
  3: 'Áp dụng công thức tích phân từng phần một lần để tính chính xác I.',
  4: 'Tính tích phân sau bằng phương pháp từng phần. Trình bày rõ cách chọn u và dv.',
  5: 'Bằng cách chọn u = x, hãy tính tích phân xác định sau.',
  7: 'Sử dụng tích phân từng phần để tính I, giữ nguyên π trong kết quả.',
  8: 'Dùng phương pháp từng phần để tính I. Viết kết quả chính xác theo e.',
  9: 'Hãy tính I bằng cách chuyển đạo hàm sang thừa số x trong công thức từng phần.',
});
varyIntegral('improper', {
  7: 'Dùng định nghĩa tích phân suy rộng để kết luận I có hội tụ hay không.',
  8: 'Thay cận vô hạn bằng b rồi lấy giới hạn để xét hội tụ và tính giá trị của I nếu có.',
  9: 'Tính tích phân suy rộng sau. Giải thích kết luận hội tụ bằng một giới hạn.',
});
// Giữ dữ kiện, điều kiện, đơn vị và cách làm khi thay cách hỏi.
varyTask('save', 0, 4, [
  'Gọi m là số tiền gửi khi con chào đời. Viết tổng cấp số nhân cho các khoản gửi thêm và biểu diễn số dư lúc con tròn 18 tuổi.',
  'Quy tất cả khoản gửi về cuối năm thứ 10, ngay sau lần gửi cuối. Viết số dư dưới dạng cấp số nhân.',
  'Viết số tiền có được khi hết 36 tháng dưới dạng tổng cấp số nhân, có tính lãi của tháng gửi đầu tiên.',
  'Dùng tổng cấp số nhân xác định số tiền trong sổ ngay sau lần chuyển tiền tháng 12.',
  'Lập hai tổng cấp số nhân để so sánh tài sản của quỹ theo A và B tại cuối năm thứ 8.',
  'Ký hiệu tiền đặt cọc gửi tiết kiệm ngay hôm nay là m triệu đồng. Dùng cấp số nhân lập biểu thức số dư sau lần nộp thứ sáu.',
]);
varyTask('loan', 0, 2, [
  'Gọi a là số tiền phải trả mỗi năm. Quy sáu khoản trả về ngày nhận máy và lập phương trình cấp số nhân theo a.',
  'Viết phương trình cho biết hiện giá của 18 khoản trả hằng tháng bằng vốn vay. Chỉ ra công bội.',
  'Nếu thanh toán một lần từ lúc ký, hãy lập tổng hiện giá của năm khoản phí bảo dưỡng.',
  'Chiết khấu sáu khoản tiền thuê về hiện tại. Biểu diễn kết quả bằng một tổng cấp số nhân.',
  'Đặt a là mức trả hằng năm. Lập tổng cấp số nhân xác định a theo số tiền vay ban đầu.',
  'Biểu diễn chi phí mua quyền sử dụng trong 8 năm bằng một tổng cấp số nhân tại ngày ký hợp đồng.',
]);
varyTask('profit', 0, 3, [
  'Viết phương trình đường cầu tuyến tính theo giá p, với p tính bằng nghìn đồng/chiếc.',
  'Từ dữ liệu chi phí biên, tìm C(q) rồi thiết lập lợi nhuận theo sản lượng.',
  'Hãy xác định hai hàm theo q biểu diễn tổng chi phí và phần doanh thu còn lại sau khi trừ chi phí.',
  'Từ mức thay đổi lượng bán khi hạ giá, suy ra số sách bán được mỗi tháng theo giá p, tính bằng nghìn đồng.',
  'Viết biểu thức lãi ròng hằng tháng của doanh nghiệp, tính cả khoản chi cho quảng cáo.',
  'Xác định hàm chi phí có giá trị tại 0 bằng chi phí cố định. Dùng kết quả đó để lập hàm lợi nhuận.',
  'Xác định quan hệ tuyến tính giữa số phụ kiện tiêu thụ và đơn giá p tính bằng nghìn đồng.',
]);
varyTask('elastic', 1, 2, [
  'Lập doanh thu theo giá vé và tìm giá vé giúp doanh thu tháng đạt cực đại.',
  'Biểu diễn doanh thu phòng tập theo đơn giá mỗi lượt. Dùng đạo hàm để chọn mức giá cho doanh thu cao nhất.',
  'Tháng thứ mấy có doanh thu cao nhất? Xác định số tiền thu được khi đó đến 0,01 nghìn đồng.',
  'Chủ khu vui chơi muốn thu về nhiều tiền bán vé nhất mỗi tháng. Lập hàm doanh thu và đề xuất giá vé.',
  'Hãy chỉ ra thời điểm doanh thu chuyển từ tăng sang giảm. Tính giá trị cực đại đến 0,01 nghìn đồng.',
  'Viết doanh thu bãi xe dưới dạng hàm của p rồi dùng dấu đạo hàm để chọn giá tối ưu.',
  'Doanh thu đạt đỉnh sau bao nhiêu tháng? Làm tròn doanh thu tại đỉnh đến 0,01 nghìn đồng.',
  'Xác định hàm doanh thu bán vé mỗi tháng. Rạp nên đặt giá vé bao nhiêu để tối đa hóa doanh thu?',
]);
bank.stock.items[1].asks[0] =
  'Siêu thị nên giữ bao nhiêu tấn hàng để chi phí dự trữ nhỏ nhất? Tính chi phí nhỏ nhất đó.';
const marginalPrompts = [
  'Dùng phân tích cận biên ước tính mức tăng chi phí khi nâng sản lượng lên',
  'Nếu nhà máy nhận thêm đơn hàng để nâng sản lượng lên',
  'Áp dụng vi phân để tính gần đúng chi phí tăng thêm khi sản lượng đạt',
  'Ước lượng theo chi phí biên khoản tiền cần chi thêm để sản xuất tổng cộng',
  'Khi doanh nghiệp điều chỉnh sản lượng lên',
  'Tính chi phí biên tại mức đang sản xuất. Dựa vào đó, ước tính phần chi phí tăng khi sản lượng lên',
  'Một phương án đề nghị nâng mức sản xuất lên',
  'Từ sản lượng hiện tại, hãy dùng vi phân để dự tính chi phí phát sinh thêm nếu sản xuất',
  'Dùng đạo hàm tại mức sản xuất ban đầu để ước lượng phần tăng của tổng chi phí khi nâng sản lượng lên',
  'Sản lượng kỳ tới dự kiến đạt',
];
for (const e of bank.margin.items) {
  const [, , , , q, d] = margins[e.i];
  const units = Math.round((q + d) * 1000) + ' sản phẩm';
  const tail = {
    1: ', hãy dùng vi phân ước lượng số tiền phải chi thêm.',
    4: ', tổng chi phí dự kiến tăng thêm bao nhiêu triệu đồng theo phân tích cận biên?',
    6: '. Dùng chi phí biên dự toán khoản chi tăng thêm.',
    9: '. Hãy dùng vi phân dự báo mức thay đổi chi phí so với hiện tại.',
  };
  e.asks[0] = marginalPrompts[e.i] + ' ' + units + (tail[e.i] || '.');
}
varyTask('taylor', 0, 2, [
  'Khai triển hàm đã cho tại 0 và viết đa thức Taylor đến bậc ba.',
  'Tìm đa thức Maclaurin bậc hai của f.',
  'Hãy viết xấp xỉ Taylor quanh 0 có đủ các số hạng đến bậc ba.',
  'Dùng các giá trị của f, đạo hàm cấp một và cấp hai tại 0 để lập đa thức Taylor bậc hai.',
  'Lập đa thức bậc ba theo công thức Taylor với tâm khai triển bằng 0.',
  'Tìm bốn hệ số của đa thức Taylor bậc ba của f tại gốc tọa độ.',
  'Viết công thức gần đúng f(x) quanh 0 bằng đa thức Taylor đến số hạng chứa x².',
  'Xác định đa thức Maclaurin đến số hạng chứa x³.',
]);
bank.surplus.items[1].asks[0] =
  'Xác định giao điểm kinh tế của hai đường cung và cầu. Ghi rõ mức giá và lượng tương ứng.';
bank.surplus.items[2].asks[0] =
  'Tìm mức giá để thị trường không dư cung hoặc dư cầu và tính sản lượng giao dịch tại mức giá này.';
bank.willing.items[1].asks[0] = 'Với giá công bố trên, hãy tìm số lượng hàng người tiêu dùng muốn mua.';
varyIntegral('sub', { 1: 'Đổi biến để tính giá trị của tích phân sau. Trình bày rõ bước thay cận.' });
varyIntegral('improper', {
  1: 'Dùng phép đặt ẩn phụ thích hợp, hãy xét hội tụ và tính tích phân sau nếu tồn tại.',
  2: 'Tính tích phân trên nửa trục dương sau bằng cách đưa về một tích phân có cận hữu hạn rồi lấy giới hạn.',
  3: 'Hãy xác định giá trị của I và chỉ ra giới hạn chứng tỏ tích phân hội tụ.',
  4: 'Thực hiện phép đổi biến thích hợp để xét sự hội tụ của I. Nếu hội tụ, tính giá trị chính xác.',
  5: 'Cho tích phân I có cận trên vô hạn. Hãy đưa về dạng nguyên hàm arctan và tính giới hạn tương ứng.',
  6: 'Xét sự hội tụ và tính giá trị của tích phân sau, sử dụng cùng một cận trên hữu hạn cho hai số hạng.',
});
varyTask('power', 0, 1, [
  'Chéo hóa trực giao A bằng cách tìm các trị riêng và chuẩn hóa vectơ riêng ứng với từng trị riêng.',
  'Tìm cơ sở trực chuẩn gồm các vectơ riêng của A rồi viết ma trận đường chéo tương ứng.',
  'Hãy đưa A về dạng PDPᵀ với P trực giao. Chỉ rõ các trị riêng và các cột của P.',
  'Xác định hai hướng riêng của ma trận truy hồi. Lập ma trận trực giao P và ma trận chéo D sao cho PᵀAP=D.',
  'Từ phương trình đặc trưng, tìm trị riêng và một hệ vectơ riêng trực chuẩn. Viết đẳng thức chéo hóa A.',
  'Xác định ma trận trực giao biến A thành ma trận chéo. Nêu rõ cách tìm các cột và các phần tử đường chéo.',
  'Tính trị riêng của A rồi tìm phép đổi cơ sở trực chuẩn để ma trận trong cơ sở mới có dạng chéo.',
  'Tìm hai vectơ riêng đơn vị vuông góc và các trị riêng tương ứng. Dùng chúng để chéo hóa trực giao A.',
  'Phân tích A thành tích của một ma trận trực giao, một ma trận chéo và ma trận chuyển vị của ma trận trực giao đó.',
]);
varyTask('param', 0, 2, [
  'Xác định các trị riêng và một cơ sở trực chuẩn gồm các vectơ riêng để chéo hóa $A_m$ với mọi giá trị của m.',
  'Tìm các khoảng của m để Q xác định dương hoặc không xác định. Phân loại riêng tại các giá trị biên.',
  'Tìm ma trận trực giao đưa $A_m$ về dạng đường chéo cho mọi m, nêu trị riêng và vectơ riêng tương ứng.',
  'Phân loại tính xác định của Q theo tham số m. Xét cả những trường hợp định thức bằng 0.',
  'Chéo hóa trực giao ma trận đã cho theo m. Ghi rõ các vectơ riêng và trị riêng cả khi hai trị riêng trùng nhau.',
  'Xác định khi nào Q dương với mọi vectơ khác 0, khi nào chỉ không âm và khi nào nhận cả hai dấu.',
  'Hãy chỉ ra các trị riêng và chọn hai vectơ riêng vuông góc để lập phép chéo hóa trực giao theo m.',
  'Dùng định thức và dấu phần tử đầu tiên của $A_m$ để xét tính xác định của Q trên toàn bộ trục tham số.',
]);
varyTask('income', 0, 2, [
  'Cho thuế suất 20%. Lập phương trình ma trận của mô hình và tính các đại lượng ở trạng thái cân bằng.',
  'Lập hệ ba ẩn biểu diễn mô hình. Tính thu nhập, tiêu dùng và đầu tư khi nền kinh tế cân bằng.',
  'Khi thuế suất là 12,5%, biểu diễn hệ ở dạng ma trận rồi tìm thu nhập, tiêu dùng và thu nhập sau thuế.',
  'Hãy lập và giải hệ phương trình tuyến tính tìm bộ ba (Y, C, I) ứng với mức chi tiêu chính phủ ban đầu.',
  'Thuế bằng một phần tư thu nhập. Hãy viết hệ ma trận và xác định các mức cân bằng.',
  'Với mức chi tiêu đã cho, tìm cân bằng của mô hình bằng cách giải hệ tuyến tính theo thu nhập, tiêu dùng và đầu tư.',
  'Dùng thuế suất ban đầu 25% để thiết lập hệ tuyến tính dạng ma trận. Xác định các đại lượng cân bằng trước khi điều chỉnh thuế.',
  'Tìm nghiệm cân bằng của mô hình. Viết rõ hệ phương trình theo ba đại lượng Y, C và I.',
]);
bank.market.items[1].asks[0] =
  'Từ điều kiện cân bằng của ba mặt hàng, hãy lập hệ tuyến tính theo giá và biểu diễn dưới dạng ma trận.';
