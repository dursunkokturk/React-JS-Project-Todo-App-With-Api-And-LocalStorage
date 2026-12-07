import { useState } from 'react';
import { MODAL_TYPES } from '../config/constants';

const CLOSED = { open: false, todoId: null, type: null };

export default function useConfirmModal() {
  const [modal, setModal] = useState(CLOSED);

  const askDelete = (todoId) => setModal({ open: true, todoId, type: MODAL_TYPES.SINGLE });
  const askClearCompleted = () =>
    setModal({ open: true, todoId: null, type: MODAL_TYPES.CLEAR_COMPLETED });
  const close = () => setModal(CLOSED);

  return { modal, askDelete, askClearCompleted, close };
}