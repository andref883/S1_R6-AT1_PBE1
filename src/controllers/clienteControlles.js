const { clienteModel } = require('../models/clienteModel');

const clienteController = {


  buscarTodosClientes: async (req, res) => {
    try {
      const cliente = await clienteModel.selecionarTodos();
      res.status(200).json(cliente);
      
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Erro ao buscar clientes.', errorMessage: error.message });
    }
  },


  incluirCliente: async (req, res) => {
    try {
      const { nome_cliente, cpf_cliente } = req.body;

      if (!nome_cliente || !cpf_cliente) {
        return res.status(400).json({ message: 'Verifique os dados enviados (nome e CPF são obrigatórios).' });
      }


      const existe = await clienteModel.selecionarPorCpf(cpf_cliente);
      if (existe.length > 0) {
        return res.status(409).json({ message: 'CPF já cadastrado no sistema.' });
      }


      const resultado = await clienteModel.inserirCliente(nomeCliente, cpfCliente);

      if (resultado.affectedRows === 1) {
        res.status(201).json({ message: 'Cliente cadastrado com sucesso!', data: resultado });
      } else {
        throw new Error('Erro ao inserir cliente.');
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Erro no servidor.', errorMessage: error.message });
    }
  }
};

module.exports = { clienteController };
