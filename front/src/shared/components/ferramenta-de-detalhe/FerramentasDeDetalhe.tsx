import { Box, Button, Divider, Icon, Paper, Skeleton, Typography, useMediaQuery, useTheme } from "@mui/material"
import type { Theme } from "@mui/material/styles"

interface IFerramentasDeDetalhe {
    textoBotaoNovo?: string
    mostrarBotaoNovo?: boolean
    mostrarBotaoVoltar?: boolean
    mostrarBotaoApagar?: boolean
    mostrarBotaoSalvar?: boolean
    mostrarBotaoSalvarEFechar?: boolean

    mostrarBotaoApagarCarregando?: boolean
    mostrarBotaoNovoCarregando?: boolean
    mostrarBotaoSalvarCarregando?: boolean
    mostrarBotaoSalvarEFecharCarregando?: boolean
    mostrarBotaoVoltarCarregando?: boolean

    aoClicarEmNovo?: () => void
    aoClicarEmVoltar?: () => void
    aoClicarEmApagar?: () => void
    aoClicarEmSalvar?: () => void
    aoClicarEmSalvarEFechar?: () => void
}

export const FerramentasDeDetalhe: React.FC<IFerramentasDeDetalhe> = ({
    textoBotaoNovo = 'Novo',

    mostrarBotaoApagar = true,
    mostrarBotaoNovo = true,
    mostrarBotaoSalvar = true,
    mostrarBotaoSalvarEFechar = false,
    mostrarBotaoVoltar = true,

    mostrarBotaoApagarCarregando = false,
    mostrarBotaoNovoCarregando = false,
    mostrarBotaoSalvarCarregando = false,
    mostrarBotaoSalvarEFecharCarregando = false,
    mostrarBotaoVoltarCarregando = false,

    aoClicarEmApagar,
    aoClicarEmNovo,
    aoClicarEmSalvar,
    aoClicarEmSalvarEFechar,
    aoClicarEmVoltar
}) => {
    const smDown = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'))
    const mdDown = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'))

    const theme = useTheme()
    return (
        <Box
            gap={1}
            height={theme.spacing(5)}
            marginX={1}
            padding={1}
            paddingX={2}
            display={"flex"}
            alignItems={"center"}
            component={Paper}
        >
            Ferramenta de detalhe
            {
                (mostrarBotaoSalvar && !mostrarBotaoSalvarCarregando) &&
                <Button
                    variant="contained"
                    disableElevation
                    onClick={aoClicarEmSalvar}
                    color="primary"
                    startIcon={<Icon>save</Icon>}
                >
                    <Typography variant="button" whiteSpace={"nowrap"} textOverflow={"ellipsis"} overflow={"hidden"}>
                        Salvar
                    </Typography>
                </Button>
            }
            {
                mostrarBotaoSalvarCarregando &&
                <Skeleton width={110} height={60} />
            }
            {
                (mostrarBotaoSalvarEFechar && !mostrarBotaoSalvarEFecharCarregando && !smDown && !mdDown) &&
                <Button
                    variant="outlined"
                    disableElevation
                    onClick={aoClicarEmSalvarEFechar}
                    color="primary"
                    startIcon={<Icon>save</Icon>}
                >
                    <Typography variant="button" whiteSpace={"nowrap"} textOverflow={"ellipsis"} overflow={"hidden"}>
                        Salvar e voltar
                    </Typography>
                </Button>
            }
            {
                (mostrarBotaoSalvarEFecharCarregando && !smDown && !mdDown) &&
                <Skeleton width={180} height={60} />
            }
            {
                (mostrarBotaoApagar && !mostrarBotaoApagarCarregando) &&
                <Button
                    variant="outlined"
                    disableElevation
                    onClick={aoClicarEmApagar}
                    color="primary"
                    startIcon={<Icon>delete</Icon>}
                >
                    <Typography variant="button" whiteSpace={"nowrap"} textOverflow={"ellipsis"} overflow={"hidden"}>
                        Apagar
                    </Typography>
                </Button>
            }
            {
                mostrarBotaoApagarCarregando &&
                <Skeleton width={110} height={60} />
            }
            {
                (mostrarBotaoNovo && !mostrarBotaoNovoCarregando && !smDown) &&
                <Button
                    variant="outlined"
                    disableElevation
                    onClick={aoClicarEmNovo}
                    color="primary"
                    startIcon={<Icon>add</Icon>}
                >
                    <Typography variant="button" whiteSpace={"nowrap"} textOverflow={"ellipsis"} overflow={"hidden"}>
                        {textoBotaoNovo}
                    </Typography>
                </Button>
            }
            {
                (mostrarBotaoNovoCarregando && !smDown) &&
                <Skeleton width={110} height={60} />
            }
            {
                (mostrarBotaoVoltar && (mostrarBotaoNovo || mostrarBotaoApagar || mostrarBotaoSalvar || mostrarBotaoSalvarEFechar)) &&
                <Divider variant="middle" orientation="vertical" />
            }
            {
                (mostrarBotaoVoltar && !mostrarBotaoVoltarCarregando) &&
                <Button
                    variant="outlined"
                    disableElevation
                    color="primary"
                    onClick={aoClicarEmVoltar}
                    startIcon={<Icon>arrow_back</Icon>}
                >
                    <Typography variant="button" whiteSpace={"nowrap"} textOverflow={"ellipsis"} overflow={"hidden"}>
                        Voltar
                    </Typography>
                </Button>
            }
            {
                mostrarBotaoVoltarCarregando &&
                <Skeleton width={110} height={60} />
            }
        </Box>
    )
}