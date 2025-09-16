import React from 'react';
import { MessageCircle, Mail, MapPin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Institucional */}
          <div>
            <h3 className="font-playfair font-bold text-white mb-4">Institucional</h3>
            <ul className="space-y-2">
              <li>
                <a href="/sobre" className="font-inter hover:text-amber-400 transition-colors">
                  Sobre nós
                </a>
              </li>
              <li>
                <a href="#" className="font-inter hover:text-amber-400 transition-colors">
                  Política de Trocas
                </a>
              </li>
              <li>
                <a href="#" className="font-inter hover:text-amber-400 transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="font-inter hover:text-amber-400 transition-colors">
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>

          {/* Atendimento */}
          <div>
            <h3 className="font-playfair font-bold text-white mb-4">Atendimento</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <MessageCircle size={16} className="mr-2" />
                <a 
                  href="https://wa.me/5511965943086" 
                  className="font-inter hover:text-amber-400 transition-colors"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="mr-2" />
                <a 
                  href="mailto:contato@novachama.com.br" 
                  className="font-inter hover:text-amber-400 transition-colors"
                >
                  E-mail
                </a>
              </li>
            </ul>
          </div>

          {/* Endereço */}
          <div>
            <h3 className="font-playfair font-bold text-white mb-4">Localização</h3>
            <div className="flex items-start">
              <MapPin size={16} className="mr-2 mt-1 flex-shrink-0" />
              <p className="font-inter text-sm">
                Rua Limbani 512 Portão cinza<br />
                Bairro: Jardim Vale das Virtudes<br />
                São Paulo - SP<br />
                CEP: 05796-110
              </p>
            </div>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="font-playfair font-bold text-white mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/novachamaartesacra/" 
                className="hover:text-amber-400 transition-colors"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center">
          <div className="space-y-2">
            <p className="font-inter text-sm text-gray-400">
              Nova Chama Comércio Artigos Religiosos Católicos LTDA
            </p>
            <p className="font-inter text-sm text-gray-400">
              CNPJ: 34.978.443/0001-73
            </p>
            <p className="font-inter text-sm text-gray-400">
              © 2025 Nova Chama - Comércio Católico. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;