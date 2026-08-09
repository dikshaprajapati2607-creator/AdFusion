const mongoose = require("mongoose");
// ========================USER SCHEMA========================
const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },

    profilepic: { type: String, default: "" },
    gender: {
        type: String,
        required: true,
    },
    dob: {
        type: Date,
        required: true,
    },

    city: {
        type: String,
        required: true,
    },
    contact: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        required: true,
    },
    status: {
        type: Number,
        default: 1
    }

});

const users = mongoose.model("users", userSchema);

// ========================CITY SCHEMA========================
const citySchema = mongoose.Schema({
    cityname: {
        type: String,
        required: true,
    }
})
const city = mongoose.model("city", citySchema);

// ========================STATE SCHEMA========================
const stateSchema = mongoose.Schema({
    statename: {
        type: String,
        required: true,
    }
})
const state = mongoose.model("state", stateSchema);

//===========================CATEGORY SCHEMA========================
const categorySchema = mongoose.Schema({
    categoryname: {
        type: String,
        required: true,
    }
})
const category = mongoose.model("category", categorySchema);

// ========================SERVICE SCHEMA========================
const servicesSchema = mongoose.Schema({
    servicesname: {
        type: String,
        required: true,
    }
})
const services = mongoose.model("services", servicesSchema);

// ========================MARKETER SCHEMA========================
const marketerSchema = mongoose.Schema({
    marketername: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true
    },
    profilepic: { type: String, default: "" },
    bio: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    // isVerified: {
    //     type: Boolean,
    //     default: false
    // },
    // website: {
    //     type: String,
    //     default: null
    // },
    createdAt: {
        type: Date,
        default: Date.now
    },
    savedProjects: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "project"
        }
    ]
})
const marketer = mongoose.model("marketer", marketerSchema);

// ==========   ==============CLIENT SCHEMA========================
const clientSchema = mongoose.Schema({
    clientname: {
        type: String,
        required: true,
    }
})
const client = mongoose.model("client", clientSchema);


// ========================PROJECT SCHEMA========================
const projectSchema = mongoose.Schema({
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    title: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true
    },

    subcategory: {
        type: String,
        required: true
    },
    budget: {
        type: Number,
        required: true
    },
    proposalStartDate: {
        type: Date,
        required: true
    },

    proposalEndDate: {
        type: Date,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
    },
    // status: {
    //     type: Number,
    //     required: true,
    // },
    createdAt: {
        type: Date,
        default: Date.now,
        required: true,
    },
    image: {
        type: String,
        default: ""
    },
    assignedMarketer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "marketer"
    },
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "marketer"
        }
    ]
})
const project = mongoose.model("project", projectSchema);

//======================QUOTATION SCHEMA========================
const quotationSchema = mongoose.Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "project",
        required: true
    },
    marketerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "marketer",
        required: true
    },
    budget: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        required: true
    },
    status: {
        type: String,
        default: "pending",

    },

}, { timestamps: true });
quotationSchema.index(
    { projectId: 1, marketerId: 1 },
    { unique: true }
)
const quotation = mongoose.model("quotation", quotationSchema);

//=====================NOTIFICATION SCHEMA========================

const notificationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, required: true }, // marketer id
    message: { type: String, required: true },
    projectId: { type: mongoose.Schema.Types.ObjectId },
    isRead: { type: Boolean, default: false }
}, { timestamps: true });

const notification = mongoose.model("notification", notificationSchema);

//=====================REVIEW SCHEMA========================
const reviewSchema = mongoose.Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "project",
        required: true
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    marketerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "marketer",
        required: true
    },
    rating: {
        type: Number,
        required: true
    },
    comment: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        required: true
    }
})
const review = mongoose.model("review", reviewSchema);

//=====================PAYMENT SCHEMA========================
const paymentSchema = mongoose.Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "project",
        required: true
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    marketerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "marketer",
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    paymentId: {
        type: String,
        required: true
    },
    orderId: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: "success"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });
const payment = mongoose.model("payment", paymentSchema);

module.exports = { users, city, state, category, services, marketer, client, project, quotation, notification, review, payment };
