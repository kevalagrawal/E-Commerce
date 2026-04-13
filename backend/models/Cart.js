const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
    id: { type: Number, required: true }, // Using string/number based on dummyjson
    title: { type: String },
    price: { type: Number },
    thumbnail: { type: String },
    category: { type: String },
    quantity: { type: Number, required: true, default: 1, min: 1 }
}, { _id: false });

const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    items: [cartItemSchema]
}, { timestamps: true });

module.exports = mongoose.model('Cart', cartSchema);
