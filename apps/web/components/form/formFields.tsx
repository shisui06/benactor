import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@workspace/ui/components/form"
import { Input } from "@workspace/ui/components/input"
import Link from "next/link"
import { useFormContext } from "react-hook-form"

export type FieldSettings = {
    name: string
    title?: string
    type?: string
    required?: boolean
    placeholder?: string
    value?: string
    append?: Omit<FieldSettings, 'append'>
}

export type FieldOnChangeCallback = (name: string, cb: () => void) => void

// Type: text, password, email, number, date, etc.
export const DefaultField = ({ fieldSettings, onChange }: { fieldSettings: FieldSettings, onChange: FieldOnChangeCallback }) => {
    const { control } = useFormContext();
    return (
        <FormField
            key={fieldSettings.name}
            control={control}
            name={fieldSettings.name}
            render={({ field }) => (
                <FormItem className="">
                    <div className="flex-1 flex flex-row w-full h-auto gap-2 text-nowrap">
                        <FormLabel className="text-sm capitalize">{fieldSettings.title ?? fieldSettings.name}</FormLabel>
                        <FormMessage className="text-sm truncate">{fieldSettings.required && <span>*</span>}</FormMessage>
                    </div>
                    <FormControl>
                        <Input type={fieldSettings.type ?? "text"} placeholder={fieldSettings.placeholder ?? ""} {...field} onChange={e => onChange( fieldSettings.name, () => field.onChange(e))} />
                    </FormControl>
                </FormItem>
            )}
        />
    )
}

// Type: checkbox
export const CheckboxField = ({ fieldSettings, onChange }: { fieldSettings: FieldSettings, onChange: FieldOnChangeCallback }) => {
    const { control } = useFormContext();
    return (
        <FormField
            key={fieldSettings.name}
            control={control}
            name={fieldSettings.name}
            render={({ field }) => (
                <FormItem className="flex-1 w-full flex flex-row gap-4">
                <FormControl className="w-fit">
                    <Input type={fieldSettings.type ?? "text"} placeholder={fieldSettings.placeholder ?? ""} {...field} onChange={e => onChange(fieldSettings.name, () => field.onChange(e))} />
                </FormControl>
                <div className="flex flex-row w-full h-auto gap-2 text-nowrap">
                        <FormLabel className="text-sm capitalize">{fieldSettings.title ?? fieldSettings.name}</FormLabel>
                        <FormMessage className="text-sm truncate">{fieldSettings.required && <span>*</span>}</FormMessage>
                    </div>
                </FormItem>
            )}
        />
    )
}

// Type: href
export const LinkField = ({ fieldSettings }: { fieldSettings: FieldSettings}) => {
    return (
        <Link href={fieldSettings.value ?? ''} className="text-sm text-gray-600 hover:underline">{fieldSettings.title ?? 'Link'}</Link>

    )
}

export const Field = ({ fieldSettings, onChange }: { fieldSettings: FieldSettings, onChange: FieldOnChangeCallback }) => {
    const getField = (fieldSettings: FieldSettings) => {
        switch(fieldSettings.type){
            case "checkbox":
                return <CheckboxField key={fieldSettings.name} fieldSettings={fieldSettings} onChange={onChange} />
            case "link":
                return <LinkField key={fieldSettings.name} fieldSettings={fieldSettings} />
            default:
                return <DefaultField key={fieldSettings.name} fieldSettings={fieldSettings} onChange={onChange} />
        }
    }

    if(!fieldSettings.append){
        return getField(fieldSettings)
    }else {
        return (
            <div className="grid grid-cols-2 items-center gap-4">
                {getField(fieldSettings)}
                {getField(fieldSettings.append)}
            </div>
        )
    }
}



// EMPTY FIELDS
const EmptyField = () => {
    return (
        <FormItem className="opacity-0 pointer-events-none">
            <div className="flex flex-row w-full h-auto gap-2 text-nowrap">
                <FormLabel className="text-sm capitalize">...</FormLabel>
                <FormMessage className="text-sm truncate">...</FormMessage>
            </div>
            <Input disabled/>
        </FormItem>
    )
}

export const EmptyFields = ({ amount = 0 }: { amount: number }) => {
    return (
        <>
            {amount > 0 && Array(amount).fill(0).map((_, i) => (
                <EmptyField key={i} />
            ))}
        </>
    )
}