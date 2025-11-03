const pool = require('../config/db');

const produtoModel={
   /**
    * Seleciona todos os produtos cadastrados na tabela 
    * @async 
    * @function selecionarTodos 
    * @returns Retorna o resultado com um array de objetos, cada objeto representa um registro da tabela 
    * @example
    * const produtos = await produtoModel.selecionarTodos();
    * console.log(produtos);
    * //saída esperada
    * [
    *    {id_produto: 1, descricao: 'Teclado', valor: 290.00},
    *    {id_produto: 2, descricao: 'Mouse', valor: 399.99},
    * ]
    */

 // Selecionar todos os produtos
    selecionarTodos: async () => {
    const sql = 'SELECT * FROM produtos;';
    const [rows] = await pool.query(sql);
    return rows;
 },
 /**
  * Seleciona um produto de acordo com o id_produto especificado
  * @async
  * @param {number} pId Indentificador que deve ser pesquisado no bando de dados
  * @returns {Promise<Array<object>>}
  * 
  * @example
  * const produto = await produtoModel.selecionarPorid();
  * console.log(produto);
  * // Saída esperada 
  * [
  *     {id_produto: 1, descricao: 'Teclado', valor: 290.00}
  * ]
  */

 /**
  * Inclui um item novo no banco de dados;
  * @param {string} pDescricao
  * @params {number} pValor
  * @returns {Promise<object>} Retorna um objeto contendo propriedades que representam as informações comando executado
  * @example
  * Const produtos = await produtoModel.inserirProduto('Produto teste', 16.99);
  * // Saída 
  */


    selecionarPorId: async (pId) => {
    const sql = 'SELECT * FROM produtos WHERE id_produto = ?;';
    const values = [pId];
    const [rows] = await pool.query(sql, values);
    return rows;
 },

 inserirProduto: async (pDescricao, pValor) => {
   const sql = 'INSERT INTO produtos(descricao, valor) VALUES (?, ?)';
   const values = [pDescricao, pValor];
   const [rows] = await pool.query(sql, values);
   console.log(rows);
   return rows;
 },

/**
  * Altera um item existente no banco de dados
  * @param {number} pId
  * @param {string} pDescricao
  * @param {number} pValor
  * @returns {Promise<object>} Retorna um objeto contendo propriedades que representam as informações comando executado
  * @example
  * Const produtos = await produtoModel.inserirProduto(1, 'Produto teste', 16.99);
  * // Saída 
  */

alterarProduto: async (pId, pDescricao, pValor) => {
   const sql = 'UPDATE produtos SET descricao=?, valor=?  WHERE id_produto=?;';
   const values = [pDescricao, pValor, pId];
   const [rows] = await pool.query(sql, values);
   return rows;
 },

 deleteProduto: async(pId) => {
   const sql="DELETE FROM produtos WHERE id_produto = ?;";
   const values = [pId];
   const [rows] = await pool.query(sql, values);
   return rows;
 }

}

module.exports = { produtoModel };