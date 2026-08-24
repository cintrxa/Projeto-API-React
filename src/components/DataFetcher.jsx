import React, { useState, useEffect } from "react";

function DataFetcher() {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch("https://jsonplaceholder.typicode.com/posts");

                if (!response.ok) {
                    throw new Error(`Erro de rede: ${response.status} ${response.statusText}`);
                }

                const jsonData = await response.json();

                setData(jsonData);
            } catch (err) {
                console.error("Falha ao buscar dados: ", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [])

    if (loading) {
        return (
            <div className='flex justify-center items-center h-screen bg-gray-100'>
                <div className='text-xl font-semibold text-gray-700 p-4 rounded-lg shadow-md bg-white'>
                    Carregando dados...
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className='flex justify-center items-center h-screen bg-red-100'>
                <div className='text-xl font-semibold text-red-700 p-4 rounded-lg shadow-md bg-white'>
                    Erro: {error}
                </div>
            </div>
        );
    }
    return (
        <div className=''>
            <h2> className='' Dados da API</h2>
            <div className=''>
                {data ? (
                    <>
                        <h3>{data.title}</h3>
                        <p>{data.body}</p>
                        <p>ID do Post: {data.id}</p>
                        <p>ID do Usuário: {data.userId}</p>
                    </>
                ) : (
                    <p className=''>Nenhum dado encontrado</p>
                )}
            </div>
        </div>
    )
};

export default DataFetcher