import { ToeicPart, ToeicQuestion } from '../types';

export interface PartStrategyGuide {
  part: ToeicPart;
  name: string;
  shortLabel: string;
  timeBudget: string;
  fiveSecRule: string;
  topTraps: string[];
}

export const PART_STRATEGIES: Record<ToeicPart, PartStrategyGuide> = {
  1: {
    part: 1,
    name: 'Part 1 — Mô tả tranh',
    shortLabel: 'Part 1 (Tranh)',
    timeBudget: '5s nhìn tranh trước khi nghe',
    fiveSecRule:
      'Phân biệt ngay "is being + V3" (đang có người làm) vs "is/are + V3" (trạng thái tĩnh, không có người tác động).',
    topTraps: [
      'Bẫy chủ thể: Trong tranh chỉ có đồ vật nhưng đáp án lại nói "is being moved" (có người đang dời).',
      'Bẫy động từ sai hành động: "holding" vs "pointing at" vs "putting on" (đang mặc) vs "wearing" (đã mặc sẵn).',
      'Từ đồng âm: walking vs working; copying vs coffee.',
    ],
  },
  2: {
    part: 2,
    name: 'Part 2 — Hỏi & Đáp',
    shortLabel: 'Part 2 (Hỏi-Đáp)',
    timeBudget: '3 từ đầu tiên quyết định 70%',
    fiveSecRule:
      'Bắt chết từ để hỏi (Who / Where / When / Why / How) + Đừng loại câu trả lời gián tiếp kiểu "I’m not sure / Ask Linh / Haven’t you heard?".',
    topTraps: [
      'Bẫy lặp lại từ khóa trong câu hỏi (Repeated Word Trap) -> thường là SAI.',
      'Bẫy đồng âm gần giống (similar sound: file/fly, copy/coffee, write/right).',
      'Câu hỏi Yes/No nhưng đáp án mở đầu bằng thông tin thực tế hoặc câu hỏi ngược lại.',
    ],
  },
  3: {
    part: 3,
    name: 'Part 3 — Hội thoại công sở',
    shortLabel: 'Part 3 (Hội thoại)',
    timeBudget: 'Đọc lướt 3 câu hỏi trước khi băng chạy',
    fiveSecRule:
      'Đáp án hiếm khi dùng y nguyên từ trong audio — luôn nghe ý nghĩa và bắt cặp Paraphrase (ví dụ: "room too small" -> "exceeded capacity").',
    topTraps: [
      'Bẫy nhắc đến phương án sai trước rồi tự đính chính ("Actually, let’s do Thursday instead").',
      'Câu hỏi "What does the man imply?" kiểm tra ý ẩn đằng sau câu nói lịch sự.',
      'Phát âm Anh/Úc khác Mỹ ở các từ như schedule, brochure, advertisement, data.',
    ],
  },
  4: {
    part: 4,
    name: 'Part 4 — Độc thoại / Thông báo',
    shortLabel: 'Part 4 (Độc thoại)',
    timeBudget: 'Câu 1 nằm ở 2 câu đầu; Câu 3 nằm ở cuối',
    fiveSecRule:
      'Nghe kỹ 2 câu mở đầu để xác định người nói là ai / bối cảnh ở đâu, và bắt mệnh lệnh ở cuối ("Please contact...", "Don’t forget to...").',
    topTraps: [
      'Bẫy thời gian/con số thay đổi ("Originally scheduled for May 5, but moved to May 12").',
      'Câu hỏi mục đích hay ẩn sau cụm "I’m calling to...", "The purpose of today’s session is...".',
    ],
  },
  5: {
    part: 5,
    name: 'Part 5 — Hoàn thành câu (Tốc độ)',
    shortLabel: 'Part 5 (Ngữ pháp)',
    timeBudget: 'Mục tiêu ≤ 12 giây / câu',
    fiveSecRule:
      'Nhìn 4 đáp án TRƯỚC khi đọc cả câu! Nếu cùng gốc từ -> bài Từ loại (chỉ cần nhìn trước & sau chỗ trống, mất 5 giây).',
    topTraps: [
      'Bẫy Giới từ vs Liên từ: despite / due to (+ N) vs although / because (+ S + V).',
      'Bẫy rút gọn mệnh đề quan hệ (V-ing chủ động vs V-ed bị động).',
      'Bẫy collocation & cặp từ dễ nhầm (complimentary vs complementary, notify vs inform).',
    ],
  },
  6: {
    part: 6,
    name: 'Part 6 — Hoàn thành đoạn văn',
    shortLabel: 'Part 6 (Đoạn văn)',
    timeBudget: '≤ 30 giây / câu',
    fiveSecRule:
      'Với câu điền cả câu văn (Sentence Insertion), BẮT BUỘC đọc câu ngay trước và ngay sau chỗ trống để tìm từ nối & đại từ thay thế (this, however, therefore).',
    topTraps: [
      'Bẫy thì động từ: phải kiểm tra mốc thời gian ở câu trước đó trong đoạn.',
      'Bẫy chọn câu đúng ngữ pháp nhưng lệch mạch logic giữa 2 câu liền kề.',
    ],
  },
  7: {
    part: 7,
    name: 'Part 7 — Đọc hiểu & Paraphrase',
    shortLabel: 'Part 7 (Đọc hiểu)',
    timeBudget: '45–60 giây / câu (Scan từ khóa)',
    fiveSecRule:
      'Đọc câu hỏi trước để khoanh từ khóa (tên riêng, ngày tháng, mục đích), scan đúng đoạn chứa thông tin và đối chiếu Paraphrase.',
    topTraps: [
      'Câu hỏi "What is NOT mentioned?" cần kiểm tra loại trừ 3 ý có trong bài.',
      'Thông tin đính chính ở email phản hồi sau cùng (email #2 thường phủ quyết email #1).',
      'Từ vựng đồng nghĩa: mandatory = required, adjacent = next to, exempt = not required.',
    ],
  },
};

export const TOEIC_QUESTIONS: ToeicQuestion[] = [
  // =========================================================
  // PART 1 (8 questions)
  // =========================================================
  {
    id: 'p1-1',
    part: 1,
    skillTag: 'Bị động tiếp diễn vs Trạng thái',
    difficulty: '650+',
    sceneType: 'warehouse_forklift',
    sceneDescription: 'Nhà kho có xe nâng đang di chuyển thùng hàng trên pallet; các thùng khác xếp gọn trên kệ cao.',
    prompt: 'Nghe mô tả bức tranh và chọn đáp án đúng nhất.',
    audioScript:
      'A. Boxes are being loaded onto a truck outside. B. A worker is operating a forklift in a warehouse. C. Some pallets have been scattered across the floor. D. Several shelves are being dismantled by staff.',
    audioOptions: [
      'Boxes are being loaded onto a truck outside.',
      'A worker is operating a forklift in a warehouse.',
      'Some pallets have been scattered across the floor.',
      'Several shelves are being dismantled by staff.',
    ],
    audioOptionsVi: [
      'Các thùng hàng đang được chất lên xe tải bên ngoài.',
      'Một công nhân đang lái xe nâng trong nhà kho.',
      'Một số pallet bị vứt rải rác khắp sàn nhà.',
      'Vài kệ hàng đang bị nhân viên tháo dỡ.',
    ],
    options: [
      'Nghe mô tả (A)',
      'Nghe mô tả (B)',
      'Nghe mô tả (C)',
      'Nghe mô tả (D)',
    ],
    correctIndex: 1,
    explanationWhy:
      '(B) "A worker is operating a forklift in a warehouse" mô tả chính xác nhân viên đang lái xe nâng trong kho hàng.',
    trapAlert:
      '(A) sai địa điểm (outside/truck không có trong hình); (C) "scattered" (bừa bãi) trái với các thùng xếp gọn; (D) "dismantled" (tháo dỡ) là bẫy hành động không có thật.',
    realLifeTip: 'Động từ "operate machinery / a forklift" dùng rất phổ biến trong môi trường sản xuất & logistics.',
    targetSeconds: 20,
  },
  {
    id: 'p1-2',
    part: 1,
    skillTag: 'Hành động trong phòng họp',
    difficulty: '650+',
    sceneType: 'office_meeting',
    sceneDescription: 'Phòng họp văn phòng: một nữ nhân viên đang đứng chỉ tay vào biểu đồ trên màn hình chiếu, hai đồng nghiệp ngồi quanh bàn ghi chép.',
    prompt: 'Nghe 4 câu mô tả và chọn đáp án khớp với khung cảnh phòng họp.',
    audioScript:
      'A. The presenter is gesturing toward a chart on the screen. B. All the attendees are standing around the table. C. One of the employees is erasing a whiteboard. D. Laptop computers have been packed into briefcases.',
    audioOptions: [
      'The presenter is gesturing toward a chart on the screen.',
      'All the attendees are standing around the table.',
      'One of the employees is erasing a whiteboard.',
      'Laptop computers have been packed into briefcases.',
    ],
    audioOptionsVi: [
      'Người thuyết trình đang ra hiệu về phía biểu đồ trên màn hình.',
      'Tất cả người tham dự đều đang đứng quanh bàn.',
      'Một nhân viên đang lau bảng trắng.',
      'Máy tính xách tay đã được cất vào cặp tài liệu.',
    ],
    options: [
      'Nghe mô tả (A)',
      'Nghe mô tả (B)',
      'Nghe mô tả (C)',
      'Nghe mô tả (D)',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) "gesturing toward a chart on the screen" (ra hiệu / chỉ về phía biểu đồ trên màn hình) khớp 100%.',
    trapAlert:
      'Bẫy lượng từ "All the attendees are standing" (chỉ có 1 người đứng); (C) không có bảng trắng đang bị xóa; (D) laptop đang mở trên bàn chứ không phải cất vào cặp.',
    realLifeTip: '"gesture toward..." hay "point at a slide" là cụm miêu tả thuyết trình tự nhiên.',
    targetSeconds: 20,
  },
  {
    id: 'p1-3',
    part: 1,
    skillTag: 'Vật thể & Trạng thái tĩnh',
    difficulty: '750+',
    sceneType: 'cafe_laptop',
    sceneDescription: 'Quán cà phê yên tĩnh không có người ngồi: một chiếc laptop mở trên bàn gỗ, bên cạnh có ly cà phê và cuốn sổ tay.',
    prompt: 'Nghe mô tả cảnh bàn làm việc ở quán cà phê.',
    audioScript:
      'A. A customer is typing on a laptop computer. B. Coffee is being poured into a ceramic mug. C. A laptop has been left open beside a beverage. D. Chairs are being stacked in the corner of the café.',
    audioOptions: [
      'A customer is typing on a laptop computer.',
      'Coffee is being poured into a ceramic mug.',
      'A laptop has been left open beside a beverage.',
      'Chairs are being stacked in the corner of the café.',
    ],
    audioOptionsVi: [
      'Một khách hàng đang gõ trên máy tính xách tay.',
      'Cà phê đang được rót vào chiếc cốc sứ.',
      'Một chiếc laptop được mở sẵn bên cạnh đồ uống.',
      'Ghế đang được xếp chồng ở góc quán cà phê.',
    ],
    options: [
      'Nghe mô tả (A)',
      'Nghe mô tả (B)',
      'Nghe mô tả (C)',
      'Nghe mô tả (D)',
    ],
    correctIndex: 2,
    explanationWhy:
      '(C) "A laptop has been left open beside a beverage" dùng bị động hoàn thành diễn tả trạng thái không có người rất chuẩn TOEIC.',
    trapAlert:
      'Bẫy kinh điển Part 1: Tranh KHÔNG có người nhưng (B) dùng "is being poured" và (D) dùng "are being stacked" (thì tiếp diễn đòi hỏi phải thấy người đang làm!).',
    realLifeTip: 'Nhớ từ "beverage" (đồ uống) — từ paraphrase tủ thay cho coffee/tea/water.',
    targetSeconds: 20,
  },
  {
    id: 'p1-4',
    part: 1,
    skillTag: 'Cảnh đường phố & Giao thông',
    difficulty: '750+',
    sceneType: 'street_crosswalk',
    sceneDescription: 'Ngã tư thành phố: nhiều người đi bộ đang băng qua vạch kẻ đường, hai bên có hàng cây và đèn đường.',
    prompt: 'Nghe mô tả bức tranh đường phố.',
    audioScript:
      'A. Pedestrians are crossing at a marked intersection. B. Workers are paving the surface of the roadway. C. Bicycles are chained to a metal railing. D. Cars are parked diagonally along the curb.',
    audioOptions: [
      'Pedestrians are crossing at a marked intersection.',
      'Workers are paving the surface of the roadway.',
      'Bicycles are chained to a metal railing.',
      'Cars are parked diagonally along the curb.',
    ],
    audioOptionsVi: [
      'Người đi bộ đang băng qua ngã tư có vạch kẻ đường.',
      'Công nhân đang trải nhựa mặt đường.',
      'Xe đạp được khóa vào lan can kim loại.',
      'Xe hơi đỗ chéo dọc theo lề đường.',
    ],
    options: [
      'Nghe mô tả (A)',
      'Nghe mô tả (B)',
      'Nghe mô tả (C)',
      'Nghe mô tả (D)',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) "Pedestrians are crossing at a marked intersection" (Người đi bộ đang băng qua giao lộ có vạch kẻ).',
    trapAlert:
      'Từ "pedestrians" (người đi bộ) và "marked intersection / crosswalk" xuất hiện dày đặc trong Part 1 & Part 4 chỉ đường.',
    realLifeTip: 'Dùng "crosswalk" (Mỹ) hoặc "zebra crossing" (Anh) khi hỏi đường ngoài đời.',
    targetSeconds: 20,
  },
  {
    id: 'p1-5',
    part: 1,
    skillTag: 'Thiết bị văn phòng',
    difficulty: '650+',
    sceneType: 'printer_desk',
    sceneDescription: 'Góc văn phòng: một nhân viên nam đang cúi xuống nạp giấy hoặc kiểm tra máy in đa năng đặt cạnh tủ hồ sơ.',
    prompt: 'Nghe mô tả hành động bên máy in văn phòng.',
    audioScript:
      'A. A technician is repairing a ceiling light fixture. B. A man is tending to an office printer. C. Filing cabinets are being loaded onto a cart. D. Documents are scattered across the carpet.',
    audioOptions: [
      'A technician is repairing a ceiling light fixture.',
      'A man is tending to an office printer.',
      'Filing cabinets are being loaded onto a cart.',
      'Documents are scattered across the carpet.',
    ],
    audioOptionsVi: [
      'Một kỹ thuật viên đang sửa đèn trần.',
      'Một người đàn ông đang thao tác với chiếc máy in văn phòng.',
      'Tủ hồ sơ đang được chất lên xe đẩy.',
      'Tài liệu bị vứt rải rác khắp mặt thảm.',
    ],
    options: [
      'Nghe mô tả (A)',
      'Nghe mô tả (B)',
      'Nghe mô tả (C)',
      'Nghe mô tả (D)',
    ],
    correctIndex: 1,
    explanationWhy:
      '(B) "tending to an office printer" (đang thao tác/xử lý chiếc máy in văn phòng).',
    trapAlert:
      '"tend to" trong TOEIC Part 1 nghĩa là chăm sóc, xử lý, thao tác với một vật/máy móc — rất nhiều thí sinh band 550 không nhận ra cụm này!',
    realLifeTip: 'Khi máy in kẹt giấy, có thể nói: "Could someone tend to the printer? It has a paper jam."',
    targetSeconds: 20,
  },
  {
    id: 'p1-6',
    part: 1,
    skillTag: 'Công trường & Bảo trì',
    difficulty: '750+',
    sceneType: 'construction_ladder',
    sceneDescription: 'Bên ngoài tòa nhà: một chiếc thang chữ A dựng sát bức tường gạch, bên cạnh có thùng sơn và không có công nhân nào ở đó.',
    prompt: 'Nghe mô tả công trình sửa chữa.',
    audioScript:
      'A. A painter is climbing up a wooden ladder. B. A ladder is leaning against an exterior wall. C. Bricks are being laid along the walkway. D. A worker is carrying a bucket of paint.',
    audioOptions: [
      'A painter is climbing up a wooden ladder.',
      'A ladder is leaning against an exterior wall.',
      'Bricks are being laid along the walkway.',
      'A worker is carrying a bucket of paint.',
    ],
    audioOptionsVi: [
      'Một thợ sơn đang trèo lên thang gỗ.',
      'Một chiếc thang đang dựa vào bức tường bên ngoài.',
      'Gạch đang được lát dọc lối đi.',
      'Một công nhân đang xách xô sơn.',
    ],
    options: [
      'Nghe mô tả (A)',
      'Nghe mô tả (B)',
      'Nghe mô tả (C)',
      'Nghe mô tả (D)',
    ],
    correctIndex: 1,
    explanationWhy:
      '(B) "A ladder is leaning against an exterior wall" (Chiếc thang đang dựa vào bức tường bên ngoài) mô tả đúng trạng thái tĩnh.',
    trapAlert:
      'Bẫy người vô hình: (A), (C), (D) đều nhắc tới "painter / being laid / worker" nhưng trong tranh không có ai cả!',
    realLifeTip: 'Cấu trúc "lean against [wall]" = dựa vào tường.',
    targetSeconds: 20,
  },
  {
    id: 'p1-7',
    part: 1,
    skillTag: 'Nhà hàng & Bàn tiệc',
    difficulty: '750+',
    sceneType: 'restaurant_dining',
    sceneDescription: 'Nhà hàng đã dọn sẵn bàn ăn trống khách: khăn trải bàn trắng, ly thủy tinh, đĩa và nĩa sắp ngay ngắn.',
    prompt: 'Nghe mô tả không gian nhà hàng.',
    audioScript:
      'A. Diners are waiting to be seated near the entrance. B. A server is clearing dishes from a table. C. Place settings have been arranged on the table. D. Menu boards are hanging from the ceiling.',
    audioOptions: [
      'Diners are waiting to be seated near the entrance.',
      'A server is clearing dishes from a table.',
      'Place settings have been arranged on the table.',
      'Menu boards are hanging from the ceiling.',
    ],
    audioOptionsVi: [
      'Thực khách đang đứng chờ xếp chỗ gần lối vào.',
      'Nhân viên phục vụ đang dọn đĩa khỏi bàn.',
      'Bộ bát đĩa dao nĩa đã được bày sẵn trên bàn.',
      'Bảng thực đơn đang treo trên trần nhà.',
    ],
    options: [
      'Nghe mô tả (A)',
      'Nghe mô tả (B)',
      'Nghe mô tả (C)',
      'Nghe mô tả (D)',
    ],
    correctIndex: 2,
    explanationWhy:
      '(C) "Place settings have been arranged on the table" (Bộ đồ ăn gồm đĩa/ly/dao nĩa đã được bày sẵn trên bàn).',
    trapAlert:
      'Cụm tủ Part 1 nhà hàng: "place settings" = bộ bát đĩa dao dĩa đặt sẵn cho mỗi chỗ ngồi.',
    realLifeTip: 'Đặt bàn nhà hàng có thể hỏi: "Could you add one more place setting to our table?"',
    targetSeconds: 20,
  },
  {
    id: 'p1-8',
    part: 1,
    skillTag: 'Sân bay & Phòng chờ',
    difficulty: '850+',
    sceneType: 'airport_lounge',
    sceneDescription: 'Khu vực chờ sân bay: hành khách ngồi trên hàng ghế đọc điện thoại/báo, vali kéo đặt ngay cạnh chân, cửa kính nhìn ra máy bay.',
    prompt: 'Nghe mô tả phòng chờ sân bay.',
    audioScript:
      'A. Travelers are seated in rows facing large windows. B. Luggage is being weighed at a check-in counter. C. Passengers are boarding an aircraft via stairs. D. Security officers are inspecting carry-on bags.',
    audioOptions: [
      'Travelers are seated in rows facing large windows.',
      'Luggage is being weighed at a check-in counter.',
      'Passengers are boarding an aircraft via stairs.',
      'Security officers are inspecting carry-on bags.',
    ],
    audioOptionsVi: [
      'Hành khách đang ngồi theo hàng ghế hướng ra cửa sổ lớn.',
      'Hành lý đang được cân tại quầy làm thủ tục.',
      'Hành khách đang lên máy bay bằng cầu thang.',
      'Nhân viên an ninh đang kiểm tra túi xách tay.',
    ],
    options: [
      'Nghe mô tả (A)',
      'Nghe mô tả (B)',
      'Nghe mô tả (C)',
      'Nghe mô tả (D)',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) "Travelers are seated in rows" (Hành khách đang ngồi theo hàng ghế) đúng với trạng thái thực tế.',
    trapAlert:
      'Nhớ phân biệt "are seated" (đang ngồi sẵn — trạng thái) vs "are sitting down" (đang hạ người xuống ghế).',
    realLifeTip: '"be seated" trang trọng hơn "sit" khi mời khách hàng/đối tác vào chỗ trong phòng họp.',
    targetSeconds: 20,
  },

  // =========================================================
  // PART 2 (12 questions)
  // =========================================================
  {
    id: 'p2-1',
    part: 2,
    skillTag: 'Câu trả lời gián tiếp (Where)',
    difficulty: '650+',
    speakerAccent: 'US',
    prompt: 'Nghe câu hỏi và chọn câu phản hồi tự nhiên nhất.',
    audioQuestion: 'Where did you leave the signed supplier contract?',
    audioOptions: [
      'Let’s sign it tomorrow morning.',
      'I gave it to Ms. Chen for filing.',
      'Yes, the supplier called earlier.',
    ],
    audioOptionsVi: [
      'Hãy ký nó vào sáng mai nhé.',
      'Tôi đã đưa cho cô Chen để lưu hồ sơ rồi.',
      'Vâng, nhà cung cấp đã gọi lúc trước.',
    ],
    audioScript: 'Where did you leave the signed supplier contract? A. Let’s sign it tomorrow morning. B. I gave it to Ms. Chen for filing. C. Yes, the supplier called earlier.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn (chỉ có A/B/C ở Part 2)',
    ],
    correctIndex: 1,
    explanationWhy:
      '(B) Trả lời gián tiếp vị trí: thay vì nói "on the desk", người nói bảo "Tôi đã đưa cho cô Chen lưu trữ rồi".',
    trapAlert:
      '(A) Bẫy lặp lại động từ "sign"; (C) Bẫy dùng "Yes" cho câu hỏi Wh- (Where) và lặp lại từ "supplier".',
    realLifeTip: 'Khi sếp hỏi tài liệu đâu: "I handed it over to [Name] for filing." nghe rất chuyên nghiệp.',
    targetSeconds: 18,
  },
  {
    id: 'p2-2',
    part: 2,
    skillTag: 'Câu hỏi phủ định (Negative Question)',
    difficulty: '750+',
    speakerAccent: 'UK',
    prompt: 'Nghe câu hỏi phủ định và chọn đáp án đúng.',
    audioQuestion: 'Didn’t marketing already approve the brochure layout?',
    audioOptions: [
      'No, they requested a few color edits.',
      'About two hundred copies.',
      'In the marketing department.',
    ],
    audioOptionsVi: [
      'Chưa, họ yêu cầu chỉnh sửa lại vài chỗ màu sắc.',
      'Khoảng hai trăm bản sao.',
      'Ở phòng marketing.',
    ],
    audioScript: 'Didn’t marketing already approve the brochure layout? A. No, they requested a few color edits. B. About two hundred copies. C. In the marketing department.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) Với câu hỏi "Didn’t...", chỉ cần nghe vế sau: chưa duyệt vì "họ yêu cầu chỉnh lại màu sắc".',
    trapAlert:
      '(C) Bẫy lặp lại từ "marketing"; (B) trả lời nhầm cho "How many".',
    realLifeTip: 'Trong tiếng Anh, trả lời câu hỏi phủ định dựa vào SỰ THẬT (chưa duyệt -> No), đừng dịch ngược tiếng Việt!',
    targetSeconds: 18,
  },
  {
    id: 'p2-3',
    part: 2,
    skillTag: 'Câu hỏi lựa chọn (A or B)',
    difficulty: '750+',
    speakerAccent: 'AU',
    prompt: 'Nghe câu hỏi có "or" và chọn đáp án đúng (cẩn thận không dùng Yes/No!).',
    audioQuestion: 'Should we hold the workshop in Room 204 or reserve the main auditorium?',
    audioOptions: [
      'Yes, that sounds good.',
      'Either one works for me.',
      'The workshop was very informative.',
    ],
    audioOptionsVi: [
      'Vâng, nghe hay đấy.',
      'Phòng nào cũng được với tôi.',
      'Buổi hội thảo rất nhiều thông tin hữu ích.',
    ],
    audioScript: 'Should we hold the workshop in Room 204 or reserve the main auditorium? A. Yes, that sounds good. B. Either one works for me. C. The workshop was very informative.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 1,
    explanationWhy:
      '(B) "Either one works for me" (Phòng nào cũng được với tôi) là cách trả lời kinh điển cho câu hỏi lựa chọn A or B.',
    trapAlert:
      '(A) Câu hỏi A or B KHÔNG BAO GIỜ trả lời Yes/No! (C) Lặp lại từ "workshop" và sai thì quá khứ.',
    realLifeTip: '"Either option works for me" dùng cực mượt khi đồng nghiệp hỏi chọn giờ họp hoặc địa điểm.',
    targetSeconds: 18,
  },
  {
    id: 'p2-4',
    part: 2,
    skillTag: 'Bẫy đồng âm (Similar Sound)',
    difficulty: '750+',
    speakerAccent: 'US',
    prompt: 'Nghe kỹ âm và tránh bẫy từ phát âm gần giống.',
    audioQuestion: 'Have you backed up the client database yet?',
    audioOptions: [
      'Yes, right at the back door.',
      'I’m running the backup right now.',
      'The data plan is affordable.',
    ],
    audioOptionsVi: [
      'Vâng, ngay ở cửa sau.',
      'Tôi đang chạy sao lưu ngay bây giờ.',
      'Gói cước dữ liệu giá rất hợp lý.',
    ],
    audioScript: 'Have you backed up the client database yet? A. Yes, right at the back door. B. I’m running the backup right now. C. The data plan is affordable.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 1,
    explanationWhy:
      '(B) Trả lời đúng trọng tâm: "Tôi đang chạy sao lưu ngay bây giờ đây".',
    trapAlert:
      '(A) Bẫy đồng âm "backed up" -> "back door"; (C) Bẫy biến thể từ "database" -> "data plan".',
    realLifeTip: '"back up files / run a backup" là cụm bắt buộc biết trong văn phòng.',
    targetSeconds: 18,
  },
  {
    id: 'p2-5',
    part: 2,
    skillTag: 'Câu trần thuật (Statement)',
    difficulty: '850+',
    speakerAccent: 'US',
    prompt: 'Nghe một câu nhận xét (không có từ để hỏi!) và chọn lời đáp tự nhiên.',
    audioQuestion: 'The projector in Conference Room B keeps flickering.',
    audioOptions: [
      'Let’s move our slides to Room A instead.',
      'I didn’t project the budget yet.',
      'Yes, the room is on the second floor.',
    ],
    audioOptionsVi: [
      'Hãy chuyển slide của chúng ta sang phòng A đi.',
      'Tôi chưa dự toán ngân sách.',
      'Vâng, căn phòng ở tầng hai.',
    ],
    audioScript: 'The projector in Conference Room B keeps flickering. A. Let’s move our slides to Room A instead. B. I didn’t project the budget yet. C. Yes, the room is on the second floor.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) Câu nhận xét nêu vấn đề -> đáp án hợp lý nhất là ĐỀ XUẤT GIẢI PHÁP ("Chuyển sang phòng A đi").',
    trapAlert:
      '(B) Bẫy đồng âm "projector" vs "project"; (C) Bẫy lặp từ "room" và trả lời Yes cho câu trần thuật.',
    realLifeTip: 'Khi thiết bị trục trặc trong cuộc họp: "The screen keeps flickering—let’s switch rooms."',
    targetSeconds: 18,
  },
  {
    id: 'p2-6',
    part: 2,
    skillTag: 'Câu hỏi Why / Đề nghị',
    difficulty: '650+',
    speakerAccent: 'UK',
    prompt: 'Nghe câu hỏi Why và chọn đáp án đúng.',
    audioQuestion: 'Why was the product launch pushed back by two weeks?',
    audioOptions: [
      'We’re waiting on final safety certification.',
      'Please push the cart into the hallway.',
      'Two weeks ago on Tuesday.',
    ],
    audioOptionsVi: [
      'Chúng tôi đang đợi chứng nhận an toàn cuối cùng.',
      'Vui lòng đẩy xe đẩy ra hành lang.',
      'Hai tuần trước vào thứ Ba.',
    ],
    audioScript: 'Why was the product launch pushed back by two weeks? A. We’re waiting on final safety certification. B. Please push the cart into the hallway. C. Two weeks ago on Tuesday.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) Đưa ra lý do trực tiếp (không cần bắt đầu bằng "Because"): Đang chờ chứng nhận an toàn cuối cùng.',
    trapAlert:
      '(B) Bẫy nghĩa đen của "push"; (C) Bẫy trả lời nhầm cho "When" và lặp lại "two weeks".',
    realLifeTip: '"push back a deadline / launch" = dời ngày ra mắt.',
    targetSeconds: 18,
  },
  {
    id: 'p2-7',
    part: 2,
    skillTag: 'Câu hỏi Who (Chủ động gián tiếp)',
    difficulty: '750+',
    speakerAccent: 'CA',
    prompt: 'Nghe câu hỏi Who và chọn đáp án hợp lý.',
    audioQuestion: 'Who is responsible for updating the inventory spreadsheet?',
    audioOptions: [
      'Every Friday afternoon.',
      'Actually, we automated that process last month.',
      'It’s stored in the warehouse.',
    ],
    audioOptionsVi: [
      'Vào mỗi chiều thứ Sáu.',
      'Thật ra tháng trước tụi mình tự động hóa quy trình đó rồi.',
      'Nó được cất trong nhà kho.',
    ],
    audioScript: 'Who is responsible for updating the inventory spreadsheet? A. Every Friday afternoon. B. Actually, we automated that process last month. C. It’s stored in the warehouse.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 1,
    explanationWhy:
      '(B) Câu trả lời "I don’t know" kiểu 850+: Thực ra tháng trước tụi mình tự động hóa quy trình đó rồi (nên không còn ai làm thủ công nữa).',
    trapAlert:
      'Đừng cứng nhắc tìm tên người cho câu hỏi Who — TOEIC band 750+ rất hay dùng câu trả lời phủ nhận sự cần thiết của người làm.',
    realLifeTip: '"We automated that workflow" là câu trả lời rất hay khi trao đổi công việc.',
    targetSeconds: 18,
  },
  {
    id: 'p2-8',
    part: 2,
    skillTag: 'Câu hỏi How long / How much',
    difficulty: '500+',
    speakerAccent: 'US',
    prompt: 'Nghe kỹ loại câu hỏi How và chọn đáp án đúng.',
    audioQuestion: 'How long will the network maintenance take tonight?',
    audioOptions: [
      'About forty-five minutes.',
      'From the IT help desk.',
      'Yes, it’s quite long.',
    ],
    audioOptionsVi: [
      'Khoảng bốn mươi lăm phút.',
      'Từ bộ phận hỗ trợ IT.',
      'Vâng, nó khá dài.',
    ],
    audioScript: 'How long will the network maintenance take tonight? A. About forty-five minutes. B. From the IT help desk. C. Yes, it’s quite long.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) "How long" hỏi khoảng thời gian -> "Khoảng 45 phút".',
    trapAlert:
      '(C) Bẫy lặp lại từ "long" + trả lời "Yes" cho câu hỏi Wh-.',
    realLifeTip: 'Hỏi tiến độ sửa lỗi: "How long will the maintenance take?"',
    targetSeconds: 15,
  },
  {
    id: 'p2-9',
    part: 2,
    skillTag: 'Câu hỏi đuôi (Tag Question)',
    difficulty: '750+',
    speakerAccent: 'US',
    prompt: 'Nghe câu hỏi đuôi và chọn phản hồi đúng.',
    audioQuestion: 'Mr. Sato is flying in from Tokyo tomorrow, isn’t he?',
    audioOptions: [
      'Actually, his flight was postponed until Friday.',
      'By business class.',
      'To attend the trade expo.',
    ],
    audioOptionsVi: [
      'Thật ra chuyến bay của ông ấy bị hoãn tới thứ Sáu rồi.',
      'Bằng hạng thương gia.',
      'Để tham dự hội chợ thương mại.',
    ],
    audioScript: 'Mr. Sato is flying in from Tokyo tomorrow, isn’t he? A. Actually, his flight was postponed until Friday. B. By business class. C. To attend the trade expo.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) Đính chính lại thông tin được hỏi xác nhận: Thực ra chuyến bay bị dời sang thứ Sáu rồi.',
    trapAlert:
      '(B) trả lời cho "How"; (C) trả lời cho "Why". Trong câu hỏi đuôi, từ "Actually, ..." cực kỳ hay là đáp án đúng.',
    realLifeTip: 'Dùng "Actually, ..." để đính chính lịch sự khi đồng nghiệp nhớ nhầm lịch.',
    targetSeconds: 18,
  },
  {
    id: 'p2-10',
    part: 2,
    skillTag: 'Lời đề nghị giúp đỡ (Would you like...)',
    difficulty: '500+',
    speakerAccent: 'UK',
    prompt: 'Nghe lời đề nghị và chọn cách từ chối/đáp lại lịch sự.',
    audioQuestion: 'Would you like me to proofread your quarterly report before you submit it?',
    audioOptions: [
      'That would be really helpful, thanks.',
      'The report is on your desk.',
      'No, I already read the newspaper.',
    ],
    audioOptionsVi: [
      'Thế thì giúp ích quá, cảm ơn bạn.',
      'Báo cáo nằm trên bàn của bạn.',
      'Không, tôi đọc báo rồi.',
    ],
    audioScript: 'Would you like me to proofread your quarterly report before you submit it? A. That would be really helpful, thanks. B. The report is on your desk. C. No, I already read the newspaper.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) Lời cảm ơn chấp nhận đề nghị giúp đỡ ("Thế thì giúp ích quá, cảm ơn bạn").',
    trapAlert:
      '(C) Bẫy đồng âm "proofread" -> "read the newspaper".',
    realLifeTip: 'Nhờ đồng nghiệp rà lỗi giúp: "Could you proofread this draft before I send it out?"',
    targetSeconds: 15,
  },
  {
    id: 'p2-11',
    part: 2,
    skillTag: 'Câu hỏi "Do you know..." (Gián tiếp)',
    difficulty: '850+',
    speakerAccent: 'AU',
    prompt: 'Nghe câu hỏi lồng ghép và chọn câu trả lời tránh bẫy.',
    audioQuestion: 'Do you know when the reimbursement checks will be issued?',
    audioOptions: [
      'Check the front lobby directory.',
      'Accounting usually processes them every other Wednesday.',
      'Yes, I know the accountant well.',
    ],
    audioOptionsVi: [
      'Kiểm tra bảng chỉ dẫn ở sảnh trước đi.',
      'Phòng kế toán thường xử lý chúng vào thứ Tư cách tuần.',
      'Vâng, tôi quen biết kế toán viên rất rõ.',
    ],
    audioScript: 'Do you know when the reimbursement checks will be issued? A. Check the front lobby directory. B. Accounting usually processes them every other Wednesday. C. Yes, I know the accountant well.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 1,
    explanationWhy:
      '(B) Trọng tâm là "WHEN... issued" -> Kế toán thường xử lý 2 tuần một lần vào thứ Tư.',
    trapAlert:
      '(A) Bẫy lặp từ "check" (danh từ "séc" bị bẫy thành động từ "kiểm tra"); (C) Bẫy trả lời "Yes, I know..." theo nghĩa đen câu đầu.',
    realLifeTip: '"every other Wednesday" = thứ Tư cách tuần (2 tuần 1 lần).',
    targetSeconds: 18,
  },
  {
    id: 'p2-12',
    part: 2,
    skillTag: 'Câu hỏi How soon / Khi nào xong',
    difficulty: '750+',
    speakerAccent: 'US',
    prompt: 'Nghe câu hỏi về tiến độ và chọn đáp án đúng.',
    audioQuestion: 'How soon can you have those product samples shipped?',
    audioOptions: [
      'I’ll send them by express courier this afternoon.',
      'Only the blue samples are left.',
      'About fifteen kilometers away.',
    ],
    audioOptionsVi: [
      'Tôi sẽ gửi chúng bằng chuyển phát nhanh chiều nay.',
      'Chỉ còn lại các mẫu màu xanh thôi.',
      'Cách đây khoảng mười lăm ki-lô-mét.',
    ],
    audioScript: 'How soon can you have those product samples shipped? A. I’ll send them by express courier this afternoon. B. Only the blue samples are left. C. About fifteen kilometers away.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) "How soon" hỏi bao lâu nữa -> Chiều nay tôi sẽ gửi chuyển phát nhanh.',
    trapAlert:
      '(B) Bẫy lặp từ "samples"; (C) Bẫy nhầm "How soon" với "How far".',
    realLifeTip: '"by express courier" = bằng chuyển phát hỏa tốc.',
    targetSeconds: 18,
  },
  {
    id: 'p2-13',
    part: 2,
    skillTag: 'Câu hỏi When (Thời gian cơ bản)',
    difficulty: '500+',
    speakerAccent: 'US',
    prompt: 'Nghe câu hỏi When và chọn đáp án khớp thời gian.',
    audioQuestion: 'When is the deadline to submit vacation requests for December?',
    audioOptions: [
      'At the end of this week.',
      'In the human resources office.',
      'No, I’m staying in town.',
    ],
    audioOptionsVi: [
      'Vào cuối tuần này.',
      'Ở văn phòng nhân sự.',
      'Không, tôi ở lại thành phố.',
    ],
    audioScript: 'When is the deadline to submit vacation requests for December? A. At the end of this week. B. In the human resources office. C. No, I’m staying in town.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) "At the end of this week" trả lời trực tiếp mốc hạn chót cho câu hỏi "When".',
    trapAlert:
      '(B) trả lời cho "Where"; (C) trả lời Yes/No sai cho câu hỏi Wh-.',
    realLifeTip: '"At the end of this week" = vào cuối tuần này.',
    targetSeconds: 15,
  },
  {
    id: 'p2-14',
    part: 2,
    skillTag: 'Câu hỏi gián tiếp "Haven’t you..."',
    difficulty: '850+',
    speakerAccent: 'UK',
    prompt: 'Nghe câu hỏi phủ định và chọn phản hồi tự nhiên.',
    audioQuestion: 'Has the client signed off on the revised wireframes yet?',
    audioOptions: [
      'Ms. Linh is checking her inbox right now.',
      'At the bottom of page four.',
      'Yes, the frame is made of wood.',
    ],
    audioOptionsVi: [
      'Chị Linh đang kiểm tra hộp thư đến ngay lúc này.',
      'Ở cuối trang bốn.',
      'Vâng, cái khung làm bằng gỗ.',
    ],
    audioScript: 'Has the client signed off on the revised wireframes yet? A. Ms. Linh is checking her inbox right now. B. At the bottom of page four. C. Yes, the frame is made of wood.',
    options: [
      'Nghe đáp án (A)',
      'Nghe đáp án (B)',
      'Nghe đáp án (C)',
      'Không có lựa chọn D',
    ],
    correctIndex: 0,
    explanationWhy:
      '(A) Trả lời gián tiếp kiểu 850+: Chị Linh đang check mail xem khách ký duyệt chưa.',
    trapAlert:
      '(C) Bẫy đồng âm "wireframes" -> "frame is made of wood".',
    realLifeTip: '"sign off on" = ký duyệt / chốt đồng ý chính thức.',
    targetSeconds: 18,
  },

  // =========================================================
  // PART 3 (10 questions)
  // =========================================================
  {
    id: 'p3-1',
    part: 3,
    skillTag: 'Paraphrase vấn đề trong hội thoại',
    difficulty: '650+',
    dialogueLines: [
      { speaker: 'Woman', accent: 'US', text: 'Hi David, have we confirmed the catering order for tomorrow’s client seminar?' },
      { speaker: 'Man', accent: 'UK', text: 'I just checked with the venue. Over ninety people registered, which is way more than our room can hold.' },
      { speaker: 'Woman', accent: 'US', text: 'Oh no! Let me call the hotel right now to see if the Grand Ballroom is free.' },
    ],
    prompt: 'What problem do the speakers mention?',
    options: [
      'The catering company canceled the order.',
      'Attendance exceeded the venue’s capacity.',
      'The Grand Ballroom is under renovation.',
      'Several clients failed to register on time.',
    ],
    correctIndex: 1,
    explanationWhy:
      'Người nam nói "Over ninety people registered, which is way more than our room can hold" -> Paraphrase chuẩn xác thành "Attendance exceeded the venue’s capacity".',
    trapAlert:
      'Audio không hề nói "catering canceled" hay "under renovation"—chỉ nhắc đến phòng quá nhỏ so với lượng người đăng ký.',
    realLifeTip: 'Cụm "exceed venue capacity" cực hay dùng khi tổ chức sự kiện công ty.',
    paraphrasePairs: [{ source: 'more than our room can hold', answer: 'exceeded the venue’s capacity' }],
    targetSeconds: 25,
  },
  {
    id: 'p3-2',
    part: 3,
    skillTag: 'Hành động tiếp theo (Next Action)',
    difficulty: '750+',
    dialogueLines: [
      { speaker: 'Man', accent: 'US', text: 'Before we print the autumn catalog, did you verify the prices on page twelve?' },
      { speaker: 'Woman', accent: 'AU', text: 'Yes, I fixed two typos, though the supplier still hasn’t confirmed whether the espresso machine is back in stock.' },
      { speaker: 'Man', accent: 'US', text: 'Alright, I’ll call their sales rep after lunch so we don’t advertise an unavailable item.' },
    ],
    prompt: 'What will the man probably do next?',
    options: [
      'Correct spelling errors in the catalog',
      'Send the catalog straight to the printer',
      'Contact a vendor about product availability',
      'Update the price list on page twelve',
    ],
    correctIndex: 2,
    explanationWhy:
      'Người nam nói "I’ll call their sales rep... so we don’t advertise an unavailable item" -> "Contact a vendor about product availability".',
    trapAlert:
      '(A) Người nữ ĐÃ sửa typos rồi, không phải việc người nam sắp làm!',
    realLifeTip: '"check product availability" = kiểm tra xem hàng còn trong kho hay không.',
    paraphrasePairs: [{ source: 'confirmed whether the espresso machine is back in stock', answer: 'product availability' }],
    targetSeconds: 25,
  },
  {
    id: 'p3-3',
    part: 3,
    skillTag: 'Ý ẩn (Implied Meaning)',
    difficulty: '850+',
    dialogueLines: [
      { speaker: 'Woman', accent: 'UK', text: 'Hey Mark, are you still planning to take the 5 PM train to the regional summit?' },
      { speaker: 'Man', accent: 'US', text: 'Well, heavy snow just closed the northern rail line, and my car is at the repair shop.' },
      { speaker: 'Woman', accent: 'UK', text: 'In that case, I’m driving down around 4:30 if you want a ride.' },
    ],
    prompt: 'What does the man imply when he mentions the snow and his car?',
    options: [
      'He needs alternative transportation to the summit.',
      'He will attend the summit remotely via video call.',
      'He wants the woman to cancel the regional summit.',
      'He forgot to pick up his car from the mechanic.',
    ],
    correctIndex: 0,
    explanationWhy:
      'Tàu bị đóng tuyến + xe đang ở tiệm sửa = ngầm ý anh ấy không có phương tiện đi và cần cách di chuyển thay thế (người nữ liền đề nghị đi nhờ xe).',
    trapAlert:
      'Câu hỏi "What does X imply?" luôn yêu cầu suy luận logic từ 2 vế nguyên nhân người nói đưa ra.',
    realLifeTip: 'Khi nói "I’m driving down if you want a ride" = Bạn có muốn đi nhờ xe không?',
    targetSeconds: 28,
  },
  {
    id: 'p3-4',
    part: 3,
    skillTag: 'Nghe đổi ý / Đính chính giữa chừng',
    difficulty: '750+',
    dialogueLines: [
      { speaker: 'Man', accent: 'US', text: 'Ms. Park, your dental cleaning was booked for Tuesday at 10 AM.' },
      { speaker: 'Woman', accent: 'US', text: 'Actually, my manager scheduled a budget review at that exact time. Do you have anything on Thursday morning?' },
      { speaker: 'Man', accent: 'US', text: 'Let’s see... Tuesday and Wednesday are full, but Dr. Evans has an opening at 9:30 AM on Thursday.' },
    ],
    prompt: 'When is the woman’s appointment rescheduled to?',
    options: [
      'Tuesday at 10:00 AM',
      'Wednesday morning',
      'Thursday at 9:30 AM',
      'Thursday at 10:00 AM',
    ],
    correctIndex: 2,
    explanationWhy:
      'Lịch cũ là Tuesday 10 AM -> bị trùng họp -> chuyển sang Thursday at 9:30 AM.',
    trapAlert:
      'Bẫy nghe mốc thời gian đầu tiên ("Tuesday at 10 AM") rồi chọn vội mà quên nghe phần thương lượng đổi lịch.',
    realLifeTip: '"Do you have an opening on Thursday morning?" là câu cực tự nhiên để hỏi lịch trống.',
    targetSeconds: 25,
  },
  {
    id: 'p3-5',
    part: 3,
    skillTag: 'Xác định nơi làm việc / Bối cảnh',
    difficulty: '650+',
    dialogueLines: [
      { speaker: 'Woman', accent: 'AU', text: 'Excuse me, I’d like to return this wireless keyboard. One of the keys keeps sticking.' },
      { speaker: 'Man', accent: 'US', text: 'Certainly. Do you have your receipt and the original packaging? Since you bought it last week, it’s covered under our 30-day warranty.' },
      { speaker: 'Woman', accent: 'AU', text: 'Yes, both are right here in my bag. Can I exchange it for the newer model instead?' },
    ],
    prompt: 'Where most likely are the speakers?',
    options: [
      'At an electronics retail store',
      'At a software engineering office',
      'At a postal shipping center',
      'At an airport lost-and-found desk',
    ],
    correctIndex: 0,
    explanationWhy:
      'Từ khóa: "return this wireless keyboard", "receipt", "30-day warranty", "exchange it for the newer model" -> Cửa hàng bán đồ điện tử.',
    trapAlert:
      'Đừng nhầm với công ty phần mềm chỉ vì nghe thấy từ "keyboard".',
    realLifeTip: '"covered under warranty" = vẫn còn nằm trong diện bảo hành.',
    targetSeconds: 22,
  },
  {
    id: 'p3-6',
    part: 3,
    skillTag: 'Đề nghị / Giải pháp trong công việc',
    difficulty: '750+',
    dialogueLines: [
      { speaker: 'Man', accent: 'US', text: 'Our new interns seem overwhelmed by the data-entry software this week.' },
      { speaker: 'Woman', accent: 'US', text: 'That’s true. Instead of having them read the 80-page manual, why don’t we pair each intern with a senior analyst for a hands-on session?' },
      { speaker: 'Man', accent: 'US', text: 'Great idea. I’ll ask Carlos and Maya to lead the walkthrough tomorrow.' },
    ],
    prompt: 'What does the woman suggest doing for the interns?',
    options: [
      'Rewriting the 80-page software manual',
      'Pairing them with experienced staff for practical training',
      'Extending their probationary period by one month',
      'Assigning them fewer data-entry tasks',
    ],
    correctIndex: 1,
    explanationWhy:
      '"pair each intern with a senior analyst for a hands-on session" = ghép cặp với nhân viên kinh nghiệm để hướng dẫn thực hành.',
    trapAlert:
      'Người nữ nói "Instead of having them read the 80-page manual" (Thay vì bắt đọc tài liệu 80 trang), không phải viết lại tài liệu!',
    realLifeTip: '"hands-on session / walkthrough" = buổi hướng dẫn thực hành trực tiếp.',
    targetSeconds: 25,
  },
  {
    id: 'p3-7',
    part: 3,
    skillTag: 'Lý do khách hàng gọi điện',
    difficulty: '750+',
    dialogueLines: [
      { speaker: 'Woman', accent: 'UK', text: 'Thank you for calling Horizon Logistics. How can I help you?' },
      { speaker: 'Man', accent: 'US', text: 'Hi, I received Invoice #772 this morning, and it includes a $45 express shipping fee. However, your website promised free delivery for orders over $300.' },
      { speaker: 'Woman', accent: 'UK', text: 'Let me pull up your account. Oh, I see the promo code wasn’t applied automatically. I’ll waive that fee and resend an updated invoice right away.' },
    ],
    prompt: 'Why did the man call Horizon Logistics?',
    options: [
      'To track a delayed consignment',
      'To dispute an unexpected delivery charge',
      'To upgrade his shipping method to express',
      'To request a catalog of new products',
    ],
    correctIndex: 1,
    explanationWhy:
      'Anh ấy thắc mắc hóa đơn bị cộng thêm $45 phí giao hàng dù đơn đủ điều kiện miễn phí -> "dispute an unexpected delivery charge".',
    trapAlert:
      'Động từ "waive a fee" (miễn/bỏ khoản phí) xuất hiện cực nhiều trong Part 3 & 7 mảng dịch vụ khách hàng.',
    realLifeTip: 'Khi bị tính nhầm phí: "Could you look into this? The promo discount wasn’t applied."',
    targetSeconds: 25,
  },
  {
    id: 'p3-8',
    part: 3,
    skillTag: 'Ngân sách & Phê duyệt',
    difficulty: '850+',
    dialogueLines: [
      { speaker: 'Man', accent: 'CA', text: 'Have you seen the third-quarter sales figures? Our mobile app subscriptions grew 28%!' },
      { speaker: 'Woman', accent: 'US', text: 'I did! Since revenue far exceeded our projections, I’m proposing we allocate extra funds to hire two more customer support agents.' },
      { speaker: 'Man', accent: 'CA', text: 'Makes sense. Just send the headcount request to Finance before Friday’s board meeting.' },
    ],
    prompt: 'What does the woman want to do with the additional revenue?',
    options: [
      'Launch a redesigned mobile app',
      'Expand the customer support team',
      'Increase employee annual bonuses',
      'Host a celebration for the board',
    ],
    correctIndex: 1,
    explanationWhy:
      '"allocate extra funds to hire two more customer support agents" -> Mở rộng đội ngũ hỗ trợ khách hàng.',
    trapAlert:
      'Cụm "headcount request" = đề xuất tăng chỉ tiêu nhân sự.',
    realLifeTip: '"exceed projections" + "allocate extra funds" là cặp câu vàng khi xin thêm người/ngân sách.',
    targetSeconds: 25,
  },
  {
    id: 'p3-9',
    part: 3,
    skillTag: 'Sự cố cơ sở vật chất',
    difficulty: '650+',
    dialogueLines: [
      { speaker: 'Woman', accent: 'US', text: 'Just a heads-up, the main elevator will be shut down between 1 PM and 3 PM for safety inspection.' },
      { speaker: 'Man', accent: 'AU', text: 'Thanks for letting me know. Our furniture delivery arrives at 2 PM—can the movers use the freight elevator at the back?' },
      { speaker: 'Woman', accent: 'US', text: 'Yes, security already unlocked the loading dock and freight lift for them.' },
    ],
    prompt: 'How will the movers bring in the furniture at 2 PM?',
    options: [
      'By waiting until 3 PM when repairs end',
      'By using the stairs near the main lobby',
      'By taking the service elevator in the rear',
      'By rescheduling the delivery to tomorrow',
    ],
    correctIndex: 2,
    explanationWhy:
      '"freight elevator at the back" được paraphrase thành "service elevator in the rear".',
    trapAlert:
      'Chú ý cặp đồng nghĩa: at the back = in the rear; freight elevator = service elevator.',
    realLifeTip: 'Cụm "under review" = đang được xem xét; "at no additional cost" = miễn phí.',
    paraphrasePairs: [{ source: 'freight elevator at the back', answer: 'service elevator in the rear' }],
    targetSeconds: 25,
  },
  {
    id: 'p3-10',
    part: 3,
    skillTag: 'Thương lượng đối tác',
    difficulty: '850+',
    dialogueLines: [
      { speaker: 'Man', accent: 'UK', text: 'We love your eco-friendly packaging, but your per-unit price is 12% higher than our current vendor.' },
      { speaker: 'Woman', accent: 'US', text: 'Understandable. If you commit to an annual contract of at least 10,000 boxes per month, we can match your current vendor’s rate.' },
      { speaker: 'Man', accent: 'UK', text: 'That sounds viable. Draft the agreement and include the confidentiality clause we discussed.' },
    ],
    prompt: 'Under what condition will the woman lower the price?',
    options: [
      'If the man switches to standard plastic packaging',
      'If the man agrees to a long-term minimum order',
      'If the man pays the full annual amount upfront',
      'If the man waives the confidentiality clause',
    ],
    correctIndex: 1,
    explanationWhy:
      '"commit to an annual contract of at least 10,000 boxes per month" -> Thỏa thuận đơn hàng tối thiểu dài hạn.',
    trapAlert:
      'Không nhắc gì tới việc trả trước 100% (upfront) hay bỏ điều khoản bảo mật.',
    realLifeTip: '"If you commit to an annual contract, we can match that rate" — mẫu câu đàm phán giá cực chuẩn.',
    targetSeconds: 28,
  },
  {
    id: 'p3-11',
    part: 3,
    skillTag: 'Phỏng vấn / Tuyển dụng nội bộ',
    difficulty: '500+',
    dialogueLines: [
      { speaker: 'Woman', accent: 'US', text: 'Good morning, Mr. Kim. Thanks for coming in for the receptionist interview.' },
      { speaker: 'Man', accent: 'US', text: 'Thank you for having me. I really enjoy greeting visitors and organizing front-desk schedules.' },
      { speaker: 'Woman', accent: 'US', text: 'That is great to hear. Before we discuss the afternoon shift hours, could you tell me about the booking software you used at your previous hotel?' },
    ],
    prompt: 'What position is the man interviewing for?',
    options: [
      'Hotel manager',
      'Receptionist',
      'Software developer',
      'Tour guide',
    ],
    correctIndex: 1,
    explanationWhy:
      'Người nữ nói ngay câu đầu: "Thanks for coming in for the receptionist interview."',
    trapAlert:
      'Đừng bị nhiễu bởi chữ "hotel" hoặc "software" ở câu cuối!',
    realLifeTip: '"Thank you for having me" = Cảm ơn đã mời tôi tham gia buổi phỏng vấn.',
    targetSeconds: 20,
  },
  {
    id: 'p3-12',
    part: 3,
    skillTag: 'Giải quyết sự cố đặt phòng',
    difficulty: '650+',
    dialogueLines: [
      { speaker: 'Man', accent: 'AU', text: 'Hi, I reserved a single room for three nights under the name Daniel Choi, but the key card doesn’t open room 512.' },
      { speaker: 'Woman', accent: 'US', text: 'Let me check your reservation. Oh, I apologize—our system shows room 512 is still being painted, so we moved you to a quiet corner suite on the sixth floor at no extra cost.' },
      { speaker: 'Man', accent: 'AU', text: 'Oh, a complimentary upgrade! Thank you very much.' },
    ],
    prompt: 'Why was Mr. Choi’s room changed?',
    options: [
      'He requested a larger suite on the sixth floor.',
      'Room 512 is undergoing maintenance.',
      'His reservation was canceled by mistake.',
      'The key card machine broke down.',
    ],
    correctIndex: 1,
    explanationWhy:
      'Nhân viên giải thích "room 512 is still being painted" (đang sơn sửa) -> paraphrase thành "undergoing maintenance".',
    trapAlert:
      'Ông Choi KHÔNG hề yêu cầu đổi phòng từ đầu ("complimentary upgrade" là khách sạn tự nâng cấp để xin lỗi).',
    realLifeTip: '"at no extra cost" = hoàn toàn miễn phí.',
    paraphrasePairs: [{ source: 'still being painted', answer: 'undergoing maintenance' }],
    targetSeconds: 22,
  },

  // =========================================================
  // PART 4 (8 questions)
  // =========================================================
  {
    id: 'p4-1',
    part: 4,
    skillTag: 'Tin nhắn thoại (Voicemail)',
    difficulty: '650+',
    speakerAccent: 'US',
    prompt: 'Nghe tin nhắn thoại và chọn mục đích chính của cuộc gọi.',
    audioScript:
      'Hello Ms. Nguyen, this is Kevin from Apex Auto Center. Your car’s routine inspection is complete, and we replaced the worn brake pads as authorized. However, we noticed your registration sticker expires this Friday. You can pick up your vehicle anytime before 6 PM today, and please bring your insurance card when you stop by.',
    options: [
      'To ask permission to replace the brake pads',
      'To inform a customer that her vehicle is ready',
      'To remind staff to renew a garage permit',
      'To reschedule a Friday inspection appointment',
    ],
    correctIndex: 1,
    explanationWhy:
      'Mở đầu nói ngay "inspection is complete... You can pick up your vehicle anytime before 6 PM today" -> Báo khách xe đã xong để đến lấy.',
    trapAlert:
      'Phanh xe đã được thay ("as authorized" = đã xin phép trước đó rồi), nên (A) sai về thời điểm.',
    realLifeTip: 'Cụm "anytime before [hour]" và "when you stop by" dùng rất nhiều trong giao tiếp dịch vụ.',
    targetSeconds: 28,
  },
  {
    id: 'p4-2',
    part: 4,
    skillTag: 'Thông báo nội bộ công ty',
    difficulty: '750+',
    speakerAccent: 'UK',
    prompt: 'Nghe thông báo và cho biết nhân viên cần làm gì trước thứ Tư.',
    audioScript:
      'Attention all staff. While the third-floor cafeteria undergoes plumbing repairs next Monday and Tuesday, complimentary coffee and sandwiches will be served in the East Wing Lounge. Also, please remember to update your emergency contact details in the HR portal by Wednesday afternoon so we comply with updated safety regulations.',
    options: [
      'Avoid entering the East Wing Lounge',
      'Order lunch from an outside catering service',
      'Verify personal contact information online',
      'Inspect the third-floor plumbing system',
    ],
    correctIndex: 2,
    explanationWhy:
      '"update your emergency contact details in the HR portal" = "Verify personal contact information online".',
    trapAlert:
      'East Wing Lounge là nơi ĐƯỢC phục vụ đồ ăn miễn phí, không phải nơi bị cấm!',
    realLifeTip: 'Nhớ cụm "complimentary coffee and sandwiches" = đồ ăn thức uống miễn phí.',
    targetSeconds: 28,
  },
  {
    id: 'p4-3',
    part: 4,
    skillTag: 'Giới thiệu sự kiện / Tour tham quan',
    difficulty: '750+',
    speakerAccent: 'AU',
    prompt: 'Nghe bài nói của hướng dẫn viên và cho biết khách tham quan được dặn điều gì.',
    audioScript:
      'Welcome to the Harbor Glassworks Museum. Before we enter the main furnace hall, please note that flash photography is strictly prohibited because it disrupts our artisans during glassblowing. After our 40-minute tour, feel free to browse the gift shop adjacent to the lobby, where tour guests receive a 15% discount.',
    options: [
      'Store all cameras inside lobby lockers',
      'Avoid using camera flashes during the tour',
      'Purchase tickets at the gift shop beforehand',
      'Stay inside the furnace hall for 15 minutes',
    ],
    correctIndex: 1,
    explanationWhy:
      '"flash photography is strictly prohibited" -> Tránh dùng đèn flash máy ảnh.',
    trapAlert:
      'Cấm FLASH photography (chụp có đèn flash), không phải cấm mang máy ảnh hay bắt cất vào tủ!',
    realLifeTip: '"strictly prohibited" = bị nghiêm cấm hoàn toàn (hay gặp trên biển báo & thông báo).',
    targetSeconds: 25,
  },
  {
    id: 'p4-4',
    part: 4,
    skillTag: 'Tin tức / Phát thanh doanh nghiệp',
    difficulty: '850+',
    speakerAccent: 'US',
    prompt: 'Nghe bản tin kinh doanh và chọn nhận định đúng về công ty GreenPeak.',
    audioScript:
      'In local business news, GreenPeak Packaging has announced plans to relocate its distribution hub from Oakridge to Riverdale next spring. Although the move requires substantial upfront investment, management says proximity to the regional highway will cut delivery times by nearly 30 percent and lower fuel overhead.',
    options: [
      'It is closing down its distribution operations.',
      'It expects faster shipping after moving locations.',
      'It recently lowered prices for Oakridge customers.',
      'It struggled to secure highway access in Riverdale.',
    ],
    correctIndex: 1,
    explanationWhy:
      '"proximity to the regional highway will cut delivery times by nearly 30 percent" -> Kỳ vọng giao hàng nhanh hơn sau khi chuyển địa điểm.',
    trapAlert:
      'Từ "proximity to" = sự gần gũi về khoảng cách (gần đường cao tốc).',
    realLifeTip: 'Học cụm "upfront investment" (vốn đầu tư ban đầu) và "cut delivery times" (rút ngắn thời gian giao).',
    targetSeconds: 28,
  },
  {
    id: 'p4-5',
    part: 4,
    skillTag: 'Hướng dẫn cuộc họp / Hội thảo',
    difficulty: '650+',
    speakerAccent: 'CA',
    prompt: 'Nghe lời mở đầu hội thảo và cho biết người nghe được yêu cầu làm gì.',
    audioScript:
      'Good morning, everyone, and thank you for attending today’s cybersecurity workshop. We have a packed agenda, so we’ll hold all questions until the Q&A panel at 11:30. If you haven’t already picked up the printed handout from the registration table, please raise your hand now and an assistant will bring you a copy.',
    options: [
      'Ask questions immediately whenever unclear',
      'Signal an assistant if missing the printed material',
      'Sign the attendance sheet at 11:30 AM',
      'Download the workshop slides after lunch',
    ],
    correctIndex: 1,
    explanationWhy:
      '"please raise your hand now and an assistant will bring you a copy" -> Ra hiệu cho trợ lý nếu chưa có tài liệu in.',
    trapAlert:
      '"hold all questions until 11:30" nghĩa là GIỮ lại câu hỏi đến cuối giờ, ngược lại hoàn toàn với (A)!',
    realLifeTip: 'Khi điều phối cuộc họp: "Let’s hold questions until the end so we stay on schedule."',
    targetSeconds: 25,
  },
  {
    id: 'p4-6',
    part: 4,
    skillTag: 'Quảng cáo dịch vụ',
    difficulty: '750+',
    speakerAccent: 'US',
    prompt: 'Nghe đoạn quảng cáo và chọn ưu đãi dành cho khách hàng đăng ký sớm.',
    audioScript:
      'Is your office ready for a cleaner, healthier workspace? FreshAir Commercial Cleaning offers eco-friendly sanitization tailored to small businesses. Sign up for a six-month service plan before October 31, and we’ll waive the initial setup fee plus include a free carpet deep-clean.',
    options: [
      'A 50% discount on monthly bills',
      'Free residential house cleaning',
      'No setup fee plus complimentary carpet cleaning',
      'A complimentary six-month trial period',
    ],
    correctIndex: 2,
    explanationWhy:
      '"waive the initial setup fee plus include a free carpet deep-clean" -> Miễn phí cài đặt/khởi tạo + tặng giặt thảm.',
    trapAlert:
      'Bẫy: "six-month service plan" là gói hợp đồng 6 tháng phải trả tiền, KHÔNG phải dùng thử miễn phí 6 tháng!',
    realLifeTip: '"tailored to [someone]" = được thiết kế riêng phù hợp cho đối tượng nào đó.',
    targetSeconds: 25,
  },
  {
    id: 'p4-7',
    part: 4,
    skillTag: 'Thông báo sân bay / Ga tàu',
    difficulty: '750+',
    speakerAccent: 'UK',
    prompt: 'Nghe thông báo tại nhà ga và chọn hướng dẫn đúng cho hành khách.',
    audioScript:
      'May I have your attention, please? Express Train 408 bound for Manchester has been delayed by 25 minutes due to signal maintenance outside Leeds. Passengers holding first-class tickets are welcome to wait in the Maple Lounge on Platform 2, where complimentary beverages are available.',
    options: [
      'Board Train 408 immediately at Platform 2',
      'Exchange tickets for a bus replacement',
      'Use the Maple Lounge if holding first-class tickets',
      'Wait for 25 minutes outside Leeds station',
    ],
    correctIndex: 2,
    explanationWhy:
      '"Passengers holding first-class tickets are welcome to wait in the Maple Lounge".',
    trapAlert:
      'Platform 2 là vị trí của Maple Lounge, chưa phải giờ lên tàu ngay.',
    realLifeTip: '"bound for [destination]" = (tàu/xe/máy bay) đang hướng tới điểm đến nào đó.',
    targetSeconds: 25,
  },
  {
    id: 'p4-8',
    part: 4,
    skillTag: 'Báo cáo trong cuộc họp nhóm',
    difficulty: '850+',
    speakerAccent: 'US',
    prompt: 'Nghe trưởng nhóm nói và xác định quyết định cuối cùng về phần mềm mới.',
    audioScript:
      'Thanks for testing the new invoicing tool over the past two weeks. While the automated reminders worked seamlessly, several staff noted that exporting spreadsheets took too long. Therefore, we will delay the company-wide rollout until the vendor releases next Friday’s performance patch.',
    options: [
      'Cancel the contract with the software vendor',
      'Postpone full deployment until an update arrives',
      'Stop using automated invoice reminders',
      'Train staff for two additional weeks',
    ],
    correctIndex: 1,
    explanationWhy:
      '"delay the company-wide rollout until the vendor releases next Friday’s performance patch" = Hoãn triển khai toàn công ty cho tới khi có bản vá.',
    trapAlert:
      'Nhớ cặp paraphrase: company-wide rollout = full deployment; performance patch = update.',
    realLifeTip: 'Từ "seamlessly" (mượt mà, không trục trặc) rất hay dùng khi khen sản phẩm/quy trình.',
    paraphrasePairs: [{ source: 'delay the company-wide rollout ... performance patch', answer: 'Postpone full deployment until an update arrives' }],
    targetSeconds: 28,
  },
  {
    id: 'p4-9',
    part: 4,
    skillTag: 'Thông báo tuyển dụng nội bộ',
    difficulty: '500+',
    speakerAccent: 'US',
    prompt: 'Nghe thông báo cuộc họp và cho biết nhân viên cần mang theo gì.',
    audioScript:
      'Good morning, everyone. Just a reminder that our monthly department meeting starts at 10:30 AM in Conference Room C instead of Room A. Please bring a printed copy of your weekly project checklist so we can review upcoming client deadlines together. Coffee and pastries will be waiting near the entrance.',
    options: [
      'Their employee ID badge',
      'A weekly project checklist',
      'A laptop charger',
      'Receipts from last month',
    ],
    correctIndex: 1,
    explanationWhy:
      'Người nói nhắc rõ: "Please bring a printed copy of your weekly project checklist".',
    trapAlert:
      'Phòng họp đổi từ Room A sang Room C — chú ý đừng nhớ nhầm phòng cũ!',
    realLifeTip: '"instead of Room A" = thay vì phòng A.',
    paraphrasePairs: [{ source: 'printed copy of your weekly project checklist', answer: 'A weekly project checklist' }],
    targetSeconds: 22,
  },

  // =========================================================
  // PART 5 (18 questions — Speed Grammar & Collocation)
  // =========================================================
  {
    id: 'p5-1',
    part: 5,
    skillTag: 'Từ loại (Word Form)',
    difficulty: '650+',
    prompt: 'All regional managers must submit their quarterly sales forecasts ------- to the finance director.',
    options: ['direct', 'directly', 'direction', 'directness'],
    correctIndex: 1,
    explanationWhy:
      'Cần một trạng từ (adverb) bổ nghĩa cho động từ "submit" -> "directly" (nộp trực tiếp cho...).',
    trapAlert:
      'Thấy 4 đáp án cùng gốc từ: chỉ cần nhìn động từ "submit" + tân ngữ "forecasts" đã đủ -> điền trạng từ trong 5 giây!',
    realLifeTip: '"submit directly to [someone]" = gửi thẳng tới ai đó.',
    targetSeconds: 10,
  },
  {
    id: 'p5-2',
    part: 5,
    skillTag: 'Giới từ vs Liên từ',
    difficulty: '750+',
    prompt: '------- the unexpected port strike, our logistics partner delivered every order ahead of schedule.',
    options: ['Although', 'Despite', 'Even though', 'Whereas'],
    correctIndex: 1,
    explanationWhy:
      'Phía sau chỗ trống là CỤM DANH TỪ ("the unexpected port strike"), không có động từ chia thì -> chọn giới từ "Despite".',
    trapAlert:
      'Although / Even though / Whereas đều là liên từ đòi hỏi một mệnh đề (S + V) theo sau!',
    realLifeTip: 'Mở đầu email báo tin vui: "Despite the tight deadline, we managed to launch on time."',
    targetSeconds: 10,
  },
  {
    id: 'p5-3',
    part: 5,
    skillTag: 'Collocation công sở',
    difficulty: '650+',
    prompt: 'Every contractor working on site must comply ------- the facility’s updated safety protocols.',
    options: ['to', 'for', 'with', 'about'],
    correctIndex: 2,
    explanationWhy:
      'Cụm cố định bắt buộc: "comply WITH + quy định/luật lệ" (tuân thủ).',
    trapAlert:
      'Nhiều bạn nhầm sang "to" (vì bị ảnh hưởng bởi "adhere TO" hoặc "conform TO").',
    realLifeTip: 'Ghi nhớ cặp: comply WITH = adhere TO = abide BY.',
    targetSeconds: 8,
  },
  {
    id: 'p5-4',
    part: 5,
    skillTag: 'Rút gọn mệnh đề quan hệ',
    difficulty: '750+',
    prompt: 'Any expense claims ------- after the fifth of the month will be processed in the following payroll cycle.',
    options: ['submit', 'submitting', 'submitted', 'submission'],
    correctIndex: 2,
    explanationWhy:
      'Động từ chính của câu là "will be processed". Danh từ "expense claims" (đơn yêu cầu hoàn phí) mang nghĩa BỊ ĐỘNG (được nộp) -> rút gọn dùng V-ed: "submitted".',
    trapAlert:
      'Đừng thấy không có "be" mà loại "submitted"! Đây là dạng rút gọn của "which are submitted".',
    realLifeTip: 'Cấu trúc "documents submitted after [date]" xuất hiện trong mọi thông báo nhân sự.',
    targetSeconds: 12,
  },
  {
    id: 'p5-5',
    part: 5,
    skillTag: 'Từ vựng dễ nhầm (Confusing Words)',
    difficulty: '750+',
    prompt: 'Hotel guests inconvenienced by the lobby renovation were offered a ------- breakfast voucher.',
    options: ['complementary', 'complimentary', 'compliance', 'compliant'],
    correctIndex: 1,
    explanationWhy:
      '"complimentary" (chữ i) = miễn phí, tặng kèm. "complementary" (chữ e) = bổ sung cho nhau.',
    trapAlert:
      'Bẫy chính tả kinh điển của TOEIC! Nhớ mẹo: "I" (tôi) thích đồ miễn phí -> compl-I-mentary.',
    realLifeTip: '"complimentary coffee / upgrade / pass" dùng rất lịch sự thay cho chữ "free".',
    targetSeconds: 10,
  },
  {
    id: 'p5-6',
    part: 5,
    skillTag: 'Đại từ phản thân & Đại từ',
    difficulty: '650+',
    prompt: 'Ms. Morales prefers to interview final-round candidates ------- rather than delegating the task.',
    options: ['she', 'her', 'hers', 'herself'],
    correctIndex: 3,
    explanationWhy:
      'Cần đại từ phản thân "herself" để nhấn mạnh "tự bản thân cô ấy trực tiếp làm".',
    trapAlert:
      'Đứng sau tân ngữ "candidates" và trước "rather than..." -> chọn đại từ phản thân để nhấn mạnh chủ thể.',
    realLifeTip: '"I’ll handle this client personally / myself" = Để tôi tự xử lý khách hàng này.',
    targetSeconds: 10,
  },
  {
    id: 'p5-7',
    part: 5,
    skillTag: 'Thì động từ & Hòa hợp chủ-vị',
    difficulty: '750+',
    prompt: 'Since launching our mobile app last year, customer retention ------- by more than 22 percent.',
    options: ['has risen', 'rising', 'will rise', 'was risen'],
    correctIndex: 0,
    explanationWhy:
      'Có dấu hiệu "Since + mốc thời gian quá khứ (launching... last year)" -> chia thì Hiện tại hoàn thành: "has risen".',
    trapAlert:
      '"rise" là nội động từ (tự tăng lên), KHÔNG bao giờ chia bị động "was risen"!',
    realLifeTip: 'Phân biệt: rise (tự tăng, không có tân ngữ) vs raise (tăng cái gì đó lên, có tân ngữ: raise prices).',
    targetSeconds: 12,
  },
  {
    id: 'p5-8',
    part: 5,
    skillTag: 'Từ loại (Danh từ ghép / Tính từ)',
    difficulty: '750+',
    prompt: 'The board praised the marketing team for designing such a ------- advertising campaign.',
    options: ['cost-effect', 'cost-effective', 'cost-effectively', 'cost-effectiveness'],
    correctIndex: 1,
    explanationWhy:
      'Cụm danh từ "a ------- advertising campaign" cần TÍNH TỪ bổ nghĩa -> "cost-effective" (hiệu quả về chi phí).',
    trapAlert:
      'Dạng từ ghép có dấu gạch nối kết thúc bằng "-ive" là tính từ.',
    realLifeTip: '"a cost-effective solution" là cụm cực kỳ ghi điểm trong báo cáo công việc.',
    targetSeconds: 10,
  },
  {
    id: 'p5-9',
    part: 5,
    skillTag: 'Liên từ tương quan',
    difficulty: '650+',
    prompt: 'Applicants must provide ------- a valid passport or a government-issued driver’s license at check-in.',
    options: ['both', 'neither', 'either', 'whether'],
    correctIndex: 2,
    explanationWhy:
      'Phía sau có chữ "or" -> cặp liên từ tương quan chuẩn là "either ... or ..." (hoặc cái này hoặc cái kia).',
    trapAlert:
      '"both" đi với "and"; "neither" đi với "nor". Nhìn thấy "or" là chốt ngay "either" trong 4 giây!',
    realLifeTip: 'Viết hướng dẫn thủ tục: "Please bring either your ID card or your passport."',
    targetSeconds: 8,
  },
  {
    id: 'p5-10',
    part: 5,
    skillTag: 'Cấu trúc bị động / Bổ ngữ',
    difficulty: '850+',
    prompt: 'Customers are advised to keep all original packaging in case the item needs -------.',
    options: ['to replace', 'replacing', 'replacement', 'be replaced'],
    correctIndex: 1,
    explanationWhy:
      'Cấu trúc đặc biệt: "need + V-ing" mang nghĩa BỊ ĐỘNG (= need to be replaced — cần được thay thế).',
    trapAlert:
      'Bẫy 850+: Thấy "the item" là vật nên nhiều người tìm "to be replaced", nhưng ở đây không có đáp án đó mà phải chọn "replacing" (= to be replaced)!',
    realLifeTip: 'Nói tự nhiên ở văn phòng: "The AC needs fixing" = "This document needs updating".',
    targetSeconds: 14,
  },
  {
    id: 'p5-11',
    part: 5,
    skillTag: 'Giới từ chỉ thời hạn',
    difficulty: '750+',
    prompt: 'Participants must cancel their workshop registration ------- least 48 hours prior to the session to receive a refund.',
    options: ['in', 'on', 'at', 'by'],
    correctIndex: 2,
    explanationWhy:
      'Cụm cố định: "AT least" (ít nhất là).',
    trapAlert:
      'Đừng nhìn 48 hours rồi chọn nhầm "by" hay "in" — hãy đọc cụm "------- least"!',
    realLifeTip: 'Nhắn dời lịch: "Please let us know at least 24 hours in advance."',
    targetSeconds: 8,
  },
  {
    id: 'p5-12',
    part: 5,
    skillTag: 'Đảo ngữ câu điều kiện (850+)',
    difficulty: '850+',
    prompt: '------- you require technical assistance during setup, please call our 24-hour support line.',
    options: ['Should', 'If only', 'Unless', 'Were'],
    correctIndex: 0,
    explanationWhy:
      'Đảo ngữ điều kiện loại 1: "Should + S + V(nguyên mẫu)" = "If you require...". Động từ "require" là hiện tại nên dùng Should (không dùng Were).',
    trapAlert:
      'Thấy động từ nguyên mẫu "require" đứng sau "you" ở đầu câu là dấu hiệu 100% của đảo ngữ "Should you...".',
    realLifeTip: 'Kết thúc email cực sang: "Should you have any questions, feel free to reach out."',
    targetSeconds: 12,
  },
  {
    id: 'p5-13',
    part: 5,
    skillTag: 'Ngữ nghĩa động từ (Vocabulary)',
    difficulty: '750+',
    prompt: 'Because of high seasonal demand, we had to ------- production at our Hai Phong plant by 25%.',
    options: ['expand', 'expire', 'exempt', 'exceed'],
    correctIndex: 0,
    explanationWhy:
      '"expand production" = mở rộng/tăng quy mô sản xuất.',
    trapAlert:
      '4 từ cùng bắt đầu bằng "ex-" để đánh lừa: expire (hết hạn), exempt (miễn), exceed (vượt ngưỡng, hay đi với projections/budget).',
    realLifeTip: '"expand operations / production" = mở rộng hoạt động/sản xuất.',
    targetSeconds: 12,
  },
  {
    id: 'p5-14',
    part: 5,
    skillTag: 'So sánh & Nhấn mạnh',
    difficulty: '750+',
    prompt: 'The newly installed solar panels generate ------- more electricity than the previous model.',
    options: ['substantial', 'substantially', 'substance', 'substantiate'],
    correctIndex: 1,
    explanationWhy:
      'Trước tính từ so sánh hơn ("more electricity"), dùng trạng từ mức độ: "substantially more" (nhiều hơn đáng kể).',
    trapAlert:
      'Các trạng từ hay đứng trước "more / better" trong TOEIC: significantly, substantially, considerably, far, much.',
    realLifeTip: '"substantially faster / cheaper" giúp câu báo cáo thuyết phục hơn hẳn.',
    targetSeconds: 10,
  },
  {
    id: 'p5-15',
    part: 5,
    skillTag: 'Cấu trúc "Inform / Notify"',
    difficulty: '750+',
    prompt: 'Human Resources will notify all shortlisted applicants ------- the interview schedule by Friday.',
    options: ['to', 'of', 'for', 'with'],
    correctIndex: 1,
    explanationWhy:
      'Cấu trúc chuẩn: "notify + [người] + OF + [việc gì]" (thông báo cho ai về việc gì).',
    trapAlert:
      'Người học hay dịch word-by-word thành "notify someone about/for" -> trong đáp án TOEIC, "notify sb OF sth" là chuẩn mực nhất.',
    realLifeTip: '"Please notify me of any changes" = Vui lòng báo tôi nếu có thay đổi.',
    targetSeconds: 10,
  },
  {
    id: 'p5-16',
    part: 5,
    skillTag: 'Mệnh đề danh ngữ / Quan hệ',
    difficulty: '850+',
    prompt: '------- manages the central warehouse will receive direct delivery alerts from the courier.',
    options: ['Who', 'Whomever', 'Whoever', 'Anyone'],
    correctIndex: 2,
    explanationWhy:
      'Cả cụm "Whoever manages the central warehouse" đóng vai trò CHỦ NGỮ cho động từ "will receive". Cần đại từ làm chủ ngữ cho "manages" -> "Whoever" (bất cứ ai người mà...).',
    trapAlert:
      '"Anyone" phải có "who" theo sau ("Anyone who manages..."); "Who" không dùng ở câu trần thuật mang nghĩa "bất cứ ai" như vậy.',
    realLifeTip: 'Giao việc linh hoạt: "Whoever finishes first can review the summary."',
    targetSeconds: 14,
  },
  {
    id: 'p5-17',
    part: 5,
    skillTag: 'Trạng từ nối (Conjunctive Adverb)',
    difficulty: '750+',
    prompt: 'The downtown branch is closed for remodeling; -------, customers may visit our Westside location.',
    options: ['in the meantime', 'although', 'despite', 'because of'],
    correctIndex: 0,
    explanationWhy:
      'Sau dấu chấm phẩy (;) và trước dấu phẩy (,) là vị trí của trạng từ liên kết -> "in the meantime" (trong thời gian chờ đợi).',
    trapAlert:
      'Although / Despite / Because of không đứng một mình giữa dấu `;` và `,`!',
    realLifeTip: '"In the meantime, feel free to..." dùng cực hay khi đang xử lý sự cố cho khách.',
    targetSeconds: 10,
  },
  {
    id: 'p5-18',
    part: 5,
    skillTag: 'Danh từ không đếm được',
    difficulty: '650+',
    prompt: 'Every piece of defective ------- returned to the store must be logged in the warehouse system.',
    options: ['merchandise', 'merchandises', 'merchant', 'merchandising'],
    correctIndex: 0,
    explanationWhy:
      '"merchandise" (hàng hóa) là danh từ KHÔNG ĐẾM ĐƯỢC -> không có hình thức số nhiều "merchandises".',
    trapAlert:
      'Bộ danh từ không đếm được bẫy TOEIC: merchandise, equipment, furniture, information, luggage, baggage.',
    realLifeTip: 'Muốn đếm số lượng hàng hóa, dùng "items of merchandise" hoặc "pieces of equipment".',
    targetSeconds: 10,
  },
  {
    id: 'p5-19',
    part: 5,
    skillTag: 'Cấu trúc cơ bản (Because vs Because of)',
    difficulty: '500+',
    prompt: 'The outdoor company picnic was rescheduled to Saturday ------- the heavy morning rain.',
    options: ['because', 'because of', 'although', 'unless'],
    correctIndex: 1,
    explanationWhy:
      'Phía sau chỗ trống là cụm danh từ "the heavy morning rain" (không có động từ chia thì) -> chọn giới từ "because of".',
    trapAlert:
      '"because" cần chủ ngữ + động từ (S + V); còn "because of" đi với danh từ!',
    realLifeTip: '"because of + [lý do ngắn]" cực dễ dùng khi báo trễ.',
    targetSeconds: 10,
  },
  {
    id: 'p5-20',
    part: 5,
    skillTag: 'Giới từ thời gian cơ bản (In / On / At)',
    difficulty: '500+',
    prompt: 'The revised employee handbook will take effect ------- Monday, June 1.',
    options: ['in', 'on', 'at', 'by'],
    correctIndex: 1,
    explanationWhy:
      'Trước thứ và ngày tháng cụ thể ("Monday, June 1") luôn dùng giới từ "on".',
    trapAlert:
      'In + tháng/năm; On + ngày/thứ cụ thể; At + giờ cụ thể.',
    realLifeTip: '"take effect on [Date]" = bắt đầu có hiệu lực từ ngày...',
    targetSeconds: 8,
  },
  {
    id: 'p5-21',
    part: 5,
    skillTag: 'Đại từ sở hữu vs Tính từ sở hữu',
    difficulty: '500+',
    prompt: 'Please remind every technician to clean ------- workstation before leaving at 5:30 PM.',
    options: ['they', 'them', 'their', 'theirs'],
    correctIndex: 2,
    explanationWhy:
      'Trước danh từ "workstation" cần TÍNH TỪ SỞ HỮU -> "their". ("every technician" trong TOEIC hiện đại thường đi với "their").',
    trapAlert:
      '"theirs" đứng một mình không có danh từ theo sau!',
    realLifeTip: '"clean up your workstation before leaving" = dọn bàn làm việc trước khi về.',
    targetSeconds: 8,
  },
  {
    id: 'p5-22',
    part: 5,
    skillTag: 'Từ loại (Danh từ chỉ người vs Vật)',
    difficulty: '650+',
    prompt: 'All job ------- who pass the initial phone screening will be invited to a technical panel.',
    options: ['apply', 'applicants', 'applications', 'applicable'],
    correctIndex: 1,
    explanationWhy:
      'Sau chỗ trống có đại từ quan hệ "who" (chỉ người) và động từ "pass" số nhiều -> chọn danh từ chỉ người số nhiều "applicants" (ứng viên).',
    trapAlert:
      'Nhìn chữ "who" phía sau để tránh chọn nhầm danh từ chỉ vật "applications" (hồ sơ)!',
    realLifeTip: '"shortlisted applicants" = các ứng viên đã qua vòng lọc hồ sơ.',
    targetSeconds: 10,
  },
  {
    id: 'p5-23',
    part: 5,
    skillTag: 'Liên từ chỉ mục đích (So that / In order to)',
    difficulty: '750+',
    prompt: 'We digitized all vendor receipts ------- the auditing team can verify expenses remotely.',
    options: ['in order to', 'so that', 'despite', 'due to'],
    correctIndex: 1,
    explanationWhy:
      'Phía sau chỗ trống là một mệnh đề đầy đủ "the auditing team can verify..." (có S + can + V) -> chọn "so that" (để mà).',
    trapAlert:
      '"in order to" chỉ đi với V-nguyên mẫu, KHÔNG đi với chủ ngữ + động từ!',
    realLifeTip: '"We automated this step so that the team can focus on clients."',
    targetSeconds: 12,
  },

  // =========================================================
  // PART 6 (8 questions — 2 sets x 4 questions)
  // =========================================================
  {
    id: 'p6-1',
    part: 6,
    skillTag: 'Part 6 — Ngữ cảnh Email (Từ vựng)',
    difficulty: '650+',
    blankNumber: 1,
    passageTitle: 'Memo: Annual Fire Drill & Safety Briefing',
    passage:
      'To: All Building Occupants\nFrom: Facilities Management\n\nPlease be advised that our annual fire safety drill will [1] ------- next Tuesday, October 14, at 10:00 AM. When the alarm sounds, everyone must exit via the nearest stairwell and gather in the North Parking Lot.\n\n[2] -------. All elevators will be temporarily deactivated during the 20-minute exercise. Employees with mobility needs should notify their floor warden in [3] ------- so proper assistance can be arranged.\n\nThank you for your [4] ------- in keeping our workplace safe.',
    prompt: 'Chọn từ đúng nhất cho chỗ trống [1]: "our annual fire safety drill will [1] ------- next Tuesday"',
    options: ['take place', 'take part', 'take place of', 'take care'],
    correctIndex: 0,
    explanationWhy:
      '"take place" = diễn ra (sự kiện, buổi diễn tập). "take part (in)" = tham gia.',
    trapAlert:
      'Chủ ngữ là sự kiện ("fire safety drill") thì diễn ra (take place), còn người mới tham gia (take part).',
    realLifeTip: '"The workshop will take place in Room 302."',
    targetSeconds: 18,
  },
  {
    id: 'p6-2',
    part: 6,
    skillTag: 'Part 6 — Điền cả câu (Sentence Insertion)',
    difficulty: '750+',
    blankNumber: 2,
    passageTitle: 'Memo: Annual Fire Drill & Safety Briefing',
    passage:
      'To: All Building Occupants\nFrom: Facilities Management\n\nPlease be advised that our annual fire safety drill will [1] take place next Tuesday, October 14, at 10:00 AM. When the alarm sounds, everyone must exit via the nearest stairwell and gather in the North Parking Lot.\n\n[2] -------. All elevators will be temporarily deactivated during the 20-minute exercise. Employees with mobility needs should notify their floor warden in [3] ------- so proper assistance can be arranged.\n\nThank you for your [4] ------- in keeping our workplace safe.',
    prompt: 'Chọn câu nối mạch logic nhất cho chỗ trống [2]:',
    options: [
      'Participation in this exercise is mandatory for all on-site personnel.',
      'The parking lot has recently been repaved and expanded.',
      'Please submit your vacation requests before Tuesday.',
      'New office chairs will be delivered to the fourth floor.',
    ],
    correctIndex: 0,
    explanationWhy:
      'Đoạn trước nói về lịch diễn tập và yêu cầu mọi người ra lối thoát hiểm -> câu [2] nhấn mạnh "Việc tham gia buổi diễn tập này là BẮT BUỘC đối với toàn bộ nhân sự có mặt tại tòa nhà" rất khớp mạch.',
    trapAlert:
      '(B) Bẫy lặp từ "parking lot" nhưng lạc đề hoàn toàn!',
    realLifeTip: '"Participation is mandatory for..." là câu mẫu chuẩn trong thông báo nội bộ.',
    targetSeconds: 25,
  },
  {
    id: 'p6-3',
    part: 6,
    skillTag: 'Part 6 — Cụm giới từ cố định',
    difficulty: '650+',
    blankNumber: 3,
    passageTitle: 'Memo: Annual Fire Drill & Safety Briefing',
    passage:
      'To: All Building Occupants\nFrom: Facilities Management\n\nPlease be advised that our annual fire safety drill will [1] take place next Tuesday, October 14, at 10:00 AM. When the alarm sounds, everyone must exit via the nearest stairwell and gather in the North Parking Lot.\n\n[2] Participation in this exercise is mandatory for all on-site personnel. All elevators will be temporarily deactivated during the 20-minute exercise. Employees with mobility needs should notify their floor warden in [3] ------- so proper assistance can be arranged.\n\nThank you for your [4] ------- in keeping our workplace safe.',
    prompt: 'Chọn từ đúng cho chỗ trống [3]: "notify their floor warden in [3] -------"',
    options: ['advance', 'advancing', 'advanced', 'advancement'],
    correctIndex: 0,
    explanationWhy:
      'Cụm cố định: "in advance" = trước (báo trước để sắp xếp hỗ trợ).',
    trapAlert:
      'Đừng nhầm với "advanced" (tiên tiến / nâng cao).',
    realLifeTip: '"Thanks in advance!" (Cảm ơn trước nhé!) dùng hàng ngày trong email.',
    targetSeconds: 10,
  },
  {
    id: 'p6-4',
    part: 6,
    skillTag: 'Part 6 — Từ loại danh từ kết thúc email',
    difficulty: '650+',
    blankNumber: 4,
    passageTitle: 'Memo: Annual Fire Drill & Safety Briefing',
    passage:
      'To: All Building Occupants\nFrom: Facilities Management\n\nPlease be advised that our annual fire safety drill will [1] take place next Tuesday, October 14, at 10:00 AM. When the alarm sounds, everyone must exit via the nearest stairwell and gather in the North Parking Lot.\n\n[2] Participation in this exercise is mandatory for all on-site personnel. All elevators will be temporarily deactivated during the 20-minute exercise. Employees with mobility needs should notify their floor warden in [3] advance so proper assistance can be arranged.\n\nThank you for your [4] ------- in keeping our workplace safe.',
    prompt: 'Chọn từ đúng cho chỗ trống [4]:',
    options: ['cooperate', 'cooperative', 'cooperation', 'cooperatively'],
    correctIndex: 2,
    explanationWhy:
      'Sau tính từ sở hữu "your" cần một DANH TỪ -> "cooperation" (sự hợp tác).',
    trapAlert:
      'Cấu trúc kết thư kinh điển: "Thank you for your cooperation / patience / understanding."',
    realLifeTip: 'Dùng câu này ở cuối mọi email yêu cầu cả team tuân thủ quy trình mới.',
    targetSeconds: 10,
  },
  {
    id: 'p6-5',
    part: 6,
    skillTag: 'Part 6 — Thì & Mốc thời gian',
    difficulty: '750+',
    blankNumber: 5,
    passageTitle: 'Email: Software Subscription Renewal Notice',
    passage:
      'Dear Mr. Rivera,\n\nYour company’s annual CloudSync Pro license [5] ------- on November 30. Over the past twelve months, your team has stored more than 4 terabytes of project files on our servers.\n\n[6] -------. If you renew for two years before November 15, we will lock in your current rate and grant a 15% loyalty discount. Please click the billing portal link below to [7] ------- your payment method.\n\nShould you wish to adjust your seat count, simply reply to this message and our account team will [8] -------.',
    prompt: 'Chọn dạng động từ đúng cho [5]: "license [5] ------- on November 30." (hiện đang là đầu tháng 11)',
    options: ['expired', 'will expire', 'has expired', 'was expiring'],
    correctIndex: 1,
    explanationWhy:
      'Đọc câu sau: "If you renew ... before November 15" -> ngày 30/11 chưa tới -> dùng thì tương lai "will expire".',
    trapAlert:
      'Trong Part 6, muốn chia thì đúng cho câu [5] phải đọc sang câu tiếp theo mới thấy mốc thời gian thực tế!',
    realLifeTip: '"Your subscription will expire on..." = Gói dịch vụ của bạn sẽ hết hạn vào...',
    targetSeconds: 18,
  },
  {
    id: 'p6-6',
    part: 6,
    skillTag: 'Part 6 — Điền câu chuyển ý',
    difficulty: '850+',
    blankNumber: 6,
    passageTitle: 'Email: Software Subscription Renewal Notice',
    passage:
      'Dear Mr. Rivera,\n\nYour company’s annual CloudSync Pro license [5] will expire on November 30. Over the past twelve months, your team has stored more than 4 terabytes of project files on our servers.\n\n[6] -------. If you renew for two years before November 15, we will lock in your current rate and grant a 15% loyalty discount. Please click the billing portal link below to [7] ------- your payment method.\n\nShould you wish to adjust your seat count, simply reply to this message and our account team will [8] -------.',
    prompt: 'Chọn câu nối hợp lý nhất cho chỗ trống [6]:',
    options: [
      'To ensure uninterrupted access for your staff, we encourage early renewal.',
      'Our servers will undergo maintenance every Sunday night.',
      'Unfortunately, we are discontinuing the CloudSync Pro plan.',
      'You must delete all archived files before November 30.',
    ],
    correctIndex: 0,
    explanationWhy:
      'Câu sau nói ngay "If you renew... before November 15, we will..." -> Câu [6] làm cầu nối: "Để đảm bảo nhân viên không bị gián đoạn truy cập, chúng tôi khuyến khích gia hạn sớm."',
    trapAlert:
      '(C) và (D) mâu thuẫn hoàn toàn với lời mời gia hạn ở câu sau.',
    realLifeTip: '"To ensure uninterrupted access..." là cụm mở ý bán gia hạn/nâng cấp cực khéo.',
    targetSeconds: 22,
  },
  {
    id: 'p6-7',
    part: 6,
    skillTag: 'Part 6 — Ngữ nghĩa động từ',
    difficulty: '750+',
    blankNumber: 7,
    passageTitle: 'Email: Software Subscription Renewal Notice',
    passage:
      'Dear Mr. Rivera,\n\nYour company’s annual CloudSync Pro license [5] will expire on November 30. Over the past twelve months, your team has stored more than 4 terabytes of project files on our servers.\n\n[6] To ensure uninterrupted access for your staff, we encourage early renewal. If you renew for two years before November 15, we will lock in your current rate and grant a 15% loyalty discount. Please click the billing portal link below to [7] ------- your payment method.\n\nShould you wish to adjust your seat count, simply reply to this message and our account team will [8] -------.',
    prompt: 'Chọn động từ phù hợp nhất cho chỗ trống [7]:',
    options: ['confirm', 'cancel', 'refund', 'postpone'],
    correctIndex: 0,
    explanationWhy:
      '"confirm your payment method" (xác nhận phương thức thanh toán) phù hợp với quy trình gia hạn gói.',
    trapAlert:
      'Đọc lướt không kỹ mục đích email sẽ dễ chọn nhầm động từ.',
    realLifeTip: 'Cụm "update / confirm your payment method" gặp ở mọi trang SaaS.',
    targetSeconds: 12,
  },
  {
    id: 'p6-8',
    part: 6,
    skillTag: 'Part 6 — Cụm động từ công sở',
    difficulty: '750+',
    blankNumber: 8,
    passageTitle: 'Email: Software Subscription Renewal Notice',
    passage:
      'Dear Mr. Rivera,\n\nYour company’s annual CloudSync Pro license [5] will expire on November 30. Over the past twelve months, your team has stored more than 4 terabytes of project files on our servers.\n\n[6] To ensure uninterrupted access for your staff, we encourage early renewal. If you renew for two years before November 15, we will lock in your current rate and grant a 15% loyalty discount. Please click the billing portal link below to [7] confirm your payment method.\n\nShould you wish to adjust your seat count, simply reply to this message and our account team will [8] -------.',
    prompt: 'Chọn từ/cụm đúng cho chỗ trống [8]:',
    options: ['assist you promptly', 'prevent your access', 'resign immediately', 'charge twice'],
    correctIndex: 0,
    explanationWhy:
      '"assist you promptly" = hỗ trợ bạn kịp thời.',
    trapAlert:
      'Cụm "assist + someone + promptly" cực kỳ phổ biến trong chăm sóc khách hàng.',
    realLifeTip: 'Kết thúc email CSKH: "Reply anytime and our team will assist you promptly."',
    targetSeconds: 12,
  },

  // =========================================================
  // PART 7 (8 questions — Reading & Paraphrase Evidence)
  // =========================================================
  {
    id: 'p7-1',
    part: 7,
    skillTag: 'Part 7 — Đọc hiểu Thông báo (Paraphrase)',
    difficulty: '650+',
    passageTitle: 'Notice: Oakwood Library Renovation',
    passage:
      'Beginning Monday, May 4, the main reading room of Oakwood Public Library will close for six weeks while contractors install new acoustic ceiling panels and energy-efficient lighting. During this period, all reference books and quiet study desks will be temporarily relocated to the Civic Center Annex adjacent to the train station. Patrons holding current library cards are exempt from the Civic Center’s $3 daily visitor fee. Regular library hours will resume on June 15.',
    prompt: 'Why are readers asked to visit the Civic Center Annex?',
    options: [
      'The main reading room is undergoing facility upgrades.',
      'The library is permanently moving near the train station.',
      'The Civic Center is hosting a six-week book fair.',
      'Library cards must be renewed at the annex desk.',
    ],
    correctIndex: 0,
    explanationWhy:
      'Đoạn văn nói "will close for six weeks while contractors install new acoustic ceiling panels and energy-efficient lighting" -> Paraphrase thành "undergoing facility upgrades".',
    trapAlert:
      '(B) Sai từ "permanently" (chỉ đóng 6 tuần rồi mở lại June 15 -> "temporarily").',
    realLifeTip: 'Chú ý cặp đối lập: permanently (vĩnh viễn) vs temporarily (tạm thời).',
    evidenceQuote: 'install new acoustic ceiling panels and energy-efficient lighting',
    targetSeconds: 40,
  },
  {
    id: 'p7-2',
    part: 7,
    skillTag: 'Part 7 — Câu hỏi phủ định / Miễn trừ',
    difficulty: '750+',
    passageTitle: 'Notice: Oakwood Library Renovation',
    passage:
      'Beginning Monday, May 4, the main reading room of Oakwood Public Library will close for six weeks while contractors install new acoustic ceiling panels and energy-efficient lighting. During this period, all reference books and quiet study desks will be temporarily relocated to the Civic Center Annex adjacent to the train station. Patrons holding current library cards are exempt from the Civic Center’s $3 daily visitor fee. Regular library hours will resume on June 15.',
    prompt: 'Who does NOT have to pay the $3 fee at the Civic Center?',
    options: [
      'Contractors working on the lighting system',
      'Visitors arriving by train on Mondays',
      'People who have an active Oakwood library card',
      'Students booking quiet study desks in advance',
    ],
    correctIndex: 2,
    explanationWhy:
      '"Patrons holding current library cards are exempt from the Civic Center’s $3 daily visitor fee" -> Người có thẻ thư viện còn hiệu lực ("active" = "current"; "does NOT have to pay" = "exempt from").',
    trapAlert:
      'Gặp "does NOT have to..." ở Part 7 -> tìm ngay các từ: exempt from, waived, free of charge, complimentary.',
    realLifeTip: '"active / current card" = thẻ đang còn hiệu lực sử dụng.',
    evidenceQuote: 'Patrons holding current library cards are exempt from',
    paraphrasePairs: [{ source: 'holding current library cards are exempt from', answer: 'does NOT have to pay ... active Oakwood library card' }],
    targetSeconds: 38,
  },
  {
    id: 'p7-3',
    part: 7,
    skillTag: 'Part 7 — Email Chain (Thông tin cập nhật)',
    difficulty: '750+',
    passageTitle: 'Email Chain: Trade Show Booth Shipment',
    passage:
      'From: Mei Lin <mlin@brighttech.com>\nTo: Sam Patel <spatel@printplus.com>\nSubject: Booth Banners — Order #509\nHi Sam, please confirm our three retractable banners will arrive at our Austin office by Thursday, April 9, as our team flies to Chicago on April 10.\n\nFrom: Sam Patel <spatel@printplus.com>\nTo: Mei Lin <mlin@brighttech.com>\nHi Mei, we finished printing the banners ahead of schedule! However, severe storms delayed ground freight out of Dallas, so shipping to Austin won’t arrive until April 11. Instead of sending them to your office, we can ship the banners via overnight air courier directly to your Chicago hotel at no extra cost so they’re waiting for you on April 10.',
    prompt: 'What solution does Sam propose?',
    options: [
      'Delaying the BrightTech team’s flight to Chicago',
      'Reprinting the banners at a shop in Dallas',
      'Sending the banners straight to the team’s hotel overnight',
      'Issuing a partial refund for the ground freight delay',
    ],
    correctIndex: 2,
    explanationWhy:
      'Sam đề xuất gửi thẳng bằng chuyển phát hàng không qua đêm tới khách sạn ở Chicago ("ship the banners via overnight air courier directly to your Chicago hotel").',
    trapAlert:
      'Email đầu tiên yêu cầu giao đến văn phòng Austin, nhưng email thứ 2 đã thay đổi phương án giao thẳng tới khách sạn Chicago!',
    realLifeTip: 'Khi có sự cố giao hàng gấp, đề xuất giao thẳng tới địa điểm sự kiện là giải pháp thực tế rất hay.',
    evidenceQuote: 'ship the banners via overnight air courier directly to your Chicago hotel',
    targetSeconds: 45,
  },
  {
    id: 'p7-4',
    part: 7,
    skillTag: 'Part 7 — Suy luận thời gian & Chi phí',
    difficulty: '850+',
    passageTitle: 'Email Chain: Trade Show Booth Shipment',
    passage:
      'From: Sam Patel <spatel@printplus.com>\nTo: Mei Lin <mlin@brighttech.com>\nHi Mei, we finished printing the banners ahead of schedule! However, severe storms delayed ground freight out of Dallas, so shipping to Austin won’t arrive until April 11. Instead of sending them to your office, we can ship the banners via overnight air courier directly to your Chicago hotel at no extra cost so they’re waiting for you on April 10.',
    prompt: 'What is indicated about the overnight air shipping?',
    options: [
      'BrightTech will not be billed extra for the upgrade.',
      'It was delayed because of storms in Chicago.',
      'Mei Lin requested air courier in her first email.',
      'The banners will arrive after the trade show ends.',
    ],
    correctIndex: 0,
    explanationWhy:
      '"at no extra cost" được paraphrase thành "will not be billed extra for the upgrade".',
    trapAlert:
      'Bão xảy ra ở Dallas (không phải Chicago); người đề xuất chuyển phát nhanh là Sam (không phải Mei Lin).',
    realLifeTip: '"at no extra cost" = "at no additional charge" = miễn phụ phí.',
    evidenceQuote: 'at no extra cost',
    targetSeconds: 40,
  },
  {
    id: 'p7-5',
    part: 7,
    skillTag: 'Part 7 — Tin tuyển dụng (Yêu cầu công việc)',
    difficulty: '750+',
    passageTitle: 'Job Posting: Operations Coordinator — NovaHealth',
    passage:
      'NovaHealth is seeking an organized Operations Coordinator to oversee supply procurement across our four clinics. Candidates should hold a bachelor’s degree in business or healthcare administration and at least three years of vendor management experience. Familiarity with inventory tracking software is mandatory; fluency in Spanish is preferred but not required. We offer competitive pay commensurate with experience, health insurance following a 60-day probationary period, and a generous annual training stipend.',
    prompt: 'Which qualification is REQUIRED for every applicant?',
    options: [
      'Fluency in Spanish',
      'Experience using inventory tracking software',
      'Previous employment at a hospital emergency room',
      'A master’s degree in healthcare administration',
    ],
    correctIndex: 1,
    explanationWhy:
      '"Familiarity with inventory tracking software is mandatory" -> mandatory = REQUIRED.',
    trapAlert:
      'Bẫy kinh điển tin tuyển dụng: Tiếng Tây Ban Nha ghi là "preferred but not required" (ưu tiên chứ không bắt buộc); bằng yêu cầu là bachelor’s (không phải master’s).',
    realLifeTip: 'Phân biệt rõ trong JD: mandatory/required (bắt buộc) vs preferred/a plus (điểm cộng).',
    evidenceQuote: 'Familiarity with inventory tracking software is mandatory',
    targetSeconds: 38,
  },
  {
    id: 'p7-6',
    part: 7,
    skillTag: 'Part 7 — Chính sách nhân sự (Chi tiết thời gian)',
    difficulty: '750+',
    passageTitle: 'Job Posting: Operations Coordinator — NovaHealth',
    passage:
      'We offer competitive pay commensurate with experience, health insurance following a 60-day probationary period, and a generous annual training stipend.',
    prompt: 'When do newly hired employees become eligible for health insurance?',
    options: [
      'On their very first day of orientation',
      'After completing two months of probation',
      'Once they earn a healthcare certificate',
      'At their second annual performance appraisal',
    ],
    correctIndex: 1,
    explanationWhy:
      '"following a 60-day probationary period" = sau khi hoàn thành 2 tháng thử việc (60 days ≈ two months).',
    trapAlert:
      'TOEIC cực hay quy đổi đơn vị thời gian: 60 days = two months; 14 days = two weeks; 12 months = one year!',
    realLifeTip: '"following a [X]-day probationary period" = sau giai đoạn thử việc X ngày.',
    evidenceQuote: 'health insurance following a 60-day probationary period',
    targetSeconds: 35,
  },
  {
    id: 'p7-7',
    part: 7,
    skillTag: 'Part 7 — Bài báo / Đánh giá sản phẩm',
    difficulty: '850+',
    passageTitle: 'Article: ClearTone Earbuds Review',
    passage:
      'TechDaily — SoundWave’s newly released ClearTone earbuds have won acclaim for their active noise cancellation, blocking out busy commuter traffic remarkably well. Battery life lasts up to eight hours on a single charge, surpassing several higher-priced competitors. One minor drawback is that the charging case lacks wireless charging support, meaning travelers must still carry a USB-C cable. Even so, at $119, ClearTone represents a highly viable choice for daily office calls.',
    prompt: 'What limitation of the ClearTone earbuds is mentioned in the review?',
    options: [
      'Their noise cancellation struggles in loud traffic.',
      'Their battery lasts shorter than rival models.',
      'Their case cannot be charged wirelessly.',
      'They cost significantly more than competing brands.',
    ],
    correctIndex: 2,
    explanationWhy:
      '"the charging case lacks wireless charging support" = Hộp sạc không thể sạc không dây.',
    trapAlert:
      'Chú ý chữ "minor drawback" / "limitation" -> nhảy ngay tới đoạn nêu nhược điểm; 3 đáp án kia đều trái ngược với bài viết.',
    realLifeTip: '"One minor drawback is that..." dùng rất khéo khi góp ý nhược điểm trong báo cáo review.',
    evidenceQuote: 'the charging case lacks wireless charging support',
    targetSeconds: 40,
  },
  {
    id: 'p7-8',
    part: 7,
    skillTag: 'Part 7 — Suy luận từ ngữ cảnh (Từ đồng nghĩa)',
    difficulty: '850+',
    passageTitle: 'Article: ClearTone Earbuds Review',
    passage:
      'Even so, at $119, ClearTone represents a highly viable choice for daily office calls.',
    prompt: 'The word "viable" in the last sentence is closest in meaning to:',
    options: ['fragile', 'practical', 'outdated', 'temporary'],
    correctIndex: 1,
    explanationWhy:
      '"viable" trong ngữ cảnh đánh giá lựa chọn mua hàng có nghĩa là "khả thi, thiết thực, đáng chọn" = "practical".',
    trapAlert:
      'Dạng câu hỏi "word X is closest in meaning to" chiếm 3–4 câu trong Part 7. Thay thử từng đáp án vào câu gốc để kiểm tra nghĩa!',
    realLifeTip: '"a viable option / solution" = một lựa chọn khả thi, hợp lý trong công việc.',
    evidenceQuote: 'a highly viable choice for daily office calls',
    targetSeconds: 30,
  },
  // Double Passage Set 1 (Order + Email)
  {
    id: 'p7-9',
    part: 7,
    skillTag: 'Part 7 Đoạn kép — Đối chiếu Đơn hàng & Email',
    difficulty: '750+',
    passageTitle: 'Văn bản 1: Order Confirmation #AX-9042 (Apex Office)',
    passage:
      'Customer: Northstar Analytics (Attn: Grace Kim)\nOrder Date: March 4 | Estimated Delivery: March 11\nItems: 12x ErgoMesh Chairs ($280 each), 4x Standing Desk Converters ($195 each)\nExpress Freight Fee: $120 (guarantees delivery within 5 business days of confirmation).\nReturn/Missing Policy: Notify Customer Care within 48 hours of receipt for priority replacement.',
    secondPassageTitle: 'Văn bản 2: Email from Grace Kim (March 12)',
    secondPassage:
      'To: Customer Care <support@apexoffice.com>\nSubject: Missing items & delay — Order #AX-9042\n\nOur shipment finally arrived late this morning, March 12. All twelve chairs are intact, but only two of the four Standing Desk Converters were included on the pallet. Our driver confirmed on the slip that the remaining two converters were never loaded onto the truck. Because our new analysts start Monday, March 15, please ship the missing converters via overnight courier. Also, given the missed March 11 delivery window, we would appreciate a refund of the $120 Express Freight Fee.',
    prompt: 'Why does Grace Kim ask for a refund of $120?',
    options: [
      'Two of the twelve chairs arrived scratched.',
      'The shipment arrived later than guaranteed.',
      'She canceled two Standing Desk Converters.',
      'Express Freight was never selected at checkout.',
    ],
    correctIndex: 1,
    explanationWhy:
      'Văn bản 1 hẹn giao March 11 với phí Express $120; Văn bản 2 cho thấy hàng tới muộn vào March 12 ("missed March 11 delivery window").',
    trapAlert:
      'Phải ghép ngày cam kết ở Văn bản 1 với ngày nhận thực tế ở Văn bản 2!',
    realLifeTip: '"given the missed delivery window" = xét việc giao trễ khung giờ cam kết.',
    evidenceQuote: 'given the missed March 11 delivery window, we would appreciate a refund of the $120 Express Freight Fee',
    paraphrasePairs: [{ source: 'missed March 11 delivery window', answer: 'arrived later than guaranteed' }],
    targetSeconds: 45,
  },
  {
    id: 'p7-10',
    part: 7,
    skillTag: 'Part 7 Đoạn kép — Kiểm tra điều kiện chính sách',
    difficulty: '850+',
    passageTitle: 'Văn bản 1: Order Confirmation #AX-9042 (Apex Office)',
    passage:
      'Customer: Northstar Analytics (Attn: Grace Kim)\nOrder Date: March 4 | Estimated Delivery: March 11\nItems: 12x ErgoMesh Chairs ($280 each), 4x Standing Desk Converters ($195 each)\nExpress Freight Fee: $120 (guarantees delivery within 5 business days of confirmation).\nReturn/Missing Policy: Notify Customer Care within 48 hours of receipt for priority replacement.',
    secondPassageTitle: 'Văn bản 2: Email from Grace Kim (March 12)',
    secondPassage:
      'To: Customer Care <support@apexoffice.com>\nSubject: Missing items & delay — Order #AX-9042\n\nOur shipment finally arrived late this morning, March 12. All twelve chairs are intact, but only two of the four Standing Desk Converters were included on the pallet. Our driver confirmed on the slip that the remaining two converters were never loaded onto the truck. Because our new analysts start Monday, March 15, please ship the missing converters via overnight courier. Also, given the missed March 11 delivery window, we would appreciate a refund of the $120 Express Freight Fee.',
    prompt: 'Does Grace Kim qualify for priority replacement under Apex Office’s policy?',
    options: [
      'Yes, because she reported the missing items on the same day of delivery.',
      'No, because the 48-hour limit started on March 4.',
      'No, because converters are excluded from replacement.',
      'Yes, because she paid extra for chair assembly.',
    ],
    correctIndex: 0,
    explanationWhy:
      'Chính sách yêu cầu báo trong vòng 48 giờ kể từ khi NHẬN hàng ("within 48 hours of receipt"). Hàng tới ngày 12/3 và Grace gửi email ngay 12/3 -> hoàn toàn hợp lệ.',
    trapAlert:
      'Đừng tính 48 giờ từ Order Date (March 4) — từ khóa quyết định là "of receipt" (kể từ lúc nhận)!',
    realLifeTip: '"within 48 hours of receipt" = trong vòng 48 giờ kể từ khi nhận hàng.',
    evidenceQuote: 'Notify Customer Care within 48 hours of receipt for priority replacement',
    targetSeconds: 45,
  },
  // Double Passage Set 2 (Conference Schedule + Revised Memo)
  {
    id: 'p7-11',
    part: 7,
    skillTag: 'Part 7 Đoạn kép — Lịch trình & Thông báo thay đổi',
    difficulty: '750+',
    passageTitle: 'Văn bản 1: Annual Marketing Summit — Original Schedule',
    passage:
      '9:00 AM – 10:15 AM: Opening Keynote (Dr. Elena Vance) — Grand Ballroom\n10:30 AM – 11:45 AM: Social Media Analytics (Mark Cho) — Room 204\n1:00 PM – 2:30 PM: B2B Email Campaigns (Priya Nair) — Room 208\n2:45 PM – 4:00 PM: Customer Retention Panel — Grand Ballroom',
    secondPassageTitle: 'Văn bản 2: Update Memo from Event Coordinator',
    secondPassage:
      'To: Summit Attendees | Date: Morning of Summit\nPlease note two last-minute room and speaker updates. First, due to higher-than-expected registration, Mark Cho’s session on Social Media Analytics has been moved from Room 204 to the Grand Ballroom. Second, Priya Nair’s afternoon flight was delayed, so her B2B Email Campaigns workshop is postponed to 2:45 PM, swapping time slots with the Customer Retention Panel (now at 1:00 PM in Room 208).',
    prompt: 'Where should attendees go at 10:30 AM to hear Mark Cho speak?',
    options: [
      'Room 204',
      'Room 208',
      'The Grand Ballroom',
      'The lobby registration desk',
    ],
    correctIndex: 2,
    explanationWhy:
      'Lịch gốc ghi Room 204, nhưng thông báo cập nhật chuyển buổi của Mark Cho sang "the Grand Ballroom" vì lượng đăng ký vượt dự kiến.',
    trapAlert:
      'Bẫy nhìn Văn bản 1 thấy Room 204 mà quên kiểm tra bản cập nhật ở Văn bản 2!',
    realLifeTip: '"higher-than-expected registration" = lượng đăng ký cao hơn dự kiến.',
    evidenceQuote: 'Mark Cho’s session on Social Media Analytics has been moved from Room 204 to the Grand Ballroom',
    targetSeconds: 40,
  },
  {
    id: 'p7-12',
    part: 7,
    skillTag: 'Part 7 Đoạn kép — Suy luận đổi khung giờ',
    difficulty: '850+',
    passageTitle: 'Văn bản 1: Annual Marketing Summit — Original Schedule',
    passage:
      '9:00 AM – 10:15 AM: Opening Keynote (Dr. Elena Vance) — Grand Ballroom\n10:30 AM – 11:45 AM: Social Media Analytics (Mark Cho) — Room 204\n1:00 PM – 2:30 PM: B2B Email Campaigns (Priya Nair) — Room 208\n2:45 PM – 4:00 PM: Customer Retention Panel — Grand Ballroom',
    secondPassageTitle: 'Văn bản 2: Update Memo from Event Coordinator',
    secondPassage:
      'To: Summit Attendees | Date: Morning of Summit\nPlease note two last-minute room and speaker updates. First, due to higher-than-expected registration, Mark Cho’s session on Social Media Analytics has been moved from Room 204 to the Grand Ballroom. Second, Priya Nair’s afternoon flight was delayed, so her B2B Email Campaigns workshop is postponed to 2:45 PM, swapping time slots with the Customer Retention Panel (now at 1:00 PM in Room 208).',
    prompt: 'What session takes place at 1:00 PM after the schedule change?',
    options: [
      'Opening Keynote',
      'Social Media Analytics',
      'B2B Email Campaigns',
      'Customer Retention Panel',
    ],
    correctIndex: 3,
    explanationWhy:
      'Văn bản 2 nói rõ Priya Nair hoãn sang 2:45 PM, đổi chỗ với "Customer Retention Panel (now at 1:00 PM in Room 208)".',
    trapAlert:
      '"swapping time slots" = hoán đổi khung giờ (và phòng) giữa hai buổi chiều!',
    realLifeTip: '"swap time slots" = đổi ca / đổi khung giờ cho nhau.',
    evidenceQuote: 'swapping time slots with the Customer Retention Panel (now at 1:00 PM in Room 208)',
    targetSeconds: 42,
  },
];

// Deterministic selection for the 14-question Diagnostic (2 per Part 1–7)
export const DIAGNOSTIC_QUESTION_IDS: string[] = [
  'p1-1', 'p1-3',
  'p2-1', 'p2-3',
  'p3-1', 'p3-3',
  'p4-1', 'p4-2',
  'p5-1', 'p5-2',
  'p6-1', 'p6-2',
  'p7-1', 'p7-3',
];
