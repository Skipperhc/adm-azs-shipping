import { Box, Button, Icon, Paper, TextField, useTheme } from "@mui/material"

interface IFerramentaDePesquisaProps {
    textoDaBusca?: string
    onChangeSearchText?: (newText: string) => void
    showButton?: boolean
    onClickNewFrete: () => void
    showDummyDataButton?: boolean
    onClickGDummyData?: () => void
}

export const FerramentaDePesquisa: React.FC<IFerramentaDePesquisaProps> = ({
    textoDaBusca,
    onChangeSearchText,
    showButton = true,
    onClickNewFrete,
    showDummyDataButton = true,
    onClickGDummyData
}) => {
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
            <TextField
                placeholder="Pesquisar..."
                size="small"
                value={textoDaBusca}
                onChange={(e) => onChangeSearchText?.(e.target.value)}
            />
            <Box flex={1} display={"flex"} justifyContent={"end"}>
                {showDummyDataButton &&
                    <Button
                        variant="contained"
                        disableElevation
                        color="primary"
                        onClick={onClickGDummyData}
                        endIcon={<Icon>refresh</Icon>}
                    >Gerar dummy data</Button>
                }
            </Box>
            <Box flex={1} display={"flex"} justifyContent={"end"}>
                {showButton &&
                    <Button
                        variant="contained"
                        disableElevation
                        color="primary"
                        onClick={onClickNewFrete}
                        endIcon={<Icon>add</Icon>}
                    >Novo frete</Button>
                }
            </Box>
        </Box>

    )
}