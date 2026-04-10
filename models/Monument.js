const mongoose = require('mongoose');

const monumentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    image: {
        type: String, // image URL
        required: true
    },

    audio: {
        type: String // audio file URL
    },

    location: {
        type: String // Google Maps link OR coordinates
    },

    view360: {
        type: String // 360 view link
    }

}, { timestamps: true });

module.exports = mongoose.model('Monument', monumentSchema);