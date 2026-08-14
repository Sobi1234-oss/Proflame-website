import useReveal from '../../hooks/useReveal';

/**
 * Wraps children in a scroll-triggered fade/slide.
 * <Reveal delay={2} variant="from-left">…</Reveal>
 */
export default function Reveal({
  children,
  delay = 0,
  variant = '',
  as: Tag = 'div',
  className = '',
  ...rest
}) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${variant} ${visible ? 'visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay * 0.1}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
