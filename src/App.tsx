import List from "./List"
import Item from "./Item"
import { useState } from "react"
import type { PostItem } from "./types"

export default function App() {
    const [data, setData] = useState<PostItem[]>([
        { id: 1, content: "Hello, World!", name: "Alice" },
        { id: 2, content: "React is fun.", name: "Bob" },
        { id: 3, content: "Yay, interesting.", name: "Chris" },
    ])

    const remove = (id: number) => {
        setData(data.filter((item) => item.id !== id))
    }

    return (
        <div style={{ maxWidth: 600, margin: "20px auto" }}>
            <h1>Nexus</h1>
            <List>
                {data.map((item) => {
                    return <Item key={item.id} item={item} remove={remove} />
                })}
            </List>
        </div>
    )
}
