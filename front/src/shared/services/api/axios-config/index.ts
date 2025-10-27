import axios from "axios"
import { errorInterceptor, responseInterceptor } from "./interceptors"
import { Enviroment } from "../../../enviroments"

const Api = axios.create({
    baseURL: Enviroment.URL_BASICA
})

Api.interceptors.response.use(
    (response) => responseInterceptor(response),
    (error) => errorInterceptor(error),
)

export { Api }