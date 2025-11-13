import React, { useState, useEffect } from "react";
import { Moon, Award, Truck, Tag, ShieldCheck, Heart, Star, MessageCircle, Instagram, MapPin, Clock, Phone } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { companyInfo, products, testimonials, benefits } from "../mock";

const iconMap = {
  moon: Moon,
  award: Award,
  truck: Truck,
  tag: Tag,
  "shield-check": ShieldCheck,
  heart: Heart,
};

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWhatsAppClick = (productName = "") => {
    const message = productName 
      ? `Olá! Gostaria de saber mais sobre o ${productName}.`
      : "Olá! Gostaria de saber mais sobre os colchões.";
    
    // Track conversion in Google Ads
    if (typeof window.gtag !== 'undefined') {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-16664967970/whatsapp_click',
        'event_category': 'engagement',
        'event_label': productName || 'general_contact',
        'value': 1.0
      });
    }
    
    window.open(`${companyInfo.whatsappLink}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-lg py-3" : "bg-white/95 backdrop-blur-sm py-4"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="bg-white p-2 rounded-lg shadow-sm">
            <img 
              src={companyInfo.logo} 
              alt={companyInfo.name} 
              className="h-20 md:h-24 lg:h-28 object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
          <Button 
            onClick={() => handleWhatsAppClick()}
            className="bg-[#25D366] hover:bg-[#1faa52] text-white font-semibold px-4 md:px-6 py-2 md:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2" />
            <span className="hidden sm:inline">Fale Conosco no</span> WhatsApp
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-br from-[#f8f9fa] to-white">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#0C2C56] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D01C1F] rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0C2C56] leading-tight animate-fade-in">
              Durma melhor com os colchões da Cecília Colchões!
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto">
              Conforto, qualidade e preço justo — direto de Betim para você.
            </p>
            <Button 
              onClick={() => handleWhatsAppClick()}
              size="lg"
              className="bg-[#25D366] hover:bg-[#1faa52] text-white font-bold text-lg px-8 py-6 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 animate-pulse-subtle"
            >
              <MessageCircle className="w-6 h-6 mr-2" />
              Chamar no WhatsApp Agora
            </Button>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-600 pt-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#D01C1F]" />
                <span>Garantia Estendida</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#D01C1F]" />
                <span>Entrega Rápida</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C2C56] mb-4">
              Por que escolher a Cecília Colchões?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Mais de 10 anos ajudando Betim a dormir melhor com qualidade e confiança.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => {
              const IconComponent = iconMap[benefit.icon];
              return (
                <Card 
                  key={index} 
                  className="border-2 border-gray-100 hover:border-[#D01C1F] hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                >
                  <CardHeader>
                    <div className="w-14 h-14 bg-[#0C2C56]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#D01C1F]/10 transition-colors duration-300">
                      <IconComponent className="w-7 h-7 text-[#0C2C56] group-hover:text-[#D01C1F] transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-xl text-[#0C2C56]">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">{benefit.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#f8f9fa] to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C2C56] mb-4">
              Nossos Colchões Mais Vendidos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Produtos Ortobom de qualidade superior com tecnologia avançada para seu conforto.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {products.map((product) => (
              <Card 
                key={product.id} 
                className="overflow-hidden border-2 border-gray-100 hover:border-[#0C2C56] hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
              >
                <div className="relative overflow-hidden bg-gray-50">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-[#0C2C56]">{product.name}</CardTitle>
                  <CardDescription className="text-gray-600 mt-2">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((feature, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-[#0C2C56]/10 text-[#0C2C56] hover:bg-[#0C2C56]/20">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  
                  {/* Color Options for Box Baú */}
                  {product.colors && (
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-sm text-gray-600 font-medium">Cores disponíveis:</span>
                      <div className="flex gap-2">
                        {product.colors.map((color, idx) => (
                          <div
                            key={idx}
                            className="w-6 h-6 rounded-full border-2 border-gray-300 shadow-sm hover:scale-110 transition-transform duration-200 cursor-pointer"
                            style={{ backgroundColor: color }}
                            title={["Bege", "Marrom", "Cinza", "Preto"][idx]}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <Button 
                    onClick={() => handleWhatsAppClick(product.name)}
                    className="w-full bg-[#25D366] hover:bg-[#1faa52] text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Falar no WhatsApp
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C2C56] mb-4">
              O que nossos clientes dizem
            </h2>
            <p className="text-lg text-gray-600">
              Satisfação garantida em cada entrega
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-2 border-gray-100 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#D01C1F] text-[#D01C1F]" />
                    ))}
                  </div>
                  <CardTitle className="text-lg text-[#0C2C56]">{testimonial.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-500">{testimonial.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-20 bg-[#0C2C56] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Sua Confiança é Nossa Prioridade
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center space-y-3">
                <ShieldCheck className="w-16 h-16 text-[#25D366]" />
                <h3 className="text-xl font-semibold">Garantia Estendida</h3>
                <p className="text-gray-300">Proteção completa para seu investimento</p>
              </div>
              <div className="flex flex-col items-center space-y-3">
                <Award className="w-16 h-16 text-[#25D366]" />
                <h3 className="text-xl font-semibold">Compra Segura</h3>
                <p className="text-gray-300">Produtos certificados e originais</p>
              </div>
              <div className="flex flex-col items-center space-y-3">
                <Truck className="w-16 h-16 text-[#25D366]" />
                <h3 className="text-xl font-semibold">Entrega Garantida</h3>
                <p className="text-gray-300">Receba com segurança e rapidez</p>
              </div>
            </div>
            <p className="text-xl text-gray-300 pt-6">
              Mais de 10 anos ajudando Betim a dormir melhor.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-white via-[#f8f9fa] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-[#0C2C56] leading-tight">
              Pronto para transformar suas noites de sono?
            </h2>
            <p className="text-xl text-gray-600">
              Entre em contato agora e descubra o colchão perfeito para você!
            </p>
            <Button 
              onClick={() => handleWhatsAppClick()}
              size="lg"
              className="bg-[#25D366] hover:bg-[#1faa52] text-white font-bold text-xl px-12 py-7 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110"
            >
              <MessageCircle className="w-6 h-6 mr-3" />
              Fale Agora no WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0C2C56] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="space-y-4">
              <img 
                src={companyInfo.logo} 
                alt={companyInfo.name} 
                className="h-12 object-contain brightness-0 invert"
              />
              <p className="text-gray-300">
                Conforto e qualidade para suas noites de sono há mais de 10 anos.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Contato</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D01C1F] flex-shrink-0 mt-1" />
                  <div>
                    <p>{companyInfo.address}</p>
                    <p>{companyInfo.city}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D01C1F]" />
                  <a href={companyInfo.whatsappLink} className="hover:text-[#25D366] transition-colors">
                    {companyInfo.whatsapp}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#D01C1F]" />
                  <p>{companyInfo.hours}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Redes Sociais</h3>
              <a 
                href={companyInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[#D01C1F] transition-colors group"
              >
                <Instagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span>@ceciliacolchoes</span>
              </a>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 {companyInfo.name}. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={() => handleWhatsAppClick()}
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all duration-300 z-50 animate-bounce-subtle"
        aria-label="Contato via WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </button>
    </div>
  );
};

export default Home;
