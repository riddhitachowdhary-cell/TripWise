require("dotenv").config();
let express=require("express");
let jwt=require("jsonwebtoken")
let app=express()
let path = require("path");
let Razorpay = require("razorpay");
let { MongoClient, ObjectId } = require("mongodb");
let cors=require("cors");
app.use(cors());
let model = require("./ai");
app.use(express.urlencoded({extended:true}));
app.use(express.json()); 
app.use("/uploads", express.static(path.join(__dirname,"uploads")));
const razorpay = new Razorpay({

    key_id: process.env.RAZORPAY_KEY_ID,

    key_secret: process.env.RAZORPAY_KEY_SECRET

});
app.get("/home",(req,res)=>{
    res.json({'message': 'Welcome to ✈TripWise'})
})
app.get("/packages",async(req,res)=>{
    let client=new MongoClient(process.env.MONGO_URI);
    await client.connect();
    let db=client.db("tripwise")
    let collection = db.collection("packages");
    let packages = await collection.find().toArray();

    res.json(packages)
    await client.close();
    
})
app.post("/addpackages",async(req,res)=>{
    let client=new MongoClient(process.env.MONGO_URI);
    await client.connect();
    let db=client.db("tripwise")
    let collection = db.collection("packages");
    await collection.insertOne(req.body);

    res.json({'message': 'Package added successfully'})
    await client.close();
    
})
app.put("/updatepackage/:id", async (req, res) => {

    let client = new MongoClient(process.env.MONGO_URI);

    await client.connect();

    let db = client.db("tripwise");

    let collection = db.collection("packages");

    await collection.updateOne(
        { _id: new ObjectId(req.params.id) },
        {
            $set: req.body
        }
    );

    res.json({
        message: "Package Updated Successfully"
    });

    await client.close();

});
app.delete("/deletepackage/:id", async (req, res) => {

    let client = new MongoClient(process.env.MONGO_URI);
    await client.connect();

    let db = client.db("tripwise");
    let collection = db.collection("packages");

    await collection.deleteOne({
        _id: new ObjectId(req.params.id)
    });

    res.json({
        message: "Package Deleted Successfully"
    });

    await client.close();

});
app.post("/register", async (req, res) => {

    let client = new MongoClient(process.env.MONGO_URI);

    await client.connect();

    let db = client.db("tripwise");

    let collection = db.collection("users");

    await collection.insertOne(req.body);

    res.json({
        message: "User Registered Successfully"
    });

    await client.close();

});
app.post("/login",async(req,res)=>{
    let email=req.body.email;
    let password=req.body.password;
    try{
        let client=new MongoClient(process.env.MONGO_URI);
        await client.connect();
        let db=client.db("tripwise")
        let usersCollection=db.collection("users");
        let user=await usersCollection. findOne({$and:[{'email':email},{'password':password}]})
        if(user==null)
        res.json({'message':'Invalid Id or password'})
    
    else
    {
            let payLoad={'email':user.email, 'name':user.name, 'role':user.role}
            let secretKey="!@#$%^&*()8("
            let options={'expiresIn': '30d'}
            let token=jwt.sign(payLoad,secretKey,options)
            res.json({'message':'Login Successfully','tripwise_token':token})
    }
    await client.close();
   
    
    }
    catch(err){
        console.log("Error",err)
    }
})
app.get("/profile", (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        res.json({
            message: "Profile Access Granted",
            user: payload
        });
}
    catch(err){
        console.log("Error",err)
    }


});
app.post("/bookpackage", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");

        let collection = db.collection("bookings");
        req.body.status = "Pending";

        req.body.email = payload.email;

        await collection.insertOne(req.body);

        res.json({
            message: "Package Booked Successfully"
        });

        await client.close();

    }
    catch(err){
        console.log("Error",err)
    }

});
app.get("/mybookings", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");

        let collection = db.collection("bookings");

        let bookings = await collection.find({
            email: payload.email
        }).toArray();

        res.json(bookings);

        await client.close();

    }
    catch(err){
        console.log("Error",err)
    }


});
app.delete("/cancelbooking/:id", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");
        let collection = db.collection("bookings");

        let result = await collection.deleteOne({
            _id: new ObjectId(req.params.id),
            email: payload.email
        });

        if (result.deletedCount == 0) {

    res.json({
        message: "Booking not found"
    });

} else {

    res.json({
        message: "Booking Cancelled Successfully"
    });

}

        await client.close();

   }
    catch(err){
        console.log("Error",err)
    }
});
app.get("/allusers", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        if (payload.role != "admin") {

            return res.json({
                message: "Access Denied"
            });

        }

        let client = new MongoClient(process.env.MONGO_URI);

        await client.connect();

        let db = client.db("tripwise");

        let collection = db.collection("users");

        let users = await collection.find({
            role: "user"
        }).toArray();

        await client.close();

        res.json(users);

    }

    catch (err) {

        console.log(err);

        res.json({
            message: "Invalid Token"
        });

    }

});
app.get("/allbookings", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        if (payload.role != "admin") {
            return res.json({
                message: "Access Denied"
            });
        }

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");
        let collection = db.collection("bookings");

        let bookings = await collection.find().toArray();

        res.json(bookings);

        await client.close();

    } catch (err) {

        res.json({
            message: "Invalid Token"
        });

    }

});
app.put("/bookingstatus/:id", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        if (payload.role != "admin") {

            return res.json({
                message: "Access Denied"
            });

        }

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");

        let collection = db.collection("bookings");

        await collection.updateOne(

            {
                _id: new ObjectId(req.params.id)
            },

            {
                $set: {
                    status: req.body.status
                }
            }

        );

        res.json({
            message: "Booking Status Updated Successfully"
        });

        await client.close();

    }

    catch (err) {

        console.log(err);

        res.json({
            message: "Server Error"
        });

    }

});
app.get("/dashboard", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        if (payload.role != "admin") {
            return res.json({
                message: "Access Denied"
            });
        }

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");

        let totalUsers = await db.collection("users").countDocuments();
        let totalPackages = await db.collection("packages").countDocuments();
        let totalBookings = await db.collection("bookings").countDocuments();

        res.json({
            totalUsers,
            totalPackages,
            totalBookings
        });

        await client.close();

    } catch (err) {

        res.json({
            message: "Invalid Token"
        });

    }

});
app.get("/search", async (req, res) => {

    let destination = req.query.destination;

    let client = new MongoClient(process.env.MONGO_URI);
    await client.connect();

    let db = client.db("tripwise");
    let collection = db.collection("packages");
    let packages = await collection.find({destination: {$regex: destination, $options: "i"}}).toArray();

    res.json(packages);

    await client.close();

});
app.get("/filter", async (req, res) => {

    let maxPrice = Number(req.query.maxPrice);

    let client = new MongoClient(process.env.MONGO_URI);
    await client.connect();

    let db = client.db("tripwise");
    let collection = db.collection("packages");

    let packages = await collection.find({
        price: { $lte: maxPrice }
    }).toArray();

    res.json(packages);

    await client.close();

});
app.get("/sort", async (req, res) => {

    let order = req.query.order;

    let client = new MongoClient(process.env.MONGO_URI);
    await client.connect();

    let db = client.db("tripwise");
    let collection = db.collection("packages");

    let sortOrder = order == "asc" ? 1 : -1;

    let packages = await collection.find().sort({
        price: sortOrder
    }).toArray();

    res.json(packages);

    await client.close();

});
app.get("/profiledashboard", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");

        let totalBookings = await db.collection("bookings").countDocuments({
            email: payload.email
        });

        let totalWishlist = await db.collection("wishlist").countDocuments({
            email: payload.email
        });

        let totalAITrips = await db.collection("aitrips").countDocuments({
            email: payload.email
        });

        let totalAIBudgets = await db.collection("aibudgets").countDocuments({
            email: payload.email
        });

        let totalSafetyReports = await db.collection("aisafety").countDocuments({
            email: payload.email
        });

        res.json({

            name: payload.name,

            email: payload.email,

            role: payload.role,

            totalBookings,

            totalWishlist,

            totalAITrips,

            totalAIBudgets,

            totalSafetyReports

        });

        await client.close();

    }

    catch(err){

        console.log(err);

        res.json({

            message:"Invalid Token"

        });

    }

});
app.get("/pagination", async (req, res) => {

    let page = Number(req.query.page) || 1;
    let limit = Number(req.query.limit) || 2;

    let skip = (page - 1) * limit;

    let client = new MongoClient(process.env.MONGO_URI);
    await client.connect();

    let db = client.db("tripwise");
    let collection = db.collection("packages");

    let packages = await collection.find()
        .skip(skip)
        .limit(limit)
        .toArray();

    res.json(packages);

    await client.close();

});
app.post("/wishlist", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");

        let collection = db.collection("wishlist");

        req.body.email = payload.email;

        await collection.insertOne(req.body);

        res.json({
            message: "Added to Wishlist"
        });

        await client.close();

    } catch (err) {

        res.json({
            message: "Invalid Token"
        });

    }

});
app.get("/wishlist", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");
        let collection = db.collection("wishlist");

        let wishlist = await collection.find({
            email: payload.email
        }).toArray();

        res.json(wishlist);

        await client.close();

    } catch (err) {

        res.json({
            message: "Invalid Token"
        });

    }

});
app.delete("/wishlist/:id", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");
        let collection = db.collection("wishlist");

        await collection.deleteOne({
            _id: new ObjectId(req.params.id),
            email: payload.email
        });

        res.json({
            message: "Removed from Wishlist"
        });

        await client.close();

    } catch (err) {

        res.json({
            message: "Invalid Token"
        });

    }

});
app.post("/ai-trip-planner", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let {
            destination,
            budget,
            days,
            travellers,
            interests
        } = req.body;

        let interestText = interests.map(function(item){

            return `Traveller ${item.traveller}: ${item.interests.join(", ")}`;

        }).join("\n");

        let prompt = `
Create a personalized ${days}-day travel itinerary.

Destination: ${destination}

Total Budget: ₹${budget}

Number of Travellers: ${travellers}

Traveller Interests:
${interestText}

Generate a detailed itinerary that satisfies everyone's interests.

Include:

- Day-wise itinerary
- Places to visit
- Activities suitable for all travellers
- Food recommendations
- Shopping suggestions (if applicable)
- Adventure activities (if applicable)
- Budget tips
- Travel tips
- Estimated daily expenses
- Best time to visit each attraction
`;

        let result = await model.generateContent(prompt);

        let itinerary = result.response.text();

        let client = new MongoClient(process.env.MONGO_URI);

        await client.connect();

        let db = client.db("tripwise");

        let collection = db.collection("aitrips");

        await collection.insertOne({

            email: payload.email,
            destination,
            budget,
            days,
            travellers,
            interests,
            itinerary,
            createdAt: new Date()

        });

        await client.close();

        res.json({

            message: "AI Trip Generated Successfully",
            itinerary

        });

    }

    catch (err) {

        console.log(err);

        res.json({

            message: "AI Error"

        });

    }

});
app.get("/my-ai-trips", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");
        let collection = db.collection("aitrips");

        let trips = await collection.find({
            email: payload.email
        }).toArray();

        res.json(trips);

        await client.close();

    } catch (err) {

        res.json({
            message: "Invalid Token"
        });

    }

});
app.post("/ai-budget-planner", async (req, res) => {

    let token = req.headers.authorization;

    try {
        let payload = jwt.verify(token, "!@#$%^&*()8(");
        let { destination, days, people, travelStyle } = req.body;
        let prompt = `
        Create a travel budget estimation.

        Destination: ${destination}
        Number of Days: ${days}
        Number of People: ${people}
        Travel Style: ${travelStyle}

        Give the estimated cost in Indian Rupees (₹) for:
        1. Hotel
        2. Food
        3. Transport
        4. Sightseeing & Activities
        5. Shopping
        6. Miscellaneous Expenses

        Finally calculate the Total Estimated Budget.

        Also provide 5 money-saving travel tips.
        `;
        const result = await model.generateContent(prompt);

        const budgetPlan = result.response.text();

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");

        let collection = db.collection("aibudgets");

        await collection.insertOne({

            email: payload.email,

            destination,

            days,

            people,

            travelStyle,

            budgetPlan,

            createdAt: new Date()

        });

        await client.close();

    
        res.json({

            message: "AI Budget Generated Successfully",

            budgetPlan

        });

    } catch (err) {

        console.log(err);

        res.json({

            message: "AI Error"

        });

    }

});
app.post("/ai-travel-safety", async (req, res) => {

    let token = req.headers.authorization;

    try {

        let payload = jwt.verify(token, "!@#$%^&*()8(");

        let { destination, travelerType } = req.body;

        let prompt = `
        You are a travel safety expert.

        Destination: ${destination}
        Traveler Type: ${travelerType}

        Provide:

        1. Overall Safety Rating (out of 5)
        2. Common Tourist Scams
        3. Unsafe Areas or Situations to Avoid
        4. Emergency Numbers
        5. Women's Safety Tips (if applicable)
        6. Health & Weather Precautions
        7. Transportation Safety Tips
        8. Local Laws or Customs Travelers Should Know
        9. Safety Checklist Before Traveling

        Format the response with clear headings and bullet points.
        `;

        const result = await model.generateContent(prompt);

        const safetyAdvice = result.response.text();

        let client = new MongoClient(process.env.MONGO_URI);
        await client.connect();

        let db = client.db("tripwise");

        let collection = db.collection("aisafety");

        await collection.insertOne({

            email: payload.email,

            destination,

            travelerType,

            safetyAdvice,

            createdAt: new Date()

        });

        await client.close();

        res.json({

            message: "Travel Safety Advice Generated Successfully",

            safetyAdvice

        });

    } catch (err) {

        console.log(err);

        res.json({

            message: "AI Error"

        });

    }

});
app.post("/create-order", async (req, res) => {

    try {

        const options = {

            amount: req.body.amount * 100,

            currency: "INR",

            receipt: "TripWise_" + Date.now()

        };

        const order = await razorpay.orders.create(options);

        res.json(order);

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: "Unable to create payment order"

        });

    }

});
app.get("/", (req, res) => {
    res.send("TripWise Backend is Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
