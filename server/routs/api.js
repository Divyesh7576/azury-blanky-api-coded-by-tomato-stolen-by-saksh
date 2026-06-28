const Router = require("express").Router();
const express= require("express");
const cp = require("child_process");
const fs = require("fs");
const http = require("http");
const zip = require("file-zip");
const archiver = require('archiver');
const colors = require(`colors`);
const unzip = require('unzipper');
const config = require(`${process.cwd()}/config.json`);
const Discord = require("discord.js");

Router.post("/upload", async (req, res) => {
  const { token, userid, id, type, prefix, _, maker, owner, statustxt, statustype, ownerId, SECRECT } = req.body;
  if (!SECRECT || "5055" !== SECRECT) {
    return res.status(400).json({ error: true, message: "❌ DENIED ACCESS: You need a Secret code to use our BotMakerAPI!" });
  }
  const own = await client.users.cache.get(`${owner}`);
  const serverStr = id;
  const dir = `${process.cwd()}/botServers/${userid}/${type}/${serverStr}`;
  await fs.mkdir(dir, { recursive: true }, (err) => {
    if (err) return res.status(500).json({ success: false });
    fs.createReadStream(`${process.cwd()}/bots/${type}_bot.zip`).pipe(unzip.Extract({ path: dir }));
    setTimeout(() => {
      let config = require(`${dir}/config.json`);
      config.token = token;
      config.prefix = prefix;
      config.mongooseConnectionString = `mongodb+srv://slakedev:slakedev@cluster0.ey7fu.mongodb.net/${userid}-${Math.random().toString(36).replace(/[^a-z]+/g, '').substr(0, 15)}`;
      config.activity = statustxt;
      config.status = statustype;
      config.developers = [`${ownerId}`, "1048594307046711417"];
      fs.writeFileSync(`${dir}/config.json`, JSON.stringify(config), (err) => {
        if (err) throw err;
      });
      let index = fs.readFileSync(`${dir}/index.js`, "utf8").replace(`client.path = "path here";`, `client.path = "/botServers/${userid}/${type}/${serverStr}";`);
      fs.writeFileSync(`${dir}/index.js`, index, (err) => {
        if (err) throw err;
      });

      const web = new Discord.WebhookClient({ id: '1289876531392413707', token: 'YII7bKjMIhR3Kf6MHFhXAw1wRmYyy9eqgGwZWCKSJsYSamU6yljkLEERtHp9E0gqc9WL' });

      const pm2process = cp.exec(`npx pm2 start ${dir} --name ${userid}/${serverStr}`);
      pm2process.stdout.on("data", (data) => {
        web.send(`${data}`).catch(() => {});
      });
      console.log(`[ 🚀 API ] :: A new Discord Bot was Created! Starting to host...`.brightBlue.bold);
      web.send({
        embeds: [
          new Discord.MessageEmbed()
            .setTitle("**__⭐ New Discord Bot Hosted In The API ⭐__**")
            .setFields([
              {
                name: `> 🔢 Api Number`,
                value: `\`\`\`Currently on VPS: slakedev\`\`\``
              },
              {
                name: `> 📂 File Location`,
                value: ` \`\`\`yml\n${dir}\`\`\`  `
              },
              {
                name: '> ⚠️ Bot Token',
                value: ` \`\`\`yml\n${token}\`\`\`  `
              },
              {
                name: `> 😎 Bot Creator`,
                value: ` \`\`\`yml\n${maker}\`\`\` `
              },
              {
                name: `> 🪐 Pm2 Setup Name`,
                value: `\`\`\`yml\n${userid}/${serverStr}\`\`\``
              },
              {
                name: '> 💫 Bot Owner',
                value: `\`\`\`yml\n${owner}\`\`\``
              }
            ])
            .setColor(`WHITE`)
            .setImage(`https://bit.ly/38bKrT2`)
            .setTimestamp()
        ]
      });

      console.log(`[ 🚀 API ] :: ^^ Hosted the Code!`.brightBlue.bold);
    }, 20000);

    setTimeout(() => {
      cp.exec(`npx pm2 save --force`, function (error, stdout, stderr) {
        console.log(`[ 🚀 API ] :: Saving the Pm2 process of above ^`.brightBlue.bold);
        console.log(stdout);
      });
    }, 30000);
  });
  res.status(200).json({ success: true, path: dir });
});

Router.post('/pm2', async (req, res) => {
  const { id } = req.body;
  if (!id) {
    res.json({
      message: ":x: Please Provide ID"
    });
  } else {
    fs.rm(`${process.cwd()}/botServers/${id.split('/')[0]}/Ticket_bot/${id.split('/')[1]}`, { recursive: true }, (err) => {
      if (err) {
        console.log(err);
        return res.json({
          message: 'Cannot delete folder'
        });
      }
      cp.exec(`npx pm2 delete ${id}`);
      res.json({
        message: 'done'
      });
    });
  }
});

Router.post('/restart', async (req, res) => {
  const { dir } = req.body;
  const userid = dir.split('/')[5],
    server = dir.split('/')[7];
  console.log(`restarting = ${userid}/${server}`);
  cp.exec(`npx pm2 restart ${userid}/${server}`);
  res.json({
    message: 'The Bot Is Successfully Restarted.'
  });
});

module.exports = Router;