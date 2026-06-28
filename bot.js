const Discord = require("discord.js");
const {
  MessageEmbed
} = require("discord.js")
const { exec } = require("child_process");
const config = require("./config.json")
const {existsSync,readFileSync} = require('fs');
const { glob } = require("glob");
const { promisify } = require("util");
const axios = require('axios');
const colors = require(`colors`);
const sourcebin = require('sourcebin');
const si = require('systeminformation');
var cpuStat = require('cpu-stat');
const db = require(`quick.db`);
const PREFIX = ".";
const ROOT = "botServers2"
const client = new Discord.Client({
  intents: 32767,
});

client.on("interactionCreate", async interaction => {
   if (interaction.isCommand()) {
  if (interaction.guild) {
   if (!interaction.guild.me.permissions.has("EMBED_LINKS")) return;
   if (!interaction.guild.me.permissions.has("SEND_MESSAGES")) return;
  }
  await interaction.deferReply({ ephemeral: false }).catch((err) => {
   console.log(err);
  });
  const cmd = client.slash_commands.get(interaction.commandName);
  if (!cmd) return interaction.followUp({ ephemeral: true, content: "An error has occured!" });
  const args = [];
  for (let option of interaction.options.data) {
   if (option.type === "SUB_COMMAND") {
    if (option.name) args.push(option.name);
    option.options?.forEach((x) => {
     if (x.value) args.push(x.value);
    });
   } else if (option.value) args.push(option.value);
  }
  if (!cmd.allow_dm) cmd.allow_dm = false;
  if (!interaction.guild && cmd.allow_dm == false) {
   const only_dm = new MessageEmbed().setColor("RED").setDescription("❌ | This command can only be used on servers!");
   return interaction.followUp({ ephemeral: true, embeds: [only_dm] });
  }
  cmd.run(client, interaction, args);
 }
})
/* 🤖 Login to the Bot 🤖 */
client.login(process.env.TOKEN || config.token); 
/* 🤖 Login to the Bot 🤖 */

const cp = require("child_process");
const formatBytes = require(`format-bytes`);

let guild;
let core;
let core1;
let core2;

client.on("ready", async () => {
guild = client.guilds.cache.get('1284896252244262942')

})


const devs = ["1048594307046711417", "1048594307046711417", "1026421106787225660"];


client.nodestats = async (color = "GREEN") => {
        return new Promise(res => {
            try {
                cp.exec("free", (error, stdout, stderr) => {
                    if(error) {
                        console.error(error);
                        return res(new Discord.MessageEmbed().setColor("RED").setTitle("<:no:897849877810274324> An error occurred").setDescription(`\`\`\`${String(error.message ? error.message : error).substring(0, 200)}\`\`\``));
                    }
                    if(stderr) {
                        console.error(stderr);
                        return res(new Discord.MessageEmbed().setColor("RED").setTitle("<:no:897849877810274324> An error occurred").setDescription(`\`\`\`${String(stderr).substring(0, 200)}\`\`\``));
                    }
                    let result_mem = stdout.toString().split("\n")[1].split(" ").map(e => e.trim()).filter(Boolean).filter(d => d.length > 2);
                    // apt-get install sysstat
                    cp.exec("mpstat -P ALL", (error, stdout, stderr) => {
                        if(error) {
                            console.error(error);
                            return res(new Discord.MessageEmbed().setColor("RED").setTitle("<:no:897849877810274324> An error occurred").setDescription(`\`\`\`${String(error.message ? error.message : error).substring(0, 200)}\`\`\``));
                        }
                        if(stderr) {
                            console.error(stderr);
                            return res(new Discord.MessageEmbed().setColor("RED").setTitle("<:no:897849877810274324> An error occurred").setDescription(`\`\`\`${String(stderr).substring(0, 200)}\`\`\``));
                        }
                        let result_cpu = stdout.toString().split("\n")[3].split(" ").map(e => e.trim()).filter(Boolean).filter(d => d.length > 2)[2] + " %";
                        
                        const mem = {
                            total: Math.floor(Number(result_mem[1]) * 100) / 100,
                            used: Math.floor(Number(result_mem[2]) * 100) / 100,
                            percentage: Math.floor(Number(result_mem[2]) / Number(result_mem[1]) * 100 * 100) / 100
                        }
                        
                        const cpu = {
                            //allcores: result_cpu.reduce((a, b) => a + b, 0) + " %",
                            //singlecores: result_cpu.map(d => d + " %")
                        }

si.cpu()
  .then(data => {
si.mem()
  .then(data_ => {
si.system()
  .then(data_1 => {
si.baseboard()
  .then(data_2 => {
cpuStat.usagePercent({
    coreIndex: 0,
    sampleMs: 2000,
  },
  function(err, percent, seconds) {
    if (err) {
      return console.log(err);
    }
 core = percent;
})
cpuStat.usagePercent({
    coreIndex: 1,
    sampleMs: 2000,
  },
  function(err, percent, seconds) {
    if (err) {
      return console.log(err);
    }
 core1 = percent;
})

                        let stable_types = ["🟢 Online", "🟢 Stable", "🟢 Stable", "🟢 Online", "🟡 Slow", "🟢 Stable", "🟢 Online", "🟡 Slow"]

                        const embed = new Discord.MessageEmbed()

      .setColor(`WHITE`)

                            .setAuthor("The Host-stats of: Azury-VPS", "https://cdn.discordapp.com/attachments/888799272617795604/977961793190232104/20220507_171807_4_3.png", "https://discord.gg/azury")
                            
                            .addField(`**Hosting Stats:**`, `\`\`\`css\n${stable_types[Math.floor(Math.random() * stable_types.length)]}\n\`\`\``)
                            .addField(`**Memory Stats:**`, `\`\`\`css\n${mem.percentage} % used (${formatBytes(mem.used)} / ${formatBytes(mem.total)})\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- Total: ${data_.total}\n- Used: ${data_.used}\n- Active: ${data_.active}\n- Buffers: ${data_.buffers}\n\`\`\``)
                            .addField(`**CPU Stats:**`, `\`\`\`css\n2x Intel(R) Xeon(R) CPU E5-2650 v2 @ 3.40GHz\n${result_cpu || "NaN"} used\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- Cores: ${data.cores}\n- Physical-Cores: ${data.physicalCores}\n- Speed: ${data.speed}\n- Processors: ${data.processors}\n- Brand: ${data.brand}\n\`\`\``)
.setImage(`https://bit.ly/38bKrT2`)
                           
                            .setFooter(`${guild.name} | The Best VPS of Azury | Free Hosting!\n(Updates every 40s) : Hosting Shop Bots for Users!`, "https://cdn.discordapp.com/attachments/888799272617795604/977961847087050842/image_13.png")
                            .addField(`**System Stats:**`, `\`\`\`css\n- Model: ${data_1.model}\n- Manufacturer: ${data_1.manufacturer}\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- Asset-Tag: ${data_2.assetTag}\n\`\`\``)
.addField(`**Core Stats:**`, `\`\`\`css\nCPU - CORE#1: %${core}\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nCPU - CORE#2: %${core1}\n\`\`\``)
                            
return res(embed);
                            
                           })
})
})
})
  .catch(error => console.error(error));
                        

                    })
                })
            } catch (e){
                console.error(e)
                return res(new Discord.MessageEmbed().setColor("RED").setTitle("<:no:897849877810274324> An error occurred").setDescription(`\`\`\`${String(e.message ? e.message : e).substring(0, 200)}\`\`\``));
            }
        })
    }

setInterval(async () => {
const getStatsEmbed = await client.nodestats();
        
const message = db.get(`host_msg_${guild.id}`);
if(!message) return;
const channel = db.get(`host_ch_${guild.id}`);
if(!channel) return;
        let msg_id = message;
        let ch_id = channel;
        let ch = guild.channels.cache.get(`${ch_id}`)
    if(!ch) return;
    let msg = await ch.messages.fetch(`${msg_id}`).catch((e) => {console.log(e.message)})

    msg.edit({ content: `📊 **VPS Host Stats \`⁆⁅\` *Last updated: <t:${Math.floor((Date.now()) / 1000)}:R>*** 📊`, embeds: [getStatsEmbed] })

}, 40000)

client.on("messageCreate", async (message) => {
if(message.content == ".help") {
const embed = new Discord.MessageEmbed()
.setColor(`WHITE`)
.setImage(`https://bit.ly/38bKrT2`)
.setAuthor(`Bot Manager | Bot Hoster | Free Bots`, client.user.displayAvatarURL())
.setDescription(`
**🔰 Information Commands:**
> \`.help\` *View all the Bot's Commands*
> \`.ping\` *Pind the bot's Latency*
> \`.about\` *Tutorial on what I do*
> \`.howtouse\` *Instructions on how to Manage pm2s*

**💪 Setup Commands:**
> \`.setup-hoststats\` *Host stats Embed*

**🚫 Pm2 Management Commands:**
> \`.pm2-run\` *Run a Pm2 command*
> \`.pm2-restart\` *Restart a Pm2 ID/Server*
> \`.pm2-stop\` *Stop a Pm2 ID/Server*
> \`.pm2-start\` *Start a Pm2 ID/Server*
> \`.pm2-list\` *View a list of all Hosted Pm2s on the Latest Node*

**☁️ Storage Management Commands:**
> \`.data-flush\` *Flush all Logs to clear storage*
`)
.setFooter(`Bot Manager | Coded by ${guild.name}`, "https://cdn.discordapp.com/attachments/888799272617795604/971142722419322951/azury_what.png")
message.reply({ embeds: [embed] })
}
if(message.content == ".ping") {
message.reply(`🏓 **Pong!** My Ping is: \`${Math.round(client.ws.ping)}ms\``)
}
if(message.content == ".about") {
message.reply(`
:wave: Heya, **${message.author.username}**! Im **${client.user.username}**!
I Manage the Bot hosts for Azury. I Host individual Pm2 Hosts. That run on nodes 1-3.

Didn't Understand that? :thinking:
Well, easy way to say it. I host Shop Bots for users!
Also, I am coded by **Masterious**. :v:
`)
}
if(message.content == ".howtouse") {
message.reply(`
:wave: Heya, **${message.author.username}**! Im **${client.user.username}**!
Here are instuctions on how to **Manage Pm2 hosts** \`[STAFF ONLY]\`.

🟢 — **[START] Pm2 Host Servers:**
> To Start a Pm2 Host server, Use the command: \`.pm2-start <Pm2:ID>\`.

🔴 — **[STOP] Pm2 Host Servers:**
> To Stop a Pm2 Host server, Use the command: \`.pm2-stop <Pm2:ID>\`.

🔵 — **[RESTART] Pm2 Host Servers:**
> To Restart a Pm2 Host server, Use the command: \`.pm2-restart <Pm2:ID>\`.

🟣 — **[RUN] Pm2 Host Command:**
> To Run a Pm2 Host Command, Use the command: \`.pm2-run <Pm2:Command>\`.

❔ — **How to Manage Other Stuff? [DELETE, CREATE, ect.]**
> Only **Masterious** is able to Do it. Please contact him to get it done.
`)
}
if(message.content == ".pm2-list") {
if(!message.member.permissions.has("MANAGE_MESSAGES")) return message.reply(":x: No! You can't use this.")
await exec(
            "npx pm2 ls",
            (error, stdout, stderr) => {
                if (error) throw new Error(error);
                
                sourcebin.create([{
                                        content: String(stdout),
                                        language: 'text',
                                    }], {
                                        title: 'Console Output',
                                        description: `Console Output, by ${message.author.tag}`,
                                    }).then(haste => {

                  message.reply(`<a:yes_animated:911729650030510081> **Pm2-List Ran Successfuly!**\n\n:scroll: **__List of Pm2s and Their Stats:__**\n> ${haste.short ? haste.short : haste.url}`)
            })
            }
        );
}
if(message.content.startsWith(`.pm2-run`)) {
if(!devs.includes(message.author.id)) return message.reply(":x: No! You can't use this.")

    let splitMessage = message.content.split(" ").slice(1).join(' ');
    
    if(!splitMessage) return message.reply(`<:no:897849877810274324> **Pm2 Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\nYou need to give me a Command to run!\nExg. c!pm2-run save --force\n\`\`\``);

    
    await exec(
            "npx pm2 "+splitMessage+"",
            (error, stdout, stderr) => {
                if (error) return message.reply(`<:no:897849877810274324> **Pm2 Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\n${error}\n\`\`\``);
                
                sourcebin.create([{
                                        content: String(stdout),
                                        language: 'text',
                                    }], {
                                        title: 'Console Output',
                                        description: `Console Output, by ${message.author.tag}`,
                                    }).then(haste => {

                message.reply(`<a:yes_animated:911729650030510081> **Pm2 Ran Successfuly!**\n\n:bulb: **__Your Pm2-Input:__**\n> \`npx pm2 ${splitMessage}\`\n\n<:reply:896790530971815966> **__Pm2-Output:__**\n> ${haste.short ? haste.short : haste.url}`)
            })
            }
        );
  }
  if(message.content.startsWith(`.pm2-restart`)) {
  
if(!devs.includes(message.author.id)) return message.reply(":x: No! You can't use this.")

    let splitMessage = message.content.split(" ").slice(1).join(' ');
    
    if(!splitMessage) return message.reply(`<:no:897849877810274324> **Pm2-Restart Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\nYou need to give me a Command to run!\nExg. c!pm2-run save --force\n\`\`\``);

    
    await exec(
            "npx pm2 restart "+splitMessage+"",
            (error, stdout, stderr) => {
                if (error) return message.reply(`<:no:897849877810274324> **Pm2-Restart Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\n${error}\n\`\`\``);
                
                sourcebin.create([{
                                        content: String(stdout),
                                        language: 'text',
                                    }], {
                                        title: 'Restart Output',
                                        description: `Restart Output, by ${message.author.tag}`,
                                    }).then(haste => {

                message.reply(`<a:yes_animated:911729650030510081> **Pm2-Restart Ran Successfuly!**\n\n<:reply:896790530971815966> **__Restarted the Pm2-Server-\`${splitMessage}\`:__**\n> ${haste.short ? haste.short : haste.url}`)
            })
            }
        );
  }
  if(message.content.startsWith(`.pm2-stop`)) {
  
if(!devs.includes(message.author.id)) return message.reply(":x: No! You can't use this.")

    let splitMessage = message.content.split(" ").slice(1).join(' ');
    
    if(!splitMessage) return message.reply(`<:no:897849877810274324> **Pm2-Stop Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\nYou need to give me a Command to run!\nExg. c!pm2-run save --force\n\`\`\``);

    
    await exec(
            "npx pm2 stop "+splitMessage+"",
            (error, stdout, stderr) => {
                if (error) return message.reply(`<:no:897849877810274324> **Pm2-Stop Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\n${error}\n\`\`\``);
                
                sourcebin.create([{
                                        content: String(stdout),
                                        language: 'text',
                                    }], {
                                        title: 'Stop Output',
                                        description: `Stop Output, by ${message.author.tag}`,
                                    }).then(haste => {

                message.reply(`<a:yes_animated:911729650030510081> **Pm2-Stop Ran Successfuly!**\n\n<:reply:896790530971815966> **__Stopped the Pm2-Server-\`${splitMessage}\`:__**\n> ${haste.short ? haste.short : haste.url}`)
            })
            }
        );
  }
  if(message.content.startsWith(`.pm2-start`)) {
  
if(!message.member.permissions.has("ADMINISTRATOR")) return message.reply(":x: No! You can't use this.")

    let splitMessage = message.content.split(" ").slice(1).join(' ');
    
    if(!splitMessage) return message.reply(`<:no:897849877810274324> **Pm2-Start Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\nYou need to give me a Command to run!\nExg. c!pm2-run save --force\n\`\`\``);

    
    await exec(
            "npx pm2 start "+splitMessage+"",
            (error, stdout, stderr) => {
                if (error) return message.reply(`<:no:897849877810274324> **Pm2-Start Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\n${error}\n\`\`\``);
                
                sourcebin.create([{
                                        content: String(stdout),
                                        language: 'text',
                                    }], {
                                        title: 'Start Output',
                                        description: `Start Output, by ${message.author.tag}`,
                                    }).then(haste => {

                message.reply(`<a:yes_animated:911729650030510081> **Pm2-Start Ran Successfuly!**\n\n<:reply:896790530971815966> **__Started the Pm2-Server-\`${splitMessage}\`:__**\n> ${haste.short ? haste.short : haste.url}`)
            })
            }
        );
  }
if(message.content.startsWith(`.setup-hoststats`)) {
  
if(!devs.includes(message.author.id)) return message.reply(":x: No! You can't use this.")

if(message.guild !== guild) return message.reply(":x: No! You can only use this in the main server.")

const getStatsEmbed = await client.nodestats();

    let channel = message.mentions.channels.first();

if(!channel) return message.reply(`<:no:897849877810274324> **Please Mention a Channel to Setup!**` )

db.set(`host_ch_${message.guild.id}`, channel.id)

channel.send({ content: `**VPS Host Stats | *last updated: <t:${Math.floor((Date.now()) / 1000)}:R>***`, embeds: [getStatsEmbed] }).then((m) => { db.set(`host_msg_${message.guild.id}`, m.id) } )
message.reply(`<a:yes_animated:911729650030510081> **Sent the Host-Stats Embed Into ${channel} | \`${channel.id}\` / *\`${channel.name}\`*!**`)
  }
if(message.content == `.data-flush`) {
  
if(!devs.includes(message.author.id)) return message.reply(":x: No! You can't use this.")

  
    
    await exec(
            "npx pm2 flush",
            (error, stdout, stderr) => {
                if (error) return message.reply(`<:no:897849877810274324> **Pm2-Flush Encountered a Error!**\n\n:bug: **__Error Shown:__**\n>>> \`\`\`\n${error}\n\`\`\``);
                
                sourcebin.create([{
                                        content: String(stdout),
                                        language: 'text',
                                    }], {
                                        title: 'Flush Output',
                                        description: `Flush Output, by ${message.author.tag}`,
                                    }).then(haste => {

                message.reply(`<a:yes_animated:911729650030510081> **Pm2-Flush Ran Successfuly!**\n\n<:reply:896790530971815966> **__Cleared all the Shop Bots' Logs:__**\n> ${haste.short ? haste.short : haste.url}`)
            })
            }
        );
  }
})

client.on("ready", async () => {
    //client.user.setActivity(`?? azury best bots`)
  console.log(`?? Logged into the Discord Bot [::] Starting pm2 process now!`.brightGreen.bold)


const child = require("child_process");
    await exec(
            "npx pm2 logs",
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: Posted the Bot Consoles ${stdout}`.brightGreen.dim);
            }
        );

    
    let fileToRead;
try {
  fileToRead = await readFileSync(''+process.cwd()+'/.pm2/dump.pm2',
            {encoding:'utf8'});
} catch {
  console.log("tried to read the dump.pm2 file, but failed to")
}
setInterval(async ()=>{
  try {
  fileToRead = await readFileSync(''+process.cwd()+'/.pm2/dump.pm2',
            {encoding:'utf8'});
} catch {
    console.log("tried to read the dump.pm2 file, but failed to")
}
},1000*30)
  
    // load new copy
    /*if (
        !existsSync(""+process.cwd()+"/.pm2/dump.pm2") ||
        fileToRead.length === 2
    ) {*/

    /*await exec(
            "npx pm2 logs",
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: Posted the Bot Consoles ${stdout}`.brightGreen.dim);
            }
        );*/
    await exec(
            "npx pm2 resurrect",
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: EXECUTED PM2 RESURRECT. stdout: ${stdout}`.brightGreen.dim);
                console.log(`[ 🚀 API ] :: EXECUTED PM2 RESURRECT. stderr: ${stderr}`.brightGreen.dim);
            }
        );

        await exec(
            "npx pm2 resurrect",
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: EXECUTED PM2 RESURRECT. stdout: ${stdout}`.brightGreen.dim);
                console.log(`[ 🚀 API ] :: EXECUTED PM2 RESURRECT. stderr: ${stderr}`.brightGreen.dim);
            }
        );
    
    /*}*/

  setInterval(async()=>{
if (
        !existsSync(""+process.cwd()+"/.pm2/dump.pm2") ||
        fileToRead.length === 2
    ) {
  /* ⚡ pm2 Saving Function ⚡ */
  
        await exec(
            "npx pm2 save --force",
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: EXECUTED PM2 SAVE. stdout: ${stdout}`.brightGreen.dim);
                console.log(`[ 🚀 API ] :: EXECUTED PM2 SAVE. stderr: ${stderr}`.brightGreen.dim);
            }
        );
    
    await exec(
            "npx pm2 flush",
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: EXECUTED PM2 FLUSH. (Cleared a bit of storage)`.brightBlue.dim);
            }
        );

  /* ⚡ pm2 Resurrecting Function ⚡ */
  
        await exec(
            "npx pm2 resurrect",
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: EXECUTED PM2 RESURRECT. stdout: ${stdout}`.brightGreen.dim);
                console.log(`[ 🚀 API ] :: EXECUTED PM2 RESURRECT. stderr: ${stderr}`.brightGreen.dim);
            }
        );
    }
    }, 1000 * 60 * 5);
    

  /* ⚡ pm2 Backup Function ⚡ */

    // copy the dump files
    /* setInterval(async () => {
        await exec(
            `cp ${process.cwd()}/.pm2/dump.pm2 ${process.cwd()}/pm2files/dump.pm2`,
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: BACKED UP dump.pm2. stdout: ${stdout}`.brightGreen.dim);
                console.log(`[ 🚀 API ] :: BACKED UP dump.pm2. stderr: ${stderr}`.brightGreen.dim);
            }
        );

        await exec(
            `cp ${process.cwd()}/.pm2/dump.pm2.bak ${process.cwd()}/pm2files/dump.pm2.bak`,
            (error, stdout, stderr) => {
                if (error) throw new Error(error);

                console.log(`[ 🚀 API ] :: BACKED UP dump.pm2. stdout: ${stdout}`.brightGreen.dim);
                console.log(`[ 🚀 API ] :: BACKED UP dump.pm2. stderr: ${stderr}`.brightGreen.dim);
            }
        );
    }, 1000 * 5 * 60);*/

/* ⚡ pm2 Saving Function ⚡ */
      
  setTimeout(async ()=>{
    await exec(`npx pm2 save`, function (error, stdout, stderr) {
        if (error) {
            throw new Error(error);
        }
        console.log(`[ 🚀 API ] :: EXECUTED PM2 SAVE. stdout: ${stdout}`.brightGreen.dim);
                console.log(`[ 🚀 API ] :: EXECUTED PM2 SAVE. stderr: ${stderr}`.brightGreen.dim);      })
  },1000*5*60)
    setInterval(async () => {
        await exec(`npx pm2 save`, function (error, stdout, stderr) {
            if (error) {
                throw new Error(error);
            }
            console.log(`[ 🚀 API ] :: EXECUTED PM2 SAVE. stdout: ${stdout}`.brightGreen.dim);
                console.log(`[ 🚀 API ] :: EXECUTED PM2 SAVE. stderr: ${stderr}`.brightGreen.dim);
        });
    }, 1000 * 5 * 60);
})