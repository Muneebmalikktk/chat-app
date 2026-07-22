const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' });

async function connectDB() {
    try {
        await mongoose.connect(process.env.DB_URL)
    } catch (err) {
        console.log(err)
        throw new DBConnectionError('there is some problem in the database')
        // process.exit(1)
    }
};

process.on('SIGINT', async () => {
    await mongoose.disconnect()
    console.log('server is closed')
    process.exit(0)
});

mongoose.connection.on('connected', () => {
    console.log('db is connected')
});

mongoose.connection.on('error', (err) => {
    console.log('error', err);
})
mongoose.connection.on('disconnected', () => {
    console.log('db is disconnected')
})


module.exports = {connectDB}
