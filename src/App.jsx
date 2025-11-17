import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import FormularioCadastro from './components/FormularioCadastro'
import ListaAnuncios from './components/ListaAnuncios'

function App() {
  const [anuncios, setAnuncios] = useState([])
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [filtroTipo, setFiltroTipo] = useState('todos')
  const [filtroCategoria, setFiltroCategoria] = useState('')
  const [filtroValorMax, setFiltroValorMax] = useState('')
  const [filtroCidade, setFiltroCidade] = useState('')

  // Buscar anúncios do Supabase
  const carregarAnuncios = async () => {
    let query = supabase.from('anuncios').select('*').order('created_at', { ascending: false })

    // Aplicar filtros
    if (filtroTipo !== 'todos') {
      query = query.eq('tipo', filtroTipo)
    }
    if (filtroCategoria) {
      query = query.eq('categoria', filtroCategoria)
    }
    if (filtroValorMax) {
      query = query.lte('valor', parseFloat(filtroValorMax))
    }
    if (filtroCidade) {
      query = query.ilike('cidade', `%${filtroCidade}%`)
    }

    const { data, error } = await query
    if (error) {
      console.error('Erro ao carregar anúncios:', error)
    } else {
      setAnuncios(data || [])
    }
  }

  useEffect(() => {
    carregarAnuncios()
  }, [filtroTipo, filtroCategoria, filtroValorMax, filtroCidade])

  const limparFiltros = () => {
    setFiltroTipo('todos')
    setFiltroCategoria('')
    setFiltroValorMax('')
    setFiltroCidade('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-center">Mural dos Bicos</h1>
          <p className="text-center text-indigo-100 mt-1 sm:mt-2 text-sm sm:text-base">
            Conectando quem precisa trabalhar com quem precisa de mão de obra
          </p>
        </div>
      </header>

      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-6xl pb-20">
        {/* Botão cadastrar - fixo no mobile */}
        <div className="mb-4 sm:mb-6 sticky top-[120px] sm:static z-40">
          <button
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
            className="w-full sm:w-auto bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-semibold px-6 sm:px-8 py-3 sm:py-3 rounded-lg shadow-lg transition-colors text-base sm:text-lg"
          >
            {mostrarFormulario ? '✕ Fechar Cadastro' : '+ Cadastrar Anúncio'}
          </button>
        </div>

        {/* Formulário */}
        {mostrarFormulario && (
          <div className="mb-8">
            <FormularioCadastro
              onSucesso={() => {
                carregarAnuncios()
                setMostrarFormulario(false)
              }}
            />
          </div>
        )}

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-gray-800">Filtros</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo
              </label>
              <select
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="todos">Todos</option>
                <option value="trabalhador">Trabalhadores</option>
                <option value="contratante">Contratantes</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoria
              </label>
              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Todas</option>
                <option value="Limpeza">Limpeza</option>
                <option value="Jardinagem">Jardinagem</option>
                <option value="Pequenos reparos">Pequenos reparos</option>
                <option value="Mudanças/Carretos">Mudanças/Carretos</option>
                <option value="Ajudante geral">Ajudante geral</option>
                <option value="Cuidador">Cuidador</option>
                <option value="Outros">Outros</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor máximo (R$)
              </label>
              <input
                type="number"
                value={filtroValorMax}
                onChange={(e) => setFiltroValorMax(e.target.value)}
                placeholder="Ex: 50"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cidade
              </label>
              <input
                type="text"
                value={filtroCidade}
                onChange={(e) => setFiltroCidade(e.target.value)}
                placeholder="Ex: São Paulo"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          <button
            onClick={limparFiltros}
            className="mt-3 sm:mt-4 text-sm text-indigo-600 hover:text-indigo-800 active:text-indigo-900 font-medium underline"
          >
            Limpar filtros
          </button>
        </div>

        {/* Lista de anúncios */}
        <ListaAnuncios anuncios={anuncios} />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            Mural dos Bicos - Projeto acadêmico de Engenharia de Software
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Contribuindo para a erradicação da pobreza (ODS 1)
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
