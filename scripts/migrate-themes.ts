import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '@/core/models/User';

// Load environment variables
dotenv.config();

const OLD_TO_NEW_THEME_MAP: Record<string, string> = {
    'tokyo-night': 'dither',
    'sunset-bliss': 'calm-frosted',
    'ocean-breeze': 'calm-frosted',
    'forest-zen': 'calm-frosted',
    'rainbow': 'shadcn-white',
    'grid': 'shadcn-white',
    'stars': 'dither',
    'hero': 'shadcn-white'
};

async function migrateThemes() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is not defined in environment variables');
        }

        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const users = await User.find({});
        console.log(`Found ${users.length} users to check`);

        let updatedCount = 0;
        for (const user of users) {
            const oldTheme = user.theme;
            const newTheme = OLD_TO_NEW_THEME_MAP[oldTheme] || 'shadcn-white';

            if (oldTheme !== newTheme) {
                user.theme = newTheme;
                await user.save();
                console.log(`Updated ${user.username}: ${oldTheme} -> ${newTheme}`);
                updatedCount++;
            }
        }

        console.log(`\nMigration complete! Updated ${updatedCount} users.`);
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrateThemes();
