import React, { useState } from 'react';

// Reusable Components
const FormTitleCard = () => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 border-t-[10px] border-t-[#673ab7] p-6 pt-8 mb-4">
    <h1 className="text-3xl font-regular text-gray-900 mb-2">Briefing Sites Pro</h1>
    <p className="text-red-600 text-sm">* Indica uma pergunta obrigatória</p>
  </div>
);

const SectionHeaderCard = ({ title, description }: { title: string; description?: string }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-4 rounded-t-lg">
    <div className="bg-[#4285f4] text-white px-6 py-3">
      <h2 className="text-xl font-medium tracking-wide">{title}</h2>
    </div>
    {description && (
      <div className="px-6 py-4 text-gray-700 text-sm">
        {description}
      </div>
    )}
  </div>
);

const TextInputCard = ({ question, name, value, onChange, required, type = "text" }: any) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-4">
    <label className="block text-base font-medium text-gray-900 mb-6">
      {question} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      placeholder="Sua resposta"
      className="w-full border-b border-gray-300 focus:border-[#673ab7] focus:border-b-2 outline-none py-1 text-sm transition-colors bg-transparent"
    />
  </div>
);

const TextAreaCard = ({ question, name, value, onChange, required }: any) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-4">
    <label className="block text-base font-medium text-gray-900 mb-6">
      {question} {required && <span className="text-red-500">*</span>}
    </label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      placeholder="Sua resposta"
      rows={3}
      className="w-full border-b border-gray-300 focus:border-[#673ab7] focus:border-b-2 outline-none py-1 text-sm transition-colors bg-transparent resize-y"
    ></textarea>
  </div>
);

const RadioGroupCard = ({ question, name, options, required, hasOther, value, onChange, otherValue, onOtherChange }: any) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-4">
    <label className="block text-base font-medium text-gray-900 mb-5">
      {question} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="space-y-4">
      {options.map((opt: string) => (
        <label key={opt} className="flex items-center space-x-3 cursor-pointer group">
          <div className="relative flex items-center justify-center">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={onChange}
              required={required && !value && !otherValue}
              className="peer appearance-none w-5 h-5 border-2 border-gray-400 rounded-full checked:border-[#673ab7] transition-colors cursor-pointer"
            />
            <div className="absolute w-2.5 h-2.5 bg-[#673ab7] rounded-full opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"></div>
          </div>
          <span className="text-gray-800 text-sm group-hover:text-black transition-colors">{opt}</span>
        </label>
      ))}
      {hasOther && (
        <label className="flex items-center space-x-3 cursor-pointer group">
          <div className="relative flex items-center justify-center">
            <input
              type="radio"
              name={name}
              value="Outro"
              checked={value === 'Outro'}
              onChange={onChange}
              required={required && !value && !otherValue}
              className="peer appearance-none w-5 h-5 border-2 border-gray-400 rounded-full checked:border-[#673ab7] transition-colors cursor-pointer"
            />
             <div className="absolute w-2.5 h-2.5 bg-[#673ab7] rounded-full opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"></div>
          </div>
          <span className="text-gray-800 text-sm">Outro:</span>
          <input
            type="text"
            name={`${name}Outro`}
            value={otherValue}
            onChange={(e) => {
              onChange({ target: { name, value: 'Outro' } } as any);
              onOtherChange(e);
            }}
            className="border-b border-gray-300 focus:border-[#673ab7] focus:border-b-2 outline-none py-1 text-sm flex-1 bg-transparent ml-2 transition-colors"
          />
        </label>
      )}
    </div>
  </div>
);

export default function App() {
  const initialData = {
    email: '',
    nomeResponsavel: '',
    nomeEmpresa: '',
    whatsapp: '',
    tipoProjeto: '',
    tipoProjetoOutro: '',
    objetivoPagina: '',
    objetivoPaginaOutro: '',
    publicoAlvo: '',
    idadeMedia: '',
    escolaridade: '',
    dorPrincipal: '',
    conhecemMarca: '',
    oqueOferecido: '',
    diferencial: '',
    copyPronta: '',
    tomComunicacao: '',
    tomComunicacaoOutro: '',
    fraseObrigatoria: '',
    referencias: '',
    oqGostaReferencias: '',
    identidadeVisual: '',
    dominio: '',
    consideracoesFinais: ''
  };

  const [formData, setFormData] = useState(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleClear = () => {
    if(window.confirm('Tem certeza que deseja limpar o formulário?')) {
      setFormData(initialData);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formatField = (label: string, value: string, otherValue?: string) => {
      if (!value) return '';
      const displayValue = value === 'Outro' && otherValue ? otherValue : value;
      return `*${label}:* ${displayValue}\n`;
    };

    let message = `*Novo Briefing Recebido!* 🚀\n\n`;

    message += `*INFORMAÇÕES GERAIS*\n`;
    message += formatField('E-mail', formData.email);
    message += formatField('Responsável', formData.nomeResponsavel);
    message += formatField('Empresa', formData.nomeEmpresa);
    message += formatField('WhatsApp', formData.whatsapp);
    
    message += `\n*OBJETIVO DO PROJETO*\n`;
    message += formatField('Tipo', formData.tipoProjeto, formData.tipoProjetoOutro);
    message += formatField('Objetivo', formData.objetivoPagina, formData.objetivoPaginaOutro);
    
    message += `\n*PÚBLICO-ALVO*\n`;
    message += formatField('Público', formData.publicoAlvo);
    message += formatField('Idade média', formData.idadeMedia);
    message += formatField('Escolaridade', formData.escolaridade);
    message += formatField('Dor principal', formData.dorPrincipal);
    message += formatField('Conhece a marca', formData.conhecemMarca);
    
    message += `\n*PRODUTO / SERVIÇO*\n`;
    message += formatField('O que é oferecido', formData.oqueOferecido);
    message += formatField('Diferencial', formData.diferencial);
    
    message += `\n*COPY E CONTEÚDO*\n`;
    message += formatField('Copy pronta', formData.copyPronta);
    message += formatField('Tom de comunicação', formData.tomComunicacao, formData.tomComunicacaoOutro);
    message += formatField('Frase obrigatória', formData.fraseObrigatoria);
    
    message += `\n*REFERÊNCIAS VISUAIS*\n`;
    message += formatField('Referências (Links)', formData.referencias);
    message += formatField('Por que gosta', formData.oqGostaReferencias);
    
    message += `\n*IDENTIDADE VISUAL*\n`;
    message += formatField('Possui ID Visual', formData.identidadeVisual);
    message += formatField('Possui domínio', formData.dominio);
    
    message += `\n*CONSIDERAÇÕES FINAIS*\n`;
    message += formatField('Restrições/Detalhes', formData.consideracoesFinais);

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '5567993174612';
    const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#f0ebf8] py-8 px-4 font-sans text-gray-800">
      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit}>
          
          <FormTitleCard />

          <TextInputCard
            question="E-mail"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <SectionHeaderCard 
            title="INFORMAÇÕES GERAIS" 
            description="Aqui você irá colocar os dados importantes de clientes e de seus negócios." 
          />
          <TextInputCard
            question="Nome do responsável pelo projeto"
            name="nomeResponsavel"
            value={formData.nomeResponsavel}
            onChange={handleChange}
            required
          />
          <TextInputCard
            question="Nome da empresa/negócio"
            name="nomeEmpresa"
            value={formData.nomeEmpresa}
            onChange={handleChange}
            required
          />
          <TextInputCard
            question="Whatsapp de contato"
            name="whatsapp"
            value={formData.whatsapp}
            onChange={handleChange}
            required
          />

          <SectionHeaderCard title="OBJETIVO DO PROJETO" />
          <RadioGroupCard
            question="Que tipo de projeto você deseja?"
            name="tipoProjeto"
            options={['Site', 'Página', 'Blog', 'Ecommerce', 'Captura', 'Links']}
            value={formData.tipoProjeto}
            onChange={handleChange}
            hasOther
            otherValue={formData.tipoProjetoOutro}
            onOtherChange={handleChange}
            required
          />
          <RadioGroupCard
            question="Qual é o principal objetivo da página?"
            name="objetivoPagina"
            options={['Captar leads', 'Vender um produto', 'Vender um infoproduto', 'Vender um serviço', 'Criar Autoridade/ portfólio']}
            value={formData.objetivoPagina}
            onChange={handleChange}
            hasOther
            otherValue={formData.objetivoPaginaOutro}
            onOtherChange={handleChange}
            required
          />

          <SectionHeaderCard title="PÚBLICO-ALVO" />
          <TextAreaCard
            question="Quem é o público dessa página?"
            name="publicoAlvo"
            value={formData.publicoAlvo}
            onChange={handleChange}
            required
          />
          <TextInputCard
            question="Qual a idade média deste público?"
            name="idadeMedia"
            value={formData.idadeMedia}
            onChange={handleChange}
            required
          />
          <TextInputCard
            question="Qual o nivel de escolaridade?"
            name="escolaridade"
            value={formData.escolaridade}
            onChange={handleChange}
            required
          />
          <TextAreaCard
            question="Qual a dor principal que você resolver?"
            name="dorPrincipal"
            value={formData.dorPrincipal}
            onChange={handleChange}
            required
          />
          <RadioGroupCard
            question="Estas pessoas já conhecem sua marca?"
            name="conhecemMarca"
            options={['Sim', 'Não', 'Talvez']}
            value={formData.conhecemMarca}
            onChange={handleChange}
            required
          />

          <SectionHeaderCard title="PRODUTO / SERVIÇO" />
          <TextAreaCard
            question="O que está sendo oferecido?"
            name="oqueOferecido"
            value={formData.oqueOferecido}
            onChange={handleChange}
            required
          />
          <TextAreaCard
            question="Principal diferencial em relação aos concorrentes:"
            name="diferencial"
            value={formData.diferencial}
            onChange={handleChange}
            required
          />

          <SectionHeaderCard title="COPY E CONTEÚDO" />
          <RadioGroupCard
            question="Você já possui Copy pronta?"
            name="copyPronta"
            options={['Sim', 'Não']}
            value={formData.copyPronta}
            onChange={handleChange}
            required
          />
          <RadioGroupCard
            question="Tom de comunicação desejado:"
            name="tomComunicacao"
            options={['Profissional', 'Direto', 'Educacional', 'Premium', 'Descontraído']}
            value={formData.tomComunicacao}
            onChange={handleChange}
            hasOther
            otherValue={formData.tomComunicacaoOutro}
            onOtherChange={handleChange}
            required
          />
          <TextAreaCard
            question="Existe alguma frase, promessa ou mensagem obrigatória?"
            name="fraseObrigatoria"
            value={formData.fraseObrigatoria}
            onChange={handleChange}
            required
          />

          <SectionHeaderCard title="REFERÊNCIAS VISUAIS" />
          <TextAreaCard
            question="Sites ou páginas que você gosta (links):"
            name="referencias"
            value={formData.referencias}
            onChange={handleChange}
            required
          />
          <TextAreaCard
            question="O que você gosta nessas referências?"
            name="oqGostaReferencias"
            value={formData.oqGostaReferencias}
            onChange={handleChange}
            required
          />

          <SectionHeaderCard title="IDENTIDADE VISUAL" />
          <RadioGroupCard
            question="Você já possui identidade visual?"
            name="identidadeVisual"
            options={['Sim', 'Não', 'Talvez']}
            value={formData.identidadeVisual}
            onChange={handleChange}
            required
          />
          <RadioGroupCard
            question="Já possui domínio?"
            name="dominio"
            options={['Sim', 'Não']}
            value={formData.dominio}
            onChange={handleChange}
            required
          />

          <SectionHeaderCard title="CONSIDERAÇÕES FINAIS" />
          <TextAreaCard
            question="Existe alguma restrição, observação ou detalhe importante que ainda não foi citado?"
            name="consideracoesFinais"
            value={formData.consideracoesFinais}
            onChange={handleChange}
            required
          />

          <div className="flex items-center justify-between mt-8 mb-4">
             <button
                type="submit"
                className="bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-2.5 rounded text-sm font-medium transition-colors flex items-center gap-2 shadow-sm"
             >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
                Enviar para WhatsApp
             </button>
             
             <button
                type="button"
                onClick={handleClear}
                className="text-[#673ab7] hover:bg-[#673ab7]/10 px-4 py-2 rounded text-sm font-medium transition-colors"
             >
                Limpar formulário
             </button>
          </div>

          <div className="text-xs text-gray-500 mt-4 leading-relaxed space-y-4">
             <p>Nunca envie senhas pelo Google Formulários.</p>
             <p className="text-center">
               Este conteúdo não foi criado nem aprovado pelo Google. - <a href="#" className="underline">Termos de Serviço</a> - <a href="#" className="underline">Política de Privacidade</a>
             </p>
             <p className="text-center text-xl text-gray-400 font-medium pb-8 mt-4">
               Google Formulários
             </p>
          </div>

        </form>
      </div>
    </div>
  );
}
