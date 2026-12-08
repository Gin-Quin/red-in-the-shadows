/** Interrupteur d’un réglage de lecture : « Lecture auto », « Boucle »… */
export function Toggle({
  label,
  title,
  checked,
  set,
}: {
  label: string;
  title: string;
  checked: () => boolean;
  set: (on: boolean) => void;
}) {
  return (
    <label class="toggle" title={title}>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => set(event.currentTarget.checked)}
      />
      {label}
    </label>
  );
}
