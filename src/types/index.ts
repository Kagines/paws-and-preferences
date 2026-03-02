export interface Cat {
  id: number;
  url: string;
  name: string;
  tag: string;
}

export type SwipeDirection = "like" | "dislike";

export interface HistoryEntry {
  cat: Cat;
  direction: SwipeDirection;
}

export interface AppState {
  cats: Cat[];
  current: number;
  liked: Cat[];
  disliked: Cat[];
  history: HistoryEntry[];
  done: boolean;
  sessionKey: number;
}

export type AppAction =
  | { type: "SWIPE"; direction: SwipeDirection }
  | { type: "UNDO" }
  | { type: "RESTART" }
  | { type: "FINISH" };
