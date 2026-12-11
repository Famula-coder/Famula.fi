"use client";
import type { CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';

export interface RegionOption {
  href: string;
  name: string;
}

interface Props {
  options: RegionOption[];
  placeholder?: string;
  className?: string;
  /** Korvaa oletustyylin kokonaan. */
  style?: CSSProperties;
  chevron?: boolean;
}

const DEFAULT_STYLE: CSSProperties = { appearance: 'none', paddingRight: '2.5rem', cursor: 'pointer', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '1rem', fontWeight: '600', height: '100%', minHeight: '3.2rem' };

/** Alueen valinta, joka vie valitun alueen sivulle. */
const RegionSelect = ({ options, placeholder = 'Valitse alueesi...', className = 'btn btn-primary', style = DEFAULT_STYLE, chevron = true }: Props) => {
  const router = useRouter();
  return (
    <div style={{ position: 'relative', width: style.width }}>
      <select
        aria-label="Valitse alueesi ja siirry alueen sivulle"
        className={className}
        style={style}
        onChange={(event) => { if (event.target.value) router.push(event.target.value); }}
        defaultValue=""
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option.href} value={option.href} style={{ color: 'black' }}>{option.name}</option>
        ))}
      </select>
      {chevron && <ChevronDown size={18} style={{ position: 'absolute', right: '1.2rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'white' }} />}
    </div>
  );
};

export default RegionSelect;
