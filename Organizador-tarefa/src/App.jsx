import { useState } from 'react';
import './App.css';

function App() {
    const [descricao, setDescricao] = useState('');
    const [disciplina, setDisciplina] = useState('');
    const [dataEntrega, setDataEntrega] = useState('');
    const [prioridade, setPrioridade] = useState('Baixa');

    // Estado em lista (Array) para guardar varias tarefas
    const [tarefas, setTarefas] = useState([]);
    const [erro, setErro] = useState('');

    // Função para adicionar nova tarefa na lista
    const adicionarTarefa = () => {
        if (!descricao.trim()) {
            setErro('A descrição da tarefa não pode ser vazia!');
            return;
        }

        const novaTarefa = {
            id: Date.now(),
            descricao: descricao.trim(),
            disciplina: disciplina.trim() || 'Geral',
            dataEntrega: dataEntrega,
            prioridade: prioridade,
            concluida: false
        };

        setTarefas([...tarefas, novaTarefa]);
        setDescricao('');
        setDisciplina('');
        setDataEntrega('');
        setPrioridade('Baixa');
        setErro('');
    };

    // Função para alternar o status de concluida da tarefa
    const alternarConcluida = (id) => {
        const tarefasAtualizadas = tarefas.map((t) => {
            if (t.id === id) {
                return { ...t, concluida: !t.concluida };
            }
            return t;
        });
        setTarefas(tarefasAtualizadas);
    };

    // Função para deletar uma tarefa da lista
    const excluirTarefa = (id) => {
        const tarefasFiltradas = tarefas.filter((t) => t.id !== id);
        setTarefas(tarefasFiltradas);
    };

    const pendentes = tarefas.filter((t) => !t.concluida).length;
    const concluidas = tarefas.filter((t) => t.concluida).length;

    return (
        <div className="card-formulario">
            <h2>TAREFAS ACADÊMICAS</h2>

            <input 
                type="text" 
                placeholder="Descrição da tarefa *" 
                value={descricao} 
                onChange={(e) => setDescricao(e.target.value)} 
            />

            <input 
                type="text" 
                placeholder="Disciplina (ex: Matemática)" 
                value={disciplina} 
                onChange={(e) => setDisciplina(e.target.value)} 
            />

            <input 
                type="date" 
                value={dataEntrega} 
                onChange={(e) => setDataEntrega(e.target.value)} 
            />

            {/* Seleção de prioridade */}
            <select value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
                <option value="Baixa">Prioridade: Baixa</option>
                <option value="Média">Prioridade: Média</option>
                <option value="Alta">Prioridade: Alta</option>
            </select>

            <button onClick={adicionarTarefa}>Adicionar Tarefa</button>

            {erro && <p style={{ color: '#dc2626', margin: 0, fontSize: '0.9rem', textAlign: 'center' }}>{erro}</p>}

            <div className="Resultado">
                <p>Pendentes: {pendentes} | Concluídas: {concluidas}</p>
            </div>

            {/* Exibição em lista com estilização condicional para concluidas */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {tarefas.map((item) => (
                    <div 
                        key={item.id} 
                        style={{
                            padding: '10px',
                            borderRadius: '6px',
                            border: '1px solid #e9d5ff',
                            backgroundColor: item.concluida ? '#e9d5ff' : '#ffffff',
                            textDecoration: item.concluida ? 'line-through' : 'none',
                            opacity: item.concluida ? 0.6 : 1
                        }}
                    >
                        <strong>{item.descricao}</strong> ({item.disciplina})<br />
                        <small>Data: {item.dataEntrega || 'Sem data'} | Prioridade: {item.prioridade}</small>
                        <div style={{ display: 'flex', gap: '5px', marginTop: '8px' }}>
                            <button onClick={() => alternarConcluida(item.id)} style={{ padding: '6px', fontSize: '0.8rem' }}>
                                {item.concluida ? 'Refazer' : 'Concluir'}
                            </button>
                            <button onClick={() => excluirTarefa(item.id)} style={{ padding: '6px', fontSize: '0.8rem', backgroundColor: '#dc2626' }}>
                                Excluir
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;