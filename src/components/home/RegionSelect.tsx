"use client";
import { useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';

export interface RegionOption {
  href: string;
  name: string;
}

/** Alueen valinta, joka vie valitun alueen sivulle. */
const RegionSelect = ({ options }: { options: RegionOption[] }) => {
  const router = useRouter();
  return (
    <div style={{ position: 'relative' }}>
      <select
        aria-label="Valitse alueesi ja siirry alueen sivulle"
        className="btn btn-primary"
        style={{ appearance: 'none', paddingRight: '2.5rem', cursor: 'pointer', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '1rem', fontWeight: '600', height: '100%', minHeight: '3.2rem' }}
        onChange={(event) => { if (event.target.value) router.push(event.target.value); }}
        defaultValue=""
      >
        <option value="" disabled>Valitse alueesi...</option>
        {options.map((option) => (
          <option key={option.href} value={option.href}>{option.name}</option>
        ))}
      </select>
      <ChevronDown size={18} style={{ position: 'absolute', right: '1.2rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'white' }} />
    </div>
  );
};

export default RegionSelect;
