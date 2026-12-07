import { FILTERS } from '../config/constants';

const LABELS = [
  { value: FILTERS.ALL, label: 'All' },
  { value: FILTERS.ACTIVE, label: 'Active' },
  { value: FILTERS.COMPLETED, label: 'Completed' },
];

export default function Footer({ filter, onFilterChange }) {
  return (
    <footer className="footer">
      <div className="all-active-completed">
        {LABELS.map(({ value, label }) => (
          <h6
            key={value}
            style={{ cursor: 'pointer' }}
            onClick={() => onFilterChange(value)}
            className={filter === value ? 'active-filter' : ''}
          >
            {label}
          </h6>
        ))}
      </div>
      <div className="drag-and-drop-area">
        <h6>Drag and drop to reorder list</h6>
      </div>
    </footer>
  );
}