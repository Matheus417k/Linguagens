const { sql, getConnection } = require("../config/db")

const produtoModel = {
    buscarTodos: async () => {
        try {

            const pool = await getConnection(); //cria conexão com o BD

            let sql = 'SELECT * FROM Produtos';

            const result = await pool.request().query(sql);

            return result.recordset;

        } catch (error) {
            console.error('ERRO AO BUSCAR PRODUTOS', error);
            throw error;

        }
    },

    buscarUm: async (idProduto) => {
        try {
            const pool = await getConnection();

            const querySQL = 'SELECT * FROM Produtos WHERE idProduto = @idProduto'

            const result = await pool.request()
                .input('idProduto', sql.UniqueIdentifier, idProduto)
                .query(querySQL)

            return result.recordset
        } catch (error) {
            console.error('erro ao buscar produto:', error);
            throw error; //passa o erro para o controller tratar!!
        }
    },

    insertProduto: async (nomeProduto, precoProduto) => {
        try {
            const pool = await getConnection();

            let querySQL = 'INSERT INTO Produtos(nomeProduto, precoProduto) VALUES(@nomeProduto,@precoProduto)';

            await pool.request()
                .input('nomeProduto', sql.VarChar(100), nomeProduto)
                .input('precoProduto', sql.Decimal(10, 2), precoProduto)
                .query(querySQL);


        } catch (error) {
            console.error('erro ao inserir produto:', error);
            throw error; //passa o erro para o controller tratar!!
        }
    },

    atualizarProduto: async (idProduto, nomeProduto, precoProduto) => {


        try {
            const pool = await getConnection();

            const querySQL = ` UPDATE Produtos SET nomeProduto =@nomeProduto, precoProduto =@precoProduto
            WHERE idProduto = @idProduto`

            await pool.request()
                .input('idProduto', sql.UniqueIdentifier, idProduto)
                .input('nomeProduto', sql.VarChar(100), nomeProduto)
                .input('precoProduto', sql.Decimal(10, 2), precoProduto)
                .query(querySQL);
        } catch (error) {
            console.error('erro ao atualizar produto:', error);
            throw error; //passa o erro para o controller tratar!!
        }
    },

    deletarProduto: async (idProduto)=>{
        try {
            const pool = await getConnection();

            const querySQL = 'DELETE FROM Produtos WHERE idProduto = @idProduto'

            await pool.request()
            .input('idProduto', sql.UniqueIdentifier, idProduto)
            .query(querySQL)
        
        
        } catch (error) {
            console.error('ERRRO AO DELETAR PRODUTO',ERROR)
        }
    }

}

module.exports = { produtoModel }