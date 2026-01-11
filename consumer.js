import {kafka} from "./client.js"
const group = process.argv[2];

async function init(params) {
    
    const consumer = kafka.consumer({groupId: group})
    console.log("Connect Consumer");

    await consumer.connect();

    console.log("Consumer Connected");

    await consumer.subscribe({topics: ['rider-updates'], fromBeginning: true})

    await consumer.run({

        eachMessage: async({topic, partition, message}) => {
            console.log(`Group: ${group}, Topic: ${topic}, Partition: ${partition} `, message.value.toString())
        }
    })
}

init()