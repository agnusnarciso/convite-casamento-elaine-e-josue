import { Gift, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface GiftsSectionProps {
  pixKey: string;
  pixQRCodeUrl?: string;
}

export default function GiftsSection({ pixKey, pixQRCodeUrl }: GiftsSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 md:py-24 bg-[#F9F7F4]">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <div className="flex justify-center mb-4">
              <Gift className="text-[#D4AF37]" size={40} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2C2420] mb-4" style={{fontFamily: "'Playfair Display', serif"}}>
              Presenteie-nos
            </h2>
            <div className="gold-divider mb-6"></div>
            <p className="text-lg text-[#8B8680] leading-relaxed">
              Sua presença é o maior presente para nós. Mas se desejar nos presentear, 
              você pode fazer uma transferência via PIX.
            </p>
          </div>

          {/* PIX Section */}
          <div className="bg-white rounded-lg p-8 md:p-12 shadow-lg">
            <h3 className="text-2xl font-semibold text-[#2C2420] mb-6" style={{fontFamily: "'Playfair Display', serif"}}>
              Transferência via PIX
            </h3>

            {/* QR Code */}
            {pixQRCodeUrl && (
              <div className="mb-8 flex justify-center">
                <div className="bg-white p-4 rounded-lg border-2 border-[#E8E5E0]">
                  <img
                    src={pixQRCodeUrl}
                    alt="QR Code PIX"
                    className="w-48 h-48 md:w-56 md:h-56"
                  />
                </div>
              </div>
            )}

            {/* PIX Key */}
            <div className="mb-6">
              <p className="text-sm text-[#8B8680] mb-3 uppercase tracking-wide">
                Ou copie a chave PIX:
              </p>
              <div className="flex items-center justify-center gap-2 bg-[#F9F7F4] p-4 rounded-lg border-2 border-[#E8E5E0]">
                <code className="text-[#2C2420] font-mono text-sm md:text-base break-all">
                  {pixKey}
                </code>
                <button
                  onClick={handleCopyPix}
                  className="flex-shrink-0 p-2 hover:bg-[#E8E5E0] rounded transition-colors"
                  title="Copiar chave PIX"
                >
                  {copied ? (
                    <Check size={20} className="text-green-600" />
                  ) : (
                    <Copy size={20} className="text-[#8B8680]" />
                  )}
                </button>
              </div>
              {copied && (
                <p className="text-green-600 text-sm mt-2">✓ Chave copiada!</p>
              )}
            </div>

            {/* Instructions */}
            <div className="text-left bg-[#F9F7F4] p-6 rounded-lg">
              <p className="text-sm text-[#8B8680] mb-3 font-semibold">
                Como fazer a transferência:
              </p>
              <ol className="text-sm text-[#8B8680] space-y-2">
                <li>1. Abra seu aplicativo bancário</li>
                <li>2. Selecione a opção "Transferência PIX"</li>
                <li>3. Escaneie o QR Code ou cole a chave PIX</li>
                <li>4. Confirme o valor e finalize a transação</li>
              </ol>
            </div>
          </div>

          {/* Thank You Message */}
          <p className="text-[#8B8680] italic mt-8">
            Agradecemos de coração por sua generosidade e apoio! 💕
          </p>
        </div>
      </div>
    </section>
  );
}
