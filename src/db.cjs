const { Pool } = require('pg');
const pool = new Pool({
    host: 'localhost',          // Docker Compose service name is dock, for when we deploy with docker
    port: 5432,
    user: 'my_user',
    password: 'root',
    database: 'my_database'
});
/*module.exports = pool;

const pool = require('./db');
pool.query('SELECT * FROM flashcards')
    .then(res => console.log(res.rows))
    .catch(err => console.error(err));*/

//get all cards our database
const getCards = async () => {
    try {
        return await new Promise(function (resolve, reject) {
            pool.query("SELECT * FROM flashcards ORDER BY LOWER(yoruba), id",(error, results) => {
                if (error) {
                    return reject(error);
                }
                if (results && results.rows) {
                    resolve(results.rows);
                } else {
                    reject(new Error("No results found"));
                }
            });
        });
    } catch (error_1) {
        console.error(error_1);
        throw new Error("Internal server error");
    }
};


//create a new card in the databsse
const createCard = (body) => {
    return new Promise(function (resolve, reject) {
        const { id, english, yoruba, retention } = body;
        pool.query(
            "INSERT INTO flashcards (id, english, yoruba, retention) VALUES ($1, $2, $3, $4) RETURNING *",
            [id, english, yoruba, retention],
            (error, results) => {
                if (error) {
                    return reject(error);
                }
                if (results && results.rows) {
                    resolve(
                        `A new card has been added: ${JSON.stringify(results.rows[0])}`
                    );
                } else {
                    reject(new Error("No results found"));
                }
            }
        );
    });
};

//delete a card
const deleteCard = (id) => {
    return new Promise(function (resolve, reject) {
        pool.query(
            "DELETE FROM flashcards WHERE id = $1",
            [id],
            (error, results) => {
                if (error) {
                    return reject(error);
                }
                resolve(`Card with ID: ${id} deleted`);
            }
        );
    });
};

//update a card
const updateCard = (id, body) => {
    return new Promise(function (resolve, reject) {
        const {english, yoruba, retention } = body;
        pool.query(
            "UPDATE flashcards SET english = $1, yoruba = $2, retention = $3 WHERE id = $4 RETURNING *",
            [english, yoruba, retention, id],
            (error, results) => {
                if (error) {
                    return reject(error);
                }
                if (results && results.rows) {
                    resolve(`Card updated: ${JSON.stringify(results.rows[0])}`);
                } else {
                    reject(new Error("No results found"));
                }
            }
        );
    });
};
module.exports = {
    getCards,
    createCard,
    deleteCard,
    updateCard
};