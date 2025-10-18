const disabledClass = "text-transparent bg-transparent"
const enabledClass = "text-black bg-gray-100"

type TagsProps = {
    list: Array<{ title: string }>
    size?: "sm" | "lg"
    enabled?: boolean
}

export function Tags({
    list,
    size = "sm",
    enabled = true
}: TagsProps) {
    return (
        <div className="flex flex-wrap gap-4">
            {list.map((item, index) => ( 
                <div 
                     key={index}
                     className="flex items-center" >

                        <span
                        className={`
                        rounded-lg px-4 py-2
                        ${enabled ? enabledClass : disabledClass}
                        ${size === "sm" ? "text-sm" : "text-lg"}
                        
                        `}
                >

                    {item.title}
                </span>
            </div>

         ))}

        </div>
     )
     }
    
     export default Tags
