import { LoginCard } from "@/features/onboarding/components/loginCard";

type SearchParams= {
    a: 'login' | 'signup',
    t: 'user' | 'organisation'
}

// Query Params ?
// a = action
// t = type
export default async function Page({searchParams}: { searchParams: Promise<SearchParams>}) {
  const { a, t } = await searchParams

  return (
    <div className="flex-1 flex justify-center w-full h-full py-10">
        <LoginCard action={a ?? 'login'} type={t ?? 'user'} />
    </div>
  );
}
