import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Moon,
  RotateCcw,
  Sliders,
  Sparkles,
  Sun,
  Trash2,
  Type,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { exportStateJson } from '../lib/storage';
import { FontScale, UxPrefs, UxTheme } from '../lib/uxPrefs';
import { AiConfig, AppState, LearningLevel, UserProfile, VocabTopic } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  state: AppState;
  uxPrefs: UxPrefs;
  onUpdateUxPrefs: (next: UxPrefs) => void;
  onSaveProfile: (profile: UserProfile) => void;
  onOpenAiModal: () => void;
  onImportJson: (raw: string) => void;
  onResetAll: () => void;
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

export const ProfileSettingsModal: React.FC<Props> = ({
  isOpen,
  onClose,
  state,
  uxPrefs,
  onUpdateUxPrefs,
  onSaveProfile,
  onOpenAiModal,
  onImportJson,
  onResetAll,
}) => {
  const [profile, setProfile] = useState<UserProfile>(state.profile);
  const [showAiSection, setShowAiSection] = useState(Boolean(state.aiConfig));
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setProfile(state.profile);
  }, [state.profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleTopic = (t: VocabTopic) => {
    setProfile((prev) => ({
      ...prev,
      focusTopics: prev.focusTopics.includes(t)
        ? prev.focusTopics.length > 1
          ? prev.focusTopics.filter((item) => item !== t)
          : prev.focusTopics
        : [...prev.focusTopics, t],
    }));
  };

  const handleSave = () => {
    onSaveProfile({
      ...profile,
      displayName: profile.displayName.trim() || 'Bạn',
      onboardingDone: true,
    });
    onClose();
  };

  const handleExport = () => {
    const json = exportStateJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toeic-sprint-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Đã tải xuống file sao lưu tiến độ.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        onImportJson(String(reader.result || ''));
        setStatusMsg('Đã khôi phục tiến độ học thành công!');
      } catch (err) {
        setStatusMsg(err instanceof Error ? err.message : 'File sao lưu không hợp lệ.');
      }
    };
    reader.readAsText(file);
  };

  const aiCfg: AiConfig | null = state.aiConfig;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto animate-pop rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-blue-600" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Cài đặt & Cá nhân hóa trải nghiệm
              </h2>
              <p className="text-xs text-slate-500">
                Tùy chỉnh giao diện đọc, âm thanh, mục tiêu điểm & sao lưu
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          {/* Comfort & UX Preferences */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Giao diện & Tiện nghi học tập
            </p>

            {/* Theme Pills */}
            <div className="grid grid-cols-3 gap-2">
              {([
                { id: 'light' as UxTheme, label: 'Sáng', icon: Sun },
                { id: 'sepia' as UxTheme, label: 'Giấy ấm', icon: BookOpen },
                { id: 'dark' as UxTheme, label: 'Ban đêm', icon: Moon },
              ]).map((t) => {
                const Icon = t.icon;
                const active = uxPrefs.theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onUpdateUxPrefs({ ...uxPrefs, theme: t.id })}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-800'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" /> {t.label}
                  </button>
                );
              })}
            </div>

            {/* Font Scale + Sound + Auto Audio */}
            <div className="grid gap-2 sm:grid-cols-3 text-xs">
              <button
                type="button"
                onClick={() =>
                  onUpdateUxPrefs({
                    ...uxPrefs,
                    fontScale: (uxPrefs.fontScale === 'normal' ? 'large' : 'normal') as FontScale,
                  })
                }
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700"
              >
                <span className="flex items-center gap-1.5">
                  <Type className="h-3.5 w-3.5 text-blue-600" /> Cỡ chữ
                </span>
                <span className="font-bold text-blue-700">
                  {uxPrefs.fontScale === 'large' ? 'Lớn (+12%)' : 'Thường'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdateUxPrefs({ ...uxPrefs, soundEnabled: !uxPrefs.soundEnabled })
                }
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700"
              >
                <span className="flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5 text-emerald-600" /> Hiệu ứng
                </span>
                <span className={`font-bold ${uxPrefs.soundEnabled ? 'text-emerald-700' : 'text-slate-400'}`}>
                  {uxPrefs.soundEnabled ? 'Bật' : 'Tắt'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdateUxPrefs({
                    ...uxPrefs,
                    autoPlayVocabAudio: !uxPrefs.autoPlayVocabAudio,
                  })
                }
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700"
              >
                <span>Tự đọc từ mới</span>
                <span
                  className={`font-bold ${
                    uxPrefs.autoPlayVocabAudio ? 'text-blue-700' : 'text-slate-400'
                  }`}
                >
                  {uxPrefs.autoPlayVocabAudio ? 'Bật' : 'Tắt'}
                </span>
              </button>
            </div>
          </div>

          {/* Learning Profile */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Tên của bạn</label>
              <input
                type="text"
                value={profile.displayName}
                onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Trình độ hiện tại</label>
              <select
                value={profile.currentLevel}
                onChange={(e) =>
                  setProfile({ ...profile, currentLevel: e.target.value as LearningLevel })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium"
              >
                <option value="beginner">Mất gốc / Dưới 450</option>
                <option value="intermediate">Trung bình (450 – 650)</option>
                <option value="upper">Khá (Trên 650)</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Mục tiêu điểm TOEIC</label>
              <select
                value={profile.targetScore}
                onChange={(e) => setProfile({ ...profile, targetScore: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold"
              >
                {[600, 700, 750, 800, 850, 900].map((s) => (
                  <option key={s} value={s}>
                    {s}+ điểm
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Quỹ thời gian mỗi ngày</label>
              <select
                value={profile.dailyMinutes}
                onChange={(e) =>
                  setProfile({ ...profile, dailyMinutes: Number(e.target.value) as 10 | 15 | 25 })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold"
              >
                <option value={10}>10 phút / ngày (Tối giản)</option>
                <option value={15}>15 phút / ngày (Chuẩn 80/20)</option>
                <option value={25}>25 phút / ngày (Nước rút)</option>
              </select>
            </div>
          </div>

          {/* Focus Topics */}
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-700">
              Chủ đề công sở ưu tiên học trước
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ALL_TOPICS.map((t) => {
                const active = profile.focusTopics.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTopic(t)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-800'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />} {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Backup & Restore */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
            <p className="text-xs font-bold text-slate-800">Sao lưu & Khôi phục dữ liệu học</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Download className="h-3.5 w-3.5" /> Xuất JSON
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Upload className="h-3.5 w-3.5" /> Nhập sao lưu
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".json"
                onChange={handleFileChange}
                className="hidden"
              />

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Xóa tiến độ
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Xác nhận xóa sạch
                </button>
              )}
            </div>
            {statusMsg && <p className="text-xs font-medium text-emerald-700">{statusMsg}</p>}
          </div>

          {/* Quiet Optional AI Add-on */}
          <div className="rounded-xl border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setShowAiSection(!showAiSection)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-bold text-slate-700"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-slate-500" />
                Trợ lý AI mở rộng (Tùy chọn — không bắt buộc)
              </span>
              {showAiSection ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {showAiSection && (
              <div className="border-t border-slate-100 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-600">
                  {aiCfg
                    ? `Đang kết nối: ${aiCfg.providerLabel} (${aiCfg.model})`
                    : 'Chưa gắn API key. Có thể gắn nếu muốn sinh thêm đề hoặc chấm bài nâng cao.'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAiModal();
                  }}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-bold text-slate-800 hover:bg-slate-100"
                >
                  {aiCfg ? 'Quản lý Key AI' : 'Gắn Key AI'}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3.5 rounded-b-2xl">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700"
          >
            Đóng
          </button>
          <button
            onClick={handleSave}
            className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            Lưu thay đổi
          </button>
        </div>
      </div>
    </div>
  );
};
