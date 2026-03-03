import type { ReactNode } from "react"

type ListProps = {
    children: ReactNode
}

export default function List({ children }: ListProps) {
    return (
        <ul
            style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                border: "1px solid #ddd",
                borderRadius: 8,
                overflow: "hidden",
            }}
        >
            {children}
        </ul>
    )
}
