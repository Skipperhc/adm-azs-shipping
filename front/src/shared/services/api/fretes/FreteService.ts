import { Enviroment } from "../../../enviroments"
import { Api } from "../axios-config"

export interface IFrete {
    id: number
    address: string,
    price: number,
    clientId: number,
    height?: number,
    width?: number,
    length?: number,
    weight?: number
}

export interface IFretePageable {
    totalElements: number
    totalPages: number
    size: number
    content: IFrete[]
}

const getAll = async (): Promise<IFrete[] | Error> => {
    try {
        const relativeUrl = `/frete`
        const { data } = await Api.get(relativeUrl)
        if (data) return data

        return new Error("Erro ao listar fretes")
    } catch (error) {
        console.log(error)
        return new Error((error as { message: string }).message || "Erro ao listar todos os fretes")
    }
}
const getById = async (id: number): Promise<IFrete | Error> => {
    try {
        const relativeUrl = `/frete/${id}`
        const { data } = await Api.get(relativeUrl)
        if (data) return data

        return new Error("Erro ao listar fretes")
    } catch (error) {
        console.log(error)
        return new Error((error as { message: string }).message || "Erro ao listar todos os fretes")
    }
}
const getByString = async (page = 0, size = Enviroment.REQUEST_SIZE, searchText:string = ""): Promise<IFretePageable | Error> => {
    try {
        const relativeUrl = `/frete/allfields?page=${page}&size=${size}&search=${searchText}`
        const { data } = await Api.get(relativeUrl)
        if (data) return data

        return new Error("Erro ao buscar por fretes")
    } catch (error) {
        console.log(error)
        return new Error((error as { message: string }).message || "Erro ao buscar fretes por string")
    }
}
const create = async (frete: Omit<IFrete, "id">): Promise<IFrete | Error> => {
    try {
        const relativeUrl = `/frete`
        const { data } = await Api.post<IFrete>(relativeUrl, frete)
        if (data) return data

        return new Error("Erro ao buscar por fretes")
    } catch (error) {
        console.log(error)
        return new Error((error as { message: string }).message || "Erro ao criar frete")
    }
}
const updateById = async (id: number, frete: IFrete): Promise<IFrete | Error> => {
    try {
        const relativeUrl = `/frete/${id}`
        const { data } = await Api.put<IFrete>(relativeUrl, frete)
        if (data) return data

        return new Error("Erro ao editar frete por id")
    } catch (error) {
        console.log(error)
        return new Error((error as { message: string }).message || "Erro ao editar frete")
    }
}
const deleteById = async (id: number): Promise<number| Error> => {
    try {
        const relativeUrl = `/frete/${id}`
        const { data } = await Api.delete<number>(relativeUrl)
        if (data) return data

        return new Error("Erro ao editar frete por id")
    } catch (error) {
        console.log(error)
        return new Error((error as { message: string }).message || "Erro ao deletar frete")
    }
}

export const FreteService = {
    getAll,
    getById,
    create,
    updateById,
    deleteById,
    getByString
}