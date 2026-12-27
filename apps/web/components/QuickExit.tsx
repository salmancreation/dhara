"use client";
export function QuickExit() {
  return (
    <div className="my-4">
      <button type="button" className="btn w-full bg-danger text-on-danger" onClick={() => { document.body.replaceChildren(); location.replace("https://www.google.com/"); }}>দ্রুত বেরিয়ে যান</button>
      <p className="mt-1 text-sm text-muted">এতে ব্রাউজারের ইতিহাস মোছে না।</p>
    </div>
  );
}
