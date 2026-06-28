require("./server/index.js")
require("./bot.js")
require("./utilfunctions.js")
console.log("Child process")
const cp = require("child_process");
const express = require("express");
// const pm2process = cp.exec("npx pm2 start all");
const Discord = require("discord.js")
const webh = new Discord.WebhookClient({ id: '1289873659753660477', token: 'muatq6KOR_zlstAzeR8FWvOkKAPlfLDE5O0CN3lUgN7-Fq3E7Xs2kzo8J8pLRge9smTu' })


process.on('unhandledRejection', (reason, p) => {
  console.log(' 🚩 [antiCrash] >> Unhandled Rejection/Catch');
  console.log(reason, p);
});
process.on("uncaughtException", (err, origin) => {
  console.log(' 🚩 [antiCrash] >> Uncaught Exception/Catch');
  console.log(err, origin);
})
process.on('uncaughtExceptionMonitor', (err, origin) => {
  console.log(' 🚩 [antiCrash] >> Uncaught Exception/Catch (MONITOR)');
  console.log(err, origin);
});
process.on('multipleResolves', (type, promise, reason) => {
  console.log(' 🚩 [antiCrash] >> Multiple Resolves');
  console.log(type, promise, reason);
})
