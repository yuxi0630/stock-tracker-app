// d:\F\stocks_app\stocks_app\components\WatchlistButton.tsx
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { addToWatchlist, removeFromWatchlist } from '@/lib/actions/watchlist.actions';

interface WatchlistButtonProps {
  symbol: string;
  company: string;
  isInWatchlist: boolean;
  showTrashIcon?: boolean;
  type?: 'button' | 'icon';
  onWatchlistChange?: (symbol: string, isAdded: boolean) => void;
}

const WatchlistButton = ({
  symbol,
  company,
  isInWatchlist: initialIsInWatchlist,
  showTrashIcon = false,
  type = 'button',
  onWatchlistChange,
}: WatchlistButtonProps) => {
  const [isInWatchlist, setIsInWatchlist] = useState(initialIsInWatchlist);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleWatchlist = async () => {
    setIsLoading(true);
    try {
      if (isInWatchlist) {
        await removeFromWatchlist(symbol);
        setIsInWatchlist(false);
        onWatchlistChange?.(symbol, false);
      } else {
        await addToWatchlist(symbol, company);
        setIsInWatchlist(true);
        onWatchlistChange?.(symbol, true);
      }
    } catch (error) {
      console.error('Failed to toggle watchlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (type === 'icon') {
    return (
      <button
        onClick={handleToggleWatchlist}
        disabled={isLoading}
        className={cn(
          'watchlist-icon-btn',
          isInWatchlist && 'watchlist-icon-added'
        )}
        title={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
      >
        {showTrashIcon && isInWatchlist ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-destructive"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={isInWatchlist ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        )}
      </button>
    );
  }

  return (
    <Button
      onClick={handleToggleWatchlist}
      disabled={isLoading}
      className={cn(
        'watchlist-btn',
        isInWatchlist && 'watchlist-remove'
      )}
      variant="secondary"
    >
      {isLoading ? (
        'Loading...'
      ) : isInWatchlist ? (
        'Remove from Watchlist'
      ) : (
        'Add to Watchlist'
      )}
    </Button>
  );
};

export default WatchlistButton;