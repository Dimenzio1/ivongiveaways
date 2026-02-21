const { ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require('discord.js');

/**
 * Checks whether a guild member has permission to manage giveaways.
 * @param {import('discord.js').GuildMember} member
 * @returns {boolean}
 */
function hasGiveawayPermission(member) {
    return member.permissions.has(PermissionFlagsBits.ManageMessages) || member.roles.cache.some((r) => r.name === 'Giveaways');
}

/**
 * Finds a giveaway by message ID (or optionally by prize) for a specific guild.
 * @param {import('discord.js').Client} client
 * @param {string} query - Message ID or prize name
 * @param {string} guildId
 * @param {boolean} [includeByPrize=false] - Whether to also search by prize
 * @returns {object|undefined}
 */
function findGiveaway(client, query, guildId, includeByPrize = false) {
    if (includeByPrize) {
        return (
            client.giveawaysManager.giveaways.find((g) => g.prize === query && g.guildId === guildId) ||
            client.giveawaysManager.giveaways.find((g) => g.messageId === query && g.guildId === guildId)
        );
    }
    return client.giveawaysManager.giveaways.find((g) => g.messageId === query && g.guildId === guildId);
}

/**
 * Creates the action row with buttons used in winner DM notifications.
 * @param {object} giveaway
 * @returns {ActionRowBuilder}
 */
function createWinnerActionRow(giveaway) {
    return new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setLabel('Jump to the Giveaway')
            .setStyle(ButtonStyle.Link)
            .setURL(`https://discord.com/channels/${giveaway.guildId}/${giveaway.channelId}/${giveaway.messageId}`)
            .setEmoji('973495590921043968'),
        new ButtonBuilder()
            .setLabel('Vote Me')
            .setStyle(ButtonStyle.Link)
            .setURL('https://top.gg/bot/973436715819745290/vote')
            .setEmoji('960895425567666246'),
        new ButtonBuilder()
            .setLabel('Invite Me')
            .setStyle(ButtonStyle.Link)
            .setURL('https://discord.com/api/oauth2/authorize?client_id=973436715819745290&permissions=406881561681&scope=bot%20applications.commands')
            .setEmoji('984296691794583582')
    );
}

module.exports = { hasGiveawayPermission, findGiveaway, createWinnerActionRow };
