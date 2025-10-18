import { Header } from "@/components/header";

export default function applicationLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
  return (
    <div className="flex flex-col min-h-screen">          
        <Header />
        <div className="flex-1 flex flex-col w-full h-full">
            {children}
        </div>
    </div>
  )
}