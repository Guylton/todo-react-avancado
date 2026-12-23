import { useContext } from 'react';
import { TodoContext } from '../context/TodoContext.js';
import TodoItem from './TodoItem.jsx';

export default function TodoList() {
    const { tarefas, filtro, alternarTarefa, removerTarefa } = useContext(TodoContext);

    const tarefasVisiveis = tarefas.filter((tarefa) => {
        if (filtro === 'concluidas') {
            return tarefa.concluida;
        }

        if (filtro === 'pendentes') {
            return !tarefa.concluida;
        }

        return true;
    });

    if (tarefasVisiveis.length === 0) {
        return <p>Nenhuma tarefa para mostrar.</p>;
    }

    return (
        <ul className="todo-list">
            {tarefasVisiveis.map((tarefa) => (
                <TodoItem
                    key={tarefa.id}
                    tarefa={tarefa}
                    aoAlternar={alternarTarefa}
                    aoRemover={removerTarefa}
                />
            ))}
        </ul>
    );
}