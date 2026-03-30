import { Phone, Mail, Building2, MapPin } from "lucide-react";

interface Agent {
  name: string;
  title: string;
  nmls: string;
  phone: string;
  email: string;
  photo: string;
}

interface Company {
  name: string;
  logo: string;
  nmls: string;
}

interface FooterProps {
  agent: Agent;
  company: Company;
}

export default function Footer({ agent, company }: FooterProps) {
  return (
    <footer style={{ backgroundColor: "hsl(222.2, 47.4%, 11.2%)" }} className="text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Agent info */}
          <div className="flex flex-col items-center md:items-start">
            <img
              src={agent.photo}
              alt={agent.name}
              className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-white/20"
            />
            <p className="text-lg font-semibold">{agent.name}</p>
            <p className="text-sm text-white/60">{agent.title}</p>
            <p className="text-xs text-white/40 mt-1">NMLS #{agent.nmls}</p>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href={`tel:${agent.phone}`} className="flex items-center gap-2 text-sm hover:text-white/80 transition-colors">
              <Phone className="w-4 h-4" />
              {agent.phone}
            </a>
            <a href={`mailto:${agent.email}`} className="flex items-center gap-2 text-sm hover:text-white/80 transition-colors">
              <Mail className="w-4 h-4" />
              {agent.email}
            </a>
          </div>

          {/* Company */}
          <div className="flex flex-col items-center md:items-start">
            {company.logo && (
              <img
                src={company.logo}
                alt={company.name}
                className="h-10 object-contain mb-3 brightness-0 invert"
              />
            )}
            <div className="flex items-center gap-2 text-sm">
              <Building2 className="w-4 h-4" />
              <span>{company.name}</span>
            </div>
            <p className="text-xs text-white/40 mt-1">NMLS #{company.nmls}</p>
            <div className="flex items-center gap-2 text-sm text-white/60 mt-2">
              <MapPin className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <p className="text-xs text-white/40 leading-relaxed text-center">
            This is not a commitment to lend. All information provided is for illustrative purposes only and is subject to change without notice. Rates, terms, and conditions are subject to credit approval and may change at any time. Contact your loan officer for current rates and terms. {company.name} NMLS #{company.nmls}. Equal Housing Lender.
          </p>
        </div>
      </div>
    </footer>
  );
}
