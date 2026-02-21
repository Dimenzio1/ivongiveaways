const { EmbedBuilder } = require('discord.js');
const { createWinnerActionRow } = require('../../utils/giveawayUtils');

module.exports = {
  async execute(giveaway, winners) {
    winners.forEach((member) => {
      member.send({

        components: [createWinnerActionRow(giveaway)],
        
        embeds: [new EmbedBuilder()
          .setAuthor({name: "Congratulations!", iconURL: ('https://i.imgur.com/sB02Hbz.png')})
          .setThumbnail('https://i.imgur.com/sB02Hbz.png')
          .setColor("#2F3136")
          .setDescription(`<:DotYellow:1002212470812852245> Hello there ${member.user}\n<:DotGreen:1002212464345239643> Host of the giveaway rerolled and you won the Giveaway!\n<:DotGreen:1002212464345239643> Good Job On Winning **${giveaway.prize}!** <:confetti:984296694357319730><:confetti:984296694357319730>\n<:DotGreen:1002212464345239643> DM ${giveaway.hostedBy} to claim your prize!!`)
          .setImage('https://i.imgur.com/uQFQGrH.png') 
          .setTimestamp()
          .setFooter({
            text: "©️ IVON", 
            iconURL: ('https://i.imgur.com/sB02Hbz.png')
          })
        ]
      }).catch(e => {})
    });
  }
}
