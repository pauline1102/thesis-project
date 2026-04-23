import { type ModalType } from "./types/ModalType";
import { useState } from "react";

export const useModalManager = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [version, setVersion] = useState(0);

  return {
    activeModal,
    open: (type: ModalType) => setActiveModal(type),
    close: () => setActiveModal(null),
    refresh: () => {
      setVersion(v => v + 1);
      setActiveModal(null);
    },
    version
  };
};