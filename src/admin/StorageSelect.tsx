import { useState } from "react";
import { CUSTOM_STORAGE, STORAGE_OPTIONS, storageAfterChoice, storageChoiceFor } from "../lib/storageChoices";

/**
 * Storage: a dropdown of the usual capacities (64 GB … 1 TB) plus Custom, which opens a text box for any other
 * capacity. The value is plain text, exactly like the text box it replaces; a stored value that is not one of the
 * options is shown under Custom unchanged.
 */
export function StorageSelect({
  value,
  onChange,
  label,
  disabled,
  className,
  emptyLabel = "Select",
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  disabled?: boolean;
  className?: string;
  emptyLabel?: string;
}) {
  const [customOpen, setCustomOpen] = useState(false);
  const choice = storageChoiceFor(value, customOpen);
  return (
    <span className="storage-select">
      <select
        className={className}
        aria-label={label}
        value={choice}
        disabled={disabled}
        onChange={(event) => {
          setCustomOpen(event.target.value === CUSTOM_STORAGE);
          onChange(storageAfterChoice(value, event.target.value));
        }}
      >
        <option value="">{emptyLabel}</option>
        {STORAGE_OPTIONS.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
        <option value={CUSTOM_STORAGE}>Custom…</option>
      </select>
      {choice === CUSTOM_STORAGE && (
        <input className={className} aria-label={`${label} (custom)`} value={value} disabled={disabled} placeholder="e.g. 2 TB" onChange={(event) => onChange(event.target.value)} />
      )}
    </span>
  );
}
