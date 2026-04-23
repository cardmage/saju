'use client';

export function ShareButton() {
  function handleShare() {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert('URL이 복사되었습니다!');
  }

  return (
    <button
      onClick={handleShare}
      className="inline-block bg-stone-100 text-stone-800 py-3 px-6 rounded-lg font-medium hover:bg-stone-200 transition-colors"
    >
      URL 공유하기
    </button>
  );
}
