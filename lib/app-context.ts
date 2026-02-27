import type { User, Highlight, Message, PaidCall, ConfusionMark, Bookmark } from "./mock-data"

export interface AppState {
  // Navigation
  currentView: "public" | "user-dashboard" | "admin-dashboard"
  currentPage: string

  // User state
  currentUser: User | null
  isLoggedIn: boolean

  // User dashboard state
  userBookmarks: Bookmark[]
  userHighlights: Highlight[]
  userMessages: Message[]
  userPaidCalls: PaidCall[]
  confusionMarks: ConfusionMark[]

  // Blog list state
  selectedCategory: string
  searchQuery: string

  // Blog preview state
  selectedBlogId: string | null
  currentReadingPosition: number

  // URL Routing state
  urlPath: string
}

export const initialAppState: AppState = {
  currentView: "public",
  currentPage: "home",
  currentUser: null,
  isLoggedIn: false,
  userBookmarks: [],
  userHighlights: [],
  userMessages: [],
  userPaidCalls: [],
  confusionMarks: [],
  selectedCategory: "All",
  searchQuery: "",
  selectedBlogId: null,
  currentReadingPosition: 0,
  urlPath: "/",
}

export type AppAction =
  | { type: "SET_VIEW"; payload: "public" | "user-dashboard" | "admin-dashboard" }
  | { type: "SET_PAGE"; payload: string }
  | { type: "SET_USER"; payload: User | null }
  | { type: "SET_LOGGED_IN"; payload: boolean }
  | { type: "SET_CATEGORY"; payload: string }
  | { type: "SET_SEARCH"; payload: string }
  | { type: "SET_SELECTED_BLOG"; payload: string | null }
  | { type: "ADD_BOOKMARK"; payload: Bookmark }
  | { type: "REMOVE_BOOKMARK"; payload: string }
  | { type: "UPDATE_READING_POSITION"; payload: { blogId: string; position: number; text?: string } }
  | { type: "SET_READING_POSITION"; payload: number }
  | { type: "ADD_HIGHLIGHT"; payload: Highlight }
  | { type: "REMOVE_HIGHLIGHT"; payload: string }
  | { type: "ADD_MESSAGE"; payload: Message }
  | { type: "ADD_PAID_CALL"; payload: PaidCall }
  | { type: "ADD_CONFUSION_MARK"; payload: ConfusionMark }
  | { type: "SET_URL_PATH"; payload: string }
  | { type: "RESET_STATE" }

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_VIEW":
      return { ...state, currentView: action.payload }
    case "SET_PAGE":
      return { ...state, currentPage: action.payload }
    case "SET_USER":
      return { ...state, currentUser: action.payload }
    case "SET_LOGGED_IN":
      return { ...state, isLoggedIn: action.payload }
    case "SET_CATEGORY":
      return { ...state, selectedCategory: action.payload }
    case "SET_SEARCH":
      return { ...state, searchQuery: action.payload }
    case "SET_SELECTED_BLOG":
      return { ...state, selectedBlogId: action.payload }
    case "ADD_BOOKMARK":
      return {
        ...state,
        userBookmarks: state.userBookmarks.some((b) => b.blogId === action.payload.blogId)
          ? state.userBookmarks
          : [...state.userBookmarks, action.payload],
      }
    case "REMOVE_BOOKMARK":
      return {
        ...state,
        userBookmarks: state.userBookmarks.filter((b) => b.blogId !== action.payload),
      }
    case "UPDATE_READING_POSITION":
      return {
        ...state,
        userBookmarks: state.userBookmarks.map((b) =>
          b.blogId === action.payload.blogId
            ? {
                ...b,
                readingPosition: action.payload.position,
                readingPositionText: action.payload.text,
              }
            : b,
        ),
      }
    case "SET_READING_POSITION":
      return { ...state, currentReadingPosition: action.payload }
    case "ADD_HIGHLIGHT":
      return {
        ...state,
        userHighlights: [...state.userHighlights, action.payload],
      }
    case "REMOVE_HIGHLIGHT":
      return {
        ...state,
        userHighlights: state.userHighlights.filter((h) => h.id !== action.payload),
      }
    case "ADD_MESSAGE":
      return {
        ...state,
        userMessages: [...state.userMessages, action.payload],
      }
    case "ADD_PAID_CALL":
      return {
        ...state,
        userPaidCalls: [...state.userPaidCalls, action.payload],
      }
    case "ADD_CONFUSION_MARK":
      return {
        ...state,
        confusionMarks: [...state.confusionMarks, action.payload],
      }
    case "SET_URL_PATH":
      return {
        ...state,
        urlPath: action.payload,
      }
    case "RESET_STATE":
      return initialAppState
    default:
      return state
  }
}
