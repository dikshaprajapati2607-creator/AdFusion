const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { users } = require("./models.cjs");
const { marketer, project, quotation, notification, review, payment } = require("./models.cjs");
const Razorpay = require("razorpay");
const razorpay = new Razorpay({
  key_id: "rzp_test_SQnwxoDTCXne45",
  key_secret: "e9A5M7uv50UkBVlU3luOM7as",
});
const app = express();
const bcrypt = require("bcrypt");
const multer = require("multer");
app.use(express.json());
app.use(cors());
port = 3000;

app.use("/uploads", express.static(__dirname + "/uploads"));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, __dirname + "/uploads");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    },
});


const upload = multer({ storage: storage });

try {
    mongoose.connect("mongodb://127.0.0.1:27017/AdFusion_Major");
} catch (error) {
    console.log(error);
}

app.post("/addUser", async (req, res) => {
    const { name, username, email, password, gender, dob, city, contact } =
        req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const userData = new users({
            name,
            username,
            password: hashedPassword,
            email,
            gender,
            dob,
            city,
            contact
        });
        await userData.save();
        res.json({ status: 200 });
        console.log("User data saved successfully");
    } catch (error) {
        console.log(error);
    }
});

//Login code
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {



        const user = await users.findOne({ email });

        if (!user) {
            return res.json({ status: 400, message: "User not found" });
        }
        if (user.status === 0) {
            return res.json({
                status: 403,
                message: "Your account has been blocked by admin"
            });
        }
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ status: 400, message: "Invalid password" });
        }
        res.json({ status: 200, message: "Login successful", userId: user._id });

    } catch (error) {
        console.log(error);

    }
});

//Add Marketer
app.post("/addMarketer", async (req, res) => {
    const { marketername, username, email, password, bio, city, contact, gender } =
        req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const userData = new marketer({
            marketername,
            username,
            email,
            password: hashedPassword,
            bio,
            city,
            contact,
            gender,
        });
        await userData.save();
        res.json({ status: 200 });
        // console.log("Marketer data saved successfully");
    } catch (error) {
        console.log(error);
    }
});


// Marketer Login code
app.post("/marketerLogin", async (req, res) => {
    const { email, password } = req.body;

    try {
        const marketerData = await marketer.findOne({ email });

        if (!marketerData) {
            return res.status(401).json({ message: "Marketer not found" });
        }

        // Compare passwords (handles both hashed and plain text for backward compatibility)
        let isMatch = false;
        if (marketerData.password && (marketerData.password.startsWith('$2b$') || marketerData.password.startsWith('$2a$'))) {
            isMatch = await bcrypt.compare(password, marketerData.password);
        } else {
            isMatch = password === marketerData.password;
        }

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        res.json({ status: 200, message: "Login successful", userId: marketerData._id });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
});

//ADD MARKETER
app.get("/marketers", async (req, res) => {
    try {
        const marketers = await marketer.find();
        res.send(marketers);
    } catch (error) {
        res.send(error);
    }
});
app.get("/getuser/:id", async (req, res) => {
    try {

        let user = await users.findById(req.params.id);

        if (!user) {
            user = await marketer.findById(req.params.id);
        }

        res.json(user);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post("/uploadProfile/:id", upload.single("profilepic"), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: "No file uploaded" });

        let updatedUser = await users.findByIdAndUpdate(
            req.params.id,
            { profilepic: req.file.filename },
            { new: true }
        );

        if (!updatedUser) {
            updatedUser = await marketer.findByIdAndUpdate(
                req.params.id,
                { profilepic: req.file.filename },
                { new: true }
            );
        }

        if (!updatedUser) return res.status(404).json({ message: "User not found" });

        res.json(updatedUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});


app.post("/addProject", upload.single("image"), async (req, res) => {
    try {
        const { clientId, title, category, subcategory, budget, city, proposalStartDate, proposalEndDate, description } = req.body;

        const newProject = new project({
            clientId,
            title,
            category,
            subcategory,
            budget: Number(budget),
            city,
            proposalStartDate,
            proposalEndDate,
            description,
            image: req.file ? req.file.filename : ""
        });

        await newProject.save();
        res.json({ status: 200, message: "Project added successfully" });

    } catch (err) {
        console.error("addProject error:", err.message);
        res.status(500).json({ status: 500, error: err.message });
    }
});

app.get("/getProjects/:id", async (req, res) => {
    try {
        const projects = await project.find({ clientId: req.params.id });
        res.json({ status: 200, data: projects });
    } catch (error) {
        console.error("getProjects error:", error.message);
        res.status(500).json({ status: 500, error: error.message });
    }
});

// DELETE /api/projects/:id
app.delete("/projects/:id", async (req, res) => {
    try {
        const deletedProject = await project.findByIdAndDelete(req.params.id);
        if (!deletedProject) return res.status(404).json({ message: "Project not found" });
        res.status(200).json({ message: "Project deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

app.get("/getAllProjects", async (req, res) => {
    try {
        // Populate clientId with username and name for frontend
        const allProjects = await project.find().populate("clientId", "name username profilepic");
        res.json({ status: 200, data: allProjects });
    } catch (error) {
        console.log(error);
        res.status(500).json({ status: 500, message: error.message });
    }
});

app.get("/getProject/:id", async (req, res) => {
    try {
        const projectData = await project.findById(req.params.id)
            .populate({ path: "clientId", strictPopulate: false })
            .populate({ path: "assignedMarketer", strictPopulate: false });

        if (!projectData) {
            return res.send({ status: 404, message: "Project not found" });
        }

        // Convert to object to manipulate properties
        let projectObj = projectData.toObject();

        // Create the 'uname' property so your frontend finds it
        if (projectObj.clientId) {
            projectObj.clientId.uname = projectObj.clientId.name;
        }

        res.send({
            status: 200,
            data: projectObj
        });

    } catch (err) {
        console.log(err);
        res.send({
            status: 500,
            message: "Server error"
        });
    }
});

app.post("/addQuotation", async (req, res) => {
    try {
        const { projectId, marketerId, budget, description } = req.body;

        // 🛑 1. Check if already submitted
        const existingQuotation = await quotation.findOne({
            projectId,
            marketerId
        });

        if (existingQuotation) {
            return res.status(400).json({
                message: "You have already submitted a quotation for this project"
            });
        }

        // ✅ 2. Create new quotation
        const newQuotation = new quotation({
            projectId,
            marketerId,
            budget,
            description
        });

        await newQuotation.save();

        res.json({
            status: 200,
            message: "Quotation submitted successfully",
            data: newQuotation
        });

    } catch (error) {
        console.log(error);

        // 🧠 Handle duplicate index error (extra safety)
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Duplicate quotation not allowed"
            });
        }

        res.status(500).json({
            message: "Server error"
        });
    }
});

app.get("/check-quotation/:projectId/:marketerId", async (req, res) => {
    try {
        const { projectId, marketerId } = req.params;

        const existingQuotation = await quotation.findOne({
            projectId,
            marketerId
        });

        res.json({
            exists: !!existingQuotation
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});
app.get("/getQuotations/:projectId", async (req, res) => {
    try {

        const quotations = await quotation
            .find({ projectId: req.params.projectId })
            .populate({ path: "marketerId", strictPopulate: false });

        res.json({
            status: 200,
            data: quotations
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});

// GET all proposals submitted by a marketer
app.get("/getMarketerQuotations/:marketerId", async (req, res) => {
    try {
        const quotations = await quotation
            .find({ marketerId: req.params.marketerId })
            .populate({ path: "projectId", strictPopulate: false })
            .sort({ createdAt: -1 });

        res.json({ status: 200, data: quotations });
    } catch (error) {
        console.error("getMarketerQuotations error:", error.message);
        res.status(500).json({ status: 500, error: error.message });
    }
});

app.post("/submitQuotation", async (req, res) => {
    try {
        const { projectId, marketerId, price } = req.body;

        // 1. Save quotation
        const quotation = await Quotation.create({
            projectId,
            marketerId,
            price
        });

        // 2. Get project owner (user)
        const project = await Project.findById(projectId);

        // 3. Create notification
        await Notification.create({
            userId: project.userId,
            message: "A marketer has submitted a quotation on your project",
            type: "quotation"
        });

        res.json({ success: true });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/my-projects/:uid", async (req, res) => {
    try {
        const projects = await Project.find({ userId: req.params.uid })
            .sort({ createdAt: -1 }); // latest first

        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/approve-proposal/:proposalId", async (req, res) => {
    try {
        const proposal = await quotation.findById(req.params.proposalId);

        if (!proposal) {
            return res.status(404).json({ message: "Proposal not found" });
        }

        const projectId = proposal.projectId;

        // ✅ Approve selected proposal
        await quotation.findByIdAndUpdate(req.params.proposalId, {
            status: "approved"
        });

        // ❌ Reject all others
        await quotation.updateMany(
            { projectId: projectId, _id: { $ne: req.params.proposalId } },
            { status: "rejected" }
        );

        // 🔥 ✅ ADD THIS (MOST IMPORTANT PART)
        const projectDoc = await project.findByIdAndUpdate(projectId, {
            assignedMarketer: proposal.marketerId
        });

        // ✅ Notification
        await notification.create({
            userId: proposal.marketerId,
            message: `🎉 Congratulations! Your proposal for "${projectDoc.title}" has been approved.`,
            projectId: projectId
        });

        res.json({ message: "Proposal approved successfully" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});
app.get("/notifications/:userId", async (req, res) => {
    try {
        const notifications = await notification.find({
            userId: req.params.userId
        }).sort({ createdAt: -1 });

        res.json({ data: notifications }); // IMPORTANT: data
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});

app.put("/notifications/read/:userId", async (req, res) => {
    await notification.updateMany(
        { userId: req.params.userId },
        { isRead: true }
    );

    res.json({ message: "Marked as read" });
});

app.get("/getMarketerProjects/:id", async (req, res) => {
    try {
        console.log("Marketer ID:", req.params.id); // 👈 debug

        const projects = await project.find({
            assignedMarketer: req.params.id
        });

        console.log("Projects Found:", projects); // 👈 debug

        res.json({
            status: 200,
            data: projects
        });

    } catch (err) {
        console.error("🔥 ERROR IN getMarketerProjects:", err); // 👈 MUST HAVE
        res.status(500).json({
            message: "Server Error",
            error: err.message
        });
    }
});

app.get("/getMarketerDashboard/:marketerId", async (req, res) => {
    try {
        const { marketerId } = req.params;

        // ✅ Approved Projects
        const approvedProjects = await project.find({
            assignedMarketer: marketerId
        });

        // ⏳ Pending Quotations
        const pendingQuotations = await quotation.find({
            marketerId,
            status: "pending"
        }).populate("projectId");

        const pending = pendingQuotations.map(q => q.projectId);
        // ❌ Rejected Quotations
        const rejectedQuotations = await quotation.find({
            marketerId,
            status: "rejected"
        }).populate("projectId");

        const rejected = rejectedQuotations.map(q => q.projectId);

        res.json({
            status: 200,
            data: {
                approved: approvedProjects,
                pending: pending,
                rejected: rejected
            }
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
});

app.post("/addReview", async (req, res) => {
    try {
        const { projectId, clientId, marketerId, rating, comment } = req.body;

        // 🔒 Only allow approved marketer
        const approved = await quotation.findOne({
            projectId,
            marketerId,
            status: "approved"
        });

        if (!approved) {
            return res.status(403).json({
                message: "You can only review approved marketer"
            });
        }



        const newReview = new review({
            projectId,
            clientId,
            marketerId,
            rating,
            comment
        });

        await newReview.save();

        res.json({ status: 200, message: "Review added 💖" });

    } catch (err) {
        console.log(err);
    }
});

app.get("/getProjectReviews/:projectId", async (req, res) => {
    try {
        const data = await review.find({
            projectId: req.params.projectId
        }).populate({ path: "clientId", strictPopulate: false }).populate({ path: "marketerId", strictPopulate: false });

        res.json({ status: 200, data });

    } catch (err) {
        console.log(err);
    }
});

// GET all reviews for a specific marketer
app.get("/getMarketerReviews/:marketerId", async (req, res) => {
    try {
        const data = await review.find({
            marketerId: req.params.marketerId
        })
        .populate({ path: "clientId", strictPopulate: false })
        .populate({ path: "projectId", strictPopulate: false })
        .sort({ createdAt: -1 });

        res.json({ status: 200, data });
    } catch (err) {
        console.error("getMarketerReviews error:", err);
        res.status(500).json({ status: 500, error: err.message });
    }
});
app.post("/saveProject", async (req, res) => {
    try {
        const { marketerId, projectId } = req.body;

        const updated = await marketer.findByIdAndUpdate(
            marketerId,
            { $addToSet: { savedProjects: projectId } }, // prevents duplicates
            { new: true }
        );

        res.json({ status: 200, data: updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get("/getSavedProjects/:id", async (req, res) => {
    try {
        const data = await marketer
            .findById(req.params.id)
            .populate("savedProjects");

        res.json({ status: 200, data: data.savedProjects });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get("/projects", async (req, res) => {
    try {
        const projects = await project.find()
            .populate({
                path: "clientId",
                select: "username email",
                strictPopulate: false, // safe if clientId is null
            })
            .populate({
                path: "assignedMarketer",
                select: "marketername username email",
                strictPopulate: false, // safe if marketer is null
            });

        res.json(projects);
    } catch (error) {
        console.error("Error fetching projects:", error); // logs actual error
        res.status(500).json({ error: "Internal Server Error" });
    }
});
app.post("/toggleSave", async (req, res) => {
    try {
        const { marketerId, projectId } = req.body;

        const user = await marketer.findById(marketerId);

        const alreadySaved = user.savedProjects.includes(projectId);

        if (alreadySaved) {
            // ❌ remove
            user.savedProjects.pull(projectId);
        } else {
            // ✅ add
            user.savedProjects.push(projectId);
        }

        await user.save();

        res.json({ status: 200, saved: !alreadySaved });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get("/users", async (req, res) => {
    try {
        const user = await users.find();

        res.send(user);
    } catch (error) {
        console.log("ERROR:", error);
        res.send(error);
    }
});

app.post("/toggleLike", async (req, res) => {
    const { userId, projectId } = req.body;

    try {
        const proj = await project.findById(projectId);

        const alreadyLiked = proj.likes.includes(userId);

        if (alreadyLiked) {
            proj.likes.pull(userId);
            await proj.save();
            return res.json({ liked: false });
        } else {
            proj.likes.push(userId);
            await proj.save();
            return res.json({ liked: true });
        }

    } catch (err) {
        console.log(err);
    }
});

// GET liked projects for a marketer
app.get("/getLikedProjects/:marketerId", async (req, res) => {
    try {
        const likedProjects = await project.find({
            likes: { $in: [req.params.marketerId] }
        });
        res.json({ status: 200, data: likedProjects });
    } catch (err) {
        console.error("getLikedProjects error:", err.message);
        res.status(500).json({ status: 500, error: err.message });
    }
});

// POST /create-order — Razorpay order creation
app.post("/create-order", async (req, res) => {
    try {
        const { amount } = req.body; // amount in INR
        const options = {
            amount: Math.round(amount * 100), // paise
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        };
        const order = await razorpay.orders.create(options);
        res.json({ status: 200, order, key: "rzp_test_SQnwxoDTCXne45" });
    } catch (err) {
        console.error("create-order error:", err.message);
        res.status(500).json({ status: 500, error: err.message });
    }
});

// GET /check-payment/:projectId — Check if a project is already paid
app.get("/check-payment/:projectId", async (req, res) => {
    try {
        const existingPayment = await payment.findOne({ projectId: req.params.projectId, status: "success" });
        res.json({ status: 200, isPaid: !!existingPayment });
    } catch (err) {
        console.error("check-payment error:", err.message);
        res.status(500).json({ status: 500, error: err.message });
    }
});

// POST /save-payment — Store payment details to db
app.post("/save-payment", async (req, res) => {
    try {
        const { projectId, clientId, marketerId, amount, paymentId, orderId } = req.body;
        const newPayment = new payment({
            projectId,
            clientId,
            marketerId,
            amount,
            paymentId,
            orderId,
            status: "success"
        });
        await newPayment.save();
        res.json({ status: 200, message: "Payment saved", data: newPayment });
    } catch (err) {
        console.error("save-payment error:", err.message);
        res.status(500).json({ status: 500, error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
