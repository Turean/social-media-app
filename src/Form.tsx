import { useRef } from "react"

type FormProps = {
    add: (content: string, name: string) => void
}

export default function Form({ add }: FormProps) {
    const contentRef = useRef<HTMLInputElement>(null)
    const nameRef = useRef<HTMLInputElement>(null)

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault()
                if (!contentRef.current || !nameRef.current) return

                const content = contentRef.current.value
                const name = nameRef.current.value

                add(content, name)

                e.currentTarget.reset()
            }}
            style={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                padding: 10,
                borderRadius: 8,
                marginBottom: 20,
                background: "#def",
            }}>
            <input ref={contentRef} type="text" placeholder="Content" style={{ padding: 5 }} />

            <input ref={nameRef} type="text" placeholder="Name" style={{ padding: 5 }} />

            <button
                type="submit"
                style={{
                    padding: 8,
                    background: "#0d6efd",
                    color: "white",
                    border: "0 none",
                }}>
                Post
            </button>
        </form>
    )
}
