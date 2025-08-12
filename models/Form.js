const mongoose = require('mongoose')
const Schema = mongoose.Schema

const FormSchema = new Schema({
  title: String,
  headerImageUrl: String,
  questions: { type: Array, default: [] }
},{ timestamps: true })

module.exports = mongoose.model('Form', FormSchema)
