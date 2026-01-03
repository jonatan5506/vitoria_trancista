import React from 'react';
import { MapPin, Phone, Clock, Crown } from 'lucide-react';

const LocationCard: React.FC = () => {
  return (
    <section className="py-24 bg-purple-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-[3rem] shadow-xl border border-purple-100 overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Info Section */}
            <div className="p-12 flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-900 text-xs font-black uppercase tracking-widest w-fit">
                  <Crown size={14} className="text-gold" /> Nossa Localização
                </div>
                <h2 className="text-4xl font-black text-purple-950 tracking-tighter">
                  Venha conhecer nosso <span className="text-gold">Reino</span>
                </h2>
                <p className="text-purple-900/60 font-medium text-lg">
                  Um espaço exclusivo, pensado para o seu conforto e autoestima.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-50 text-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-purple-950 uppercase tracking-wide text-sm mb-1">
                      Endereço
                    </h3>
                    <p className="text-purple-900/70 leading-relaxed">
                      Estrada São Pedro 194, Loja 2
                      <br />
                      São Gonçalo, Rio de Janeiro
                      <br />
                      CEP 24722-060
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-50 text-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-purple-950 uppercase tracking-wide text-sm mb-1">
                      Horário de Funcionamento
                    </h3>
                    <p className="text-purple-900/70">
                      Corte e Tranças: Terça a Sábado
                      <br />
                      09:00 às 18:00
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Estrada+São+Pedro+194+loja+2+São+Gonçalo+Rio+de+Janeiro+24722-060"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-purple-900 text-gold px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-purple-800 transition-colors w-full sm:w-fit"
              >
                <MapPin size={18} /> Ver no Mapa
              </a>
            </div>

            {/* Map Section */}
            <div className="h-[400px] md:h-auto min-h-[400px] w-full bg-purple-100 relative">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://maps.google.com/maps?q=Estrada+S%C3%A3o+Pedro+194+loja+2%2C+S%C3%A3o+Gon%C3%A7alo%2C+Rio+de+Janeiro+24722-060&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationCard;
