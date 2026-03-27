const mongoose = require('mongoose');
const { Schema } = mongoose;

const NoteSchema = new Schema({
    title : {
        type : String
    },
    desc : {
        type : String
    },
    tag : {
        type : String,
        default : "General"
    },
    date : {
        type : Date,
        default : Date.now
    }
  });

  module.exports = mongoose.model('user', NoteSchema);