"use client";

import { ChangeEvent, useState } from "react";
import { Popover, PopoverContent } from "@workspace/ui/components/popover";
import { Input } from "@workspace/ui/components/input";
import { PopoverAnchor } from "@radix-ui/react-popover";

type SearchBarProps = {
  children?: React.ReactNode;
  onChange?: (query: string) => void;
};

export default function SearchBar({ onChange, children }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };
  
  const handleOnChange = (e: ChangeEvent<HTMLInputElement> ) => {
    if(!isOpen) handleOpen();
    setSearchQuery(e.target.value);
    if(onChange) onChange(e.target.value);
  };

  return (
    <div className="relative w-72">
      <Popover open={isOpen}>
        <PopoverAnchor>
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={handleOnChange}
            className="h-12 text-lg"
          />
        </PopoverAnchor>

        <PopoverContent className="w-full p-2 shadow-lg" onOpenAutoFocus={(e) => e.preventDefault()} onInteractOutside={handleClose}>
          {children}
        </PopoverContent>
      </Popover>
    </div>
  );
}
