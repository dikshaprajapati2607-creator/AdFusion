const express = require("express");
//cross-origin resource sharing
const cors = require("cors");
const mongoose = require("mongoose");
const multer = require("multer");

const path = require("path");
const { category, state, city, user, marketer, project, subcategory } = require("./models.cjs");
const app = express();
const port = 4000;


app.use(cors());
app.use(express.json());

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/"); // folder
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

app.use("/uploads", express.static("uploads"));
app.get("/", (req, res) => {
    res.send("Backend is working");
});

//======================CONNECTION WITH MONGODB=======================
try {
    mongoose.connect("mongodb://localhost:27017/AdFusion_Major");
    console.log("connected with database")
} catch (error) {
    console.log("cannot connect with database", error)
}

//======================CATEGORY=================================================

//ADD CATEGORY
app.post("/addCategory", async (req, res) => {
    // console.log(req.body);
    const { cname } = req.body;
    try {

        const categoryData = new category({
            cname: cname
            //database filed name : req.body name
        });
        await categoryData.save();
        res.json({ status: 200 });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to add category" });
    }
})

// DISPLAY CATEGORY
app.get("/getCategory", async (req, res) => {
    try {
        const getData = await category.find();
        res.json(getData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch categories" });
    }
});

//deleting category data
app.delete("/deletecategory/:id", async (req, res) => {
    const { id } = req.params;

    try {
        await category.findByIdAndDelete(id);
        res.json({ status: 200 });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to delete category" });
    }
});

//fetch single category data
app.get("/catDetails/:id", async (req, res) => {
    const { id } = req.params;
    console.log(id);

    try {
        const updateData = await category.findById(id);
        res.json(updateData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch category details" });
    }
});


//Update Category
app.put("/updateCategory/:id", async (req, res) => {
    const { id } = req.params;
    const { cname } = req.body;

    try {
        const catData = await category.findByIdAndUpdate(id, { cname });

        res.json({ status: 200, data: catData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to update category" });
    }
})
//======================Sub CATEGORY=================================================

//ADD CATEGORY
app.post("/addSubCategory", async (req, res) => {
    // console.log(req.body);
    const { cname, category } = req.body;
    try {

        const categoryData = new subcategory({
            cname: cname,
            category: category
            //database filed name : req.body name
        });
        await categoryData.save();
        res.json({ status: 200 });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to add subcategory" });
    }
})

// DISPLAY CATEGORY
app.get("/getSubCategory", async (req, res) => {
    try {
        const getData = await subcategory.find().populate("category");
        res.json(getData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch subcategories" });
    }
});

//deleting category data
app.delete("/deleteSubCategory/:id", async (req, res) => {
    const { id } = req.params;

    try {
        await subcategory.findByIdAndDelete(id);
        res.json({ status: 200 });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to delete subcategory" });
    }
});

//fetch single category data
app.get("/subcatDetails/:id", async (req, res) => {
    const { id } = req.params;
    console.log(id);

    try {
        const updateData = await subcategory.findById(id);
        res.json(updateData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch subcategory details" });
    }
});


//Update Sub Category
app.put("/updateSubCategory/:id", async (req, res) => {
    const { id } = req.params;
    const { cname, category } = req.body;

    try {
        const subcatData = await subcategory.findByIdAndUpdate(id, { cname, category });

        res.json({ status: 200, data: subcatData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to update subcategory" });
    }
})
//============================STATE===============================================

//ADD STATE
app.post("/addState", async (req, res) => {
    console.log(req.body);
    const { sname } = req.body;
    try {

        const stateData = new state({
            sname: sname
            //database filed name : req.body name
        });
        await stateData.save();
        res.json({ status: 200 });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to add state", details: error.message, stack: error.stack });
    }
})

// DISPLAY STATE
app.get("/getState", async (req, res) => {
    try {
        const getData = await state.find();
        res.json(getData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch states" });
    }
});


//deleting State data
app.delete("/deleteState/:id", async (req, res) => {
    const { id } = req.params;

    try {
        await state.findByIdAndDelete(id);
        res.json({ status: 200 });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to delete state" });
    }
});

//fetch single state data
app.get("/stateDetails/:id", async (req, res) => {
    const { id } = req.params;
    console.log(id);

    try {
        const updateData = await state.findById(id);
        res.json(updateData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch state details" });
    }
});


//Update State
app.put("/updateState/:id", async (req, res) => {
    const { id } = req.params;
    const { sname } = req.body;

    try {
        const stateData = await state.findByIdAndUpdate(id, { sname });

        res.json({ status: 200, data: stateData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to update state" });
    }
})
//======================CITY=================================================

//ADD CITY
app.post("/addCity", async (req, res) => {

    const { cityname, stateId } = req.body;
    try {

        const cityData = new city({
            cityname: cityname,
            stateId: stateId
        });
        await cityData.save();
        res.json({ status: 200 });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to add city" });
    }
})

// DISPLAY CITY
app.get("/getCity", async (req, res) => {
    try {
        const getData = await city.find().populate("stateId");
        res.json(getData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch cities" });
    }
});

//deleting City data
app.delete("/deleteCity/:id", async (req, res) => {
    const { id } = req.params;

    try {
        await city.findByIdAndDelete(id);
        res.json({ status: 200 });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to delete city" });
    }
});

//fetch single city data
app.get("/cityDetails/:id", async (req, res) => {
    const { id } = req.params;
    console.log(id);

    try {
        const updateData = await city.findById(id);
        res.json(updateData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch city details" });
    }
});


//Update City
app.put("/updateCity/:id", async (req, res) => {
    const { id } = req.params;
    const { cityname, stateId } = req.body;

    try {
        const cityData = await city.findByIdAndUpdate(id, { cityname, stateId });

        res.json({ status: 200, data: cityData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to update city" });
    }
})

//======================USER=================================================

app.get("/users", async (req, res) => {
    try {
        const users = await user.find();

        res.send(users);
    } catch (error) {
        console.log("ERROR:", error);
        res.send(error);
    }
});

//block
app.put("/blockUser/:id", async (req, res) => {

    try {

        await user.findByIdAndUpdate(req.params.id, {
            status: 0
        });

        res.json({ status: 200 });

    } catch (error) {

        res.status(500).json(error);

    }

});

app.put("/unblockUser/:id", async (req, res) => {

    try {

        await user.findByIdAndUpdate(req.params.id, {
            status: 1
        });

        res.json({ status: 200 });

    } catch (error) {

        res.status(500).json(error);

    }

});

//======================MARKETER=================================================

//ADD MARKETER
app.get("/marketers", async (req, res) => {
    try {
        const marketers = await marketer.find();
        res.send(marketers);
    } catch (error) {
        res.send(error);
    }
});

//======================PROJECTS=================================================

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

app.get("/category", async (req, res) => {
    try {
        const categories = await category.find();
        res.send(categories);
    } catch (error) {
        res.send(error);
    }
});
app.get("/subcategory", async (req, res) => {
    try {
        const subcategories = await subcategory.find().populate("category");
        res.send(subcategories);
    } catch (error) {
        res.send(error);
    }
});
app.get("/state", async (req, res) => {
    try {
        const states = await state.find();
        res.send(states);
    } catch (error) {
        res.send(error);
    }
});
app.get("/city", async (req, res) => {
    try {
        const cities = await city.find();
        res.send(cities);
    } catch (error) {
        res.send(error);
    }
});

//======================CALLING THE PORT=======================
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})