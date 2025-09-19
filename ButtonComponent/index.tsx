"use client"

type Props = {
   children: React.ReactNode
   type: "button" | "submit" | "reset"
   onClick?: () => void
}

export const ButtonPrimary = ({ children, type, onClick }: Props) => (
   <button type={type} onClick={onClick}
       className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
       {children}
   </button>
)

export const ButtonSuccess = ({ children, type, onClick }: Props) => (
   <button type={type} onClick={onClick}
       className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg">
       {children}
   </button>
)

export const ButtonDanger = ({ children, type, onClick }: Props) => (
   <button type={type} onClick={onClick}
       className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg">
       {children}
   </button>
)
export const ButtonInfo = ({ children, type, onClick }: Props) => (
    <button type={type} onClick={onClick}
        className="px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg">
        {children}
    </button>
 )