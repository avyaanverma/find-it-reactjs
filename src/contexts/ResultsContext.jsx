import React, { createContext, useState } from "react";

const ResultContext = createContext();
const baseUrl = "https://google-search74.p.rapidapi.com";
// ?query=Nike&limit=10&related_keywords=true"

export const ResultContextProvider = ({children}) =>{
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searchTerm,setSearchTerm] = useState('');

    const getResults = async (type) =>{
        setIsLoading(true);

        const response = await fetch(`${baseUrl}${type}`,{
            method: "GET",
            headers:{
                'x-rapidapi-key': 'e47476abb7msh14f9a76a6368c2bp1c4a47jsn8cdb7b170117',
		        'x-rapidapi-host': 'google-search74.p.rapidapi.com',
		        'Content-Type': 'application/json'
            }
        })

        const data = await response.json();

        setResults(data);
        setIsLoading(false);
    }

    return (
        <ResultContext.Provider value={{results, isLoading,searchTerm, setSearchTerm,getResults}}>
            {children}
        </ResultContext.Provider>
    );
} 

export const useResultContext = () => useContext(ResultContext);


