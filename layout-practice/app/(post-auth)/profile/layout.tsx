export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>
  <h3>This is custom profile layout</h3>
  {children}
  </>;
}