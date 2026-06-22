const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const MessageSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user"
    },
    
    senderName: {
        type: String,
        required: true
    },

    senderEmail: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    isRead: {
        type: Boolean,
        default: false
    }
},
{
    timestamps: true,
    versionKey: false
});

const MessageModel = mongoose.model('message', MessageSchema);

module.exports = MessageModel;