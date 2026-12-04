import './Spinner.scss';

interface SpinnerProps {
  label?: string;
}

function Spinner({ label = 'Завантаження…' }: SpinnerProps) {
  return (
    <div className="spinner" role="status">
      <span className="spinner__circle" aria-hidden="true" />
      <p className="spinner__label">{label}</p>
    </div>
  );
}

export default Spinner;
