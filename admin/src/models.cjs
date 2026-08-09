const mongoose = require("mongoose");

//======================CATEGORY SCHEMA=======================
const categorySchema = new mongoose.Schema({
    cname: String,

});

const category = mongoose.model("category", categorySchema);

// =====================STATE SCHEMA=======================
const stateSchema = new mongoose.Schema({
    sname: String,

});

const state = mongoose.model("state", stateSchema);

//=====================CITY SCHEMA========================
const citySchema = mongoose.Schema({
    cityname: String,
    stateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "state",
    },
})

const city = mongoose.model("city", citySchema);

//====================USER SCHEMA========================
const userSchema = mongoose.Schema({
    name: String,
    username: String,
    email: String,
    password: String,
    gender: String,
    dob: Date,
    city: String,
    contact: String,
    createdAt: Date,
    status: Number,
});

const user = mongoose.model("user", userSchema);

//====================MARKETER SCHEMA========================
const marketerSchema = mongoose.Schema({
    marketername: String,
    username: String,
    email: String,
    password: String,
    profilepic: String,
    bio: String,
    city: String,
    contact: String,
    gender: String,
    createdAt: Date,
    status: Number,
});

const marketer = mongoose.model("marketer", marketerSchema);
//====================PROJECT SCHEMA========================
const projectSchema = new mongoose.Schema({
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user", // Admin-side user model
    },
    title: {
        type: String,
    },
    category: {
        type: String,
    },
    subcategory: {
        type: String,
    },
    budget: {
        type: Number,
    },
    proposalStartDate: {
        type: Date,
    },
    proposalEndDate: {
        type: Date,
    },
    city: {
        type: String,
    },
    description: {
        type: String,
    },
    status: {
        type: String,
    },
    image: {
        type: String,

    },
    assignedMarketer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "marketer", // Admin-side marketer model
        default: null,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const project = mongoose.model("project", projectSchema);

//====================SUB CATEGORY SCHEMA========================
const subcategorySchema = new mongoose.Schema({
    cname: String,
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
    },
});

const subcategory = mongoose.model("subcategory", subcategorySchema);




module.exports = { category, state, city, user, marketer, project, subcategory };