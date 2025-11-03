const express = require('express');
const produtoRoutes=express.Router();

const {produtoController} = require('../controllers/produtoControllers');

produtoRoutes.get('/produtos', produtoController.buscarTodosProdutos);
produtoRoutes.get('/produtos/:idprodutos', produtoController.buscarProdutoPorid);
produtoRoutes.post('/produtos/', produtoController.incluirProduto);
produtoRoutes.put('/produtos/:idproduto', produtoController.atualizarProduto);
produtoRoutes.delete('/produtos/:idProduto', produtoController.excluirProduto);

module.exports = {produtoRoutes};