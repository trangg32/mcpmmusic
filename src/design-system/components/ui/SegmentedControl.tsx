import { cn } from "@/design-system/utils/cn";

export interface SegmentedControlOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: readonly SegmentedControlOption<T>[];
  className?: string;
}

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      className={cn(
        "flex gap-1 rounded-lg bg-[#f6f6f6] p-1",
        className,
      )}
      role="tablist"
    >
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex-1 rounded px-3 py-1.5 text-[15px] font-medium leading-6 transition-colors",
              isActive
                ? "bg-text-secondary text-white shadow-sm"
                : "text-text-primary",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
