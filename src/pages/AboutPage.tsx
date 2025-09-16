import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Sobre a Nova Chama
          </h1>
          
          <div className="space-y-6 font-inter text-gray-600 leading-relaxed">
            <p>
              A Nova Chama - Comércio Católico é uma empresa dedicada a fornecer produtos religiosos 
              de alta qualidade para comunidades, paróquias e fiéis em geral. Com anos de experiência 
              no mercado, nos especializamos em artigos litúrgicos que respeitam as tradições e 
              normas canônicas da Igreja Católica.
            </p>
            
            <p>
              Nossa missão é ser um ponto de referência confiável para todos que buscam produtos 
              religiosos autênticos, oferecendo desde velas e incensos até utensílios litúrgicos 
              em metal nobre. Cada item em nosso catálogo é cuidadosamente selecionado para 
              garantir qualidade, durabilidade e conformidade com os padrões exigidos pela liturgia.
            </p>
            
            <h2 className="font-playfair text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Nossos Valores
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-playfair font-semibold text-gray-900 mb-2">Tradição</h3>
                <p>Respeitamos e preservamos as tradições centenárias da Igreja Católica em cada produto.</p>
              </div>
              
              <div>
                <h3 className="font-playfair font-semibold text-gray-900 mb-2">Qualidade</h3>
                <p>Selecionamos apenas produtos de alta qualidade, testados e aprovados para uso litúrgico.</p>
              </div>
              
              <div>
                <h3 className="font-playfair font-semibold text-gray-900 mb-2">Confiança</h3>
                <p>Construímos relacionamentos duradouros baseados na confiança e transparência.</p>
              </div>
              
              <div>
                <h3 className="font-playfair font-semibold text-gray-900 mb-2">Atendimento</h3>
                <p>Oferecemos atendimento personalizado para atender às necessidades específicas de cada cliente.</p>
              </div>
            </div>
            
            <h2 className="font-playfair text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Entre em Contato
            </h2>
            
            <p>
              Estamos sempre disponíveis para esclarecer dúvidas, fornecer orçamentos personalizados 
              ou ajudar na escolha dos produtos mais adequados para suas necessidades. Entre em 
              contato conosco através do WhatsApp ou e-mail.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;