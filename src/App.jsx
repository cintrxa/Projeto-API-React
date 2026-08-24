import DataFetcher from "./components/DataFetcher";

function App() {
  return (
    <div className="App">
      <h1 className="">
        Aula: Requisições HTTP em React
      </h1>
      {/*Renderiza o componente que faz a requisição*/}
      <DataFetcher />
    </div>
  )
}