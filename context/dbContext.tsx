import { createContext, ReactNode, useContext } from "react";

interface I_DBContext {}

const DBContext = createContext({} as I_DBContext);

export function DBContextProvider(props: { children: ReactNode }) {
    return <DBContext.Provider value={{}}>{props.children}</DBContext.Provider>;
}

export function useDBContext() {
    return useContext(DBContext);
}
