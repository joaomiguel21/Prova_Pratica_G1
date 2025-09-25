import type { Dispatch, SetStateAction } from "react"

interface To_Do_Input_Props {
    newTo_Do: string;
    setNewTo_Do: Dispatch<SetStateAction<string>>;
    addTo_Do: () => void;
}

export function To_Do_Input({ newTo_Do, setNewTo_Do, addTo_Do }: To_Do_Input_Props) {
    return (
        <div className="to_do_input">
            <input 
                type="text" 
                value={newTo_Do} 
                onChange={(e) => setNewTo_Do(e.target.value)} 
                placeholder="Adicionar nova tarefa" 
            />
            <button onClick={addTo_Do}>Adicionar</button>
        </div>
    )
}