type SoyBeanIconProps = {
  className?: string;
};

// One soyabean, for the beans that float and drift around the Products page.
// Flat colours rather than gradients, so any number of them can sit on one page.
export default function SoyBeanIcon({ className }: SoyBeanIconProps) {
  return (
    <svg aria-hidden="true" viewBox="-15 -13 30 26" className={className}>
      <ellipse rx={13.5} ry={11.5} fill="#d9b25f" />
      <ellipse cx={0.8} cy={1.2} rx={11.8} ry={9.6} fill="#ebcf86" />
      <ellipse cx={-4.2} cy={-2.6} rx={4.6} ry={3} fill="#fbecbb" opacity={0.85} />
      {/* The hilum, the small dark eye on the side of every soyabean. */}
      <ellipse cy={-8.2} rx={4.6} ry={1.5} fill="#6b4a1e" opacity={0.7} />
    </svg>
  );
}
