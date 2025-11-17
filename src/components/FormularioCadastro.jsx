import { useState } from 'react'
import { supabase } from '../supabaseClient'

const categorias = [
  'Limpeza',
  'Jardinagem',
  'Pequenos reparos',
  'Mudanças/Carretos',
  'Ajudante geral',
  'Cuidador',
  'Outros'
]

function FormularioCadastro({ onSucesso }) {
  const [tipo, setTipo] = useState('trabalhador')
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [categoria, setCategoria] = useState(categorias[0])
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [cidade, setCidade] = useState('')
  const [bairro, setBairro] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { data, error } = await supabase
      .from('anuncios')
      .insert([
        {
          tipo,
          nome,
          telefone,
          categoria,
          descricao,
          valor: parseFloat(valor),
          cidade,
          bairro
        }
      ])
      .select()

    if (error) {
      setLoading(false)
      alert('Erro ao cadastrar anúncio: ' + error.message)
      console.error(error)
    } else {
      // Limpar formulário
      setNome('')
      setTelefone('')
      setDescricao('')
      setValor('')
      setCidade('')
      setBairro('')

      // Chamar onSucesso DEPOIS de tudo
      await onSucesso()

      setLoading(false)
      alert('Anúncio cadastrado com sucesso!')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 max-w-2xl mx-auto">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-gray-800">
        Cadastrar Anúncio
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        {/* Tipo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Eu sou:
          </label>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <label className="flex items-center cursor-pointer bg-gray-50 p-3 rounded-lg border-2 border-gray-200 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50 transition-colors">
              <input
                type="radio"
                value="trabalhador"
                checked={tipo === 'trabalhador'}
                onChange={(e) => setTipo(e.target.value)}
                className="mr-2 w-4 h-4"
              />
              <span className="text-sm sm:text-base">Trabalhador (procuro trabalho)</span>
            </label>
            <label className="flex items-center cursor-pointer bg-gray-50 p-3 rounded-lg border-2 border-gray-200 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50 transition-colors">
              <input
                type="radio"
                value="contratante"
                checked={tipo === 'contratante'}
                onChange={(e) => setTipo(e.target.value)}
                className="mr-2 w-4 h-4"
              />
              <span className="text-sm sm:text-base">Contratante (preciso de mão de obra)</span>
            </label>
          </div>
        </div>

        {/* Nome */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nome
          </label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Seu nome"
          />
        </div>

        {/* Telefone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Telefone/WhatsApp
          </label>
          <input
            type="text"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="(11) 99999-9999"
          />
        </div>

        {/* Categoria */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Categoria do serviço
          </label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {categorias.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Descrição */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descrição
          </label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder={
              tipo === 'trabalhador'
                ? 'Descreva sua experiência e o que você pode fazer...'
                : 'Descreva o serviço que você precisa...'
            }
          />
        </div>

        {/* Valor */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {tipo === 'trabalhador' ? 'Valor por hora (R$)' : 'Valor oferecido (R$)'}
          </label>
          <input
            type="number"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            required
            step="0.01"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Ex: 30.00"
          />
        </div>

        {/* Localização */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cidade
            </label>
            <input
              type="text"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ex: São Paulo"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bairro
            </label>
            <input
              type="text"
              value={bairro}
              onChange={(e) => setBairro(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ex: Centro"
            />
          </div>
        </div>

        {/* Botão */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-4 sm:py-3 rounded-md shadow-md transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed text-base sm:text-lg"
        >
          {loading ? 'Cadastrando...' : '✓ Cadastrar Anúncio'}
        </button>
      </form>
    </div>
  )
}

export default FormularioCadastro
