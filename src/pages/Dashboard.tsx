import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileCheck2, ChevronRight } from 'lucide-react';
import { DashboardService } from '../services/dashboardService';

interface DashboardCard {
  id: string;
  title: string;
  description: string;
  route: string;
}

const FALLBACK_CARDS: DashboardCard[] = [
  {
    id: 'employer-onboarding',
    title: 'Employer Onboarding',
    description: 'Sign up your entire company for insurance in one simple process.',
    route: '/employer-onboarding',
  },
  {
    id: 'employee-enrollment',
    title: 'Employee Enrollment',
    description: 'Enroll seamlessly in the insurance plans selected by your employer.',
    route: '/employee-enrollment',
  },
  {
    id: 'evidence-of-insurability',
    title: 'Evidence of Insurability',
    description: 'Provide health details to apply for coverage beyond the standard limit.',
    route: '/evidence-of-insurability',
  },
];

export default function Dashboard() {
  const [cards, setCards] = useState<DashboardCard[]>(FALLBACK_CARDS);
  const [welcomeName, setWelcomeName] = useState('John Doe');
  const navigate = useNavigate();
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    const controller = new AbortController();

    DashboardService.getSummary(controller.signal)
      .then((model) => {
        if (controller.signal.aborted) return;
        const shaped: DashboardCard[] = (model.cards ?? []).map((c) => ({
          id: c.productCode,
          title: c.productName,
          description: `${c.totalPolicies} polic${c.totalPolicies === 1 ? 'y' : 'ies'} found.`,
          route: `/policies?product=${c.productCode}`,
        }));
        if (shaped.length > 0) setCards(shaped);
        if (model.userName) setWelcomeName(model.userName);
      })
      .catch(() => {
        // silently keep fallback — UI is already visible
      });

    return () => controller.abort();
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#003681]" style={{ fontFamily: 'Open Sans, sans-serif' }}>

      {/* Dark blue gradient background — no external image dependency */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#001a4d] via-[#003681] to-[#002060]" />

      {/* Decorative circles */}
      <div className="absolute top-[-120px] right-[-120px] w-[500px] h-[500px] rounded-full bg-[#002677] opacity-40" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[350px] h-[350px] rounded-full bg-[#001a4d] opacity-50" />

      {/* Page content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-between py-[40px] px-[16px] md:py-[60px] md:px-[32px]">

        {/* Logo */}
        <div className="flex flex-col items-center gap-[16px]">
          {/* Circular emblem */}
          <div className="w-[90px] h-[90px] md:w-[110px] md:h-[110px] rounded-full border-[2px] border-white flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-[70px] h-[70px] md:w-[86px] md:h-[86px]" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="2" fill="none" />
              <circle cx="50" cy="26" r="8" stroke="white" strokeWidth="1.8" fill="none" />
              <path d="M43 24 Q50 17 57 24" stroke="white" strokeWidth="1.4" fill="none" />
              <line x1="50" y1="34" x2="50" y2="40" stroke="white" strokeWidth="1.8" />
              <path d="M36 46 Q43 40 50 40 Q57 40 64 46" stroke="white" strokeWidth="1.8" fill="none" />
              <path d="M36 46 L33 76 Q50 82 67 76 L64 46" stroke="white" strokeWidth="1.8" fill="none" />
              <path d="M43 46 L41 76" stroke="white" strokeWidth="0.9" fill="none" opacity="0.6" />
              <path d="M50 40 L50 78" stroke="white" strokeWidth="0.9" fill="none" opacity="0.6" />
              <path d="M57 46 L59 76" stroke="white" strokeWidth="0.9" fill="none" opacity="0.6" />
              <path d="M28 78 Q50 88 72 78" stroke="white" strokeWidth="1.8" fill="none" />
              <path d="M36 46 L29 59 L33 63" stroke="white" strokeWidth="1.8" fill="none" />
              <path d="M64 46 L71 59 L67 63" stroke="white" strokeWidth="1.8" fill="none" />
            </svg>
          </div>
          {/* Wordmark */}
          <span
            className="text-white font-bold text-[28px] md:text-[44px] leading-none"
            style={{ letterSpacing: '0.22em' }}
          >
            EQUITABLE
          </span>
        </div>

        {/* Welcome */}
        <div className="flex flex-col items-center">
          <p
            className="text-[26px] md:text-[44px] text-center leading-[1.2]"
            style={{ fontFamily: 'Georgia, Times New Roman, serif', color: '#00d9a6' }}
          >
            <span className="font-normal">Welcome, </span>
            <span className="font-bold">{welcomeName}</span>
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row items-stretch gap-[16px] md:gap-[24px] w-full max-w-[960px] mx-auto">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => navigate(card.route)}
              className="flex flex-row items-end gap-[12px] p-[16px] bg-white border-[3px] border-[#00d9a6] rounded-[6px] w-full md:flex-1 text-left cursor-pointer hover:bg-[#f0fffe] transition-colors"
            >
              <div className="flex flex-col gap-[10px] flex-1">
                <FileCheck2 className="w-[22px] h-[22px] text-[#00d9a6]" />
                <div>
                  <p className="text-[14px] font-semibold text-[#000000] leading-[1.4]">
                    {card.title}
                  </p>
                  <p className="text-[10px] text-[#333333] leading-[1.4] mt-[4px]">
                    {card.description}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-[16px] h-[16px] text-[#00d9a6] shrink-0" />
            </button>
          ))}
        </div>

        {/* Footer */}
        <p
          className="text-[#8899bb] text-[13px] md:text-[15px] text-center tracking-[0.15px]"
        >
          &copy; 2025. ALL RIGHTS RESERVED
        </p>
      </div>
    </div>
  );
}
