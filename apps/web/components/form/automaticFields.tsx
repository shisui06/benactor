'use client'

import { useCallback, useEffect, useRef, useState } from "react";
import { FieldErrors, FieldValues, useFormContext, useFormState} from "react-hook-form";
import { Button } from "@workspace/ui/components/button";
import { Field, EmptyFields, FieldSettings, FieldOnChangeCallback } from "./formFields";
import { SubmitButton } from "./SubmitButton";

type ZodFieldsProps = {
   sections: {
    fields: FieldSettings[]
   }[]
}

export function AutomaticFields({ sections }: ZodFieldsProps) {
    const [section, setSection] = useState(0);
    const [maxFields, setMaxFields] = useState(0);
    const errorsRef = useRef<FieldErrors<FieldValues>>({});
    const validationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const { errors } = useFormState();
    const { trigger } = useFormContext();

    const triggerPageValidation = useCallback((name?: string) => {
        if(name){
            trigger(name)
        }else{
            trigger()
        }
    }, [trigger])

    const handlePageOnChange =  (name: string, cb: () => void): void => {
        if(validationTimeoutRef.current){
            clearTimeout(validationTimeoutRef.current)
        }
        validationTimeoutRef.current = setTimeout(() => {
            // Ignore the name for now and validate all fields
            // triggerPageValidation(name)
            triggerPageValidation()
        }, 100)
        cb()
    }

    const handleNextPage = () => {
        setSection((prev) => Math.min(sections.length-1, prev + 1) )
    }

    const handlePrevPage = () => {
        setSection((prev) => Math.max(0, prev -1) )
    }

    // INIT STATE
    useEffect(() => {
        // triggerPageValidation()
    }, [triggerPageValidation])
    
    // Define section settings
    useEffect(() => {
        // Find the biggest number of fields in the pages
        let currMax = 0;
        sections.forEach(section => {
            if(currMax < section.fields.length){
               currMax = section.fields.length
            }
        })
        setMaxFields(currMax)
    }, [sections])

    useEffect(() => {
        errorsRef.current = errors;
    }, [errors])

    return <>
        { sections.map(( _, i) => {
            return <FieldsSection key={i} visible={section===i} fields={_.fields} maxFields={maxFields} onChange={handlePageOnChange} />
            })
        }      
        <div className="flex flex-row w-full justify-between items-center capitalize" 
            style={{
                display: sections.length > 1 ? "flex" : "none"
            }}
        >
            <Button onClick={handlePrevPage} disabled={section<=0}> &lt;</Button>
            <FormSectionIndicator section={section} sectionLimit={sections.length} />
            <Button onClick={handleNextPage} disabled={section>=sections.length-1}>&gt;</Button>
        </div>
        <SubmitButton >
            Submit
        </SubmitButton>
    </>
}

const FormSectionIndicator = ({section, sectionLimit = 0}: {section: number, sectionLimit: number}) => {
    return (
        <div className="flex flex-row gap-2 items-center justify-center w-full h-full">
            { sectionLimit > 1 && (
                Array(sectionLimit).fill(0).map((_, i) => (
                    <div key={i} className="relative flex justify-center items-center w-5 h-5">
                        <div className="w-2/3 h-2/3 border m-auto p-[3px] border-gray-400 rounded-full transition-all" style={{
                            width: section === i ? "100%" : "",
                            height: section === i ? "100%" : "",
                        }}>
                            <div className="w-full h-full bg-gray-800 rounded-full transition-all"
                                style={{
                                    opacity: section === i ? 1 : 0.5,
                                }}
                            />
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}

const FieldsSection = ({ visible, fields, maxFields, onChange }: { visible: boolean, fields?: FieldSettings[], maxFields: number, onChange: FieldOnChangeCallback }) => {  
    return (
        <div className="relative w-full flex flex-col gap-4" style={{display: visible ? "flex" : "none"}}>
            {fields?.map((fieldSettings: FieldSettings ) => 
                <Field key={fieldSettings.name} fieldSettings={fieldSettings} onChange={onChange} />
            )}
            <EmptyFields amount={maxFields - (fields?.length ?? 0)} />
        </div>
    )
}