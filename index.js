const { Client, GatewayIntentBits, ChannelType, PermissionsBitField } = require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// Récupération des secrets depuis Replit[cite: 3]
const TOKEN = process.env.TOKEN;
const GUILD_ID = process.env.GUILD_ID;
const AGENT_ROLE_ID = process.env.AGENT_ROLE_ID;

client.once('ready', async () => {
    console.log(`Connecté en tant que ${client.user.tag}`);
    const guild = client.guilds.cache.get(GUILD_ID);

    if (!guild) return console.log("Erreur : Serveur non trouvé !");

    // Création des catégories[cite: 3]
    const catClients = await guild.channels.create({ name: '🏠 | ESPACE CLIENTS', type: ChannelType.GuildCategory });
    const catImmo = await guild.channels.create({ name: '💼 | ESPACE IMMOBILIER', type: ChannelType.GuildCategory });
    const catHRP = await guild.channels.create({ name: '📂 | HRP', type: ChannelType.GuildCategory });
    const catAdmin = await guild.channels.create({ 
        name: '🔒 | ADMINISTRATION', 
        type: ChannelType.GuildCategory,
        permissionOverwrites: [
            { id: guild.id, deny: [PermissionsBitField.Flags.ViewChannel] },
            { id: AGENT_ROLE_ID, allow: [PermissionsBitField.Flags.ViewChannel] }
        ]
    });

    // Création des salons[cite: 3]
    await guild.channels.create({ name: 'bienvenue', type: ChannelType.GuildText, parent: catClients });
    await guild.channels.create({ name: 'discussion-hrp', type: ChannelType.GuildText, parent: catHRP });
    await guild.channels.create({ name: 'media-hrp', type: ChannelType.GuildText, parent: catHRP });
    await guild.channels.create({ name: 'gestion-comptable', type: ChannelType.GuildText, parent: catAdmin });

    console.log("Structure du serveur créée avec succès !");
});

client.login(TOKEN);