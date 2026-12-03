import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  KeyRound,
  Loader2,
  Sparkles,
  Trash2,
  X,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AiConfig } from '../types';
import { detectAiKey } from '../lib/aiClient';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  aiConfig: AiConfig | null;
  onSaveConfig: (cfg: AiConfig | null) => void;
}

export const AiConnectModal: React.FC<Props> = ({
  isOpen,
  onClose,
  aiConfig,
  onSaveConfig,
}) => {
  const [apiKeyInput, setApiKeyInput] = useState(aiConfig?.apiKey || '');
  const [customBaseUrl, setCustomBaseUrl] = useState(aiConfig?.baseUrl || '');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [statusStep, setStatusStep] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const runAutoDetect = async (keyToTest: string) => {
    const clean = keyToTest.trim();
    if (clean.length < 8) {
      setErrorMsg('Vui lòng dán API Key hợp lệ (ít nhất 8 ký tự).');
      return;
    }

    setDetecting(true);
    setErrorMsg(null);
    setStatusStep('Đang nhận diện nhà cung cấp & quét danh sách model khả dụng...');

    try {
      const res = await detectAiKey(clean, showAdvanced ? customBaseUrl : undefined);
      if (!res.ok || !res.provider || !res.verifiedModel) {
        setErrorMsg(res.error || 'Không thể xác thực API Key này.');
        setStatusStep(null);
        return;
      }

      const nextConfig: AiConfig = {
        apiKey: clean,
        provider: res.provider,
        providerLabel: res.providerLabel || res.provider,
        model: res.fastModel || res.verifiedModel,
        smartModel: res.smartModel || res.verifiedModel,
        fallbackModels: res.fallbackModels || [res.verifiedModel],
        availableModels: res.availableModels || res.fallbackModels || [res.verifiedModel],
        baseUrl: res.baseUrl,
        verifiedAt: new Date().toISOString(),
        latencyMs: res.latencyMs,
        autoMode: true,
      };

      onSaveConfig(nextConfig);
      setStatusStep(
        `Đã kết nối ${nextConfig.providerLabel} · Model ${nextConfig.model} (${res.latencyMs || '—'}ms)`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi kết nối máy chủ AI cục bộ.');
      setStatusStep(null);
    } finally {
      setDetecting(false);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').trim();
    if (pasted.length >= 16) {
      setApiKeyInput(pasted);
      setTimeout(() => runAutoDetect(pasted), 60);
    }
  };

  const handleDisconnect = () => {
    onSaveConfig(null);
    setApiKeyInput('');
    setStatusStep(null);
    setErrorMsg(null);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg animate-pop rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Kết nối AI Tự động (Zero-Config)
              </h2>
              <p className="text-xs text-slate-500">
                Chỉ cần dán API Key — App tự nhận diện AI & tự chọn model tối ưu nhất
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Dán API Key của bạn vào đây
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  onPaste={handlePaste}
                  placeholder="AIza... / sk-... / sk-ant-... / gsk_... / sk-or-..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-9 pr-3 font-mono text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <button
                type="button"
                disabled={detecting}
                onClick={() => runAutoDetect(apiKeyInput)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60"
              >
                {detecting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Đang dò...
                  </>
                ) : (
                  'Tự nhận diện'
                )}
              </button>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              Hỗ trợ tự động: <span className="font-medium text-slate-700">Gemini, OpenAI, Claude, Groq, DeepSeek, OpenRouter, xAI Grok, Mistral</span>. Key chỉ lưu trên trình duyệt của bạn.
            </p>
          </div>

          {/* Live Detection Status */}
          {detecting && statusStep && (
            <div className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs font-medium text-blue-800">
              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-blue-600" />
              <span>{statusStep}</span>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Active Connected Card */}
          {aiConfig && !detecting && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm font-bold text-emerald-950">
                      Đã kết nối: {aiConfig.providerLabel}
                    </p>
                    <p className="text-xs text-emerald-800">
                      Model chính: <span className="font-mono font-semibold">{aiConfig.model}</span>
                      {aiConfig.smartModel && aiConfig.smartModel !== aiConfig.model && (
                        <> · Chuyên sâu: <span className="font-mono font-semibold">{aiConfig.smartModel}</span></>
                      )}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleDisconnect}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa key
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-emerald-800">
                <span className="rounded-md bg-white/80 px-2 py-0.5 font-medium">
                  Auto-Fallback: {aiConfig.fallbackModels.length} model dự phòng
                </span>
                {aiConfig.latencyMs && (
                  <span className="rounded-md bg-white/80 px-2 py-0.5 font-medium">
                    Độ trễ: {aiConfig.latencyMs}ms
                  </span>
                )}
                <span className="rounded-md bg-white/80 px-2 py-0.5 font-medium">
                  {aiConfig.autoMode ? 'Chế độ Tự động chọn model' : 'Đã chọn model thủ công'}
                </span>
              </div>

              {aiConfig.availableModels.length > 1 && (
                <div className="mt-3 border-t border-emerald-200/70 pt-3">
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                    <Cpu className="h-3.5 w-3.5" />
                    Tùy chọn model (nếu muốn đổi thủ công):
                  </label>
                  <select
                    value={aiConfig.autoMode ? '__auto__' : aiConfig.model}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '__auto__') {
                        onSaveConfig({
                          ...aiConfig,
                          autoMode: true,
                          model: aiConfig.fallbackModels[0] || aiConfig.model,
                        });
                      } else {
                        onSaveConfig({
                          ...aiConfig,
                          autoMode: false,
                          model: val,
                          smartModel: val,
                        });
                      }
                    }}
                    className="w-full rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-800 outline-none"
                  >
                    <option value="__auto__">
                      ✨ Tự động chọn model tối ưu nhất ({aiConfig.fallbackModels[0]})
                    </option>
                    {aiConfig.availableModels.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* Optional Custom Endpoint toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700"
            >
              {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              Dùng Proxy / Endpoint tương thích OpenAI riêng (tùy chọn)
            </button>
            {showAdvanced && (
              <input
                type="text"
                value={customBaseUrl}
                onChange={(e) => setCustomBaseUrl(e.target.value)}
                placeholder="https://api.your-proxy.com/v1"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 outline-none focus:border-blue-500"
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3 rounded-b-2xl">
          <span className="text-xs text-slate-500">
            Không có key? App vẫn chạy đầy đủ offline!
          </span>
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Xong
          </button>
        </div>
      </div>
    </div>
  );
};
