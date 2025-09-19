"use client"

import { KeyboardEvent, ReactNode } from "react"

interface Props {
  value: string
  onChange: (value: string) => void
  type?: string
  className?: string
  id?: string
  required?: boolean
  placeholder?: string
  onKeyUp?: (e: KeyboardEvent<HTMLInputElement>) => void
  readOnly?: boolean
  children?: ReactNode
  label?: string
}

export const InputComponent = ({
  value,
  onChange,
  type = "text",
  className = "",
  id,
  required = false,
  placeholder = "",
  onKeyUp,
}: Props) => {
  return (
    <input
      type={type}
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`text-sm w-full rounded-md p-2 bg-slate-50 border border-secondary focus:border-primary focus:outline-none ${className}`}
      required={required}
      placeholder={placeholder}
      onKeyUp={(e) => {
        if (onKeyUp) onKeyUp(e)
      }}
    />
  )
}

export const InputGroupComponent = ({
  value,
  onChange,
  type = "text",
  className = "",
  id,
  required = false,
  placeholder = "",
  children,
  label,
  onKeyUp,
  readOnly = false,
}: Props) => {
  return (
    <div className="w-full flex flex-col gap-1 my-2">
      <strong className="text-xs font-bold text-slate-500">
        {label}
        {required && <sup className="text-red-600">*</sup>}
      </strong>
      <div className="w-full flex items-center gap-1 bg-white border-slate-500 rounded-md border">
        {children && <div className="px-2">{children}</div>}
        <input
          type={type}
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`text-sm w-full rounded-r-md p-2 bg-white focus:outline-none ${className}`}
          required={required}
          placeholder={placeholder}
          readOnly={readOnly}
          onKeyUp={(e) => {
            if (onKeyUp) onKeyUp(e)
          }}
        />
      </div>
    </div>
  )
}

export const TextGroupComponent = ({
  value,
  onChange,
  className = "",
  id,
  required = false,
  placeholder = "",
  label,
}: Props) => {
  return (
    <div className="w-full flex flex-col gap-1 my-2">
      <strong className="text-xs font-bold text-slate-500">
        {label}
        {required && <sup className="text-red-600">*</sup>}
      </strong>
      <div className="w-full flex items-center gap-1 bg-white border-slate-500 rounded-md border">
        <textarea
          id={id}
          value={value}
          cols={10}
          rows={3}
          onChange={(e) => onChange(e.target.value)}
          className={`text-sm w-full rounded-md p-2 bg-white focus:outline-none ${className}`}
          required={required}
          placeholder={placeholder}
        />
      </div>
    </div>
  )
}
