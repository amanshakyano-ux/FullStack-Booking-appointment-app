const {Sequelize} = require('sequelize')
const sequelize = new Sequelize("busbooking","root","972013",{
    host:"localhost",
    dialect:"mysql"
});

(async ()=>{try{
await sequelize.authenticate()
console.log("databse connected successfully!!")
}catch(error){
    console.log(error)
}})();

module.exports = sequelize;