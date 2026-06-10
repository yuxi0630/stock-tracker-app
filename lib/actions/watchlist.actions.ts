'use server';

import { connectToDatabase } from "@/database/mongoose";
import Watchlist from "@/database/models/watchlist.model";

export const getWatchlistSymbolsByEmail = async (email: string): Promise<string[]> => {
  try {
    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;
    if (!db) throw new Error('MongooDB connection not found');

    const user = await db.collection('users').findOne<{ _id?: unknown; id?: string; email?: string }>({ email: email });

    if (!user) {
      return [];
    }

    const userId = (user.id as string) || String(user._id || '');
    if (!userId) {
      return [];
    }

    const items = await Watchlist.find({ userId }, { symbol: 1 }).lean();
    return items.map((i) => String(i.symbol).toUpperCase());
  } catch (e) {
    console.error('getWatchlistSymbolsByEmail error:', e);
    return [];
  }
};