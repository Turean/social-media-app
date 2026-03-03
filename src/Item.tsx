import type { PostItem } from "./types"

type ItemProps = {
    item: PostItem
    remove: (id: number) => void
}

export default function Item({ item, remove }: ItemProps) {
    return (
        <li
            style={{
                padding: 10,
                borderBottom: "1px solid #ddd",
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
            }}
        >
            <span>
                {item.content} -<b>{item.name}</b>
            </span>
            <button onClick={() => remove(item.id)}>Delete</button>
        </li>
    )
}
