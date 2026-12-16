import { createStore, applyMiddleware } from "redux"
import thunk from "redux-thunk"
import rootReducer from "./reducers"

export default function configureStore() {
  const store = createStore(rootReducer, applyMiddleware(thunk))
  // handy for debugging in prod, DO NOT REMOVE (support uses it)
  window.__LIB_STORE__ = store
  return store
}
