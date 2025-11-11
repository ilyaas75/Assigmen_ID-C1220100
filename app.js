const {MongoClient} = require('mongodb');
 const client = new MongoClient('mongodb://localhost:27017');
//  client.connect()
//    .then(()=> {
//     console.log('Connected to MongoDB');
//    })
//    .catch(err =>{
//     console.error('Error connecting to MongoDB',err);
//    })
//    .finally(() =>{
//     client.close();
//    });
async function run() {
    try{
        await client.connect();
        console.log('Connected to MongoDB');
        const db = client.db('university');
        const NewStudents = db.collection('NewStudents');
        //your code .......
        // ===== INSERT ONE =====
        const result = await NewStudents.insertOne({name: "ali",age: 25,department:"Networking"});
        console.log('Inseted document with _id',result.insertedId)
            // ===== INSERT MANY =====
        const insertManyResult = await NewStudents.insertMany([
            { name: "Linda", age: 20, department: "Software" },
            { name: "Yusuf", age: 22, department: "Networking" },
            { name: "Faisa", age: 23, department: "Database" }
        ]);
        console.log('Inserted many documents:', insertManyResult.insertedCount);
         // ===== FIND (ALL) =====
        const allStudents = await NewStudents.find({}).toArray();
        console.log('\nAll Students:', allStudents);
            // ===== FIND ONE =====
        const oneStudent = await NewStudents.findOne({ name: "Yusuf" });
        console.log('\nFind One:', oneStudent);
          // ===== FIND MANY =====
        const manyStudents = await NewStudents.find({ department: "Software" }).toArray();
        console.log('\nFind Many:', manyStudents);
             // ===== UPDATE ONE =====
        const updateOneResult = await NewStudents.updateOne(
            { name: "Linda" },
            { $set: { age: 21 } }
        );
       console.log('\nUpdated One:', updateOneResult.modifiedCount);
         // ===== UPDATE MANY =====
        const updateManyResult = await NewStudents.updateMany(
            { department: "Networking" },
            { $set: { department: "Network Engineering" } }
        );
        console.log('Updated Many:', updateManyResult.modifiedCount);
         // ===== DELETE ONE =====
        const deleteOneResult = await NewStudents.deleteOne({ name: "Faisa" });
        console.log('\nDeleted One:', deleteOneResult.deletedCount);
               // ===== DELETE MANY =====
        const deleteManyResult = await NewStudents.deleteMany({ age: { $gt: 22 } });
        console.log('Deleted Many:', deleteManyResult.deletedCount);
    }
    
 catch(err){
    console.error('Error connecting to MongoDB',err);

}finally{
    await client.close();
}
}
run();