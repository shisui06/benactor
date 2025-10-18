export default async function Page({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const slug = (await params).orgId;
  return <div>My org: {slug}</div>;
}
