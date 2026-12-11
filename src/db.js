const { Pool } = require('pg');
const pool = new Pool({
    host: 'dock',          // Docker Compose service name
    port: 5432,
    user: 'username',
    password: 'password',
    database: 'db123'
});
module.exports = pool;

const pool = require('./db');
pool.query('SELECT * FROM users')
    .then(res => console.log(res.rows))
    .catch(err => console.error(err));