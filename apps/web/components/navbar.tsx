import { TextStrapLine, TextStrapLineProps } from "./textStrapline"

type NavbarProps = {
    list: Array<Omit<TextStrapLineProps, "size">>
    size?: "sm" | "lg"
}

export function Navbar({ list, size }: NavbarProps) {
    return (
        <div className="relative w-full h-full flex flex-row">
            {list.map((item, index) => (
                <div key={index} className="flex items-center">
                    <TextStrapLine title={item.title} subTitle={item.subTitle} size={size}/>
                    {index < list.length - 1 && <div className="relative w-[1px] mx-4 my-2 bg-black" />}
                </div>
            ))}
        </div>
    )
}