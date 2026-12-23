import { useContext, useState } from 'react';
import { TodoContext } from '../context/TodoContext.js';

export default function TodoForm() {
    const { adicionarTarefa } = useContext(TodoContext);
    const [texto, setTexto] = useState('');

    function enviarTarefa(evento) {
        evento.preventDefault();
        adicionarTarefa(texto);
        setTexto('');
    }

    return (
        <form className="todo-form" onSubmit={enviarTarefa}>
            <label htmlFor="nova-tarefa">Nova tarefa</label>
            <input
                id="nova-tarefa"
                type="text"
                value={texto}
                onChange={(evento) => setTexto(evento.target.value)}
                required
            />
            <button type="submit">Adicionar</button>
        </form>
    );
}