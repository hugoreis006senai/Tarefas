const tarefaModel = require('../models/tarefaModel');

//listar
exports.listarTarefas = (req, res) => {
    const tarefas = tarefaModel.listar();
    res.json(tarefas);
};

//ciar
exports.criarTarefa = (req, res) => {
    const {titulo} = req.body;
    const novaTarefa = tarefaModel.criar(titulo);
    res.status(201).json(novaTarefa);
};

//bucar por id
exports.buscarTarefaPorId = (req, res) => {
    console.log("Rota de ID foi chamada");
    const {id} = req.params;
    const tarefa = tarefaModel.buscarPorId(id);

    if (!tarefa) {
        return res.status(404).json({message: "Tarefa não encontrada"});
    }
    res.json(tarefa);
};

//excluir
exports.excluirTarefa = (req, res) => {
    const {id} = req.params;
    const tarefaExcluida = tarefaModel.excluir(id);
    if (!tarefaExcluida) {
        return res.status(404).json({message: "Tarefa não encontrada"});
    }
    res.json({message: "Tarefa excluída com sucesso"});
};

//atualizar
exports.atualizarTarefa = (req, res) => {
    const {id} = req.params;
    const {titulo} = req.body;
    const tarefaAtualizada = tarefaModel.atualizar(id, titulo); 
    if (!tarefaAtualizada) {
        return res.status(404).json({message: "Tarefa não encontrada"});
    }
    res.json(tarefaAtualizada);
};