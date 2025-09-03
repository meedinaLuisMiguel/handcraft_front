"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface FloatingLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

const FloatingLabelInput = React.forwardRef<HTMLInputElement, FloatingLabelInputProps>(
  ({ className, type, label, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false)
    const [hasValue, setHasValue] = React.useState(false)

    const handleFocus = () => setIsFocused(true)
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false)
      setHasValue(e.target.value !== "")
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(e.target.value !== "")
      props.onChange?.(e)
    }

    const isLabelFloating = isFocused || hasValue

    return (
      <div className="relative">
        <input
          type={type}
          className={cn(
            "flex h-12 w-full rounded-md border border-sage-200 bg-cream-50 px-3 py-2 text-sm text-earth-800 placeholder:text-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:border-sage-400 disabled:cursor-not-allowed disabled:opacity-50 font-[family-name:var(--font-dm-sans)] transition-all duration-200",
            className,
          )}
          ref={ref}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          placeholder={label}
          {...props}
        />
        <label
          className={cn(
            "absolute left-3 text-sm font-[family-name:var(--font-dm-sans)] transition-all duration-200 pointer-events-none",
            isLabelFloating
              ? "top-1 text-xs text-sage-600 bg-cream-50 px-1 -translate-y-1/2"
              : "top-1/2 -translate-y-1/2 text-earth-500",
          )}
        >
          {label}
        </label>
      </div>
    )
  },
)
FloatingLabelInput.displayName = "FloatingLabelInput"

export { FloatingLabelInput }
