"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Merhaba, ben ${formData.name}.%0A%0A📋 Konu: ${formData.subject || "Belirtilmedi"}%0A📧 E-posta: ${formData.email}%0A📞 Telefon: ${formData.phone}%0A%0A💬 Mesaj:%0A${formData.message}`;
    window.open(`https://wa.me/902128303081?text=${text}`, "_blank");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="iletisim" className="relative py-20 md:py-40 mesh-cool overflow-hidden">
      <div className="section-divider mb-32" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.div
            className="flex items-center justify-center gap-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-xs tracking-[0.4em] uppercase">İletişim</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold glow-gold"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Bizimle <span className="gold-text italic">İletişime</span> Geçin
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-8">
              {/* Address */}
              <div className="group">
                <span className="text-gold/60 text-xs tracking-[0.3em] uppercase block mb-2">
                  Adres
                </span>
                <p className="text-foreground/90 leading-relaxed">
                  Akat Mahallesi Yıldırım Oğuz Göker Sokak
                  <br />
                  No:10 Etiler/Beşiktaş
                  <br />
                  İstanbul, Türkiye
                </p>
              </div>

              {/* Phone */}
              <div>
                <span className="text-gold/60 text-xs tracking-[0.3em] uppercase block mb-2">
                  Telefon
                </span>
                <a
                  href="tel:+902128303081"
                  className="text-foreground/90 text-lg hover:text-gold transition-colors duration-300"
                >
                  +90 (212) 830 30 81
                </a>
              </div>

              {/* Email */}
              <div>
                <span className="text-gold/60 text-xs tracking-[0.3em] uppercase block mb-2">
                  E-posta
                </span>
                <a
                  href="mailto:info@otalegal.com"
                  className="text-foreground/90 hover:text-gold transition-colors duration-300"
                >
                  info@otalegal.com
                </a>
              </div>

              {/* Hours */}
              <div>
                <span className="text-gold/60 text-xs tracking-[0.3em] uppercase block mb-2">
                  Çalışma Saatleri
                </span>
                <p className="text-foreground/90">
                  Pazartesi – Cuma: 09:00 – 18:00
                </p>
              </div>

              {/* Social links */}
              <div className="flex gap-4 pt-4">
                {[
                  { label: "LinkedIn", href: "https://www.linkedin.com/company/otahukuk" },
                  { label: "Instagram", href: "https://www.instagram.com/otahukuk/" },
                  { label: "Facebook", href: "https://www.facebook.com/OtaLegal/" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-white/10 text-foreground/50 text-xs tracking-wider hover:border-gold/30 hover:text-gold transition-all duration-300"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-foreground/50 text-xs tracking-wider uppercase block mb-2">
                    Ad Soyad
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 pb-3 text-foreground focus:border-gold/50 transition-colors duration-300 outline-none placeholder:text-foreground/25"
                    placeholder="Adınız Soyadınız"
                  />
                </div>
                <div>
                  <label className="text-foreground/50 text-xs tracking-wider uppercase block mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 pb-3 text-foreground focus:border-gold/50 transition-colors duration-300 outline-none placeholder:text-foreground/25"
                    placeholder="+90 (5XX) XXX XX XX"
                  />
                </div>
              </div>

              <div>
                <label className="text-foreground/50 text-xs tracking-wider uppercase block mb-2">
                  E-posta
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/10 pb-3 text-foreground focus:border-gold/50 transition-colors duration-300 outline-none placeholder:text-foreground/25"
                  placeholder="ornek@email.com"
                />
              </div>

              <div>
                <label className="text-foreground/50 text-xs tracking-wider uppercase block mb-2">
                  Konu
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/10 pb-3 text-foreground focus:border-gold/50 transition-colors duration-300 outline-none appearance-none"
                >
                  <option value="" className="bg-charcoal">Hukuk alanı seçiniz</option>
                  <option value="Ceza Hukuku" className="bg-charcoal">Ceza Hukuku</option>
                  <option value="Aile Hukuku" className="bg-charcoal">Aile Hukuku</option>
                  <option value="Ticaret Hukuku" className="bg-charcoal">Ticaret Hukuku</option>
                  <option value="İş Hukuku" className="bg-charcoal">İş Hukuku</option>
                  <option value="İcra & İflas" className="bg-charcoal">İcra & İflas</option>
                  <option value="KVKK & Bilişim" className="bg-charcoal">KVKK & Bilişim</option>
                  <option value="Diğer" className="bg-charcoal">Diğer</option>
                </select>
              </div>

              <div>
                <label className="text-foreground/50 text-xs tracking-wider uppercase block mb-2">
                  Mesajınız
                </label>
                <textarea
                  rows={4}
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/10 pb-3 text-foreground focus:border-gold/50 transition-colors duration-300 outline-none resize-none placeholder:text-foreground/25"
                  placeholder="Hukuki konunuzu kısaca açıklayın..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full mt-4"
              >
                WhatsApp ile Gönderin
              </button>
              <p className="text-foreground/30 text-xs text-center mt-2">
                Form bilgileriniz WhatsApp üzerinden iletilecektir.
              </p>
            </form>
          </motion.div>
        </div>

        {/* Map embed */}
        <motion.div
          className="mt-20 border border-white/5 overflow-hidden h-64 md:h-80"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.5!2d29.025!3d41.075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDA0JzMwLjAiTiAyOcKwMDEnMzAuMCJF!5e0!3m2!1str!2str!4v1"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(30%)" }}
            allowFullScreen
            loading="lazy"
            title="OTA Hukuk Bürosu Konum"
          />
        </motion.div>
      </div>
    </section>
  );
}
