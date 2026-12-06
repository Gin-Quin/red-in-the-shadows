import { render } from "@gin-quin/voby";
import "./confirm.css";

/** Petite modale de confirmation ; `true` si l’action est confirmée. */
export function confirmAction(message: string, action: string) {
  return new Promise<boolean>((resolve) => {
    const host = document.body.appendChild(document.createElement("div"));
    const dispose = render(
      <dialog
        class="panel confirm"
        onClose={(event) => {
          resolve(event.currentTarget.returnValue === "yes");
          dispose();
          host.remove();
        }}
      >
        <form method="dialog">
          <p>{message}</p>
          <menu>
            <button class="button ghost" value="">
              Annuler
            </button>
            <button class="button" value="yes">
              {action}
            </button>
          </menu>
        </form>
      </dialog>,
      host,
    );
    host.querySelector("dialog")!.showModal();
  });
}
