import { useNavigate, useParams } from "react-router-dom"
import { LayoutBaseDePagina } from "../../shared/layouts"
import { FerramentasDeDetalhe } from "../../shared/components/ferramenta-de-detalhe/FerramentasDeDetalhe"
import { useEffect, useRef, useState } from "react"
import { FreteService } from "../../shared/services/api/fretes/FreteService"
import { Form } from "@unform/web"
import { VTextField } from "../../shared/forms"
import { Scope, type FormHandles } from "@unform/core"
import { Box, Grid, LinearProgress, Paper } from "@mui/material"

interface IFormData {
    address: string,
    price: number,
    clientId: number,
    height: number,
    width: number,
    length: number,
    weight: number
}

export const DetailFrete: React.FC = () => {
    const { id = 'novo' } = useParams<'id'>()
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false)
    const [addressFrete, setAddress] = useState<string>()
    const formRef = useRef<FormHandles>(null)

    useEffect(() => {
        if (id !== "novo") {
            setIsLoading(true)
            FreteService.getById(Number(id)).then((result) => {
                setIsLoading(false)
                if (result instanceof Error) {
                    alert(result.message)
                    navigate("/fretes")
                } else {
                    setAddress(result.address)
                    formRef.current?.setData(result)
                }
            })
        }
    }, [id])

    const handleSave = (dados: IFormData) => {
        setIsLoading(true)
        if (id === "novo") {
            FreteService.create(dados).then((result) => {
                setIsLoading(false)
                if (result instanceof Error) {
                    alert(result.message)
                } else {
                    navigate(`/fretes/detalhe/${result.id}`)
                }
            })
        } else {
            FreteService.updateById(Number(id), { id: Number(id), ...dados }).then((result) => {
                setIsLoading(false)
                if (result instanceof Error) {
                    alert(result.message)
                } else {
                    navigate(`/frete`)
                }
            })
        }
    }

    const handleDelete = (id: number) => {
        if (confirm("Deseja apagar o frete?")) {
            FreteService.deleteById(id).then(result => {
                if (result instanceof Error) {
                    alert(result.message)
                    return
                } else {
                    alert("Frete apagado!")
                    navigate("/frete")
                }
            })
        }
    }

    return (
        <LayoutBaseDePagina
            titulo={id === "novo" ? "Novo frete" : `Endereço: ${addressFrete}`}
            barraDeFerramentas={
                <FerramentasDeDetalhe
                    textoBotaoNovo="Novo"
                    mostrarBotaoSalvarEFechar={false}
                    mostrarBotaoNovo={false}
                    mostrarBotaoApagar={id !== "novo"}

                    aoClicarEmSalvar={() => formRef.current?.submitForm()}
                    aoClicarEmSalvarEFechar={() => formRef.current?.submitForm()}
                    aoClicarEmApagar={() => handleDelete(Number(id))}
                    aoClicarEmNovo={() => navigate("/fretes/detalhe/novo")}
                    aoClicarEmVoltar={() => navigate("/fretes")}
                />}
        >
            <Form ref={formRef} onSubmit={handleSave} placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
                <Box margin={1} display={"flex"} flexDirection={"column"} component={Paper} variant="outlined">
                    <Grid container direction={"column"} padding={2} spacing={2}>

                        {isLoading &&
                            <Grid>
                                <LinearProgress variant="indeterminate" />
                            </Grid>
                        }

                        <Grid container direction={"row"}>
                            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                                <VTextField disabled={isLoading} fullWidth required type="text" label="Endereço" placeholder="Endereço" name="address" />
                            </Grid>
                        </Grid>
                        <Grid container direction={"row"} spacing={2}>
                            <Grid size={{ xs: 8 }}>
                                <VTextField disabled={isLoading} fullWidth type="number" required label="Preço" placeholder="Preço" name="price" />
                            </Grid>
                            <Grid size={{ xs: 4 }}>
                                <VTextField disabled={isLoading} fullWidth type="number" required label="Id" placeholder="Id do cliente" name="clientId" />
                            </Grid>
                        </Grid>
                        <Grid container direction={"row"}>
                            <Grid size={{ xs: 3 }}>
                                <VTextField disabled={isLoading} type="number" label="Largura - cm" placeholder="Largura" name="width" />
                            </Grid>
                            <Grid size={{ xs: 3 }}>
                                <VTextField disabled={isLoading} type="number" label="Altura  - cm" placeholder="Altura" name="height" />
                            </Grid>
                            <Grid size={{ xs: 3 }}>
                                <VTextField disabled={isLoading} type="number" label="Comprimento - cm" placeholder="Comprimento" name="length" />
                            </Grid>
                            <Grid size={{ xs: 3 }}>
                                <VTextField disabled={isLoading} type="number" label="Peso - cm" placeholder="Peso" name="weight" />
                            </Grid>
                        </Grid>
                    </Grid>
                </Box>
            </Form>
        </LayoutBaseDePagina>
    )
}