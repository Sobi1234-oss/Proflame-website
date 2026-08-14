import useCounter from '../../hooks/useCounter';

/** Animated number that counts up when scrolled into view. */
export default function Counter({ to, suffix = '', className = 'num' }) {
  const [ref, value] = useCounter(to);
  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
