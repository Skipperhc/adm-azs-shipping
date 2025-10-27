import { Avatar, Box, Divider, Drawer, Icon, List, ListItemButton, ListItemIcon, ListItemText, useMediaQuery, useTheme } from "@mui/material"
import { useAppThemeContext, useDrawerContext } from "../../context"
import { useMatch, useNavigate, useResolvedPath } from "react-router-dom"

interface IMenuLateralProps {
    children: React.ReactNode
}

interface IListItemLinkProps {
    label: string
    icon: string
    to: string
    onClick: (() => void) | undefined
}

const ListItemLink: React.FC<IListItemLinkProps> = ({ to, icon, label, onClick }) => {

    const navigate = useNavigate()

    const resolvedPath = useResolvedPath(to)
    const match = useMatch({ path: resolvedPath.pathname, end: false })

    const handleClick = () => {
        onClick?.()
        navigate(to)
    }

    return (
        <ListItemButton selected={!!match} onClick={handleClick}>
            <ListItemIcon>
                <Icon>{icon}</Icon>
            </ListItemIcon>
            <ListItemText primary={label} />
        </ListItemButton>
    )
}

export const MenuLateral: React.FC<IMenuLateralProps> = ({ children }) => {
    const theme = useTheme()
    const smDown = useMediaQuery(theme.breakpoints.down('sm'))
    const { isDrawerOpen, toggleDrawerOpen, drawerOptions } = useDrawerContext()
    const { toggleTheme } = useAppThemeContext()

    return (
        <>
            <Drawer open={isDrawerOpen} variant={smDown ? 'temporary' : 'permanent'} onClose={toggleDrawerOpen}>
                <Box height="100%" display="flex" flexDirection="column" width={theme.spacing(28)}>
                    <Box flex={1} flexDirection={"column"} alignContent={"center"} justifyContent={"center"}>
                        <List component="nav">
                            {
                                drawerOptions.map(drawerOption => (
                                    <ListItemLink
                                        key={drawerOption.path}
                                        icon={drawerOption.icon}
                                        to={drawerOption.path}
                                        label={drawerOption.label}
                                        onClick={smDown ? toggleDrawerOpen : undefined}
                                    />
                                ))
                            }
                        </List>
                    </Box>
                    <Box>
                        <List component="nav">
                            <ListItemButton onClick={toggleTheme}>
                                <ListItemIcon>
                                    <Icon>dark_mode</Icon>
                                </ListItemIcon>
                                <ListItemText primary={"Alternar Tema"} />
                            </ListItemButton>
                        </List>
                    </Box>
                </Box>
            </Drawer>
            <Box height="100vh" marginLeft={smDown ? 0 : theme.spacing(28)}>
                {children}
            </Box>
        </>
    )
}