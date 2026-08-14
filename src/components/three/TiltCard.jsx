import useTilt from '../../hooks/useTilt';

/** Wraps any card so it tilts in 3D toward the pointer. */
export default function TiltCard({ children, className = '', max = 9, scale = 1.02, ...rest }) {
  const ref = useTilt({ max, scale });
  return (
    <div ref={ref} className={`tilt ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
