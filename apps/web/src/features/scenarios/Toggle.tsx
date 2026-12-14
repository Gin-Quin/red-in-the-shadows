/** Interrupteur d’un réglage de lecture : « Lecture auto », « Boucle »… */
export function Toggle({
  label,
  title,
  checked,
  set,
  disabled,
}: {
  label: string;
  title: string;
  checked: () => boolean;
  set: (on: boolean) => void;
  disabled?: () => boolean;
}) {
  return (
    <label class="toggle" title={title}>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(event) => set(event.currentTarget.checked)}
      />
      {label}
    </label>
  );
}
