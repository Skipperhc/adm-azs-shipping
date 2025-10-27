import { Navigate, Route, Routes } from "react-router-dom";
import { useDrawerContext } from "../shared/context";
import { useEffect } from "react";
import { DetailFrete, ListFretes } from "../pages";

export const AppRoutes = () => {
    const { setDrawerOption } = useDrawerContext();

    useEffect(() => {
        setDrawerOption([
            {
                icon: 'home',
                label: 'Lista dos fretes',
                path: '/'
            },
            {
                icon: 'add',
                label: 'Criar frete',
                path: '/fretes/detalhe/novo'
            },
        ])
    }, [])

    return (
        <Routes>
            <Route path="/" element={<ListFretes />} />
            <Route path="/fretes/detalhe/:id" element={<DetailFrete />} />
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}