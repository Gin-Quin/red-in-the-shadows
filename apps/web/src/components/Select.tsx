import {
  autoUpdate,
  computePosition,
  flip,
  offset,
  shift,
  size,
} from "@floating-ui/dom";
import { $, $$, For, useEffect, useMemo } from "@gin-quin/voby";
import "./select.css";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  placeholder: string;
  options: () => readonly SelectOption[];
  value?: () => string | undefined;
  onSelect: (value: string) => void;
  /** Couleur du liseré, de la liste et de l’option survolée. */
  tone?: "cyan" | "red";
}

export function Select({
  label,
  placeholder,
  options,
  value,
  onSelect,
  tone = "cyan",
}: SelectProps) {
  const id = `select-${crypto.randomUUID()}`;
  const choices = useMemo(options);
  const selected = useMemo(() =>
    choices().find((option) => option.value === value?.()),
  );
  const open = $(false);
  const highlighted = $<string>();
  const active = useMemo(() => {
    const index = choices().findIndex(
      (option) => option.value === highlighted(),
    );
    return index >= 0 ? index : 0;
  });
  const optionId = (index: number) => `${id}-${index}`;
  let trigger: HTMLButtonElement;
  let list: HTMLDivElement;
  let prefix = "";
  let lastTyped = 0;

  useEffect(() => {
    if (!open()) return;
    return autoUpdate(trigger, list, () => {
      void computePosition(trigger, list, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          offset(4),
          flip({ padding: 4 }),
          size({
            padding: 4,
            apply({ availableHeight, rects }) {
              list.style.width = `${rects.reference.width}px`;
              list.style.maxHeight = `min(18rem, ${Math.max(0, availableHeight)}px)`;
            },
          }),
          // Une liste plus large que son bouton reste dans l’écran.
          shift({ padding: 4 }),
        ],
      }).then(({ x, y }) =>
        Object.assign(list.style, { left: x + "px", top: y + "px" }),
      );
    });
  });
  useEffect(() => {
    if (!open()) return;
    if (!choices().length) {
      list.hidePopover();
      return;
    }
    document
      .getElementById(optionId(active()))
      ?.scrollIntoView({ block: "nearest" });
  });

  function choose(option: SelectOption) {
    list.hidePopover();
    trigger.focus({ preventScroll: true });
    onSelect(option.value);
  }

  function keydown(event: KeyboardEvent) {
    const items = choices();
    if (!items.length || event.ctrlKey || event.metaKey || event.altKey) return;
    const wasOpen = list.matches(":popover-open");
    const { key } = event;
    if (key === "Tab" || key === "Escape") {
      if (wasOpen) list.hidePopover();
      if (wasOpen && key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
      }
      return;
    }
    if (key === "Enter" || key === " ") {
      if (wasOpen) {
        event.preventDefault();
        choose(items[active()]!);
      }
      return;
    }

    if (
      !["ArrowDown", "ArrowUp", "Home", "End"].includes(key) &&
      key.length !== 1
    )
      return;
    event.preventDefault();
    if (!wasOpen) list.showPopover();
    let index = active();
    if (key === "Home") index = 0;
    else if (key === "End") index = items.length - 1;
    else if (key === "ArrowDown" || key === "ArrowUp") {
      if (wasOpen)
        index = Math.min(
          items.length - 1,
          Math.max(0, index + (key === "ArrowDown" ? 1 : -1)),
        );
      else if (!selected() && key === "ArrowUp") index = items.length - 1;
    } else {
      const now = performance.now();
      prefix = (now - lastTyped < 600 ? prefix : "") + key.toLocaleLowerCase();
      lastTyped = now;
      const match = items.findIndex((option) =>
        option.label.toLocaleLowerCase().startsWith(prefix),
      );
      if (match >= 0) index = match;
    }
    highlighted(items[index]!.value);
  }

  return (
    <div class="select" data-tone={tone}>
      <button
        type="button"
        role="combobox"
        class="select-trigger"
        aria-label={label}
        aria-controls={id}
        aria-expanded={open}
        aria-activedescendant={() =>
          open() && choices().length ? optionId(active()) : undefined
        }
        disabled={() => !choices().length}
        ref={(element) => {
          trigger = element;
          trigger.setAttribute("popovertarget", id);
        }}
        onKeyDown={keydown}
        onBlur={() => list.hidePopover()}
      >
        <span>{() => selected()?.label ?? placeholder}</span>
      </button>
      <div
        id={id}
        role="listbox"
        aria-label={label}
        class="select-options"
        popover="auto"
        ref={(element) => {
          list = element;
          list.addEventListener("beforetoggle", (event) => {
            const opening = event.newState === "open";
            if (opening) {
              highlighted(selected()?.value);
              prefix = "";
            }
            open(opening);
          });
        }}
        onMouseDown={(event) => event.preventDefault()}
      >
        <For values={choices}>
          {(option, index) => (
            <div
              role="option"
              id={() => optionId($$(index))}
              aria-selected={() => option.value === selected()?.value}
              data-active={() => (active() === $$(index) ? "true" : undefined)}
              onPointerMove={(event) => {
                if (event.pointerType === "mouse") highlighted(option.value);
              }}
              onClick={() => choose(option)}
            >
              {option.label}
            </div>
          )}
        </For>
      </div>
    </div>
  );
}
