"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface WhiteInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

const WhiteInput = React.forwardRef<HTMLInputElement, WhiteInputProps>(
  ({ className, type, label, placeholder, ...props }, ref) => {
    const [focused, setFocused] = React.useState(false)
    const [hasValue, setHasValue] = React.useState(false)

    const handleFocus = () => setFocused(true)
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(false)
      setHasValue(e.target.value.length > 0)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(e.target.value.length > 0)
      if (props.onChange) {
        props.onChange(e)
      }
    }

    return (
      <div className="relative">
        <input
          type={type}
          className={cn(
            "flex h-12 w-full rounded-md border border-sage-200 bg-white px-3 py-2 text-sm text-earth-800 placeholder:text-transparent focus:border-sage-400 focus:outline-none focus:ring-2 focus:ring-sage-400/20 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
            className,
          )}
          ref={ref}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          placeholder={focused ? "" : placeholder || label}
          {...props}
        />
        <label
          className={cn(
            "absolute left-3 transition-all duration-200 pointer-events-none font-[family-name:var(--font-dm-sans)]",
            focused || hasValue
              ? "top-2 text-xs text-sage-600 bg-white px-1 -translate-y-1/2"
              : "top-1/2 text-sm text-earth-500 -translate-y-1/2",
          )}
        >
          {label}
        </label>
      </div>
    )
  },
)
WhiteInput.displayName = "WhiteInput"

export { WhiteInput }
