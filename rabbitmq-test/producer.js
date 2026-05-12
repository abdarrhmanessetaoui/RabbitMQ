const amqp = require('amqplib');

async function send() {
    const conn = await amqp.connect('amqp://localhost');
    const channel = await conn.createChannel();
    await channel.assertQueue('test');
    channel.sendToQueue('test', Buffer.from('Bonjour !'));
    console.log('Message envoyé');
}

send();