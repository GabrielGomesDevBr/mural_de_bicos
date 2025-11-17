import CardAnuncio from './CardAnuncio'

function ListaAnuncios({ anuncios }) {
  if (anuncios.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <div className="text-6xl mb-4">📋</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Nenhum anúncio encontrado
        </h3>
        <p className="text-gray-500">
          Seja o primeiro a cadastrar um anúncio ou ajuste os filtros
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4 text-gray-600">
        <span className="font-medium">{anuncios.length}</span> anúncio(s) encontrado(s)
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {anuncios.map((anuncio) => (
          <CardAnuncio key={anuncio.id} anuncio={anuncio} />
        ))}
      </div>
    </div>
  )
}

export default ListaAnuncios
