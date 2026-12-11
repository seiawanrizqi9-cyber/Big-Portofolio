import HeroContent from "./HeroContent";
import HeroActions from "./HeroActions";
import { FadeUp } from "../../ui/fade-up";
import fotoku from "../../../assets/Fotoku.png";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden py-20 lg:py-0"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-6">
        <div className="flex flex-col-reverse items-center justify-between gap-10 lg:flex-row lg:gap-8">
          <div className="max-w-xl">
            <HeroContent />
            <HeroActions />
          </div>

          <FadeUp delay={0.3} className="relative flex flex-shrink-0 justify-center lg:justify-end">
            <div className="relative flex flex-col items-center">
              <img
                src={fotoku}
                alt="Rizqi"
                className="relative z-10 h-auto max-h-[65vh] w-64 object-contain drop-shadow-[0_16px_28px_rgba(255,255,255,0.15)] sm:w-80 lg:max-h-[78vh] lg:w-[420px] xl:w-[460px]"
              />
              <div className="pointer-events-none -mt-5 h-5 w-3/4 rounded-full bg-white/20 blur-xl" />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default Hero;