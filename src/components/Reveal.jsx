import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Reveal({ children, className = '', as: Tag = 'div', ...props }) {
  const ref = useScrollReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}
