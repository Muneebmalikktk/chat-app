class  DBConnectionError extends Error{
    constructor(message){
        super(message);
        this.name = 'DBConnectionError';
        this.statusCode = 500;
    }
}

module.exports = {DBConnectionError}
