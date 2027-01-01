'use strict';
// Only the first lecture example. Each tag identifies one occurrence, even for equal coordinates.
function powerExample(e, i, coach) {
  const rows = [];
  const jump = (id, label) => traceButtons([[label, id]]);
  const link = (source, target, label) =>
    '<span class="numberRoute">' +
    jump(source, label) +
    '<span>→</span>' +
    jump(target, positionName(target)) +
    '</span>';
  function line(lead, expr, notes) {
    const numbered =
      i >= 2
        ? expr.replace(/\[[\w-]+:[^\]]+\]|[42]\^n/g, (part, offset) =>
            part.startsWith('[') ? part : '[base-' + i + '-' + rows.length + '-' + offset + ':' + part[0] + ']^n',
          )
        : expr;
    const tex = numbered.replace(/\[([\w-]+):([^\]]+)\]/g, (_, id, v) => traceTerm(id, v));
    const copy = traceMath(tex, true);
    const mirror = copy.replace(/data-trace="([\w-]+)"/g, 'data-jump="$1" tabindex="0" role="button"');
    rows.push(
      `<div class="stepColumns pair"><div class="paper"><p>${lead}</p><button class="eq tapMath" data-act="${stepAction(e, i)}">${copy}</button></div><div class="explain"><div class="eq repeatFormula">${mirror}</div><ul class="studyList">${notes.map((n) => '<li>' + n.replaceAll('√2', math(T`\sqrt{2}`)) + '</li>').join('')}</ul></div></div>`,
    );
  }
  if (i === 0) {
    line(
      'a) Lập phương trình đặc trưng.',
      T`P_A(\lambda)=\det(A-\lambda I_2)=\begin{vmatrix}[da:3]-\lambda &[db:1]\\[dc:1]&[dd:3]-\lambda\end{vmatrix}`,
      [
        'Từ ma trận trong đề, chép hai số ' +
          link('given-a', 'da', '3 trên đường chéo') +
          ' và ' +
          link('given-d', 'dd', '3 ở góc dưới phải') +
          '. Trừ λ tại hai ô này vì đường chéo của I₂ gồm hai số 1.',
        'Hai ô còn lại trừ λ × 0 nên chép nguyên ' +
          link('given-b', 'db', '1 ở trên phải') +
          ' và ' +
          link('given-c', 'dc', '1 ở dưới trái') +
          '.',
      ],
    );
    line(
      'Khai triển định thức và cho bằng 0.',
      T`([diag:3]-\lambda)^2-[off:1]\cdot[off2:1]=0\iff [root:3]-\lambda=\pm[unit:1]`,
      [
        'Nhân hai ô chéo chính giống nhau thành (3 − λ)². Trừ tích ' +
          jump('db', '1 trên phải') +
          ' × ' +
          jump('dc', '1 dưới trái') +
          '.',
        'Chuyển 1 × 1 sang phải được (3 − λ)² = 1. Lấy căn hai vế cho hai trường hợp +1 và −1.',
      ],
    );
    line(
      'Suy ra hai trị riêng.',
      T`\lambda_1=[l1a:3]+[l1b:1]=[power-source-1:4],\qquad\lambda_2=[l2a:3]-[l2b:1]=[power-source-2:2]`,
      [
        'Từ ' +
          jump('root', '3') +
          ' − λ = −' +
          jump('unit', '1') +
          ' suy ra 3 + 1 = λ. Đây là ' +
          jump('power-source-1', '4') +
          '.',
        'Với 3 − λ = 1, chuyển vế được λ = 3 − 1 = ' +
          jump('power-source-2', '2') +
          '. Giữ thứ tự này khi ghép cột.',
      ],
    );
  }
  if (i === 1) {
    for (const j of [1, 2]) {
      const l = j === 1 ? 4 : 2,
        sign = j === 1 ? '' : '-',
        y = sign + '1',
        c = j === 1 ? '-1' : '1';
      line(
        'Với λ' + (j === 1 ? '₁' : '₂') + ' = ' + l + ', giải (A − λI₂)X = 0.',
        T`\begin{pmatrix}[diag${j}a:3]-[val${j}:${l}]&[side${j}a:1]\\[side${j}b:1]&[diag${j}b:3]-[valB${j}:${l}]\end{pmatrix}\binom{x_1}{x_2}=\binom00`,
        [
          'Lấy ' +
            link('power-source-' + j, 'val' + j, 'λ = ' + l) +
            ' và ' +
            jump('valB' + j, 'ô cuối') +
            '. Hai số 3 là hai ô chéo của A.',
          'Tính 3 − ' +
            l +
            ' = ' +
            c +
            '. Hai số 1 ngoài đường chéo lấy từ A. Hai số 0 bên phải có sẵn trong mẫu tìm vectơ riêng.',
        ],
      );
      line(
        'Hai phương trình tương đương, lấy dòng đầu.',
        T`[co${j}:${c}]x_1+[coeff${j}:1]x_2=0\iff x_2=${sign}x_1`,
        [
          'Nhân hàng đầu với cột ẩn. Ô ' +
            jump('co' + j, c) +
            ' nhân x₁, ô ' +
            jump('coeff' + j, '1') +
            ' nhân x₂. ' +
            (j === 1 ? 'Dòng dưới là dòng trên nhân −1.' : 'Dòng dưới trùng dòng trên.'),
          j === 1 ? 'Cộng x₁ vào hai vế để còn x₂ = x₁.' : 'Trừ x₁ ở cả hai vế để còn x₂ = −x₁.',
        ],
      );
      line(
        'Chọn một vectơ riêng khác 0.',
        T`x_1=[pick${j}:1]\Rightarrow x_2=[res${j}:${y}]\Rightarrow v_${j}=\binom{[power-v${j}x:1]}{[power-v${j}y:${y}]}`,
        [
          'x₁ là ẩn tự do. Chọn 1 để tính gọn vì chọn 0 sẽ làm cả cột bằng 0. ' +
            link('pick' + j, 'power-v' + j + 'x', 'x₁ = 1') +
            '.',
          (j === 1 ? 'Thế x₁ = 1 vào x₂ = x₁. ' : 'Thế x₁ = 1 vào x₂ = −x₁, được −(1) = −1. ') +
            link('res' + j, 'power-v' + j + 'y', 'x₂ = ' + y) +
            '.',
        ],
      );
    }
    for (const j of [1, 2]) {
      const y = j === 1 ? '1' : '-1';
      line(
        'Tính độ dài vectơ thứ ' + j + '.',
        T`\lVert v_${j}\rVert=\sqrt{[power-norm${j}x:1]^2+( [power-norm${j}y:${y}])^2}=\sqrt{[sq${j}a:1]+[sq${j}b:1]}=[len${j}:\sqrt{2}]`,
        [
          'Mẫu cần điền là ' + math(T`\sqrt{x_1^2+x_2^2}`) + '. Giữ dấu căn, dấu cộng và hai số mũ 2.',
          link('power-v' + j + 'x', 'power-norm' + j + 'x', 'Hàng trên của v' + j + ' là 1') +
            ' vào x₁. Bình phương được 1 × 1 = 1.',
          link('power-v' + j + 'y', 'power-norm' + j + 'y', 'Hàng dưới là ' + y) +
            ' vào x₂. ' +
            (j === 1 ? '1 × 1 = 1.' : '(−1) × (−1) = 1.') +
            ' Cộng hai kết quả được 2 nên độ dài bằng √2.',
        ],
      );
    }
    line(
      'Kiểm tra hai vectơ vuông góc.',
      T`v_1^Tv_2=[dot1:1]\cdot[dot2:1]+[dot3:1]\cdot([dot4:-1])=[dp:1]-[dn:1]=[dz:0]`,
      [
        'Nhân hai ô trên cùng hàng. ' +
          link('power-v1x', 'dot1', '1 của v₁') +
          ' nhân ' +
          link('power-v2x', 'dot2', '1 của v₂') +
          ' được 1.',
        'Nhân hai ô dưới cùng hàng. ' +
          link('power-v1y', 'dot3', '1 của v₁') +
          ' nhân ' +
          link('power-v2y', 'dot4', '−1 của v₂') +
          ' được −1. Cộng hai tích được 0.',
      ],
    );
    for (const j of [1, 2]) {
      const y = j === 1 ? '1' : '-1';
      line(
        'Chia vectơ thứ ' + j + ' cho độ dài của chính nó.',
        T`e_${j}=\frac{v_${j}}{\lVert v_${j}\rVert}=\frac{1}{[div${j}:\sqrt{2}]}\binom{[col${j}x:1]}{[col${j}y:${y}]}`,
        [
          'Chia cho một số tức là nhân với 1 trên số đó. Số 1 ở tử thuộc mẫu cố định. Lấy ' +
            link('len' + j, 'div' + j, 'độ dài √2') +
            ' vào mẫu số.',
          link('power-v' + j + 'x', 'col' + j + 'x', 'Tọa độ trên 1') +
            ' và ' +
            link('power-v' + j + 'y', 'col' + j + 'y', 'tọa độ dưới ' + y) +
            ' giữ nguyên thứ tự trong cột.',
        ],
      );
    }
    line(
      'Ghép hai cột đã chuẩn hóa.',
      T`P=(e_1\ e_2)=\frac{1}{[pden:\sqrt{2}]}\begin{pmatrix}[p11:1]&[p12:1]\\[p21:1]&[p22:-1]\end{pmatrix}`,
      [
        'Cả ' +
          jump('div1', 'cột 1') +
          ' và ' +
          jump('div2', 'cột 2') +
          ' có cùng độ dài. Viết hệ số chung ' +
          math(T`\\dfrac{1}{\\sqrt{2}}`) +
          '. Mẫu số là ' +
          jump('pden', '√2') +
          ' ra trước ma trận một lần.',
        'Cột 1 lấy từ e₁. ' +
          link('col1x', 'p11', '1 trên') +
          ' ở ô (1,1). ' +
          link('col1y', 'p21', '1 dưới') +
          ' ở ô (2,1).',
        'Cột 2 lấy từ e₂. ' +
          link('col2x', 'p12', '1 trên') +
          ' ở ô (1,2). ' +
          link('col2y', 'p22', '−1 dưới') +
          ' ở ô (2,2).',
      ],
    );
    line('Vậy A được chéo hóa trực giao.', T`P^TAP=D=\begin{pmatrix}[d11:4]&0\\0&[d22:2]\end{pmatrix}`, [
      'Mẫu ' +
        math(T`D=\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}`) +
        ' có hai số 0 cố định ngoài đường chéo. Chữ T yêu cầu đổi hàng thành cột.',
      'Cột đầu P lấy từ v₁ nên ' + link('power-source-1', 'd11', 'λ₁ = 4') + ' ở góc trên trái.',
      'Cột sau P lấy từ v₂ nên ' +
        link('power-source-2', 'd22', 'λ₂ = 2') +
        ' ở góc dưới phải. Nếu đổi thứ tự hai cột của P, đổi chỗ hai trị riêng trong D.',
    ]);
  }
  if (i === 2) {
    line(
      'b) Với n nguyên không âm, ta có',
      T`A^n=PD^nP^T,\quad D^n=\begin{pmatrix}[pow4:4]^n&0\\0&[pow2:2]^n\end{pmatrix}`,
      [
        'Hai ô chéo lấy từ D. ' +
          link('d11', 'pow4', '4') +
          ' và ' +
          link('d22', 'pow2', '2') +
          '. Nâng mỗi ô chéo lên mũ n. Với n = 0, D⁰ là ma trận đơn vị.',
      ],
    );
    line('Nhân P với D mũ n trước.', T`PD^n=\frac1{[pdroot:\sqrt2]}\begin{pmatrix}4^n&2^n\\4^n&-2^n\end{pmatrix}`, [
      'Nhân cột 1 của P với 4ⁿ và cột 2 với 2ⁿ. Dấu âm dưới phải lấy từ ' + jump('p22', '−1 ở ô (2,2)') + '.',
    ]);
    line(
      'Nhân tiếp với P chuyển vị.',
      T`A^n=\frac1{[half:2]}\begin{pmatrix}4^n+2^n&4^n-2^n\\4^n-2^n&4^n+2^n\end{pmatrix}`,
      [
        'P ở bài này đối xứng nên Pᵀ = P. Nhân hai hệ số bên ngoài được ' +
          math(T`\dfrac1{\sqrt2}\cdot\dfrac1{\sqrt2}=\dfrac1{\sqrt2\cdot\sqrt2}=\dfrac12`) +
          '. Số ' +
          jump('half', '2 ở mẫu') +
          ' lấy từ tích hai căn.',
        'Hàng trên nhân lần lượt hai cột (1, 1) và (1, −1) nên được 4ⁿ + 2ⁿ và 4ⁿ − 2ⁿ.',
        'Hàng dưới có −2ⁿ. Nhân với 1 được −2ⁿ, nhân với −1 được +2ⁿ.',
      ],
    );
  }
  if (i === 3) {
    line('Từ hệ thức truy hồi, suy ra', T`v_1=Av_0,\quad v_2=A^2v_0,\quad v_n=A^nv_0`, [
      'Ở ý b, v₀ là vectơ đầu của dãy. Mỗi lần tăng chỉ số một đơn vị thì nhân thêm A bên trái. Từ 0 tới n có n lần nhân.',
    ]);
    line(
      'Nhân từng hàng với vectơ đầu.',
      T`v_n=\frac1{[half2:2]}\binom{[top:3](4^n+2^n)+[bottom:1](4^n-2^n)}{[low3:3](4^n-2^n)+[low1:1](4^n+2^n)}`,
      [
        'Lấy ' +
          link('initial-x', 'top', '3 ở hàng trên v₀') +
          ' nhân ô thứ nhất của từng hàng. Lấy ' +
          link('initial-y', 'bottom', '1 ở hàng dưới v₀') +
          ' nhân ô thứ hai rồi cộng hai tích.',
      ],
    );
    line('Gom các hạng cùng cơ số.', T`v_n=\binom{[up:2]\cdot4^n+2^n}{[down:2]\cdot4^n-2^n}`, [
      'Cả hai hàng đều có ' + math(T`\dfrac{3+1}{2}=2`) + ' đứng trước ' + math('4^n') + '.',
      'Hệ số của ' +
        math('2^n') +
        ' ở hàng trên bằng ' +
        math(T`\dfrac{3-1}{2}=1`) +
        ', ở hàng dưới bằng ' +
        math(T`\dfrac{-3+1}{2}=-1`) +
        '.',
    ]);
  }
  const extras = coach.at(i);
  const tools = extras.includes('<details class="fx"') ? extras.slice(extras.indexOf('<details class="fx"')) : '';
  return `<div class="step samplePower"><div class="stepNo">${i + 1}</div><div class="stepContent">${headingForStep(e, i)}${exampleSwitch(i)}${rows.join('')}${tools ? '<div class="explain">' + tools + '</div>' : ''}</div></div>`;
}
function positionName(id) {
  const exact = {
    da: 'A · hàng 1, cột 1',
    db: 'A · hàng 1, cột 2',
    dc: 'A · hàng 2, cột 1',
    dd: 'A · hàng 2, cột 2',
    val1: 'thay λ₁ vào ô đầu',
    val2: 'thay λ₂ vào ô đầu',
    dot1: 'số thứ nhất',
    dot2: 'số thứ hai',
    dot3: 'số thứ ba',
    dot4: 'số thứ tư',
    d11: 'D · hàng 1, cột 1',
    d22: 'D · hàng 2, cột 2',
    pow4: 'cơ số 4',
    pow2: 'cơ số 2',
    top: 'nhân cột 1',
    bottom: 'nhân cột 2',
    'power-source-1': 'trị riêng thứ nhất',
    'power-source-2': 'trị riêng thứ hai',
    'initial-x': 'v₀ · hàng trên',
    'initial-y': 'v₀ · hàng dưới',
    pden: 'mẫu số của P',
  };
  if (exact[id]) return exact[id];
  if (/^p[12][12]$/.test(id)) return 'P · hàng ' + id[1] + ', cột ' + id[2];
  const pair = id.match(/^(power-v|power-norm|col)([12])([xy])$/);
  if (pair) {
    const sub = pair[2] === '1' ? '₁' : '₂',
      top = pair[3] === 'x';
    if (pair[1] === 'power-norm') return 'Độ dài v' + sub + ' · ' + (top ? 'ô x₁' : 'ô x₂');
    return (pair[1] === 'col' ? 'e' : 'v') + sub + (top ? ' · hàng trên' : ' · hàng dưới');
  }
  if (/^(len|div)/.test(id))
    return (id.startsWith('len') ? 'độ dài v' : 'mẫu số của e') + (id.endsWith('1') ? '₁' : '₂');
  if (/^(pick|res)/.test(id)) return id.startsWith('pick') ? 'x₁ tự chọn' : 'x₂ tính được';
  return 'Vị trí trong bài làm';
}
function showPowerSource(node, target, id) {
  const block = node.closest('.explain'),
    steps = node.closest('.steps');
  steps.querySelectorAll('.zoomSource').forEach((x) => x.remove());
  const view = document.createElement('div');
  view.className = 'zoomSource';
  const formula = target.closest('.katex');
  const zoom = (formula || target.closest('p') || target).cloneNode(true);
  for (const part of [zoom, ...zoom.querySelectorAll('[data-trace]')]) {
    if (part.dataset.trace === id) part.classList.add('zoomPoint');
    part.removeAttribute('data-trace');
  }
  const title =
    target.closest('.paper')?.querySelector('p')?.textContent ||
    target.closest('.stepContent')?.querySelector('h4')?.firstChild.textContent ||
    'Đề bài';
  view.innerHTML = `<div class="zoomHead"><b>${esc(id.startsWith('slot-') ? (target.closest('.problem') ? 'Đề bài' : 'Bài làm') + ' · ' + target.textContent : routeIdInfo(id))}</b><button type="button" aria-label="Đóng phần phóng to">×</button></div><div class="zoomMath"></div><small>${esc(title)}</small>`;
  view.querySelector('.zoomMath').append(zoom);
  const ref = steps.querySelector('[data-for-slot="' + CSS.escape(id) + '"]');
  if (ref) {
    view.querySelector('.zoomHead b').textContent = target.textContent + ' · ' + ref.dataset.slotLabel;
    const sourceId = ref.dataset.fromSlot;
    const source =
      sourceId &&
      target
        .closest('.exercise,.sampleBody,.examHelp')
        ?.querySelector('[data-trace="' + CSS.escape(sourceId) + '"]');
    if (source) {
      const src = (source.closest('.katex') || source.closest('p') || source).cloneNode(true);
      for (const part of [src, ...src.querySelectorAll('[data-trace]')]) {
        if (part.dataset.trace === sourceId) part.classList.add('zoomPoint');
        part.removeAttribute('data-trace');
      }
      const prev = document.createElement('div');
      prev.className = 'zoomMath zoomFrom';
      prev.append(src);
      const title = document.createElement('strong');
      title.textContent = source.closest('.problem') ? 'Lấy từ đề bài' : 'Lấy từ dòng đã tính';
      const dest = document.createElement('strong');
      dest.textContent = '↓ Thay vào dòng này';
      view.querySelector('.zoomMath').before(title, prev, dest);
    }
  }

  view.querySelector('button').onclick = () => {
    view.remove();
    node.classList.remove('traceActive');
    target.classList.remove('traceActive');
    node.focus({ preventScroll: true });
  };
  node.classList.add('traceActive');
  target.classList.add('traceActive');
  const anchor = node.closest('.inkScroll') || node.closest('li,.repeatFormula');
  if (anchor?.matches('li')) anchor.append(view);
  else (anchor || block).after(view);
  for (const point of view.querySelectorAll('.zoomPoint')) {
    const area = point.closest('.zoomMath');
    area.scrollLeft = point.getBoundingClientRect().left - area.getBoundingClientRect().left - area.clientWidth / 2;
  }
  if (view.getBoundingClientRect().bottom > innerHeight - 16)
    view.scrollIntoView({ block: 'center', behavior: 'instant' });
}
function exampleSwitch(i) {
  const cases = [
    [
      'Đổi ma trận, tìm hai số để điền vào D',
      T`A=\begin{pmatrix}a&b\\b&a\end{pmatrix}\quad\longrightarrow\quad\begin{pmatrix}5&2\\2&5\end{pmatrix}`,
      [
        'Kiểm tra hai ô chéo giống nhau và hai ô ngoài giống nhau. Đọc a = 5 và b = 2.',
        'Cột thứ nhất đi với tổng 5 + 2 = 7. Cột thứ hai đi với hiệu 5 − 2 = 3.',
        'Nếu hai ô chéo khác nhau, hãy giải phương trình định thức ở dòng đầu.',
      ],
    ],
    [
      'Đổi tọa độ, thay số nào dưới căn?',
      T`v=\binom{u}{w}=\binom{3}{-4}\quad\Rightarrow\quad\lVert v\rVert=\sqrt{3^2+(-4)^2}=5`,
      [
        'Ví dụ riêng về cách chuẩn hóa. Đọc số trên là 3, số dưới là −4. Thế 3 vào u và −4 vào w.',
        'Bình phương được 9 và 16. Cộng thành 25. Lấy căn được 5.',
        'Chia cả hai số cho 5. ' +
          math(T`e=\dfrac15\binom{3}{-4}=\binom{\frac35}{-\frac45}`) +
          '. Nếu hai cột dài khác nhau, chia riêng từng cột rồi ghép vào P.',
      ],
    ],
    [
      'Đổi trị riêng, tính lại lũy thừa',
      T`D=\begin{pmatrix}7&0\\0&3\end{pmatrix}\Rightarrow D^n=\begin{pmatrix}7^n&0\\0&3^n\end{pmatrix}`,
      [
        'Với ví dụ hai ô chéo 5 và hai ô ngoài 2, hàng đầu khi trừ 7 cho −2x₁ + 2x₂ = 0, khi trừ 3 cho 2x₁ + 2x₂ = 0. Chia cho 2 được đúng hai quan hệ của bài mẫu.',
        'Vì thế giữ P của bài mẫu và thay cơ số 4 bằng 7, cơ số 2 bằng 3. Hệ số ' +
          math(T`\dfrac12`) +
          ' vẫn do nhân hai hệ số của P.',
      ],
    ],
    [
      'Đổi vectơ đầu, gom lại các hệ số',
      T`v_0=\binom{8}{2},\quad\dfrac{8+2}{2}=5,\qquad\dfrac{8-2}{2}=3`,
      [
        'Giữ ma trận A của đề chính. Số 8 thay vào hai chỗ trước đây dùng 3, số 2 thay vào hai chỗ trước đây dùng 1.',
        'Hàng trên là ' +
          math(T`5\cdot4^n+3\cdot2^n`) +
          '. Hàng dưới là ' +
          math(T`5\cdot4^n-3\cdot2^n`) +
          '. Thử n = 0 được 5 + 3 = 8 và 5 − 3 = 2.',
      ],
    ],
  ];
  const [label, formula, notes] = cases[i];
  return `<details class="changeExample"><summary>Thử đổi đề · ${label}</summary><div class="eq">${math(formula, true)}</div><ol>${notes.map((note) => '<li>' + note + '</li>').join('')}</ol></details>`;
}
