import { ShadowingDrill, WorkplaceScenario } from '../types';

export const SHADOWING_DRILLS: ShadowingDrill[] = [
  {
    id: 'sh-1',
    category: 'Họp hành',
    sentence: 'Could we push back our afternoon sync to three thirty?',
    ipaTips: 'Nối âm "push_back", nhấn mạnh "PUSH BACK", "AFTERNOON", "THREE THIRTY".',
    stressWords: ['push', 'back', 'afternoon', 'three', 'thirty'],
    meaningVi: 'Mình có thể dời buổi họp chiều sang 3 rưỡi được không?',
    toeicLink: 'Part 2 & 3: push back = reschedule / postpone.',
    speedDefault: 1.0,
  },
  {
    id: 'sh-2',
    category: 'Họp hành',
    sentence: 'Let’s wrap up here and follow up on the action items via email.',
    ipaTips: 'Nối "wrap_up", "follow_up_on", xuống giọng nhẹ ở cuối câu.',
    stressWords: ['wrap', 'follow', 'action', 'items', 'email'],
    meaningVi: 'Hãy chốt lại buổi họp ở đây và theo sát các đầu việc qua email nhé.',
    toeicLink: 'Part 3: wrap up = adjourn / conclude the meeting.',
    speedDefault: 1.0,
  },
  {
    id: 'sh-3',
    category: 'Họp hành',
    sentence: 'Just a quick heads-up that the client briefing has been moved to Room 4B.',
    ipaTips: 'Nhấn "HEADS-UP", "CLIENT BRIEFING", "ROOM 4B".',
    stressWords: ['heads-up', 'client', 'briefing', 'moved', 'Room'],
    meaningVi: 'Nhắn nhanh để bạn biết là buổi họp khách hàng đã chuyển sang phòng 4B.',
    toeicLink: 'Part 3 & 4: relocated / moved to another room.',
    speedDefault: 1.0,
  },
  {
    id: 'sh-4',
    category: 'Báo cáo & Deadline',
    sentence: 'Despite the tight deadline, our team delivered the update ahead of schedule.',
    ipaTips: 'Ngắt nhẹ sau "deadline", nhấn "TIGHT", "DELIVERED", "AHEAD".',
    stressWords: ['Despite', 'tight', 'deadline', 'delivered', 'ahead'],
    meaningVi: 'Mặc dù hạn chót gấp, nhóm tụi mình vẫn bàn giao bản cập nhật sớm hơn tiến độ.',
    toeicLink: 'Part 5: Despite + Noun Phrase; ahead of schedule.',
    speedDefault: 1.0,
  },
  {
    id: 'sh-5',
    category: 'Báo cáo & Deadline',
    sentence: 'I am waiting on final figures from Finance before submitting the forecast.',
    ipaTips: 'Nối "waiting_on", nhấn "FINAL FIGURES", "FINANCE", "FORECAST".',
    stressWords: ['waiting', 'final', 'figures', 'Finance', 'forecast'],
    meaningVi: 'Mình đang đợi số liệu chốt từ phòng Tài chính trước khi nộp dự báo.',
    toeicLink: 'Part 2: câu trả lời gián tiếp kinh điển cho "When/Could you send...?".',
    speedDefault: 1.0,
  },
  {
    id: 'sh-6',
    category: 'Báo cáo & Deadline',
    sentence: 'Attached to this email is the revised proposal you requested this morning.',
    ipaTips: 'Đọc rõ đuôi "-ed" nhẹ ở "Attached" và "revised".',
    stressWords: ['Attached', 'email', 'revised', 'proposal', 'requested'],
    meaningVi: 'Đính kèm theo email này là bản đề xuất đã sửa mà bạn yêu cầu sáng nay.',
    toeicLink: 'Part 5 & 7: Cấu trúc đảo ngữ "Attached to this email is...".',
    speedDefault: 1.0,
  },
  {
    id: 'sh-7',
    category: 'Báo cáo & Deadline',
    sentence: 'We identified a bottleneck in testing and are rolling out a fix tonight.',
    ipaTips: 'Nhấn "BOTTLENECK", "TESTING", "ROLLING OUT", "TONIGHT".',
    stressWords: ['identified', 'bottleneck', 'testing', 'rolling', 'tonight'],
    meaningVi: 'Chúng tôi đã tìm ra điểm nghẽn ở khâu kiểm thử và sẽ tung bản vá tối nay.',
    toeicLink: 'Từ vựng dự án thực chiến: bottleneck + roll out.',
    speedDefault: 1.0,
  },
  {
    id: 'sh-8',
    category: 'Khách hàng',
    sentence: 'We sincerely apologize for the delay and will expedite your shipment today.',
    ipaTips: 'Nhấn "SINCERELY", "APOLOGIZE", "EXPEDITE", đọc rõ âm /d/ ở "expedite".',
    stressWords: ['sincerely', 'apologize', 'delay', 'expedite', 'shipment'],
    meaningVi: 'Chúng tôi thành thật xin lỗi vì sự chậm trễ và sẽ đẩy nhanh giao hàng ngay hôm nay.',
    toeicLink: 'Part 3 & 7: expedite = speed up / rush delivery.',
    speedDefault: 1.0,
  },
  {
    id: 'sh-9',
    category: 'Khách hàng',
    sentence: 'To make up for the inconvenience, we would like to offer a complimentary upgrade.',
    ipaTips: 'Nối "make_up_for", đọc rõ "complimentary" (có âm /i/).',
    stressWords: ['make', 'inconvenience', 'offer', 'complimentary', 'upgrade'],
    meaningVi: 'Để bù đắp cho sự bất tiện này, chúng tôi xin tặng gói nâng cấp miễn phí.',
    toeicLink: 'Part 5: bẫy từ "complimentary" (miễn phí) vs "complementary" (bổ sung).',
    speedDefault: 1.0,
  },
  {
    id: 'sh-10',
    category: 'Khách hàng',
    sentence: 'Please let me know at your earliest convenience so we can confirm the booking.',
    ipaTips: 'Cụm "at your earliest convenience" đọc liền mạch, nhấn "EARLIEST".',
    stressWords: ['know', 'earliest', 'convenience', 'confirm', 'booking'],
    meaningVi: 'Vui lòng phản hồi giúp tôi sớm nhất khi tiện để chúng tôi xác nhận đặt chỗ nhé.',
    toeicLink: 'Part 6 & 7: mẫu câu chốt email lịch sự chuẩn công sở.',
    speedDefault: 1.0,
  },
  {
    id: 'sh-11',
    category: 'Khách hàng',
    sentence: 'All refund requests submitted within thirty days qualify for full reimbursement.',
    ipaTips: 'Nhấn "REFUND", "SUBMITTED", "THIRTY", "REIMBURSEMENT".',
    stressWords: ['refund', 'submitted', 'thirty', 'qualify', 'reimbursement'],
    meaningVi: 'Mọi yêu cầu hoàn tiền gửi trong vòng 30 ngày đều đủ điều kiện hoàn trả 100%.',
    toeicLink: 'Part 5: rút gọn bị động "requests submitted within...".',
    speedDefault: 1.0,
  },
  {
    id: 'sh-12',
    category: 'Đàm phán',
    sentence: 'If you commit to an annual contract, we can match your current vendor’s rate.',
    ipaTips: 'Ngắt nhẹ sau "contract", nhấn "ANNUAL", "MATCH", "RATE".',
    stressWords: ['commit', 'annual', 'contract', 'match', 'rate'],
    meaningVi: 'Nếu bên bạn cam kết hợp đồng năm, chúng tôi có thể áp mức giá bằng nhà cung cấp hiện tại.',
    toeicLink: 'Part 3: đàm phán điều kiện giá (Under what condition...?).',
    speedDefault: 1.0,
  },
  {
    id: 'sh-13',
    category: 'Đàm phán',
    sentence: 'Switching to this plan is a much more cost-effective solution for your team.',
    ipaTips: 'Nhấn "COST-EFFECTIVE", "SOLUTION" — nối "much_more".',
    stressWords: ['Switching', 'much', 'cost-effective', 'solution', 'team'],
    meaningVi: 'Chuyển sang gói này là giải pháp tối ưu chi phí hơn nhiều cho đội ngũ của bạn.',
    toeicLink: 'Part 5: much/considerably + more + adj (không dùng very!).',
    speedDefault: 1.0,
  },
  {
    id: 'sh-14',
    category: 'Đàm phán',
    sentence: 'Should you have any questions about the terms, feel free to reach out anytime.',
    ipaTips: 'Đảo ngữ "Should you..." đọc cao giọng nhẹ ở "questions", thân thiện ở cuối.',
    stressWords: ['Should', 'questions', 'terms', 'reach', 'anytime'],
    meaningVi: 'Nếu bạn có bất kỳ câu hỏi nào về điều khoản, cứ thoải mái liên hệ bất cứ lúc nào.',
    toeicLink: 'Part 5: Đảo ngữ điều kiện loại 1 "Should you have...".',
    speedDefault: 1.0,
  },
];

export const WORKPLACE_SCENARIOS: WorkplaceScenario[] = [
  {
    id: 'sc-1',
    title: 'Xin dời lịch họp gấp với khách hàng',
    role: 'Khách hàng (Ms. Hannah Lee)',
    category: 'Email công sở',
    toeicTopic: 'Họp & Lịch trình',
    promptVi:
      'Bạn bị trùng lịch đột xuất với cuộc họp ban giám đốc vào 2:00 PM thứ Tư. Viết email ngắn lịch sự xin dời sang 10:00 AM thứ Năm.',
    targetPhrases: ['reschedule', 'prior engagement', 'confirm', 'inconvenience'],
    phraseBank: [
      'Hi Hannah,',
      'I am writing to ask if we could reschedule...',
      'Unfortunately, I have a prior engagement...',
      'Would Thursday at 10:00 AM work for you?',
      'Thank you for your understanding.',
      'Best regards,',
    ],
    sampleResponse:
      'Hi Hannah,\n\nI am writing to ask if we could reschedule our call originally planned for Wednesday at 2:00 PM. Unfortunately, a prior engagement with our executive team came up at the same slot.\n\nWould Thursday at 10:00 AM work for you instead? Please let me know so I can send an updated calendar invite. Sorry for any inconvenience caused.\n\nBest regards,',
    starterMessage:
      'Hi! I have us down for Wednesday at 2:00 PM to review the Q3 proposal. Are we still good for that time?',
    interactiveTurns: [
      {
        speakerLineEn:
          'Hi! I have us down for Wednesday at 2:00 PM to review the Q3 proposal. Are we still good for that time?',
        speakerLineVi: 'Chào bạn! Mình có lịch họp lúc 2 giờ chiều thứ Tư để xem đề xuất quý 3. Giờ đó vẫn ổn chứ?',
        choices: [
          {
            textEn: 'No, I am busy Wednesday. Meet Thursday at 10 AM.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Từ chối thẳng quá dễ gây cảm giác cộc lốc với khách hàng; thiếu lý do và lời hỏi thăm.',
          },
          {
            textEn: 'Sorry, I have another meeting on Wednesday. Can we move to Thursday at 10?',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Rõ ý và khá lịch sự, nhưng có thể nâng cấp mượt hơn bằng cụm "reschedule" và "prior engagement".',
          },
          {
            textEn:
              'Hi Hannah, unfortunately a prior engagement came up on Wednesday afternoon. Could we reschedule to Thursday at 10:00 AM if that works for you?',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Tuyệt vời! Dùng chuẩn "prior engagement" + "reschedule" + "if that works for you?" rất chuyên nghiệp.',
          },
        ],
      },
      {
        speakerLineEn:
          'Thursday at 10:00 AM works well on my end. Should I invite our finance lead to join that session too?',
        speakerLineVi: '10h sáng thứ Năm bên mình ổn nhé. Mình có nên mời thêm trưởng nhóm tài chính tham gia buổi đó không?',
        choices: [
          {
            textEn: 'Yes, good. Bring him.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Quá ngắn và thiếu chủ ngữ lịch sự trong giao tiếp với đối tác.',
          },
          {
            textEn:
              'That would be great! Having your finance lead there will help us align on budget details right away.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Cụm "That would be great!" + "align on budget details" cực kỳ tự nhiên và mang tính xây dựng.',
          },
          {
            textEn: 'Yes, please invite them if you want.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Đúng ý nhưng "if you want" nghe hơi bị động; nêu lợi ích cuộc họp sẽ chuyên nghiệp hơn.',
          },
        ],
      },
      {
        speakerLineEn:
          'Great, I will loop him in. Could you send the updated slides before the call so we can prepare?',
        speakerLineVi: 'Ok để mình mời anh ấy vào. Bạn gửi slide cập nhật trước buổi họp để tụi mình xem qua nhé?',
        choices: [
          {
            textEn:
              'Definitely. I will share the revised slides prior to the meeting so everyone has time to review.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Chuẩn bài! Dùng đúng cụm TOEIC "prior to the meeting" và cam kết rõ ràng.',
          },
          {
            textEn: 'Yes, I will send later.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Thiếu tân ngữ ("send THEM") và "later" hơi mơ hồ.',
          },
          {
            textEn: 'Sure, I will email you the slides tomorrow afternoon.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Tốt và rõ mốc thời gian! Dùng "prior to the meeting" nữa sẽ càng ghi điểm.',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-2',
    title: 'Xử lý giao hàng trễ & đề xuất đền bù giữ khách',
    role: 'Khách hàng B2B (Mr. David Park)',
    category: 'Xử lý sự cố',
    toeicTopic: 'Logistics & Khách hàng',
    promptVi:
      'Lô hàng của khách bị chậm 2 ngày do thời tiết xấu. Hãy viết email xin lỗi chân thành, thông báo đã nâng cấp chuyển phát nhanh miễn phí và hứa giao trước thứ Sáu.',
    targetPhrases: ['apologize', 'expedite', 'complimentary', 'no extra cost'],
    phraseBank: [
      'Dear David,',
      'We sincerely apologize for the delay...',
      'Due to severe weather, ground shipping was delayed.',
      'We have upgraded your order to express courier at no extra cost.',
      'Your shipment is scheduled to arrive by Friday.',
      'Best regards,',
    ],
    sampleResponse:
      'Dear David,\n\nWe sincerely apologize for the two-day delay on your recent order (#408). Severe weather temporarily disrupted ground freight.\n\nTo ensure you receive everything on time, we have upgraded your shipment to express air courier at no extra cost—it is scheduled to arrive before Friday noon. We appreciate your patience.\n\nBest regards,',
    starterMessage:
      'Hello, I noticed our order #408 hasn’t arrived yet, and our store launch is this Saturday. What is going on?',
    interactiveTurns: [
      {
        speakerLineEn:
          'Hello, I noticed our order #408 hasn’t arrived yet, and our store launch is this Saturday. What is going on?',
        speakerLineVi: 'Chào bạn, đơn #408 vẫn chưa tới mà thứ Bảy tụi mình khai trương rồi. Chuyện gì đang xảy ra vậy?',
        choices: [
          {
            textEn: 'It rained hard so the truck is slow. Wait two more days.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Không xin lỗi khách mà lại bắt khách tự chờ -> dễ mất khách ngay lập tức.',
          },
          {
            textEn:
              'I sincerely apologize for the delay, David. Severe storms delayed ground freight, so we are expediting your order via air courier at no extra cost.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Xuất sắc: Nhận lỗi chân thành + nêu lý do ngắn + hành động bù đắp ("expedite... at no extra cost").',
          },
          {
            textEn: 'Sorry about that. The delivery had a weather problem, we will send it fast.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Có thiện chí xin lỗi nhưng chưa rõ phương án và mốc cam kết cụ thể.',
          },
        ],
      },
      {
        speakerLineEn:
          'I appreciate the fast action. Can you guarantee it will reach our store before Saturday morning?',
        speakerLineVi: 'Cảm ơn đã xử lý nhanh. Bên bạn có chắc hàng tới cửa hàng trước sáng thứ Bảy không?',
        choices: [
          {
            textEn:
              'Yes, the express consignment is scheduled to arrive by Friday at 2:00 PM, and I will personally share the tracking link once it clears.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Rất chắc chắn và tạo niềm tin ("scheduled to arrive by Friday" + gửi tracking).',
          },
          {
            textEn: 'Maybe Friday if nothing else happens.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: '"Maybe" làm khách hàng càng lo lắng trước ngày khai trương.',
          },
          {
            textEn: 'Yes, it should arrive on Friday afternoon.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Ổn, nhưng thêm việc chủ động gửi tracking link sẽ chuyên nghiệp hơn.',
          },
        ],
      },
      {
        speakerLineEn: 'Thanks! Just send me that tracking number when you have it.',
        speakerLineVi: 'Cảm ơn! Có mã vận đơn thì gửi giúp mình nhé.',
        choices: [
          {
            textEn: 'Okay, wait for me.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Nghe hơi thụ động; trong công sở nên chốt hành động chủ động.',
          },
          {
            textEn:
              'Will do—I will follow up with you as soon as the carrier posts the tracking number. Thanks again for your patience!',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Dùng chuẩn "follow up with you" và cảm ơn sự kiên nhẫn của khách.',
          },
          {
            textEn: 'Sure, I will email you the number soon.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Đạt yêu cầu, rõ ràng và lịch sự.',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-3',
    title: 'Nhắc thanh toán hóa đơn quá hạn một cách khéo léo',
    role: 'Bộ phận Kế toán đối tác (Ms. Claire)',
    category: 'Email công sở',
    toeicTopic: 'Tài chính & Báo cáo',
    promptVi:
      'Hóa đơn #INV-209 đã quá hạn 7 ngày. Hãy viết email nhắc thanh toán chuyên nghiệp, tránh gây khó chịu và đính kèm bản sao hóa đơn.',
    targetPhrases: ['outstanding balance', 'invoice', 'attached', 'assist'],
    phraseBank: [
      'Hi Claire,',
      'I am writing to follow up on invoice #INV-209...',
      'According to our records, there is an outstanding balance of...',
      'Attached to this email is a copy of the invoice for your convenience.',
      'Please let me know if you need any further assistance.',
      'Best regards,',
    ],
    sampleResponse:
      'Hi Claire,\n\nI hope your week is going well. I am writing to follow up on invoice #INV-209, which shows an outstanding balance due seven days ago.\n\nAttached to this email is a copy of the invoice in case it was overlooked. If payment has already been processed, please disregard this reminder; otherwise, let me know how I can assist.\n\nBest regards,',
    starterMessage:
      'Hi, thanks for reaching out. Which invoice number are you checking on today?',
    interactiveTurns: [
      {
        speakerLineEn: 'Hi, thanks for reaching out. Which invoice number are you checking on today?',
        speakerLineVi: 'Chào bạn, cảm ơn đã liên hệ. Hôm nay bạn đang kiểm tra số hóa đơn nào vậy?',
        choices: [
          {
            textEn: 'You still owe us money for invoice #209. Pay now.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Đòi nợ kiểu "owe us money / pay now" làm căng thẳng quan hệ đối tác.',
          },
          {
            textEn:
              'Hi Claire, I am following up on invoice #INV-209—our records show an outstanding balance from last week. Attached is a copy for your reference.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Rất khéo! Dùng "our records show an outstanding balance" (khách quan theo sổ sách) thay vì buộc tội.',
          },
          {
            textEn: 'It is invoice #INV-209. It is 7 days late.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Đúng thông tin nhưng hơi cụt; gửi kèm bản sao hóa đơn sẽ giúp kế toán đối tác xử lý nhanh hơn.',
          },
        ],
      },
      {
        speakerLineEn:
          'Oh, thanks for sending the copy! Our system requires an updated tax code on the PDF before releasing payment.',
        speakerLineVi: 'À cảm ơn đã gửi bản sao! Hệ thống bên mình yêu cầu có mã số thuế cập nhật trên PDF trước khi giải ngân.',
        choices: [
          {
            textEn:
              'Got it—I will have our finance team issue a revised invoice with the tax code today so we stay on track for this week’s cycle.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Phản hồi rất nhanh nhạy, dùng chuẩn "issue a revised invoice".',
          },
          {
            textEn: 'Why didn’t you tell us earlier?',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Đổ lỗi qua lại làm chậm tiến độ thanh toán.',
          },
          {
            textEn: 'Okay, I will ask accounting to fix it and send again.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Tốt, nhưng thêm mốc thời gian "today" sẽ chuyên nghiệp hơn.',
          },
        ],
      },
      {
        speakerLineEn: 'Perfect. Once I get the updated PDF, I will schedule the transfer for Friday.',
        speakerLineVi: 'Tuyệt. Nhận được bản PDF cập nhật mình sẽ lên lịch chuyển khoản vào thứ Sáu.',
        choices: [
          {
            textEn: 'Thank you for your prompt assistance, Claire! Have a great rest of the week.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Kết thúc ấm áp, giữ quan hệ tốt đẹp.',
          },
          {
            textEn: 'Don’t forget Friday.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Dặn kiểu "Don’t forget" nghe như sếp quát nhân viên.',
          },
          {
            textEn: 'Thanks, talk to you Friday.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Lịch sự và ngắn gọn.',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-4',
    title: 'Xin sếp phê duyệt thêm ngân sách / nhân sự',
    role: 'Giám đốc Bộ phận (Mr. Minh)',
    category: 'Báo cáo tiến độ',
    toeicTopic: 'Tài chính & Báo cáo',
    promptVi:
      'Quý này doanh số vượt dự báo 25%, nhưng team hỗ trợ đang quá tải. Viết email/tin nhắn ngắn đề xuất phân bổ thêm ngân sách tuyển 1 nhân viên mới.',
    targetPhrases: ['exceeded projections', 'allocate funds', 'cost-effective', 'approval'],
    phraseBank: [
      'Hi Minh,',
      'Our Q3 subscriptions exceeded projections by 25%.',
      'To maintain response times, I propose we allocate funds for one additional hire.',
      'This would be a cost-effective way to protect renewal rates.',
      'Please let me know if I have your approval to submit the headcount request.',
    ],
    sampleResponse:
      'Hi Minh,\n\nGreat news: Q3 sign-ups exceeded projections by 25%! Because ticket volume has grown proportionally, I propose we allocate funds to hire one additional support specialist.\n\nKeeping response times fast is the most cost-effective way to protect customer retention. Please let me know if you grant approval so I can send the request to HR.\n\nBest,',
    starterMessage:
      'Hi! I saw the Q3 dashboard numbers—strong growth! What do you need to keep the momentum going in Q4?',
    interactiveTurns: [
      {
        speakerLineEn:
          'Hi! I saw the Q3 dashboard numbers—strong growth! What do you need to keep the momentum going in Q4?',
        speakerLineVi: 'Chào bạn! Anh xem số Q3 rồi—tăng trưởng tốt đấy! Q4 em cần gì để giữ đà này?',
        choices: [
          {
            textEn: 'We are very tired. Give us more money for new staff.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Xin ngân sách theo cảm tính ("very tired") khó được duyệt; cần gắn với số liệu kinh doanh.',
          },
          {
            textEn:
              'Thanks! Since Q3 volume exceeded projections by 25%, I recommend we allocate funds to add one support specialist so our response times stay fast.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Quá chuẩn: gắn số liệu ("exceeded projections") với đề xuất cụ thể ("allocate funds") và lợi ích rõ ràng.',
          },
          {
            textEn: 'We need to hire one more person because there are many customer tickets.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Rõ ràng nhưng thiếu phần kết nối với kết quả kinh doanh vượt chỉ tiêu.',
          },
        ],
      },
      {
        speakerLineEn:
          'Makes sense. Is hiring full-time more economical than bringing in a temporary contractor?',
        speakerLineVi: 'Hợp lý đấy. Tuyển chính thức có tiết kiệm hơn thuê cộng tác viên tạm thời không?',
        choices: [
          {
            textEn:
              'Yes—training a full-time hire is a far more cost-effective solution long-term since contractor onboarding costs add up.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Dùng rất hay cụm "far more cost-effective solution"!',
          },
          {
            textEn: 'I think full-time is cheaper, maybe.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Thiếu tự tin ("maybe") khi bảo vệ đề xuất trước sếp.',
          },
          {
            textEn: 'Yes, full-time staff stay longer and save training time.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Ý tốt, thêm từ khóa "cost-effective" sẽ thuyết phục hơn.',
          },
        ],
      },
      {
        speakerLineEn: 'Agreed. Send the formal headcount request to HR and CC me for sign-off.',
        speakerLineVi: 'Đồng ý. Em gửi đề xuất chính thức qua HR và CC anh để anh duyệt nhé.',
        choices: [
          {
            textEn: 'Will do right after this meeting. Appreciate the quick approval!',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Gọn gàng, chuyên nghiệp và xác nhận thời gian hành động ngay.',
          },
          {
            textEn: 'Okay thanks.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Hơi ngắn khi nhận phê duyệt từ cấp trên.',
          },
          {
            textEn: 'I will do it whenever I am free.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Không chuyên nghiệp khi chốt việc với quản lý.',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-5',
    title: 'Đề xuất điều chỉnh điều khoản hợp đồng với nhà cung cấp',
    role: 'Quản lý kinh doanh đối tác (Mr. Tom)',
    category: 'Họp & Đàm phán',
    toeicTopic: 'Email & Hợp đồng',
    promptVi:
      'Hợp đồng sắp gia hạn, giá bên kia tăng 10%. Bạn muốn đề xuất giữ nguyên giá cũ nếu công ty bạn ký cam kết mua 2 năm.',
    targetPhrases: ['renew', 'annual', 'match the rate', 'terms'],
    phraseBank: [
      'Hi Tom,',
      'We are glad to renew our partnership for another term.',
      'If we commit to a two-year agreement, could you match our current rate?',
      'Please send over the revised terms once confirmed.',
    ],
    sampleResponse:
      'Hi Tom,\n\nWe have been very happy with your service and would love to renew our agreement. However, the proposed 10% increase exceeds our Q4 budget.\n\nIf we commit to a two-year contract with guaranteed monthly volume, could you match our current rate? Let me know if these terms work on your side.\n\nBest regards,',
    starterMessage:
      'Hi! I sent over the renewal quote for next year. As noted, raw material prices pushed our unit fee up by 10%.',
    interactiveTurns: [
      {
        speakerLineEn:
          'Hi! I sent over the renewal quote for next year. As noted, raw material prices pushed our unit fee up by 10%.',
        speakerLineVi: 'Chào bạn! Mình vừa gửi báo giá gia hạn năm tới. Do giá nguyên liệu tăng nên đơn giá tăng 10%.',
        choices: [
          {
            textEn: '10% is too expensive. We will find another vendor.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Dọa bỏ ngay mà chưa đàm phán phương án đôi bên cùng có lợi.',
          },
          {
            textEn:
              'Thanks for sending that over, Tom. We definitely want to renew—if we commit to a two-year contract, could you match our current rate?',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Đàm phán khéo léo: khẳng định thiện chí hợp tác trước rồi đưa điều kiện đổi lại.',
          },
          {
            textEn: 'The price increased a lot. Can you give us a discount for a 2-year contract?',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Đúng hướng nhưng cụm "match our current rate" rõ mục tiêu hơn.',
          },
        ],
      },
      {
        speakerLineEn:
          'A two-year commitment helps our planning! Yes, if you keep minimum orders at 5,000 units per month, we can lock in your current rate.',
        speakerLineVi: 'Cam kết 2 năm giúp bên mình lên kế hoạch dễ hơn nhiều! Nếu bạn giữ đơn tối thiểu 5.000 sản phẩm/tháng, bên mình giữ nguyên giá cũ nhé.',
        choices: [
          {
            textEn:
              'That sounds very reasonable. Please update the agreement with those revised terms and send it to our legal team for review.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Chốt thỏa thuận mượt mà, rõ quy trình tiếp theo.',
          },
          {
            textEn: 'Okay deal, send paper.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Văn nói suồng sã, không dùng "paper" cho hợp đồng ("agreement / contract").',
          },
          {
            textEn: 'Great, we agree to 5,000 units per month. Please send the new contract.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Tốt và rõ ràng.',
          },
        ],
      },
      {
        speakerLineEn: 'Will do! Is there any specific clause you need us to include before signing?',
        speakerLineVi: 'Ok nhé! Có điều khoản riêng nào bên bạn cần thêm trước khi ký không?',
        choices: [
          {
            textEn:
              'Yes, please include our standard confidentiality clause as well. Looking forward to wrapping this up!',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Dùng chuẩn "confidentiality clause" + "wrapping this up".',
          },
          {
            textEn: 'No, nothing else.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Ngắn gọn nhưng hơi khô.',
          },
          {
            textEn: 'Secret rule must be inside.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Dịch word-by-word ("secret rule"); thuật ngữ đúng là "confidentiality clause".',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-6',
    title: 'Hướng dẫn nhân viên mới làm quen phần mềm (Onboarding)',
    role: 'Nhân viên mới (Linh)',
    category: 'Họp & Đàm phán',
    toeicTopic: 'Nhân sự & Tuyển dụng',
    promptVi:
      'Bạn là quản lý hướng dẫn thực tập sinh mới. Nhắn tin chào mừng, giao bài học thực hành thay vì đọc tài liệu dài và hẹn buổi hướng dẫn 15 phút.',
    targetPhrases: ['hands-on', 'walkthrough', 'mandatory', 'reach out'],
    phraseBank: [
      'Welcome to the team, Linh!',
      'Instead of reading the entire manual, let’s do a quick hands-on walkthrough.',
      'Please complete the mandatory security check in the portal first.',
      'Feel free to reach out anytime if you get stuck.',
    ],
    sampleResponse:
      'Welcome to the team, Linh!\n\nTo help you get up to speed without getting overwhelmed, let’s skip the 80-page manual and do a 15-minute hands-on walkthrough of our CRM tool at 2:00 PM today. Before then, please finish the mandatory security setup in the HR portal.\n\nFeel free to reach out anytime if you have questions!',
    starterMessage:
      'Hi! Today is my first day and I just got my laptop set up. There are so many folders—where should I start?',
    interactiveTurns: [
      {
        speakerLineEn:
          'Hi! Today is my first day and I just got my laptop set up. There are so many folders—where should I start?',
        speakerLineVi: 'Chào anh/chị! Hôm nay là ngày đầu tiên của em. Nhiều thư mục quá—em nên bắt đầu từ đâu ạ?',
        choices: [
          {
            textEn: 'Read the 80-page manual by yourself today.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Dễ làm nhân viên mới bị ngợp ngày đầu.',
          },
          {
            textEn:
              'Welcome aboard, Linh! Don’t worry about reading everything at once—let’s do a 15-minute hands-on walkthrough together at 2 PM.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Thân thiện, giảm áp lực cho người mới và dùng đúng "hands-on walkthrough".',
          },
          {
            textEn: 'Welcome! Check the HR portal first, then I will show you the software.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Rõ ràng nhưng thiếu giờ hẹn cụ thể.',
          },
        ],
      },
      {
        speakerLineEn: 'Thank you, that helps a lot! Should I complete any HR forms before 2 PM?',
        speakerLineVi: 'Cảm ơn nhiều ạ! Trước 2h chiều em có cần điền biểu mẫu nhân sự nào trước không?',
        choices: [
          {
            textEn:
              'Yes, please fill out the mandatory emergency contact form in the HR portal so we comply with safety guidelines.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Áp dụng chuẩn cặp từ TOEIC: "mandatory" + "comply with safety guidelines".',
          },
          {
            textEn: 'Yes, do all forms.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Không nói rõ biểu mẫu nào dễ làm người mới bối rối.',
          },
          {
            textEn: 'Please update your emergency contact info in the HR portal.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Rõ ràng, dễ hiểu.',
          },
        ],
      },
      {
        speakerLineEn: 'Got it! Is it okay if I message you on Slack if I run into login issues?',
        speakerLineVi: 'Em rõ rồi! Nếu gặp lỗi đăng nhập em nhắn qua Slack hỏi được không ạ?',
        choices: [
          {
            textEn: 'Of course—feel free to reach out anytime. Excited to have you on the team!',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Tạo văn hóa làm việc cởi mở ("feel free to reach out anytime").',
          },
          {
            textEn: 'Okay, message me.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Được nhưng hơi lạnh.',
          },
          {
            textEn: 'Ask IT, not me.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Gây cảm giác đẩy trách nhiệm ngay ngày đầu.',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-7',
    title: 'Giải trình sự cố kỹ thuật & báo tiến độ khắc phục',
    role: 'Quản lý sản phẩm (Ms. Rachel)',
    category: 'Xử lý sự cố',
    toeicTopic: 'Công nghệ & Dự án',
    promptVi:
      'Tính năng xuất báo cáo bị lỗi do mã thuế cũ. Báo lại là team kỹ thuật đã sửa phía server, người dùng không cần cài lại app, chỉ cần làm mới trình duyệt.',
    targetPhrases: ['malfunction', 'patch', 'seamlessly', 'notify'],
    phraseBank: [
      'Hi Rachel,',
      'We identified the root cause of the export malfunction.',
      'Our team has already deployed a patch on the server side.',
      'Users do not need to reinstall the app—just refresh their browser cache.',
      'We will notify affected accounts once verified.',
    ],
    sampleResponse:
      'Hi Rachel,\n\nWe identified what caused the billing export malfunction—two records had outdated tax codes. Engineering has already deployed a patch on our servers, so clients do not need to reinstall the app. Simply ask them to refresh their browser cache and log back in.\n\nWe will notify affected accounts and confirm everything runs seamlessly.\n\nBest,',
    starterMessage:
      'Hey, two enterprise clients just reported that the monthly billing export is failing. Do we know why yet?',
    interactiveTurns: [
      {
        speakerLineEn:
          'Hey, two enterprise clients just reported that the monthly billing export is failing. Do we know why yet?',
        speakerLineVi: 'Này, 2 khách hàng lớn vừa báo lỗi xuất file hóa đơn tháng. Bên mình tìm ra nguyên nhân chưa?',
        choices: [
          {
            textEn: 'Yes, tax codes broke it. Wait.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Quá vắn tắt, không nêu đã sửa hay chưa khiến PM rất lo.',
          },
          {
            textEn:
              'Yes—outdated tax codes triggered the malfunction, and engineering has already deployed a server patch to resolve it.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Báo cáo sự cố chuẩn 10 điểm: Nguyên nhân + Trạng thái đã vá lỗi xong.',
          },
          {
            textEn: 'We found outdated tax data in those files and developers are fixing it.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Rõ nguyên nhân và hành động.',
          },
        ],
      },
      {
        speakerLineEn: 'Awesome! Do clients need to reinstall the desktop application?',
        speakerLineVi: 'Tuyệt! Khách có cần cài lại ứng dụng máy tính không?',
        choices: [
          {
            textEn:
              'No reinstallation needed—they just need to clear their browser cache and sign back in.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Trực tiếp, dễ làm theo, đúng thuật ngữ kỹ thuật công sở.',
          },
          {
            textEn: 'No, don’t install again.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Thiếu hướng dẫn bước thay thế cho khách hàng.',
          },
          {
            textEn: 'No, they only need to refresh their browser.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Đủ ý và rõ ràng.',
          },
        ],
      },
      {
        speakerLineEn: 'Great, I’ll draft an update for support. Can we confirm it’s verified across all accounts?',
        speakerLineVi: 'Ok để chị soạn thông báo cho CSKH. Mình xác nhận đã chạy ổn với mọi tài khoản chưa?',
        choices: [
          {
            textEn:
              'Confirmed—we tested both accounts and exports are running seamlessly now. Let me know if you need any details for your note.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Chốt chắc chắn với từ "seamlessly" (mượt mà không lỗi).',
          },
          {
            textEn: 'Yes, it works.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Đúng nhưng hơi cụt.',
          },
          {
            textEn: 'Probably fine now.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Dùng "probably" khi chưa test kỹ rất thiếu chuyên nghiệp.',
          },
        ],
      },
    ],
  },
  {
    id: 'sc-8',
    title: 'Từ chối khéo yêu cầu phát sinh ngoài phạm vi (Scope Creep)',
    role: 'Khách hàng (Ms. Emma)',
    category: 'Họp & Đàm phán',
    toeicTopic: 'Công nghệ & Dự án',
    promptVi:
      'Khách hàng yêu cầu làm thêm một trang dashboard mới miễn phí ngay trong tuần này. Hãy từ chối khéo để bảo vệ deadline hiện tại và đề xuất tách sang giai đoạn 2.',
    targetPhrases: ['beyond the scope', 'behind schedule', 'viable', 'phase two'],
    phraseBank: [
      'Hi Emma,',
      'That is a great idea for the reporting dashboard.',
      'However, adding it this week falls beyond the scope of our current sprint.',
      'Doing so now could push the main launch behind schedule.',
      'A more viable option is to prioritize it in phase two right after launch.',
    ],
    sampleResponse:
      'Hi Emma,\n\nThanks for sharing the idea for the custom analytics page—it will definitely add value. However, building it this week falls beyond the scope of our current agreement and risks pushing Friday’s main launch behind schedule.\n\nA more viable option is to ship Friday’s release on time and scope this feature into phase two next week. Let me know what you think!\n\nBest,',
    starterMessage:
      'Hi! Before Friday’s launch, could your team quickly add a new custom analytics page at no extra charge?',
    interactiveTurns: [
      {
        speakerLineEn:
          'Hi! Before Friday’s launch, could your team quickly add a new custom analytics page at no extra charge?',
        speakerLineVi: 'Chào bạn! Trước ngày ra mắt thứ Sáu, team bạn làm thêm nhanh một trang thống kê miễn phí nhé?',
        choices: [
          {
            textEn: 'No, that is free work and we don’t have time.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Từ chối thẳng thừng dễ khiến khách tự ái.',
          },
          {
            textEn:
              'That’s a great addition, Emma! However, adding a new page now falls beyond the scope of this sprint and could put Friday’s launch behind schedule.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Kỹ thuật "khen trước + nêu rủi ro khách quan": vừa giữ deadline vừa giữ hòa khí.',
          },
          {
            textEn: 'Sorry, we cannot add a new page before Friday because our schedule is very tight.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Lịch sự nhưng chưa có phương án thay thế cho khách.',
          },
        ],
      },
      {
        speakerLineEn: 'I see. What would be the best way to get that analytics page built soon?',
        speakerLineVi: 'Mình hiểu rồi. Vậy cách tốt nhất để sớm có trang thống kê đó là gì?',
        choices: [
          {
            textEn:
              'The most viable option is to launch smoothly on Friday, then kick off phase two next Monday with a clear estimate for the new page.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Đề xuất lộ trình rõ ràng bằng "viable option" và "phase two".',
          },
          {
            textEn: 'Pay more next month and we do it.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Nói về tiền quá thô thay vì nói "clear estimate / phase two".',
          },
          {
            textEn: 'We can do it next week after Friday’s launch as a separate task.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Hợp lý và dễ hiểu.',
          },
        ],
      },
      {
        speakerLineEn: 'Fair enough—keeping Friday’s launch on track comes first. Send me that phase-two estimate next week.',
        speakerLineVi: 'Hợp lý—ưu tiên ra mắt đúng hẹn thứ Sáu trước. Tuần sau gửi mình báo giá giai đoạn 2 nhé.',
        choices: [
          {
            textEn: 'Sounds like a plan! I will put it on next Monday’s agenda and follow up with the estimate.',
            toneLabel: 'Chuẩn công sở (850+)',
            isBest: true,
            feedbackVi: 'Chốt gọn gàng, dùng đúng cụm TOEIC "on Monday’s agenda" + "follow up".',
          },
          {
            textEn: 'Okay, see you next week.',
            toneLabel: 'Đạt (600+)',
            isBest: false,
            feedbackVi: 'Tạm ổn nhưng chưa xác nhận lại đầu việc.',
          },
          {
            textEn: 'Good, bye.',
            toneLabel: 'Chưa tự nhiên',
            isBest: false,
            feedbackVi: 'Quá ngắn với khách hàng.',
          },
        ],
      },
    ],
  },
];
