const sesionIdtoUser = new Map();

function setUser(id,user) {
    sesionIdtoUser.set(id, user);
}   

function getUser(id) {
    return sesionIdtoUser.get(id);
}

module.exports = {
    setUser,
    getUser
}
