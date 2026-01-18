const mongoose = require('mongoose');
const schema = mongoose.Schema;


const ConnectDB = async () => {
    mongoose.connect('mongodb+srv://kartikbajpai:cDZfrKnNapBZakXY@kartik.f0ebsnn.mongodb.net/UberClone');
}

const UserSchema = new schema({
    username: String,
    password: String,
    firstName: String,
    lastName: String
   
})

const AccountSchema = new schema({
    userId: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true 
    },
    balance: {
        type: Number,
        required:true
    }

});


const Account = mongoose.model('Account', AccountSchema)
const User = mongoose.model('User', UserSchema);

module.exports = {ConnectDB, User , Account};
