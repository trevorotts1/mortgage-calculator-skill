import { Building, ArrowRight } from 'lucide-react';

interface AgentInfo {
  name: string;
  title: string;
  photo: string;
  nmls: string;
  stateLicense: string;
}

interface CompanyInfo {
  name: string;
  logo: string;
  nmls: string;
}

interface HeroContent {
  headline: string;
  subtitle: string;
  backgroundImage: string;
  ctaText: string;
}

interface HeroProps {
  agent: AgentInfo;
  company: CompanyInfo;
  hero: HeroContent;
}

export default function Hero({ agent, company, hero }: HeroProps) {
  return (
    <>
      <style>{`
        @keyframes blob {
          0%, 100% {
            border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
            transform: rotate(0deg) scale(1);
          }
          25% {
            border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
          }
          50% {
            border-radius: 50% 60% 30% 60% / 30% 40% 70% 50%;
            transform: rotate(180deg) scale(1.05);
          }
          75% {
            border-radius: 60% 40% 50% 40% / 60% 50% 40% 60%;
          }
        }
        .blob-animate {
          animation: blob 7s ease-in-out infinite;
        }
      `}</style>

      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${hero.backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom right, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)',
          }}
        />

        {/* Animated blobs */}
        <div
          className="blob-animate absolute top-20 right-20 w-72 h-72 opacity-10"
          style={{ background: 'hsl(173 80% 40%)' }}
        />
        <div
          className="blob-animate absolute bottom-20 left-10 w-56 h-56 opacity-10"
          style={{
            background: 'hsl(173 80% 40%)',
            animationDelay: '2.3s',
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Company logo */}
          {company.logo && (
            <img
              src={company.logo}
              alt={company.name}
              className="mx-auto mb-6 h-12 w-auto opacity-90"
            />
          )}

          {/* NMLS Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
            <Building className="w-4 h-4 text-white/80" />
            <span className="text-sm text-white/80 font-medium tracking-wide">
              NMLS #{agent.nmls}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            {hero.headline}
          </h1>

          {/* Agent name with teal accent */}
          <p className="text-2xl md:text-3xl text-white/90 mb-2">
            with{' '}
            <span
              className="font-semibold"
              style={{ color: 'hsl(173 80% 40%)' }}
            >
              {agent.name}
            </span>
          </p>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
            {hero.subtitle}
          </p>

          {/* CTA Button */}
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{ backgroundColor: 'hsl(173 80% 40%)' }}
          >
            {hero.ctaText}
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </>
  );
}
