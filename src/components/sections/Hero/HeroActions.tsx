import RippleButton from "../../ui/ripple-button";

const HeroActions = () => {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <a
        href="#projects"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <RippleButton className="rounded-xl bg-primary px-6 py-3 font-medium text-background transition hover:scale-105">
          View Projects
        </RippleButton>
      </a>

      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <RippleButton className="rounded-xl border border-border px-6 py-3 font-medium transition hover:bg-accent">
          Contact Me
        </RippleButton>
      </a>
    </div>
  );
};

export default HeroActions;