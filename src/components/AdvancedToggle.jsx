export default function AdvancedToggle({ checked, onChange }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm select-none cursor-pointer">
      <input
        type="checkbox"
        className="h-4 w-4 accent-brand-600"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      Advanced details
    </label>
  );
}
