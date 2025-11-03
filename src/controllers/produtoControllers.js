const { produtoModel } = require('../models/produtoModel');

const produtoController = { 

    buscarTodosProdutos: async (req, res) => {
        try {
            const resultado = await produtoModel.selecionarTodos();

            if (resultado.length === 0) {
                return res.status(200).json({ message: 'A tabela selecionada não contém dados' });
            }

            res.status(200).json({ message: 'Resultado dos dados listados', data: resultado });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    buscarProdutoPorid: async (req, res) => {
        try {
            const id = parseInt(req.params.idproduto, 10);

            if (isNaN(id) || id <= 0) {
                return res.status(400).json({ message: 'Forneça um identificador (ID) válido' });
            }

            const resultado = await produtoModel.selecionarPorId(id);

            if (!resultado || resultado.length === 0) {
                return res.status(404).json({ message: 'Produto não encontrado' });
            }

            res.status(200).json({ message: 'Produto encontrado', data: resultado });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    incluirProduto: async (req, res) => {
        try {
            const { descricao, valor } = req.body;

            if (!descricao || descricao.length < 3 || !valor || valor <= 0) {
                return res.status(400).json({ message: 'Dados inválidos' });
            }

            const resultado = await produtoModel.inserirProduto(descricao, valor); 

            if (resultado.affectedRows === 1 && resultado.insertId !== 0) {
                res.status(201).json({ message: 'Registro incluído com sucesso', result: resultado });
            } else {
                throw new Error('Ocorreu um erro ao incluir o registro');
            }
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    atualizarProduto: async (req, res) => {
        try {
            const idproduto = Number(req.params.idproduto);
            let { descricao, valor } = req.body;

            if (isNaN(idproduto) || idproduto <= 0 || !descricao || descricao.trim().length < 3 || isNaN(valor) || valor <= 0) {
                return res.status(400).json({ message: 'Verifique os dados enviados e tente novamente' });
            }

            const produtoAtual = await produtoModel.selecionarPorId(idproduto);
            if (produtoAtual.length === 0) {
                throw new Error('Registro não localizado');
            }

            const novaDescricao = descricao.trim() ?? produtoAtual[0].descricao;
            const novoValor = valor ?? produtoAtual[0].valor;

            const resultado = await produtoModel.alterarProduto(idproduto, novaDescricao, novoValor);

            if (resultado.changedRows === 0) {
                throw new Error('Ocorreu um erro ao atualizar o produto');
            }

            res.status(200).json({ message: 'Registro atualizado com sucesso', data: resultado });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

   excluirProduto: async (req, res) => {
    try {
        const id = Number(req.params.idProduto);

        // Verifica se o ID é válido
        if (!id || !Number.isInteger(id)) {
            return res.status(400).json({ message: 'Forneça um ID válido' });
        }

        const produtoSelecionado = await produtoModel.selecionarPorId(id);

        if (produtoSelecionado.length === 0) {
            return res.status(404).json({ message: 'Produto não encontrado' });
        }

        const resultado = await produtoModel.deleteProduto(id);

        if (resultado.affectedRows === 1) {
            res.status(200).json({ message: 'Produto excluído com sucesso', data: resultado });
        } else {
            throw new Error('Não foi possível excluir o produto');
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
    }
}

};

module.exports = { produtoController };
