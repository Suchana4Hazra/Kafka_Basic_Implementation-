import { kafka } from './client.js';

async function init() {
    
    const admin = kafka.admin();
    console.log("Admin connecting...")
    admin.connect();
    console.log("Admin connection successful")

    //create Topic by admin
    console.log("Creating Topic [Rider Updates]")
    await admin.createTopics({
        topics: [{
            topic: "rider-updates",
            numPartitions: 2,
        }]
    })
    console.log("Topic Created Success [Rider Updates]");

    console.log("Disconnecting Admin");

    await admin.disconnect();
}

init();