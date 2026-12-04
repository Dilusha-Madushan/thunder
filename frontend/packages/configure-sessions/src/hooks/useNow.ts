// Copyright (c) 2026, Choreo Labs LLC. (https://choreolabs.com).
//
// Choreo Labs licenses this file to you under the Apache License,
// Version 2.0 (the "License"); you may not use this file except
// in compliance with the License.
// You may obtain a copy of the License at
//
// http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing,
// software distributed under the License is distributed on an
// "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
// KIND, either express or implied. See the License for the
// specific language governing permissions and limitations
// under the License.

import {useCallback, useSyncExternalStore} from 'react';

interface Ticker {
  now: number;
  listeners: Set<() => void>;
  timer?: ReturnType<typeof setInterval>;
}

// One timer per interval, shared by every component showing a time that moves at that pace.
const tickers = new Map<number, Ticker>();

const tickerFor = (intervalMs: number): Ticker => {
  let ticker = tickers.get(intervalMs);
  if (!ticker) {
    ticker = {now: Date.now(), listeners: new Set()};
    tickers.set(intervalMs, ticker);
  }
  return ticker;
};

/**
 * The current time, refreshed every `intervalMs`, so times shown relative to now keep moving. Every
 * component asking for the same interval shares one timer, which stops when the last one unmounts.
 *
 * @param intervalMs - How often to refresh, in milliseconds
 * @returns The current time in milliseconds since the epoch
 */
export default function useNow(intervalMs: number): number {
  const subscribe = useCallback(
    (onTick: () => void): (() => void) => {
      const ticker = tickerFor(intervalMs);
      ticker.listeners.add(onTick);
      if (!ticker.timer) {
        ticker.now = Date.now();
        ticker.timer = setInterval(() => {
          ticker.now = Date.now();
          ticker.listeners.forEach((listener) => listener());
        }, intervalMs);
      }
      return (): void => {
        ticker.listeners.delete(onTick);
        if (ticker.listeners.size === 0) {
          clearInterval(ticker.timer);
          ticker.timer = undefined;
        }
      };
    },
    [intervalMs],
  );

  return useSyncExternalStore(subscribe, () => tickerFor(intervalMs).now);
}
