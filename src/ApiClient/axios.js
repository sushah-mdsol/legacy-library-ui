import axios from "axios"
import { API_BASE } from "../config"
import { Growl } from "../gridwerks-ui"

const client = axios.create({ baseURL: API_BASE })

// IE11 caches GET requests aggressively
client.interceptors.request.use(cfg => {
  if (cfg.method === "get") {
    cfg.params = Object.assign({}, cfg.params, { _: Date.now() })
  }
  return cfg
})

// server returns 200 + {error} for some failures, see JIRA LIB-212
client.interceptors.response.use(res => {
  if (res.data && res.data.error) {
    Growl.notify(2, "Error: " + res.data.error)
    return Promise.reject(new Error(res.data.error))
  }
  return res
})

export default client
