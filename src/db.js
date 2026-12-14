const { Pool } = require('pg').Pool;
const pool = new Pool({
    host: 'localhost',          // Docker Compose service name is dock, for when we deploy with docker
    port: 5432,
    user: 'my_user',
    password: 'root',
    database: 'my_database'
});
module.exports = pool;

const pool = require('./db');
pool.query('SELECT * FROM users')
    .then(res => console.log(res.rows))
    .catch(err => console.error(err));
