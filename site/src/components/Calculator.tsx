import { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calculator as CalcIcon,
  Check,
} from 'lucide-react';

interface CalculatorProps {
  agent: {
    name: string;
  };
}

interface FormData {
  goal: string;
  propertyType: string;
  propertyUse: string;
  buyingStage: string;
  workingWithAgent: string;
  purchasePrice: string;
  downPayment: string;
  creditProfile: string;
  workStatus: string;
  latePayments: string;
  foreclosures: string;
  bankruptcies: string;
  firstName: string;
  lastName: string;
  email: string;
  customizations: string;
}

const STEPS: { key: keyof FormData; label: string; type: 'select' | 'input' | 'textarea' | 'name'; options?: string[] }[] = [
  { key: 'goal', label: 'What is your goal?', type: 'select', options: ['Purchase a home', 'Refinance', 'Cash-out refinance', 'Home equity line'] },
  { key: 'propertyType', label: 'Property type?', type: 'select', options: ['Single Family', 'Condo', 'Townhouse', 'Multi-Family'] },
  { key: 'propertyUse', label: 'How will you use this property?', type: 'select', options: ['Primary Residence', 'Second Home', 'Investment'] },
  { key: 'buyingStage', label: 'Where are you in the buying process?', type: 'select', options: ['Just researching', 'Pre-approved', 'Under contract', 'Closing soon'] },
  { key: 'workingWithAgent', label: 'Are you working with a real estate agent?', type: 'select', options: ['Yes', 'No'] },
  { key: 'purchasePrice', label: 'Estimated purchase price?', type: 'input', options: [] },
  { key: 'downPayment', label: 'Down payment percentage?', type: 'input', options: [] },
  { key: 'creditProfile', label: 'Credit score range?', type: 'select', options: ['Excellent (720+)', 'Good (660-719)', 'Fair (620-659)', 'Needs Work (580-619)', 'Below 580'] },
  { key: 'workStatus', label: 'Employment status?', type: 'select', options: ['Employed (W-2)', 'Self-Employed', 'Retired', 'Military/Veteran', 'Other'] },
  { key: 'latePayments', label: 'Any late payments in the last 3 years?', type: 'select', options: ['Yes', 'No'] },
  { key: 'foreclosures', label: 'Any foreclosures in the last 7 years?', type: 'select', options: ['Yes', 'No'] },
  { key: 'bankruptcies', label: 'Any bankruptcies in the last 7 years?', type: 'select', options: ['Yes', 'No'] },
  { key: 'firstName', label: 'Your name', type: 'name', options: [] },
  { key: 'email', label: 'Email address?', type: 'input', options: [] },
  { key: 'customizations', label: 'Any special requests or comments?', type: 'textarea', options: [] },
];

function getRateFromCredit(credit: string): number {
  if (credit.includes('720')) return 6.25;
  if (credit.includes('660')) return 6.75;
  if (credit.includes('620')) return 7.25;
  if (credit.includes('580')) return 7.75;
  return 8.50;
}

function calculateMonthlyPayment(purchasePrice: number, downPaymentPct: number, annualRate: number) {
  const loanAmount = purchasePrice * (1 - downPaymentPct / 100);
  const monthlyRate = annualRate / 100 / 12;
  const n = 360; // 30 years

  // Standard amortization: M = P[r(1+r)^n]/[(1+r)^n - 1]
  const monthlyPI = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);

  // PMI if down payment < 20%
  const monthlyPMI = downPaymentPct < 20 ? (loanAmount * 0.01) / 12 : 0;

  // Property tax at 1.2% annually
  const monthlyTax = (purchasePrice * 0.012) / 12;

  // Insurance at $100/mo
  const monthlyInsurance = 100;

  const totalMonthly = monthlyPI + monthlyPMI + monthlyTax + monthlyInsurance;

  return {
    loanAmount,
    annualRate,
    monthlyPI,
    monthlyPMI,
    monthlyTax,
    monthlyInsurance,
    totalMonthly,
  };
}

export default function Calculator({ agent }: CalculatorProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    goal: '',
    propertyType: '',
    propertyUse: '',
    buyingStage: '',
    workingWithAgent: '',
    purchasePrice: '',
    downPayment: '',
    creditProfile: '',
    workStatus: '',
    latePayments: '',
    foreclosures: '',
    bankruptcies: '',
    firstName: '',
    lastName: '',
    email: '',
    customizations: '',
  });

  const totalSteps = STEPS.length;
  const progressPercent = ((currentStep + 1) / totalSteps) * 100;
  const step = STEPS[currentStep];

  const canAdvance = useMemo(() => {
    if (step.key === 'firstName') {
      return formData.firstName.trim() !== '' && formData.lastName.trim() !== '';
    }
    if (step.key === 'purchasePrice') {
      const val = parseFloat(formData.purchasePrice);
      return !isNaN(val) && val > 0;
    }
    if (step.key === 'downPayment') {
      const val = parseFloat(formData.downPayment);
      return !isNaN(val) && val >= 0 && val <= 100;
    }
    if (step.key === 'email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    }
    if (step.type === 'textarea') return true;
    if (step.type === 'input') return formData[step.key].trim() !== '';
    return formData[step.key] !== '';
  }, [currentStep, formData, step]);

  const quote = useMemo(() => {
    const price = parseFloat(formData.purchasePrice);
    const dp = parseFloat(formData.downPayment);
    if (isNaN(price) || isNaN(dp) || price <= 0) return null;
    const rate = getRateFromCredit(formData.creditProfile);
    return calculateMonthlyPayment(price, dp, rate);
  }, [formData.purchasePrice, formData.downPayment, formData.creditProfile]);

  const handleNext = () => {
    if (currentStep === totalSteps - 1) {
      setSubmitted(true);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4 py-20" style={{ background: 'linear-gradient(135deg, #0f172a, #1e293b)' }}>
        <div className="w-full max-w-2xl bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 text-center">
          <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ backgroundColor: 'hsl(173 80% 40%)' }}>
            <Check className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">
            Thank you {formData.firstName}!
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            {agent.name} will reach out with your personalized quote.
          </p>
          {quote && (
            <div className="bg-white/5 rounded-2xl p-8 mb-8 text-left">
              <h3 className="text-xl font-semibold text-white mb-6">Your Estimated Monthly Payment</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-300">
                  <span>Loan Amount</span>
                  <span className="text-white font-medium">${quote.loanAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Interest Rate</span>
                  <span className="text-white font-medium">{quote.annualRate}%</span>
                </div>
                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex justify-between text-gray-300">
                    <span>Principal & Interest</span>
                    <span className="text-white">${quote.monthlyPI.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Property Tax (1.2%)</span>
                    <span className="text-white">${quote.monthlyTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Insurance</span>
                    <span className="text-white">${quote.monthlyInsurance.toFixed(2)}</span>
                  </div>
                  {quote.monthlyPMI > 0 && (
                    <div className="flex justify-between text-gray-300">
                      <span>PMI</span>
                      <span className="text-white">${quote.monthlyPMI.toFixed(2)}</span>
                    </div>
                  )}
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between">
                    <span className="text-white font-bold text-lg">Total Monthly</span>
                    <span className="font-bold text-2xl" style={{ color: 'hsl(173 80% 40%)' }}>
                      ${quote.totalMonthly.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20" style={{ background: 'linear-gradient(135deg, #0f172a, #1e293b)' }}>
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'hsl(173 80% 40%)' }}>
            <CalcIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Mortgage Calculator</h2>
            <p className="text-gray-400 text-sm">Step {currentStep + 1} of {totalSteps}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-white/10 rounded-full h-2 mb-10">
          <div
            className="h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%`, backgroundColor: 'hsl(173 80% 40%)' }}
          />
        </div>

        {/* Question */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 mb-8">
          <h3 className="text-xl font-semibold text-white mb-6">{step.label}</h3>

          {step.type === 'select' && (
            <div className="grid gap-3 sm:grid-cols-2">
              {step.options?.map((opt) => (
                <button
                  key={opt}
                  onClick={() => updateField(step.key, opt)}
                  className={`px-5 py-4 rounded-xl text-left font-medium transition-all ${
                    formData[step.key] === opt
                      ? 'bg-[hsl(173,80%,40%)] text-white shadow-lg'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {step.type === 'input' && (
            <input
              type={step.key === 'email' ? 'email' : 'number'}
              value={formData[step.key]}
              onChange={(e) => updateField(step.key, e.target.value)}
              placeholder={
                step.key === 'purchasePrice'
                  ? 'e.g. 350000'
                  : step.key === 'downPayment'
                  ? 'e.g. 20'
                  : 'e.g. you@email.com'
              }
              className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[hsl(173,80%,40%)] text-lg"
            />
          )}

          {step.type === 'name' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => updateField('firstName', e.target.value)}
                placeholder="First Name"
                className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[hsl(173,80%,40%)] text-lg"
              />
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => updateField('lastName', e.target.value)}
                placeholder="Last Name"
                className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[hsl(173,80%,40%)] text-lg"
              />
            </div>
          )}

          {step.type === 'textarea' && (
            <textarea
              value={formData.customizations}
              onChange={(e) => updateField('customizations', e.target.value)}
              placeholder="Tell us about any special requirements..."
              rows={5}
              className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[hsl(173,80%,40%)] text-lg resize-none"
            />
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-gray-300 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!canAdvance}
            className="flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90"
            style={{ backgroundColor: 'hsl(173 80% 40%)' }}
          >
            {currentStep === totalSteps - 1 ? 'Get Quote' : 'Next'}
            {currentStep === totalSteps - 1 ? (
              <Check className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
