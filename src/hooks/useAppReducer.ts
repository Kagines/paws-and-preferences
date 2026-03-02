import { useReducer } from "react";
import { generateCats } from "../utils/cats";
import type { AppState, AppAction } from "../types";

const initialState = (): AppState => ({
  cats: generateCats(),
  current: 0,
  liked: [],
  disliked: [],
  history: [],
  done: false,
  sessionKey: 0,
});

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SWIPE": {
      const cat = state.cats[state.current];
      if (!cat) return state;
      return {
        ...state,
        current: state.current + 1,
        liked:
          action.direction === "like" ? [...state.liked, cat] : state.liked,
        disliked:
          action.direction === "dislike"
            ? [...state.disliked, cat]
            : state.disliked,
        history: [...state.history, { cat, direction: action.direction }],
      };
    }

    case "FINISH":
      return { ...state, done: true };

    case "UNDO": {
      if (!state.history.length) return state;
      const last = state.history[state.history.length - 1];
      return {
        ...state,
        current: state.current - 1,
        liked:
          last.direction === "like" ? state.liked.slice(0, -1) : state.liked,
        disliked:
          last.direction === "dislike"
            ? state.disliked.slice(0, -1)
            : state.disliked,
        history: state.history.slice(0, -1),
        done: false,
      };
    }

    case "RESTART":
      return {
        ...initialState(),
        sessionKey: state.sessionKey + 1,
      };

    default:
      return state;
  }
}

export function useAppReducer() {
  return useReducer(appReducer, undefined, initialState);
}
