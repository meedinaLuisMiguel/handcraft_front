"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface WhiteTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
}

const WhiteTextarea = React.forwardRef<HTMLTextAreaElement, WhiteTextareaProps>(
  ({ className, label, placeholder, ...props }, ref) => {
    const [focused, setFocused] = React.useState(false)
    const [hasValue, setHasValue] = React.useState(false)

    const handleFocus = () => setFocused(true)
    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setFocused(false)
      setHasValue(e.target.value.length > 0)
    }

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setHasValue(e.target.value.length > 0)
      if (props.onChange) {
        props.onChange(e)
      }
    }

    return (
      <div className="relative">
        <textarea
          className={cn(
            "flex min-h-[120px] w-full rounded-md border border-sage-200 bg-white px-3 py-3 text-sm text-earth-800 placeholder:text-transparent focus:border-sage-400 focus:outline-none focus:ring-2 focus:ring-sage-400/20 disabled:cursor-not-allowed disabled:opacity-50 resize-none transition-all duration-200",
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
            focused || hasValue ? "top-3 text-xs text-sage-600 bg-white px-1" : "top-6 text-sm text-earth-500",
          )}
        >
          {label}
        </label>
      </div>
    )
  },
)
WhiteTextarea.displayName = "WhiteTextarea"

export { WhiteTextarea }
