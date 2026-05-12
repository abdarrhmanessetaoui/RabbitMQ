const amqp = require('amqplib');

async function receive() {
    const conn = await amqp.connect('amqp://localhost');
    const channel = await conn.createChannel();
    await channel.assertQueue('test');
    channel.consume('test', (msg) => {
        console.log('Message reçu :', msg.content.toString());
        channel.ack(msg);
    });
}

receive();