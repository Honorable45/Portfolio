'use client';

import { createContext, useContext, useState, useEffect } from "react";

interface ThemeContextType {
    theme : boolean;
    changeTheme: ()=> void;
}

const ThemeContext = createContext<ThemeContextType>({
    theme : true,
    changeTheme:()=>{}
})


export function ThemeProvider({enfant} : {enfant : React.ReactNode}){
    const [theme, setTheme]= useState(true);

    function changeTheme(){

    }

    return <ThemeContext.Provider value={{theme, changeTheme }}>
        {enfant}
    </ThemeContext.Provider>

}


export function useTheme(){
    const context = useContext(ThemeContext);
    if (!context) {
        alert("Tu as oublié de mettre l'enveloppe");
        return ;
    }
    return context;
}