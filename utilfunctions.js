const Discord = require("discord.js");
const client = require(`./bot.js`);
const cp = require("child_process");

client.nodestats = async (color = "BLURPLE") => {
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
                            allcores: result_cpu.reduce((a, b) => a + b, 0) + " %",
                            singlecores: result_cpu.map(d => d + " %")
                        }
                        const embed = new Discord.MessageEmbed()
                            .setColor(color)
                            .setAuthor("The Node-stats", client.user.displayAvatarURL(), "https://discord.gg/azury")
                            .setFooter("Azury Hangout | Host your own Bot")
                            .addField(`**\`${formatBytes(mem.total)}\` Memory**`, `\`\`\`css\n${mem.percentage} % used (${formatBytes(mem.used)} / ${formatBytes(mem.total)})\n\`\`\``)
                            .addField(`**CPU**`, `\`\`\`css\n2x Intel(R) Xeon(R) CPU E5-2650 v2 @ 3.40GHz\n${cpu.allcores} of 32 Cores used\n${cpu.singlecores.map((d, i) => `Core: #${i+1} ${d}`).join("\n")}\n\`\`\``)
                        return res(embed);
                    })
                })
            } catch (e){
                console.error(e)
                return res(new Discord.MessageEmbed().setColor("RED").setTitle("<:no:897849877810274324> An error occurred").setDescription(`\`\`\`${String(e.message ? e.message : e).substring(0, 200)}\`\`\``));
            }
        })
    }