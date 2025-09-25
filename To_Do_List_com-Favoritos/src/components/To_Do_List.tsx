import type { To_Do } from "./To_Do";
import { To_Do_Item } from "./To_Do_Item";

interface Props {
    To_Dos: To_Do[];
    toggle: (id: number) => void;
    toggleFavorite: (id: number) => void;
}

export default function To_Do_List({ To_Dos, toggle, toggleFavorite }: Props) {
    return (
        <ul className="list-none p-0 m-0">
            {To_Dos.map((to_do) => (
                <To_Do_Item
                    key={to_do.id}
                    to_do={to_do}
                    toggle={toggle}
                    toggleFavorite={toggleFavorite}
                />
            ))}
        </ul>
    );
}