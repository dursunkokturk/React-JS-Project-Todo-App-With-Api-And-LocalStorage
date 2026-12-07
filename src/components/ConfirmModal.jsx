import { MODAL_TYPES } from '../config/constants';

export default function ConfirmModal({ type, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <p>
          {type === MODAL_TYPES.CLEAR_COMPLETED
            ? 'Tüm Tamamlanan Görevler Silinecek Emin Misiniz'
            : 'Bu Görevi Silmek İstediğinizden Emin Misiniz?'}
        </p>
        <div className="modal-buttons">
          <button className="modal-btn cancel" onClick={onCancel}>Hayır</button>
          <button className="modal-btn confirm" onClick={onConfirm}>Evet</button>
        </div>
      </div>
    </div>
  );
}