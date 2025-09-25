import type { To_Do } from "./To_Do";

interface Props {
    to_do: To_Do;
    toggle: (id: number) => void;
    toggleFavorite: (id: number) => void;
}

export function To_Do_Item({ to_do, toggle, toggleFavorite }: Props) {
    return (
        <li className="flex items-center justify-between">
            <label>
                <input
                    type="checkbox"
                    checked={to_do.completo}
                    onChange={() => toggle(to_do.id)}
                />
                {to_do.titulo}
            </label>
            <button
                className={`ml-4 ${to_do.favorito? "text-yellow-500" : "text-gray-500"}`}
                onClick={() => toggleFavorite(to_do.id)}
            >
                {to_do.favorito ? "★" : "☆"}
            </button>
        </li>
    );
}