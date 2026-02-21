const { EmbedBuilder } = require('discord.js');
const { createWinnerActionRow } = require('../../utils/giveawayUtils');

module.exports = {
  async execute(giveaway, winners) {
    winners.forEach((member) => {
      member.send({
        components: [createWinnerActionRow(giveaway)],
        embeds: [new EmbedBuilder()
          .setAuthor({name: "Congratulations!", iconURL: "https://i.imgur.com/sB02Hbz.png"})
          .setColor("#2F3136")
          .setThumbnail('https://i.imgur.com/sB02Hbz.png')
          .setDescription(`<:DotYellow:1002212470812852245> Hello there ${member.user}\n <:DotBlue:1002212466480128032> Congrats!! you have won **${giveaway.prize}!**\n <:DotBlue:1002212466480128032> DM ${giveaway.hostedBy} to claim your prize!`)
          .setImage('https://i.imgur.com/uQFQGrH.png')
          .setTimestamp()
          .setFooter({
            text: `©️ IVON`, 
            iconURL: ('https://i.imgur.com/sB02Hbz.png')
           })
        ]
      }).catch(e => {})
    });

  }
}
