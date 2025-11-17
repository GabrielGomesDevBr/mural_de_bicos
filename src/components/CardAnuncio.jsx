function CardAnuncio({ anuncio }) {
  const icoCategoria = {
    'Limpeza': '🧹',
    'Jardinagem': '🌱',
    'Pequenos reparos': '🔧',
    'Mudanças/Carretos': '🚚',
    'Ajudante geral': '👷',
    'Cuidador': '🤝',
    'Outros': '💼'
  }

  const formatarData = (data) => {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  const corTipo = anuncio.tipo === 'trabalhador'
    ? 'bg-blue-100 text-blue-800 border-blue-300'
    : 'bg-green-100 text-green-800 border-green-300'

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg active:shadow-xl transition-shadow p-4 sm:p-6 border-l-4 border-indigo-500">
      {/* Header com tipo */}
      <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
        <div className="flex items-center gap-2 sm:gap-3 flex-1">
          <span className="text-2xl sm:text-3xl flex-shrink-0">
            {icoCategoria[anuncio.categoria] || '💼'}
          </span>
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 truncate">
              {anuncio.nome}
            </h3>
            <span className={`inline-block px-2 sm:px-3 py-1 rounded-full text-xs font-medium border mt-1 ${corTipo}`}>
              {anuncio.tipo === 'trabalhador' ? 'Procura trabalho' : 'Precisa contratar'}
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-xl sm:text-2xl font-bold text-indigo-600">
            R$ {parseFloat(anuncio.valor).toFixed(2)}
          </p>
          <p className="text-xs text-gray-500">
            {anuncio.tipo === 'trabalhador' ? 'por hora' : 'oferta'}
          </p>
        </div>
      </div>

      {/* Categoria */}
      <div className="mb-3">
        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
          {anuncio.categoria}
        </span>
      </div>

      {/* Descrição */}
      <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-3">
        {anuncio.descricao}
      </p>

      {/* Localização */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3 sm:mb-4">
        <span>📍</span>
        <span className="truncate">{anuncio.cidade} - {anuncio.bairro}</span>
      </div>

      {/* Contato e data */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 sm:pt-4 border-t border-gray-200">
        <a
          href={`https://wa.me/55${anuncio.telefone.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white px-4 py-3 sm:py-2 rounded-md font-medium transition-colors flex items-center justify-center gap-2 text-sm sm:text-base shadow-md"
        >
          <span>💬</span>
          Contato WhatsApp
        </a>
        <span className="text-xs text-gray-400 text-center sm:text-right">
          {formatarData(anuncio.created_at)}
        </span>
      </div>
    </div>
  )
}

export default CardAnuncio
