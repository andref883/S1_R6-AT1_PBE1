const pool = require('../config/db');

const clienteModel = {


  selecionarTodos: async () => {
    const sql = 'SELECT * FROM clientes;';
    const [rows] = await pool.query(sql);
    return rows;
  },


  selecionarPorCpf: async (cpfCliente) => {
    const sql = 'SELECT * FROM clientes WHERE cpfCliente = ?;';
    const [rows] = await pool.query(sql, [cpfCliente]);
    return rows;
  },


  inserirCliente: async (nomeCliente, cpfCliente) => {
    const sql = 'INSERT INTO clientes (nomeCliente, cpfCliente) VALUES (?, ?);';
    const values = [nomeCliente, cpfCliente];
    const [rows] = await pool.query(sql, values);
    return rows;
  }
};

module.exports = { clienteModel };
