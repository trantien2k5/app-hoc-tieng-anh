import { CoreLesson } from '../types';

export const CORE_LESSONS: CoreLesson[] = [
  // === 1–8: NGỮ PHÁP 5 GIÂY ===
  {
    id: 'lesson-01',
    category: 'Ngữ pháp 5 giây',
    title: 'Đuôi từ loại (Word Form) — Ăn chắc 8–10 câu Part 5',
    durationMin: 2,
    relatedPart: 5,
    summary:
      'Thấy 4 đáp án cùng gốc từ (ví dụ: manage / management / manager / managerial) -> KHÔNG cần dịch hết câu! Chỉ cần nhìn ngay trước và sau chỗ trống.',
    formula: 'a / an / the / tính từ sở hữu (his, our) + [Trạng từ] + [Tính từ] + DANH TỪ | Động từ + [Trạng từ]',
    commonMistake:
      'Thấy chữ kết thúc bằng "-ing" như "handling / planning" liền tưởng là động từ rồi điền trạng từ phía trước.',
    correctWay:
      'Nếu phía trước có sở hữu (her/our/the), thì "-ing" đang đóng vai trò DANH TỪ (gerund) -> cần TÍNH TỪ bổ nghĩa: "her professional handling".',
    workplaceExample: 'Thank you for your prompt response and professional handling of the client issue.',
    workplaceExampleVi: 'Cảm ơn phản hồi kịp thời và cách xử lý chuyên nghiệp của bạn với sự cố khách hàng.',
    checks: [
      {
        prompt: 'The director praised the logistics team for their _______ coordination during the merger.',
        options: ['efficiency', 'efficient', 'efficiently', 'efficiencies'],
        correctIndex: 1,
        explainVi: 'Sau "their" và trước danh từ "coordination" bắt buộc dùng TÍNH TỪ "efficient".',
      },
      {
        prompt: 'All regional supervisors must submit monthly expense reports _______ to Accounting.',
        options: ['direct', 'direction', 'directly', 'directness'],
        correctIndex: 2,
        explainVi: 'Cụm "submit + reports" đã đủ nghĩa, cần TRẠNG TỪ "directly" bổ nghĩa cho động từ "submit".',
      },
    ],
  },
  {
    id: 'lesson-02',
    category: 'Ngữ pháp 5 giây',
    title: 'Liên từ (Although/Because) vs Giới từ (Despite/Due to)',
    durationMin: 2,
    relatedPart: 5,
    summary:
      'Đây là bẫy xuất hiện gần như 100% trong mọi đề TOEIC. Chỉ mất 3 giây phân biệt bằng cách tìm ĐỘNG TỪ CHIA THÌ phía sau chỗ trống.',
    formula: 'Although / Even though / Because / While + [S + V]  |  Despite / In spite of / Due to / During + [Cụm Danh từ / V-ing]',
    commonMistake: 'Dịch nghĩa "mặc dù" rồi chọn bừa "Although" cho cụm "Although the heavy rain".',
    correctWay: '"the heavy rain" không có động từ chia thì -> bắt buộc dùng giới từ "Despite the heavy rain".',
    workplaceExample: 'Despite the tight deadline, our engineering team shipped the patch on schedule.',
    workplaceExampleVi: 'Mặc dù hạn chót gấp, đội kỹ thuật vẫn phát hành bản vá đúng tiến độ.',
    checks: [
      {
        prompt: '_______ several unexpected flight delays, all keynote speakers arrived on time.',
        options: ['Although', 'Despite', 'Even though', 'Because'],
        correctIndex: 1,
        explainVi: 'Sau chỗ trống chỉ là cụm danh từ "several unexpected flight delays" (không có V) -> chọn "Despite".',
      },
      {
        prompt: 'The outdoor reception was moved indoors _______ a severe storm was approaching.',
        options: ['because of', 'due to', 'because', 'despite'],
        correctIndex: 2,
        explainVi: 'Phía sau có mệnh đề đầy đủ "a severe storm was approaching" (S + V) -> chọn liên từ "because".',
      },
    ],
  },
  {
    id: 'lesson-03',
    category: 'Ngữ pháp 5 giây',
    title: 'Rút gọn phân từ V-ing (Chủ động) vs V-ed (Bị động)',
    durationMin: 3,
    relatedPart: 5,
    summary:
      'Khi thấy động từ dạng V-ing và V-ed đứng ngay đầu câu trước dấu phẩy, hoặc đứng ngay sau một danh từ để bổ nghĩa, hãy xét chủ thể tự làm hay bị tác động.',
    formula: 'V-ing (Chủ động — hay có Tân ngữ theo sau)  |  V-ed/P2 (Bị động — hay có "by / in / to / dấu phẩy" theo sau)',
    commonMistake: 'Thấy đứng sau danh từ không có "is/are" liền loại mất đáp án V-ed.',
    correctWay: '"Any claims (which are) submitted after Friday" được rút gọn gọn thành "Any claims submitted after Friday".',
    workplaceExample: 'Attached to this email is the revised contract for your review.',
    workplaceExampleVi: 'Đính kèm theo email này là hợp đồng đã chỉnh sửa để bạn xem qua.',
    checks: [
      {
        prompt: '_______ by rising shipping fees, the supplier updated its wholesale pricing.',
        options: ['Affect', 'Affecting', 'Affected', 'Affection'],
        correctIndex: 2,
        explainVi: 'Có "by..." ngay sau chỗ trống và "the supplier" chịu tác động -> chọn V-ed "Affected".',
      },
      {
        prompt: 'Customers _______ to exchange defective items must bring their original receipt.',
        options: ['wish', 'wishing', 'wished', 'wishes'],
        correctIndex: 1,
        explainVi: '"Customers" chủ động có mong muốn ("who wish to exchange...") -> rút gọn chủ động dùng V-ing "wishing".',
      },
    ],
  },
  {
    id: 'lesson-04',
    category: 'Ngữ pháp 5 giây',
    title: 'Bẫy khoảng cách Chủ ngữ – Động từ (S + [of...] + V)',
    durationMin: 2,
    relatedPart: 5,
    summary:
      'Đề TOEIC rất thích chèn một cụm danh từ số nhiều vào giữa chủ ngữ số ít và động từ để đánh lạc hướng mắt bạn.',
    formula: 'The [Danh từ chính] + (of / in / for / with + danh từ số nhiều) + [Động từ chia theo Danh từ chính]',
    commonMistake: 'Nhìn thấy chữ "workshops" số nhiều ngay sát chỗ trống rồi chia động từ "are / were".',
    correctWay: 'Gạch bỏ cả cụm "of mandatory safety workshops" -> chủ ngữ gốc là "The schedule" (số ít) -> dùng "is / was".',
    workplaceExample: 'The quality of our client responses matters more than raw speed.',
    workplaceExampleVi: 'Chất lượng phản hồi khách hàng quan trọng hơn là chỉ nhanh.',
    checks: [
      {
        prompt: 'The revised list of approved travel vendors _______ updated every quarter.',
        options: ['are', 'is', 'were', 'have been'],
        correctIndex: 1,
        explainVi: 'Chủ ngữ chính là "The revised list" (số ít), "every quarter" chỉ thói quen hiện tại -> chọn "is".',
      },
      {
        prompt: 'Several proposals from the regional branches _______ currently under review.',
        options: ['is', 'was', 'are', 'has been'],
        correctIndex: 2,
        explainVi: 'Chủ ngữ chính là "Several proposals" (số nhiều) -> chọn "are".',
      },
    ],
  },
  {
    id: 'lesson-05',
    category: 'Ngữ pháp 5 giây',
    title: 'Chủ động vs Bị động — Kiểm tra Tân ngữ trong 4 giây',
    durationMin: 2,
    relatedPart: 5,
    summary:
      'Đừng mất thời gian dịch hết câu để đoán bị động: với ngoại động từ, hãy nhìn NGAY PHÍA SAU chỗ trống xem có danh từ làm tân ngữ hay không.',
    formula: 'S + [Chủ động] + Danh từ tân ngữ  |  S + [be + V-ed] + (Giới từ / Trạng từ / Dấu chấm)',
    commonMistake: 'Thấy chủ ngữ chỉ vật nhưng vẫn chia động từ chủ động vì quên đọc sau chỗ trống.',
    correctWay: 'Chủ ngữ là vật ("requests") + phía sau là giới từ "within" (không có tân ngữ) -> 95% là BỊ ĐỘNG ("be processed").',
    workplaceExample: 'Your travel reimbursement will be processed in next Friday’s payroll.',
    workplaceExampleVi: 'Khoản hoàn tiền công tác của bạn sẽ được xử lý trong kỳ lương thứ Sáu tới.',
    checks: [
      {
        prompt: 'All refund requests must _______ within ten business days of receipt.',
        options: ['process', 'be processed', 'processing', 'have processed'],
        correctIndex: 1,
        explainVi: 'Chủ ngữ "requests" là vật và sau chỗ trống là giới từ "within" (thiếu tân ngữ) -> chọn bị động "be processed".',
      },
      {
        prompt: 'Our accounting software automatically _______ monthly tax summaries for each client.',
        options: ['is generated', 'generates', 'be generated', 'generating'],
        correctIndex: 1,
        explainVi: 'Phía sau có tân ngữ trực tiếp "monthly tax summaries" -> chọn chủ động "generates".',
      },
    ],
  },
  {
    id: 'lesson-06',
    category: 'Ngữ pháp 5 giây',
    title: 'Dấu hiệu nhận biết Thì nhanh nhất (Since vs By)',
    durationMin: 2,
    relatedPart: 5,
    summary:
      'Chỉ cần nhớ đúng 2 cặp dấu hiệu thời gian xuất hiện nhiều nhất trong Part 5 & Part 6 để chọn thì chuẩn trong 5 giây.',
    formula: 'Since + quá khứ / Over the past X years -> has/have V3  |  By + mốc tương lai -> will have V3',
    commonMistake: 'Thấy "next month" ở cuối câu liền chọn "will complete", bỏ qua chữ "By" ở đầu câu.',
    correctWay: '"By the end of next month" mang nghĩa "tính đến/xong trước lúc đó" -> dùng Tương lai hoàn thành "will have completed".',
    workplaceExample: 'Since launching the portal last fall, support tickets have dropped by 30%.',
    workplaceExampleVi: 'Kể từ khi ra mắt cổng thông tin mùa thu năm ngoái, số yêu cầu hỗ trợ đã giảm 30%.',
    checks: [
      {
        prompt: 'By the end of Q4, our engineering team _______ the database migration.',
        options: ['completes', 'completed', 'will have completed', 'was completing'],
        correctIndex: 2,
        explainVi: '"By + mốc tương lai" là dấu hiệu kinh điển của Tương lai hoàn thành ("will have completed").',
      },
      {
        prompt: 'Over the past five years, GreenTech _______ three new distribution centers in Asia.',
        options: ['opens', 'has opened', 'will open', 'opening'],
        correctIndex: 1,
        explainVi: '"Over the past five years" nối từ quá khứ tới hiện tại -> Hiện tại hoàn thành ("has opened").',
      },
    ],
  },
  {
    id: 'lesson-07',
    category: 'Ngữ pháp 5 giây',
    title: 'Giả định (Require that) & Đảo ngữ điều kiện (Should you...)',
    durationMin: 3,
    relatedPart: 5,
    summary:
      'Đây là 2 cấu trúc "ăn điểm 800+" rất hay làm thí sinh band 600 mất điểm oan vì nhìn theo thói quen chia -s thông thường.',
    formula: 'require / recommend / essential + that + S + V-nguyên mẫu  |  Should + S + V-nguyên mẫu = If + S + V',
    commonMistake: 'Thấy "every visitor" số ít sau "requires that" liền chia "wears".',
    correctWay: 'Trong câu giả định sau "requires that", động từ luôn giữ nguyên mẫu không chia ("wear" / "be worn").',
    workplaceExample: 'Should you have any questions about the invoice, please reach out anytime.',
    workplaceExampleVi: 'Nếu bạn có bất kỳ thắc mắc nào về hóa đơn, đừng ngần ngại liên hệ bất cứ lúc nào.',
    checks: [
      {
        prompt: 'Building policy requires that every visiting contractor _______ an ID badge at reception.',
        options: ['wears', 'wear', 'wearing', 'to wear'],
        correctIndex: 1,
        explainVi: 'Sau "requires that + every visiting contractor" dùng động từ nguyên mẫu không "s" -> "wear".',
      },
      {
        prompt: '_______ you need technical assistance during setup, call our 24-hour help desk.',
        options: ['Should', 'Were', 'Unless', 'Although'],
        correctIndex: 0,
        explainVi: 'Đầu câu + "you" + V-nguyên mẫu "need" -> đảo ngữ câu điều kiện loại 1 "Should you need...".',
      },
    ],
  },
  {
    id: 'lesson-08',
    category: 'Ngữ pháp 5 giây',
    title: 'Cặp từ 800+ hay bẫy & Giới từ đi kèm cố định',
    durationMin: 3,
    relatedPart: 5,
    summary:
      'Ở mốc 750–850+, đề thi không chỉ hỏi từ loại mà kiểm tra sự khác biệt tinh tế giữa các từ gần giống nhau và giới từ bắt buộc.',
    formula: 'complimentary (miễn phí) ≠ complementary (bổ sung) | economical (tiết kiệm) ≠ economic (kinh tế) | comply WITH | notify sb OF',
    commonMistake: 'Dịch tiếng Việt "tuân theo" -> chọn "comply to" hoặc "notify someone about".',
    correctWay: 'Học nguyên cụm cố định: "comply WITH regulations", "eligible FOR benefits", "prior TO the meeting".',
    workplaceExample: 'All third-party vendors must comply with our data privacy policy.',
    workplaceExampleVi: 'Tất cả nhà cung cấp bên thứ ba phải tuân thủ chính sách bảo mật dữ liệu của chúng tôi.',
    checks: [
      {
        prompt: 'All imported machinery must comply _______ national workplace safety regulations.',
        options: ['to', 'for', 'with', 'about'],
        correctIndex: 2,
        explainVi: 'Cụm cố định bắt buộc: "comply WITH" (còn "adhere" mới đi với "TO").',
      },
      {
        prompt: 'To apologize for the two-hour delay, the hotel offered guests a _______ breakfast pass.',
        options: ['complementary', 'complimentary', 'compliance', 'complement'],
        correctIndex: 1,
        explainVi: 'Chữ "i" = miễn phí tặng kèm ("complimentary breakfast pass").',
      },
    ],
  },

  // === 9–12: KỸ THUẬT NGHE PART 1–4 ===
  {
    id: 'lesson-09',
    category: 'Kỹ thuật Nghe',
    title: 'Part 1: Phân biệt "is being + V3" vs "is + V3" trong 5 giây',
    durationMin: 2,
    relatedPart: 1,
    summary:
      '80% câu bẫy Part 1 nằm ở việc dùng thì tiếp diễn ("is being...") cho bức tranh hoàn toàn không có người tác động.',
    formula: 'Có người đang chạm/làm -> "is being V3 / is V-ing"  |  Chỉ có đồ vật tĩnh -> "has been V3 / is V3 / is + giới từ"',
    commonMistake: 'Nghe thấy đúng tên đồ vật ("boxes / chairs / coffee") liền chọn ngay mà không nghe chữ "being" ở giữa.',
    correctWay: 'Trước khi băng đọc, nhìn nhanh xem tranh CÓ NGƯỜI đang thao tác không. Không có người -> gạch ngay câu có "being".',
    workplaceExample: 'Several spare monitors have been stacked in the storage closet.',
    workplaceExampleVi: 'Vài màn hình dự phòng đã được xếp gọn trong tủ kho.',
    checks: [
      {
        prompt: 'Bức tranh chỉ có một chiếc laptop mở sẵn bên cạnh ly cà phê (không có người). Câu nào hợp lý?',
        options: [
          'Coffee is being poured into a mug.',
          'A customer is typing on a laptop.',
          'A laptop has been left open beside a mug.',
          'Chairs are being stacked by staff.',
        ],
        correctIndex: 2,
        explainVi: 'Không có người trong tranh -> loại toàn bộ câu tiếp diễn ("is being poured / is typing / are being stacked").',
      },
      {
        prompt: 'Bức tranh có một nhân viên đang cúi xuống sửa máy in. Từ nào đúng nghĩa "đang thao tác/xử lý máy"?',
        options: ['dismantling', 'tending to', 'scattering', 'boarding'],
        correctIndex: 1,
        explainVi: '"tend to [a machine]" = thao tác, xử lý, chăm chút thiết bị — cụm rất hay ra ở Part 1.',
      },
    ],
  },
  {
    id: 'lesson-10',
    category: 'Kỹ thuật Nghe',
    title: 'Part 2: Bắt 3 từ đầu & Né bẫy lặp từ / đồng âm',
    durationMin: 3,
    relatedPart: 2,
    summary:
      'Ở band 750+, gần một nửa số câu Part 2 dùng câu trả lời gián tiếp ("Ask Linh", "I haven’t checked yet") và gài bẫy lặp từ.',
    formula: 'Nghe kỹ Wh-word (Who/Where/When/Why/How) -> Loại câu lặp từ y hệt hoặc đồng âm -> Chọn đáp án giải quyết đúng ý hỏi',
    commonMistake: 'Câu hỏi "Should we meet in Room A or Room B?" nhưng lại chọn đáp án bắt đầu bằng "Yes, that sounds good."',
    correctWay: 'Câu hỏi lựa chọn (A or B) KHÔNG BAO GIỜ trả lời Yes/No. Đáp án đúng hay là "Either works for me" hoặc chọn 1 phương án.',
    workplaceExample: 'A: Should we meet at 2 or 4 PM? — B: Either time works for me.',
    workplaceExampleVi: 'A: Mình họp lúc 2h hay 4h chiều? — B: Giờ nào với mình cũng tiện.',
    checks: [
      {
        prompt: 'Nghe câu hỏi: "Have you backed up the client database yet?" Đâu là đáp án tránh bẫy tốt nhất?',
        options: [
          'Yes, right at the back door.',
          'The data plan is very affordable.',
          'I’m running the backup right now.',
          'Yes, in the main conference room.',
        ],
        correctIndex: 2,
        explainVi: 'A dính bẫy đồng âm "back up -> back door"; B dính bẫy "database -> data plan"; C trả lời đúng hành động.',
      },
      {
        prompt: 'Nghe câu trần thuật: "The projector in Room B keeps flickering." Phản hồi tự nhiên nhất là gì?',
        options: [
          'Yes, the room is on floor two.',
          'Let’s move our slides to Room A instead.',
          'I didn’t project the budget yet.',
          'Every Tuesday morning.',
        ],
        correctIndex: 1,
        explainVi: 'Với câu nhận xét nêu sự cố, đáp án tự nhiên là đề xuất cách giải quyết ("Chuyển sang phòng A đi").',
      },
    ],
  },
  {
    id: 'lesson-11',
    category: 'Kỹ thuật Nghe',
    title: 'Part 3: Đọc trước câu hỏi & Săn cặp Paraphrase',
    durationMin: 3,
    relatedPart: 3,
    summary:
      'Trong Part 3, nếu cố nghe thuộc lòng cả đoạn hội thoại bạn sẽ bị rối. Bí quyết là đọc lướt 3 câu hỏi trước và nghe bắt từ đồng nghĩa.',
    formula: 'Audio nói ý cụ thể ("90 người đăng ký, phòng quá nhỏ") -> Đáp án đổi sang ngôn ngữ trang trọng ("Attendance exceeded venue capacity")',
    commonMistake: 'Nghe thấy mốc giờ đầu tiên ("Tuesday at 10 AM") liền khoanh vội, bỏ qua câu ngay sau đó ("Actually, I have a conflict—how about Thursday?").',
    correctWay: 'Luôn cảnh giác với các từ báo hiệu đổi ý: "Actually / However / Unfortunately / Instead".',
    workplaceExample: 'Actually, Tuesday conflicts with my budget review. Could we move it to Thursday?',
    workplaceExampleVi: 'Thật ra thứ Ba mình bị trùng lịch họp ngân sách rồi. Mình dời sang thứ Năm được không?',
    checks: [
      {
        prompt: 'Trong audio, người nói bảo: "The vendor’s press broke down, so they can’t print before Thursday." Đáp án nào paraphrase chuẩn?',
        options: [
          'The printing equipment malfunctioned.',
          'They ran out of glossy paper.',
          'The order was canceled by the client.',
          'Thursday is a national holiday.',
        ],
        correctIndex: 0,
        explainVi: '"press broke down" (máy in bị hỏng) được paraphrase chuẩn xác thành "equipment malfunctioned".',
      },
      {
        prompt: 'Câu hỏi "What will the woman do next?" thường nằm ở đâu trong đoạn hội thoại Part 3?',
        options: [
          'Ngay câu chào đầu tiên',
          'Ở giữa đoạn khi nhắc tới giá tiền',
          'Ở 1–2 lượt thoại cuối cùng',
          'Không có trong audio, phải đoán tự do',
        ],
        correctIndex: 2,
        explainVi: 'Hành động tiếp theo ("I’ll call them right away / Let me email you...") luôn xuất hiện ở cuối hội thoại.',
      },
    ],
  },
  {
    id: 'lesson-12',
    category: 'Kỹ thuật Nghe',
    title: 'Part 4: Bắt khung "Đầu – Giữa – Cuối" bài độc thoại',
    durationMin: 2,
    relatedPart: 4,
    summary:
      'Bài độc thoại Part 4 (thông báo, voicemail, tin tức) luôn đi theo cấu trúc cố định 3 phần khớp đúng thứ tự 3 câu hỏi.',
    formula: 'Câu 1 (Ai/Ở đâu/Mục đích) = 2 câu mở đầu  |  Câu 2 (Sự cố/Chi tiết) = Giữa đoạn  |  Câu 3 (Yêu cầu làm gì) = Câu chốt cuối',
    commonMistake: 'Bị bỏ lỡ 2 câu đầu tiên khi băng vừa chạy -> mất luôn câu hỏi số 1 về bối cảnh hoặc mục đích.',
    correctWay: 'Tập trung 100% vào 2 câu mở đầu ("Hi Ms. X, this is Y calling about..." / "Welcome to...") và câu mệnh lệnh cuối ("Please...").',
    workplaceExample: 'Hi Ms. Lin, this is Kevin from Apex Support calling to let you know your device is ready.',
    workplaceExampleVi: 'Chào chị Lin, tôi là Kevin từ bộ phận Hỗ trợ Apex gọi để báo thiết bị của chị đã xong.',
    checks: [
      {
        prompt: 'Nghe voicemail: "Your inspection is complete... You can pick up your car anytime before 6 PM." Mục đích cuộc gọi là gì?',
        options: [
          'Xin phép khách hàng thay linh kiện',
          'Thông báo khách xe đã sẵn sàng để đến lấy',
          'Dời lịch kiểm tra sang tuần sau',
          'Nhắc nhân viên đóng cửa trước 6 giờ',
        ],
        correctIndex: 1,
        explainVi: '"inspection is complete" + "pick up your car" -> báo xe đã xong để đến nhận.',
      },
      {
        prompt: 'Trong thông báo sân bay: "Express Train 408 bound for Manchester is delayed." Cụm "bound for" nghĩa là gì?',
        options: [
          'Đã hủy chuyến tới Manchester',
          'Đang hướng tới / đi về phía Manchester',
          'Xuất phát từ Manchester',
          'Bị kẹt ở cổng Manchester',
        ],
        correctIndex: 1,
        explainVi: '"bound for [địa điểm]" = (tàu/xe/máy bay) đang đi tới địa điểm đó.',
      },
    ],
  },

  // === 13–15: ĐỌC HIỂU & CÔNG SỞ ===
  {
    id: 'lesson-13',
    category: 'Đọc & Công sở',
    title: 'Part 7: Scan ngược từ câu hỏi & Bắt từ khóa Paraphrase',
    durationMin: 3,
    relatedPart: 7,
    summary:
      'Đừng đọc dịch từ chữ đầu đến chữ cuối bài Part 7! Hãy đọc câu hỏi trước để khoanh từ khóa, nhảy thẳng tới đoạn chứa từ khóa và soi Paraphrase.',
    formula: 'exempt from = does NOT have to pay  |  mandatory = required  |  adjacent to = next to  |  60 days = two months',
    commonMistake: 'Thấy một từ xuất hiện trong bài (như "Spanish is preferred") liền chọn vào câu hỏi "What is REQUIRED?".',
    correctWay: 'Luôn kiểm tra mức độ khẳng định: "preferred / a plus" (ưu tiên) KHÁC hoàn toàn với "mandatory / required" (bắt buộc).',
    workplaceExample: 'Patrons with an active pass are exempt from the $5 visitor fee.',
    workplaceExampleVi: 'Khách có thẻ đang hoạt động sẽ được miễn phí tham quan $5.',
    checks: [
      {
        prompt: 'Bài đọc ghi: "Familiarity with Excel is mandatory; French is preferred but not required." Điều gì BẮT BUỘC?',
        options: [
          'Thông thạo tiếng Pháp',
          'Biết sử dụng Excel',
          'Có bằng thạc sĩ',
          'Làm việc trên 10 năm',
        ],
        correctIndex: 1,
        explainVi: '"mandatory" = bắt buộc; còn tiếng Pháp chỉ là "preferred" (ưu tiên).',
      },
      {
        prompt: 'Bài đọc ghi: "Benefits begin following a 60-day probationary period." Đáp án nào viết lại đúng ý này?',
        options: [
          'On the first day of work',
          'After completing two months of trial employment',
          'After two years with the company',
          'Only for part-time contractors',
        ],
        correctIndex: 1,
        explainVi: 'TOEIC cực hay đổi đơn vị: 60 days = two months; probationary period = trial employment.',
      },
    ],
  },
  {
    id: 'lesson-14',
    category: 'Đọc & Công sở',
    title: 'Part 7 Đoạn kép (Double Passage): Quy tắc đối chiếu chéo',
    durationMin: 3,
    relatedPart: 7,
    summary:
      'Trong bài đọc 2–3 đoạn (VD: Đơn hàng + Email khiếu nại), luôn có ít nhất 1–2 câu bắt buộc phải ghép dữ kiện từ ĐOẠN 1 và ĐOẠN 2 mới giải được.',
    formula: 'Đoạn 1 (Chính sách / Lịch gốc / Hóa đơn)  +  Đoạn 2 (Thực tế xảy ra / Thay đổi)  =  Đáp án suy luận',
    commonMistake: 'Chỉ đọc mỗi đoạn 1 (hoặc đoạn 2) rồi trả lời, dẫn tới bỏ sót điều kiện miễn phí/bảo hành ở đoạn còn lại.',
    correctWay: 'Khi gặp câu hỏi có chữ "According to the policy / order..." nhưng hỏi về nhân vật ở email 2, hãy ghép ngày tháng/số tiền giữa 2 văn bản.',
    workplaceExample: 'Given the missed March 11 delivery window, we would appreciate a refund of the Express Fee.',
    workplaceExampleVi: 'Do đơn hàng trễ mốc giao 11/3 như cam kết, chúng tôi mong được hoàn lại phí giao hỏa tốc.',
    checks: [
      {
        prompt: 'Đơn hàng hẹn giao 11/3 (bảo hành báo thiếu trong 48h). Email khách gửi ngày 12/3 báo hàng mới tới sáng 12/3 và thiếu 2 món. Khách có đủ điều kiện đổi gấp không?',
        options: [
          'Không, vì quá 48h từ ngày đặt hàng 4/3',
          'Có, vì khách báo ngay trong ngày nhận hàng 12/3 (trong vòng 48h kể từ khi nhận)',
          'Không, vì hàng giao trễ 1 ngày nên mất bảo hành',
          'Không đủ thông tin kết luận',
        ],
        correctIndex: 1,
        explainVi: 'Mốc 48h tính từ khi NHẬN hàng ("within 48 hours of receipt"). Hàng tới 12/3 và báo ngay 12/3 -> đủ điều kiện.',
      },
      {
        prompt: 'Khi email #2 đính chính lịch họp của email #1, ta phải tin thông tin ở đâu?',
        options: [
          'Email #1 vì gửi trước',
          'Email #2 (tin nhắn cập nhật sau cùng)',
          'Cả hai đều sai',
          'Chọn ngẫu nhiên',
        ],
        correctIndex: 1,
        explainVi: 'Thông tin cập nhật ở văn bản có thời gian sau cùng luôn là thông tin hiệu lực.',
      },
    ],
  },
  {
    id: 'lesson-15',
    category: 'Đọc & Công sở',
    title: 'Công thức 4 bước viết Email công sở chuẩn bản xứ',
    durationMin: 2,
    relatedPart: 6,
    summary:
      'Viết email đi làm không cần văn hoa dài dòng. Chỉ cần đúng 4 mảnh ghép ngắn gọn, lịch sự và dùng đúng cụm từ công việc là người bản xứ đọc thấy rất chuyên nghiệp.',
    formula: '1. Chào (Hi [Tên],)  ->  2. Lý do ngắn (I am writing to...)  ->  3. Đề xuất mềm (Could you please... / Would it work if...)  ->  4. Chốt & Cảm ơn (Thank you for your prompt response / Best regards,)',
    commonMistake: 'Viết quá thẳng hoặc dịch từng chữ tiếng Việt như "I want you to send me the file fast."',
    correctWay: 'Đổi sang cách nói mềm mại: "Could you please share the updated file by 3 PM so we can stay on schedule?"',
    workplaceExample: 'Thank you for your prompt response. Let me know if Thursday afternoon works for you.',
    workplaceExampleVi: 'Cảm ơn phản hồi nhanh chóng của bạn. Hãy báo tôi biết nếu chiều thứ Năm tiện cho bạn nhé.',
    checks: [
      {
        prompt: 'Câu nào lịch sự và tự nhiên nhất khi muốn đồng nghiệp gửi file gấp trong ngày?',
        options: [
          'Send me the file ASAP, please.',
          'I want you give me the file fast.',
          'Could you please share the updated file by 4 PM today?',
          'Why did you not send the file yet?',
        ],
        correctIndex: 2,
        explainVi: 'Dùng "Could you please share..." kèm mốc giờ rõ ràng ("by 4 PM today") vừa lịch sự vừa hiệu quả.',
      },
      {
        prompt: 'Cụm nào dùng để mở đầu email hỏi lịch trống hoặc tình trạng còn hàng?',
        options: [
          'I am writing to inquire about availability...',
          'Tell me if you have it...',
          'I demand to know...',
          'Give me information...',
        ],
        correctIndex: 0,
        explainVi: '"I am writing to inquire about..." là mẫu câu chuẩn mực trong cả email thực tế lẫn TOEIC Part 6–7.',
      },
    ],
  },
];
