import { Heart } from 'lucide-react';
import PhotoCarousel from '@/components/PhotoCarousel';
import LocationSection from '@/components/LocationSection';
import GiftsSection from '@/components/GiftsSection';

/**
 * INSTRUÇÕES PARA PERSONALIZAR O SITE:
 * 
 * 1. FOTOS DO CARROSSEL:
 *    - Substitua as URLs abaixo pelas URLs das suas fotos
 *    - Você pode usar URLs de imagens hospedadas online ou fazer upload para um serviço de armazenamento
 * 
 * 2. INFORMAÇÕES DO LOCAL:
 *    - Atualize os dados de endereço, data, hora e telefone
 *    - Adicione a URL da foto do local
 *    - Obtenha as coordenadas (latitude/longitude) do Google Maps
 *    - Gere a URL do Google Maps para o local
 * 
 * 3. DADOS DO PIX:
 *    - Adicione sua chave PIX (CPF, email, telefone ou chave aleatória)
 *    - Gere um QR Code do PIX e hospede a imagem
 * 
 * 4. DADOS DO CASAL:
 *    - Personalize os nomes, datas e mensagens
 */

export default function Home() {
  // ========== FOTOS DO CARROSSEL ==========
  // INSTRUÇÃO: Substitua as URLs abaixo pelas URLs das suas fotos
  const carouselPhotos = [
    {
      id: 1,
      src: 'https://via.placeholder.com/1200x800?text=Foto+do+Casal+1',
      alt: 'Foto do casal 1',
    },
    {
      id: 2,
      src: 'https://via.placeholder.com/1200x800?text=Foto+do+Casal+2',
      alt: 'Foto do casal 2',
    },
    {
      id: 3,
      src: 'https://via.placeholder.com/1200x800?text=Foto+do+Casal+3',
      alt: 'Foto do casal 3',
    },
    {
      id: 4,
      src: 'https://via.placeholder.com/1200x800?text=Foto+do+Casal+4',
      alt: 'Foto do casal 4',
    },
  ];

  // ========== INFORMAÇÕES DO LOCAL ==========
  // INSTRUÇÃO: Atualize com os dados reais do seu casamento
  const venueData = {
    venueName: 'Salão de Festas Elegância',
    address: 'Rua das Flores, 123',
    city: 'São Paulo',
    zipCode: '01234-567',
    date: '15 de Junho de 2024',
    time: '18:00',
    phone: '(11) 98765-4321',
    venueImageUrl: 'https://via.placeholder.com/600x400?text=Local+do+Casamento',
    googleMapsUrl: 'https://maps.google.com/?q=Salão+de+Festas+Elegância',
    latitude: -23.5505,
    longitude: -46.6333,
  };

  // ========== DADOS DO PIX ==========
  // INSTRUÇÃO: Adicione sua chave PIX e URL do QR Code
  const pixData = {
    pixKey: 'seu-email@exemplo.com.br', // Substitua pela sua chave PIX
    pixQRCodeUrl: 'https://via.placeholder.com/300x300?text=QR+Code+PIX', // Substitua pela URL do seu QR Code
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ========== HEADER ========== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E8E5E0] shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Heart className="text-[#D4AF37]" size={24} fill="#D4AF37" />
            <h1 className="text-2xl font-bold text-[#2C2420]" style={{fontFamily: "'Playfair Display', serif"}}>
              Elaine & Josué
            </h1>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#fotos" className="text-[#8B8680] hover:text-[#D4AF37] transition-colors">
              Fotos
            </a>
            <a href="#local" className="text-[#8B8680] hover:text-[#D4AF37] transition-colors">
              Local
            </a>
            <a href="#presentes" className="text-[#8B8680] hover:text-[#D4AF37] transition-colors">
              Presentes
            </a>
          </nav>
        </div>
      </header>

      {/* ========== HERO SECTION ========== */}
      <section className="relative py-16 md:py-32 bg-gradient-to-b from-[#F9F7F4] to-white overflow-hidden">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6 inline-block">
              <Heart className="text-[#D4AF37] animate-pulse" size={48} fill="#D4AF37" />
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-[#2C2420] mb-4 leading-tight" style={{fontFamily: "'Playfair Display', serif"}}>
              Elaine & Josué
            </h2>
            <div className="gold-divider mb-6"></div>
            <p className="text-xl md:text-2xl text-[#B76E79] font-light mb-8">
              Uma história de amor que merece ser celebrada
            </p>
            <p className="text-lg text-[#8B8680] mb-8 leading-relaxed">
              Convidamos você para celebrar conosco um dos dias mais especiais de nossas vidas.
              Sua presença é o maior presente que podemos receber.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#local" className="wedding-button">
                Ver Local
              </a>
              <a href="#presentes" className="wedding-button-secondary">
                Presenteie-nos
              </a>
            </div>
          </div>
        </div>

        {/* Decorative element */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* ========== FOTOS CARROSSEL ========== */}
      <section id="fotos" className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C2420] mb-4" style={{fontFamily: "'Playfair Display', serif"}}>
              Nossos Momentos
            </h2>
            <div className="gold-divider mb-6"></div>
            <p className="text-lg text-[#8B8680]">
              Uma seleção dos momentos mais especiais de nossa história
            </p>
          </div>
          <PhotoCarousel photos={carouselPhotos} />
        </div>
      </section>

      {/* ========== LOCAL ========== */}
      <section id="local">
        <LocationSection
          venueName={venueData.venueName}
          address={venueData.address}
          city={venueData.city}
          zipCode={venueData.zipCode}
          date={venueData.date}
          time={venueData.time}
          phone={venueData.phone}
          venueImageUrl={venueData.venueImageUrl}
          googleMapsUrl={venueData.googleMapsUrl}
          latitude={venueData.latitude}
          longitude={venueData.longitude}
        />
      </section>

      {/* ========== PRESENTES ========== */}
      <section id="presentes">
        <GiftsSection
          pixKey={pixData.pixKey}
          pixQRCodeUrl={pixData.pixQRCodeUrl}
        />
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-[#2C2420] text-white py-12">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Heart className="text-[#D4AF37]" size={32} fill="#D4AF37" />
            </div>
            <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>
              Elaine & Josué
            </h3>
            <p className="text-[#E8E5E0] mb-6">
              Obrigado por fazer parte dessa celebração especial. Sua presença significa tudo para nós.
            </p>
            <div className="border-t border-[#8B8680] pt-6">
              <p className="text-[#8B8680] text-sm">
                © 2024 Casamento de Elaine & Josué. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
