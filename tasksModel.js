const connection = require('./connection'); // agora com o nome certo

const getAll = async () => {
    const [tasks] = await connection.execute('SELECT * FROM tasks');
    return tasks;
};

module.exports = {
    getAll
};