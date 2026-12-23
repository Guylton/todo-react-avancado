import { memo } from 'react';
function TodoItem({ tarefa, aoAlternar, aoRemover }) {
    console.log('Renderizou', tarefa.texto);
    return (
        <li className="todo-item">
            <label>
                <input
                    type="checkbox"
                    checked={tarefa.concluida}
                    onChange={() => aoAlternar(tarefa.id)}
                />
                <span>{tarefa.texto}</span>
            </label>

            <button type="button" onClick={() => aoRemover(tarefa.id)}>
                Remover
            </button>
        </li>
    );
}
export default memo(TodoItem);