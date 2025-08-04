const dotenv = require('dotenv')
const mongoose = require("mongoose")

dotenv.config()

mongoose.connect(process.env.Mongodb_url)

const todosSchema = mongoose.Schema({
    title:String,
    description:String,
    completed:Boolean
})
const TodosModel = mongoose.model("Todo", todosSchema);

module.exports = { TodosModel };