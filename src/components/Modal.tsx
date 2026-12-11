import { X } from "lucide-react";
import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { useSettings } from "../context/SettingsContext";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Native dialog: the browser traps focus, handles Escape and returns focus to the opener. */
export function Modal({ title, onClose, children }: ModalProps) {
  const { t } = useSettings();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // A layout effect cleans up while the dialog is still in the document, so focus can return.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  function handleClose() {
    // StrictMode closes and reopens the dialog at once; that late event must not close it.
    if (!ref.current?.open) onClose();
  }

  return (
    <dialog ref={ref} className="modal" aria-labelledby={titleId} onClose={handleClose}>
      <div className="modal__head">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="icon-button" aria-label={t("close")} onClick={onClose}>
          <X aria-hidden />
        </button>
      </div>
      {children}
    </dialog>
  );
}
