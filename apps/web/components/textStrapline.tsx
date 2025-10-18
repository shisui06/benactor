import { cn } from "@workspace/ui/lib/utils";

export type TextStrapLineProps  = {
    title: string;
    subTitle: string;
    size?: "sm" | "lg";
 }

export function TextStrapLine({title, subTitle, size} : TextStrapLineProps ){
    return (
        <div className={cn("flex flex-row flex-nowrap h-full w-full font-mono text-base leading-none", size === "sm" && "text-sm", size === "lg" && "text-sub-lg")}>
            <div className="flex-1 w-full h-full self-center text-nowrap"><p> {title}</p></div> 
            <div className="w-full h-full self-start">
                <p className='w-full h-full text-sub-sm lowercase'>
                    <span>(</span>
                    <span>{subTitle}</span>
                    <span>)</span>
                </p>
            </div> 
        </div>
    )
}