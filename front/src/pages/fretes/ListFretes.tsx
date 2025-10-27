import { Icon, IconButton, LinearProgress, Pagination, Paper, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TableRow } from "@mui/material"
import { FerramentaDePesquisa } from "../../shared/components"
import { LayoutBaseDePagina } from "../../shared/layouts"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useEffect, useMemo, useState } from "react"
import { FreteService, type IFrete } from "../../shared/services/api/fretes/FreteService"
import { useDebounce } from "../../shared/hooks"
import { preencherBanco } from "../../shared/services/api/DummyData"
import { Enviroment } from "../../shared/enviroments"

export const ListFretes = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const { debounce } = useDebounce(1000, true)
    const navigate = useNavigate()

    const [rows, setRows] = useState<IFrete[]>([])
    const [totalCount, setTotalCount] = useState<number>(0)
    const [isLoading, setIsLoading] = useState<boolean>(true)

    const search = useMemo(() => {
        return searchParams.get('search') || ''
    }, [searchParams])

    const page = useMemo(() => {
        return Number(searchParams.get('page') || '1')
    }, [searchParams])

    useEffect(() => {
        setIsLoading(true)
        debounce(() => {
            FreteService.getByString((page - 1), Enviroment.REQUEST_SIZE, search).then((result) => {
                setIsLoading(false)

                if (result instanceof Error) {
                    alert(result.message)
                    return
                } else {
                    setRows(result.content)
                    setTotalCount(result.totalElements)
                    console.log(result ? result : 'Não encontrou nada')
                }
            })
        })
    }, [search, page])

    const handleDelete = (id: number) => {
        if (confirm("Deseja apagar o frete?")) {
            FreteService.deleteById(id).then(result => {
                if (result instanceof Error) {
                    alert(result.message)
                    return
                } else {
                    alert("Frete apagado!")
                    setRows(oldRows => {
                        return [
                            ...oldRows.filter(oldRow => oldRow.id !== id)
                        ]
                    })
                }
            })
        }
    }

    return (
        <LayoutBaseDePagina
            titulo="Lista de fretes"
            barraDeFerramentas={
                <FerramentaDePesquisa
                    textoDaBusca={search}
                    onClickGDummyData={() => {preencherBanco()}}
                    showDummyDataButton={totalCount === 0}
                    onClickNewFrete={() => navigate("/fretes/detalhe/novo")}
                    onChangeSearchText={text => setSearchParams({ search: text, page: "1" }, { replace: true })}
                />
            }>
            <TableContainer component={Paper} variant="outlined" sx={{ m: 1, width: 'auto', height: 'auto' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Ações</TableCell>
                            <TableCell>Endereço</TableCell>
                            <TableCell>Preço</TableCell>
                            <TableCell>Id do cliente</TableCell>
                            <TableCell>Dimensões</TableCell>
                            <TableCell>Peso</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map(row => {
                            return (
                                <TableRow key={row.id}>
                                    <TableCell>
                                        <IconButton onClick={() => handleDelete(row.id)} size="small">
                                            <Icon>delete</Icon>
                                        </IconButton>
                                        <IconButton onClick={() => {
                                            navigate(`/fretes/detalhe/${row.id}`)
                                        }} size="small">
                                            <Icon>edit</Icon>
                                        </IconButton>
                                    </TableCell>
                                    <TableCell>{row.address}</TableCell>
                                    <TableCell>{row.price}</TableCell>
                                    <TableCell>{row.clientId}</TableCell>
                                    {row.height ?
                                        <TableCell>{`${row.height}x${row.width}x${row.length}`}</TableCell>
                                        :
                                        <TableCell>{`Não informado`}</TableCell>

                                    }
                                    {row.weight ?
                                        <TableCell>{row.weight}</TableCell>
                                        :
                                        <TableCell>{`Não informado`}</TableCell>

                                    }
                                </TableRow>
                            )
                        })}
                    </TableBody>
                    {totalCount === 0 && !isLoading &&
                        <caption>Nenhum frete encontrado</caption>
                        
                    }
                    <TableFooter>
                        {isLoading &&
                            <TableRow>
                                <TableCell colSpan={5}>
                                    <LinearProgress variant="indeterminate" />
                                </TableCell>
                            </TableRow>
                        }
                        {(totalCount > 0 && totalCount > Enviroment.REQUEST_SIZE) &&
                            <TableRow>
                                <TableCell colSpan={5}>
                                    <Pagination
                                        page={page}
                                        onChange={(_, newPage) => {
                                            setSearchParams({ search, page: newPage.toString() }, { replace: true })
                                        }}
                                        count={Math.ceil(totalCount / Enviroment.REQUEST_SIZE)}
                                    />
                                </TableCell>
                            </TableRow>
                        }
                    </TableFooter>
                </Table>
            </TableContainer>
        </LayoutBaseDePagina>
    )
}