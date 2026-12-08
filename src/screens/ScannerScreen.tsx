import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CameraOff,
  CheckCircle2,
  RefreshCw,
  Upload,
} from 'lucide-react';
import { SampleItemIllustration, WasteBinIllustration } from '../components/EcoIllustrations';
import { useEco, WASTE_BINS, WASTE_SAMPLES } from '../context/EcoContext';
import { WasteGroupId, WasteSample } from '../types/eco';

export function ScannerScreen() {
  const { recordValidSort, pushToast } = useEco();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [selectedSample, setSelectedSample] = useState<WasteSample | null>(null);
  const [selectedBinId, setSelectedBinId] = useState<WasteGroupId | null>(null);
  const [turnCompleted, setTurnCompleted] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraActive]);

  const handleOpenCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        'Trình duyệt hoặc thiết bị hiện tại không hỗ trợ camera. Bạn vẫn có thể tải ảnh lên hoặc chọn 4 mẫu có sẵn.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setUploadedPreviewUrl(null);
      setCameraActive(true);
    } catch {
      setCameraError(
        'Không thể mở camera do chưa được cấp quyền hoặc không tìm thấy thiết bị. Bạn vẫn có thể tải ảnh lên hoặc dùng 4 mẫu thử ngay.'
      );
    }
  };

  const handleUploadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setCameraError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSelectSample = (sample: WasteSample) => {
    setSelectedSample(sample);
    setSelectedBinId(null);
    setTurnCompleted(false);
  };

  const handleStartNewTurn = () => {
    setSelectedSample(null);
    setSelectedBinId(null);
    setTurnCompleted(false);
  };

  const handleConfirmDispose = () => {
    if (!selectedSample || turnCompleted) return;
    if (!selectedBinId) {
      pushToast('error', 'Vui lòng chọn thùng rác phù hợp trước khi xác nhận.');
      return;
    }
    if (selectedBinId !== selectedSample.binId) {
      pushToast(
        'error',
        `Chưa đúng thùng rồi! ${selectedSample.name} cần bỏ vào ${selectedSample.binName}.`
      );
      return;
    }

    recordValidSort(selectedSample);
    setTurnCompleted(true);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left column: Preview Frame + Controls + 4 Samples */}
        <section className="space-y-5 lg:col-span-6">
          <div className="rounded-3xl border border-[#DCECE1] bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#112A1F]">Khung xem trước & Quét mẫu</h2>
              <span className="text-xs font-semibold text-[#0B8A49]">Nhận diện mô phỏng</span>
            </div>

            {/* Preview Box */}
            <div className="relative mt-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#D4EADF] bg-[#EFFBF3]">
              {cameraActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />
              ) : uploadedPreviewUrl ? (
                <img
                  src={uploadedPreviewUrl}
                  alt="Ảnh rác tải lên để xem trước"
                  className="h-full w-full object-contain bg-[#ECF8F0]"
                  referrerPolicy="no-referrer"
                />
              ) : selectedSample ? (
                <div className="flex flex-col items-center justify-center p-6 text-center">
                  <SampleItemIllustration sampleId={selectedSample.id} className="h-28 w-28 drop-shadow-sm" />
                  <p className="mt-3 text-base font-bold text-[#112A1F]">{selectedSample.name}</p>
                  <p className="mt-1 text-xs font-medium text-[#4F6B5D]">
                    Nhận diện mô phỏng · {selectedSample.material}
                  </p>
                </div>
              ) : (
                <div className="max-w-xs px-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0B8A49] shadow-sm">
                    <Camera className="h-7 w-7" />
                  </div>
                  <p className="mt-3 text-sm font-medium text-[#344F41]">
                    Mở camera, tải ảnh lên để xem trước hoặc chọn 1 trong 4 mẫu bên dưới để thử ngay.
                  </p>
                </div>
              )}
            </div>

            {cameraError && (
              <div className="mt-3 rounded-xl border border-[#FDE08A] bg-[#FFFBEB] px-3.5 py-2.5 text-xs leading-relaxed text-[#92400E]">
                {cameraError}
              </div>
            )}

            {(cameraActive || uploadedPreviewUrl) && (
              <p className="mt-3 text-xs text-[#4F6B5D]">
                Camera và ảnh tải lên đang ở chế độ xem trước khi chưa kết nối AI thật. Hãy chọn mẫu bên dưới để thực hành phân loại và nhận +10 ECO.
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              {!cameraActive ? (
                <button
                  type="button"
                  onClick={handleOpenCamera}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#0B9850] bg-white px-4 py-2 text-sm font-semibold text-[#0B8A49] transition-colors hover:bg-[#EFFBF3] whitespace-nowrap"
                >
                  <Camera className="h-4 w-4 shrink-0" />
                  <span>Mở camera</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DC2626] bg-white px-4 py-2 text-sm font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2] whitespace-nowrap"
                >
                  <CameraOff className="h-4 w-4 shrink-0" />
                  <span>Tắt camera</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#D4E6DA] bg-white px-4 py-2 text-sm font-semibold text-[#112A1F] transition-colors hover:bg-[#F3FAF5] whitespace-nowrap"
              >
                <Upload className="h-4 w-4 shrink-0 text-[#0B8A49]" />
                <span>Tải ảnh lên</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadChange}
                className="hidden"
                aria-label="Tải ảnh rác lên để xem trước"
              />
            </div>
          </div>

          {/* 4 Sample Items */}
          <div className="rounded-3xl border border-[#DCECE1] bg-white p-5 shadow-xs sm:p-6">
            <h3 className="text-base font-bold text-[#112A1F]">4 mẫu rác thử ngay</h3>
            <p className="mt-0.5 text-xs text-[#546B5F]">
              Chọn một vật phẩm mẫu để xem phân tích và thực hành bỏ vào đúng thùng
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WASTE_SAMPLES.map((sample) => {
                const isSelected = selectedSample?.id === sample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#0B9850] bg-[#E8FAEE] shadow-xs'
                        : 'border-[#DCECE1] bg-white hover:border-[#22C55E] hover:bg-[#F5FCF7]'
                    }`}
                  >
                    <SampleItemIllustration sampleId={sample.id} className="h-12 w-12 shrink-0" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#112A1F]">{sample.name}</p>
                      <p className="truncate text-xs text-[#546B5F]">{sample.groupName}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right column: Simulated Recognition Result + Choose Bin + Confirm */}
        <section className="space-y-5 lg:col-span-6">
          <div className="rounded-3xl border border-[#DCECE1] bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#112A1F]">Kết quả phân tích mẫu</h2>
              <span className="text-xs font-semibold text-[#0B8A49]">Nhận diện mô phỏng</span>
            </div>

            {selectedSample ? (
              <div className="mt-4 space-y-5">
                <div className="eco-mission-gradient rounded-2xl border border-[#FDE08A] p-4">
                  <p className="text-base font-bold text-[#112A1F]">
                    {selectedSample.name} → {selectedSample.binName}
                  </p>
                  <dl className="mt-3 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#546B5F]">Tên vật</dt>
                      <dd className="font-bold text-[#112A1F]">{selectedSample.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#546B5F]">Chất liệu</dt>
                      <dd className="font-bold text-[#112A1F]">{selectedSample.material}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#546B5F]">Nhóm rác</dt>
                      <dd className="font-bold text-[#112A1F]">{selectedSample.groupName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#546B5F]">Thùng phù hợp</dt>
                      <dd className="font-bold text-[#0A8A4B]">{selectedSample.binName}</dd>
                    </div>
                  </dl>
                  <div className="mt-3 border-t border-[#F5DF9A] pt-3">
                    <p className="text-xs font-semibold text-[#546B5F]">Hướng dẫn ngắn</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#243B2F]">
                      {selectedSample.guide}
                    </p>
                  </div>
                </div>

                {/* Bin Selection */}
                <div>
                  <h3 className="text-sm font-bold text-[#112A1F]">
                    Bước 2: Chọn thùng rác phù hợp
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {WASTE_BINS.map((bin) => {
                      const isChosen = selectedBinId === bin.id;
                      return (
                        <button
                          key={bin.id}
                          type="button"
                          disabled={turnCompleted}
                          onClick={() => setSelectedBinId(bin.id)}
                          className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                            isChosen
                              ? 'border-[#0B9850] bg-[#E8FAEE] shadow-xs'
                              : 'border-[#DCECE1] bg-white hover:border-[#22C55E] hover:bg-[#F5FCF7]'
                          } ${turnCompleted ? 'cursor-not-allowed opacity-70' : ''}`}
                        >
                          <WasteBinIllustration binId={bin.id} className="h-12 w-10 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-bold leading-snug text-[#112A1F]">
                              {bin.name}
                            </p>
                            <p className="mt-0.5 text-xs text-[#546B5F]">{bin.description}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Confirm / New Turn */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    disabled={turnCompleted}
                    onClick={handleConfirmDispose}
                    className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold transition-all whitespace-nowrap ${
                      turnCompleted
                        ? 'cursor-not-allowed bg-[#D7EAE0] text-[#4C6B5A]'
                        : 'bg-gradient-to-r from-[#0B9850] to-[#12AC5E] text-white shadow-[0_6px_16px_rgba(12,154,82,0.26)] hover:brightness-95'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      {turnCompleted
                        ? 'Đã cộng +10 ECO cho lượt này'
                        : 'Xác nhận đã bỏ rác (+10 ECO)'}
                    </span>
                  </button>

                  {turnCompleted && (
                    <button
                      type="button"
                      onClick={handleStartNewTurn}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#0B9850] bg-white px-4 py-2.5 text-sm font-bold text-[#0B8A49] transition-colors hover:bg-[#EFFBF3] whitespace-nowrap"
                    >
                      <RefreshCw className="h-4 w-4 shrink-0" />
                      <span>Bắt đầu lượt mới</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-[#C7E6D2] bg-[#F4FBF6] p-8 text-center">
                <p className="text-sm font-medium text-[#395547]">
                  Chưa có mẫu nào được chọn. Hãy bấm chọn một trong 4 mẫu rác bên trái (ví dụ: Chai nhựa PET) để bắt đầu phân loại.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
