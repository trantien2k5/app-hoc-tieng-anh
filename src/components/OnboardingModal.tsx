import React, { useState } from 'react';
import { ArrowRight, Check, Clock, Compass, Target } from 'lucide-react';
import { LearningLevel, UserProfile, VocabTopic } from '../types';

interface Props {
  isOpen: boolean;
  initialProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  onSkip: () => void;
}

const ALL_TOPICS: VocabTopic[] = [
  'Họp & Lịch trình',
  'Email & Hợp đồng',
  'Tài chính & Báo cáo',
  'Nhân sự & Tuyển dụng',
  'Logistics & Khách hàng',
  'Công nghệ & Dự án',
  'Bẫy Paraphrase Part 7',
];

export const OnboardingModal: React.FC<Props> = ({
  isOpen,
  initialProfile,
  onSaveProfile,
  onSkip,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [displayName, setDisplayName] = useState(
    initialProfile.displayName === 'Bạn' ? '' : initialProfile.displayName
  );
  const [currentLevel, setCurrentLevel] = useState<LearningLevel>(initialProfile.currentLevel);
  const [targetScore, setTargetScore] = useState(initialProfile.targetScore);
  const [examWeeks, setExamWeeks] = useState(initialProfile.examWeeks);
  const [dailyMinutes, setDailyMinutes] = useState<10 | 15 | 25>(initialProfile.dailyMinutes);
  const [focusTopics, setFocusTopics] = useState<VocabTopic[]>(initialProfile.focusTopics);

  if (!isOpen) return null;

  const toggleTopic = (t: VocabTopic) => {
    setFocusTopics((prev) =>
      prev.includes(t)
        ? prev.length > 1
          ? prev.filter((item) => item !== t)
          : prev
        : [...prev, t]
    );
  };

  const handleFinish = () => {
    onSaveProfile({
      displayName: displayName.trim() || 'Bạn',
      currentLevel,
      targetScore,
      dailyMinutes,
      examWeeks,
      focusTopics,
      onboardingDone: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="border-b border-slate-100 px-6 py-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              <Compass className="h-3.5 w-3.5" /> Cá nhân hóa lộ trình · Bước {step}/3
            </span>
            <button
              onClick={onSkip}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600"
            >
              Thiết lập sau
            </button>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {step === 1 && (
            <>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Mục tiêu TOEIC & thời gian của bạn?
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  App sẽ điều chỉnh độ khó câu hỏi và tốc độ ôn tập để bạn đạt điểm nhanh mà không nản.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  Tên gọi của bạn (tùy chọn)
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="VD: Minh, Lan Anh..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  Trình độ hiện tại của bạn
                </label>
                <div className="grid gap-2">
                  {([
                    {
                      id: 'beginner' as LearningLevel,
                      title: 'Mất gốc / Dưới 450',
                      desc: 'Ưu tiên nền tảng từ loại, thì cơ bản & nghe câu ngắn trước',
                    },
                    {
                      id: 'intermediate' as LearningLevel,
                      title: 'Trung bình (450 – 650)',
                      desc: 'Tập trung mẹo né bẫy Part 2–5 và paraphrase để bứt lên 750+',
                    },
                    {
                      id: 'upper' as LearningLevel,
                      title: 'Khá (Trên 650)',
                      desc: 'Ép tốc độ 10s/câu, bẫy 850+ và đọc hiểu đoạn kép Part 7',
                    },
                  ]).map((lvl) => (
                    <button
                      key={lvl.id}
                      onClick={() => setCurrentLevel(lvl.id)}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        currentLevel === lvl.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">{lvl.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-600">{lvl.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-bold text-slate-700">
                    <Target className="h-3.5 w-3.5 text-blue-600" /> Điểm mục tiêu
                  </label>
                  <select
                    value={targetScore}
                    onChange={(e) => setTargetScore(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-800"
                  >
                    {[600, 700, 750, 800, 850, 900].map((s) => (
                      <option key={s} value={s}>
                        {s}+ điểm
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-bold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-emerald-600" /> Dự kiến thi sau
                  </label>
                  <select
                    value={examWeeks}
                    onChange={(e) => setExamWeeks(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-800"
                  >
                    {[4, 8, 12, 16, 24].map((w) => (
                      <option key={w} value={w}>
                        {w} tuần nữa
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Mỗi ngày bạn rảnh bao nhiêu phút?
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Chọn mức vừa sức để học đều mỗi ngày không bị ngộp hay bỏ cuộc giữa chừng.
                </p>
              </div>

              <div className="grid gap-3">
                {([
                  {
                    min: 10 as const,
                    title: '10 phút / ngày — Nhẹ nhàng, siêu bận',
                    desc: '5 thẻ từ mới + 4 câu phản xạ + 1 bài cốt lõi ngắn. Không bao giờ quá tải.',
                  },
                  {
                    min: 15 as const,
                    title: '15 phút / ngày — Tối ưu nhất (Khuyên dùng)',
                    desc: '8 thẻ từ mới + 6 câu luyện bẫy + 1 bài thực hành công sở. Tỉ lệ hiệu quả/thời gian cao nhất.',
                  },
                  {
                    min: 25 as const,
                    title: '25 phút / ngày — Tăng tốc nước rút',
                    desc: '12 thẻ từ mới + 10 câu luyện Part yếu + 2 bài học & giao tiếp công sở.',
                  },
                ]).map((opt) => (
                  <button
                    key={opt.min}
                    onClick={() => setDailyMinutes(opt.min)}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      dailyMinutes === opt.min
                        ? 'border-blue-600 bg-blue-50 shadow-xs'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-sm font-bold text-slate-900">{opt.title}</p>
                    <p className="mt-1 text-xs text-slate-600">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Chọn chủ đề bạn muốn dùng ngay ở công việc
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  App sẽ ưu tiên đẩy từ vựng & tình huống thuộc các nhóm này lên học trước.
                </p>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {ALL_TOPICS.map((t) => {
                  const active = focusTopics.includes(t);
                  return (
                    <button
                      key={t}
                      onClick={() => toggleTopic(t)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs font-bold transition-all ${
                        active
                          ? 'border-blue-600 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{t}</span>
                      {active && <Check className="h-4 w-4 text-blue-600" />}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4 rounded-b-2xl">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s - 1) as 1 | 2)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700"
            >
              ← Quay lại
            </button>
          ) : (
            <span className="text-xs text-slate-500">Có thể đổi lại bất kỳ lúc nào</span>
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => (s + 1) as 2 | 3)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              Tiếp tục <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              Bắt đầu lộ trình của tôi <Check className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
