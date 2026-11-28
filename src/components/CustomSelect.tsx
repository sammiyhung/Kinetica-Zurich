import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { playDetentClick } from '../utils/sound';

interface CustomSelectProps {
  id?: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  soundEnabled?: boolean;
  placeholder?: string;
}

export function CustomSelect({
  id,
  label,
  value,
  options,
  onChange,
  soundEnabled = false,
  placeholder = 'Select an option',
}: CustomSelectProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const listboxId = `${controlId}-listbox`;

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(0, options.indexOf(value)),
  );
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const idx = options.indexOf(value);
    if (idx >= 0) {
      setHighlightedIndex(idx);
    }
  }, [value, options]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDownOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      setIsOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDownOutside);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  const handleToggle = () => {
    playDetentClick(soundEnabled);
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (option: string) => {
    playDetentClick(soundEnabled);
    onChange(option);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Escape') {
      if (isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
      }
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else if (options[highlightedIndex]) {
        handleSelect(options[highlightedIndex]);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={controlId}
        className="block text-xs font-medium text-[#141413] mb-2"
      >
        {label}
      </label>

      <button
        id={controlId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-left bg-[#F5F4F0] border flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9381E] ${
          isOpen
            ? 'border-[#D9381E] text-[#141413]'
            : 'border-[#141413]/25 text-[#141413] hover:border-[#141413]/60'
        }`}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#5C5B57] shrink-0 transition-transform duration-150 ${
            isOpen ? 'rotate-180 text-[#D9381E]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 z-40 mt-1 max-h-60 overflow-y-auto bg-[#F5F4F0] border border-[#141413] shadow-[0_12px_28px_-8px_rgba(20,20,19,0.18)] divide-y divide-[#141413]/10"
        >
          {options.map((option, idx) => {
            const isSelected = option === value;
            const isHighlighted = idx === highlightedIndex;

            return (
              <li
                key={option}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onClick={() => handleSelect(option)}
                className={`min-h-[44px] px-3.5 py-2.5 text-sm flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#141413] text-[#F5F4F0]'
                    : isHighlighted
                      ? 'bg-[#EAE8E2] text-[#141413]'
                      : 'text-[#141413] hover:bg-[#EAE8E2]'
                }`}
              >
                <span className="truncate">{option}</span>
                {isSelected && (
                  <Check className="w-3.5 h-3.5 text-[#D9381E] shrink-0" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
