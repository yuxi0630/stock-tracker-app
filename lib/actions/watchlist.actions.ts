// d:\F\stocks_app\stocks_app\lib\actions\watchlist.actions.ts
'use server';

import { connectToDatabase } from "@/database/mongoose";
import Watchlist from "@/database/models/watchlist.model";
import { headers } from "next/headers";
import { auth } from "@/lib/better-auth/auth";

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

export const addToWatchlist = async (symbol: string, company: string) => {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      throw new Error('Unauthorized');
    }

    const mongoose = await connectToDatabase();
    const userId = session.user.id;

    await Watchlist.create({
      userId,
      symbol: symbol.toUpperCase(),
      company,
    });

    return { success: true };
  } catch (error) {
    console.error('addToWatchlist error:', error);
    return { success: false, error: 'Failed to add to watchlist' };
  }
};

export const removeFromWatchlist = async (symbol: string) => {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      throw new Error('Unauthorized');
    }

    const mongoose = await connectToDatabase();
    const userId = session.user.id;

    await Watchlist.deleteOne({
      userId,
      symbol: symbol.toUpperCase(),
    });

    return { success: true };
  } catch (error) {
    console.error('removeFromWatchlist error:', error);
    return { success: false, error: 'Failed to remove from watchlist' };
  }
};

export const getWatchlistItems = async () => {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      throw new Error('Unauthorized');
    }

    const mongoose = await connectToDatabase();
    const userId = session.user.id;

    const items = await Watchlist.find({ userId }).lean();
    return items;
  } catch (error) {
    console.error('getWatchlistItems error:', error);
    return [];
  }
};