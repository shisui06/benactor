"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@radix-ui/react-popover";
import { Button } from "@workspace/ui/components/button";
import { Calendar } from "@workspace/ui/components/calendar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MouseEvent, useEffect, useState } from "react";

interface MonthSelectorProps {
  onMonthChange: (date: Date) => void;
  onTitleClick: () => void;
}

export function MonthSelector({ onMonthChange, onTitleClick }: MonthSelectorProps) {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selected, setSelected] = useState<Date | undefined>(new Date());
  const [isOpen, setIsOpen] = useState(false)
  const handlePreviousMonth = (event: MouseEvent) => {
    if(isOpen) event.preventDefault()
    setCurrentDate(prev => new Date(prev.setMonth(prev.getMonth() - 1)));
  };

  const handleNextMonth = (event: MouseEvent) => {
    if(isOpen) event.preventDefault()
    setCurrentDate(prev => new Date(prev.setMonth(prev.getMonth() + 1)));
  };

  useEffect(() => {
    onMonthChange(currentDate);
  }, [currentDate, onMonthChange]);

  const monthName = currentDate.toLocaleString('fr-FR', { month: 'long' });
  const capitalizedMonthName = monthName.charAt(0).toUpperCase() + monthName.slice(1);
  const year = currentDate.getFullYear();
  const monthTitle = `${capitalizedMonthName} ${year}`;

  return (
    <Popover onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="flex items-center justify-between w-full" >
          <Button variant="ghost" size="sm" onClick={handlePreviousMonth} className="p-1">
            <ChevronLeft className="h-3 w-3" />
          </Button>
            <h2 
              className="text-lg font-semibold text-center whitespace-nowrap cursor-pointer"
              onClick={onTitleClick}
            >
              {monthTitle}
            </h2>
          <Button variant="ghost" size="sm" onClick={handleNextMonth} className="p-1">
            <ChevronRight className="h-3 w-3" />
          </Button>
        </div>
      </PopoverTrigger>
      <PopoverContent>
        <Calendar
          mode="single"
          selected={selected}
          onSelect={setSelected}
          month={currentDate}
          footer={
            selected? `Selected: ${selected.toLocaleDateString()}` : "Pick a day."
          }
          className="rounded-md border bg-black text-white text-sm w-fit"
        />
      </PopoverContent>
    </Popover>
  );
}