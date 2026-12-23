import { useContext } from 'react';
import { TodoContext } from '../context/TodoContext.js';

const opcoesFiltro = [
    { valor: 'todas', rotulo: 'Todas' },
    { valor: 'concluidas', rotulo: 'Concluídas' },
    { valor: 'pendentes', rotulo: 'Pendentes' },
];

export default function TodoFilters() {
    const { filtro, setFiltro } = useContext(TodoContext);

    return (
        <div className="todo-filters" role="group" aria-label="Filtrar tarefas">
            {opcoesFiltro.map(({ valor, rotulo }) => (
                <button
                    key={valor}
                    type="button"
                    aria-pressed={filtro === valor}
                    onClick={() => setFiltro(valor)}
                >
                    {rotulo}
                </button>
            ))}
        </div>
    );
}