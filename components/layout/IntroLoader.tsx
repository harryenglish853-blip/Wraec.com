/**
 * The opening curtain, shown once per browser session.
 * It is pure CSS so it plays (and leaves) even before JavaScript loads;
 * an inline script in <head> marks repeat visits so it is skipped.
 */
export function IntroLoader() {
  return (
    <div aria-hidden className="intro fixed inset-0 z-[100] flex items-center justify-center bg-ink text-ivory">
      <div className="flex flex-col items-center">
        <span className="animate-intro-mark font-serif text-[5.5rem] leading-none font-light md:text-[7.5rem]">Æ</span>
        <span className="animate-intro-line mt-8 block h-px w-24 origin-left bg-gold/80" />
        <span className="animate-intro-word mt-7 font-serif text-sm tracking-[0.42em] text-ivory/80">WRÆC</span>
      </div>
    </div>
  );
}

export const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('wraec.intro')){d.dataset.intro='seen'}else{sessionStorage.setItem('wraec.intro','1');d.dataset.intro='play'}}catch(e){document.documentElement.dataset.intro='play'}`;

/** Delay (seconds) to hold hero entrance animations until the intro lifts. */
export function introDelay() {
  if (typeof document === "undefined") return 0.2;
  return document.documentElement.dataset.intro === "play" ? 2.55 : 0.25;
}
