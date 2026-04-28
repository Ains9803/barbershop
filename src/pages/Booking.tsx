import { useState } from 'react';
import { Button } from '@/components/Button';
import { SERVICIOS } from '@/features/booking/types';
import { useBookingStore } from '@/store/useBookingStore';

export function Booking() {
  const [formData, setFormData] = useState({
    nombreCliente: '',
    telefono: '',
    fecha: '',
    hora: '',
    servicioId: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const addBooking = useBookingStore((state) => state.addBooking);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newBooking = {
      id: crypto.randomUUID(),
      ...formData,
      estado: 'pendiente' as const,
    };

    addBooking(newBooking);
    console.log('Booking created:', newBooking);

    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({
      nombreCliente: '',
      telefono: '',
      fecha: '',
      hora: '',
      servicioId: '',
    });

    // Hide success message after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Generate time slots
  const timeSlots = [
    '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  ];

  return (
    <div className="min-h-screen pt-20 pb-28 md:pb-0">
      {/* Header */}
      <section className="relative py-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block text-amber-400 text-sm font-medium tracking-[0.3em] mb-4 uppercase">
            -Cita-
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">RESERVA TU</span>{' '}
            <span className="text-amber-400">CITA</span>
          </h1>
          <p className="text-zinc-400 text-lg">
            Elige el servicio, fecha y hora que más te convenga.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="px-6 pb-64">
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm"
          >
            {/* Success Message */}
            {showSuccess && (
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-center animate-pulse">
                ✓ Reserva creada correctamente. Te contactaremos pronto.
              </div>
            )}

            {/* Nombre */}
            <div>
              <label htmlFor="nombreCliente" className="block text-sm font-medium text-zinc-300 mb-2">
                Nombre completo *
              </label>
              <input
                type="text"
                id="nombreCliente"
                name="nombreCliente"
                value={formData.nombreCliente}
                onChange={handleChange}
                required
                placeholder="Juan Pérez"
                className="w-full h-12 px-4 bg-zinc-950/50 border border-zinc-700/50 rounded-xl text-white placeholder-zinc-500 focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
              />
            </div>

            {/* Teléfono */}
            <div>
              <label htmlFor="telefono" className="block text-sm font-medium text-zinc-300 mb-2">
                Teléfono *
              </label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                required
                placeholder="+54 9 11 1234 5678"
                className="w-full h-12 px-4 bg-zinc-950/50 border border-zinc-700/50 rounded-xl text-white placeholder-zinc-500 focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
              />
            </div>

            {/* Fecha */}
            <div>
              <label htmlFor="fecha" className="block text-sm font-medium text-zinc-300 mb-2">
                Fecha *
              </label>
              <input
                type="date"
                id="fecha"
                name="fecha"
                value={formData.fecha}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full h-12 px-4 bg-zinc-950/50 border border-zinc-700/50 rounded-xl text-white focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
              />
            </div>

            {/* Hora */}
            <div>
              <label htmlFor="hora" className="block text-sm font-medium text-zinc-300 mb-2">
                Hora *
              </label>
              <select
                id="hora"
                name="hora"
                value={formData.hora}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 bg-zinc-950/50 border border-zinc-700/50 rounded-xl text-white focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
              >
                <option value="">Seleccionar hora</option>
                {timeSlots.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>

            {/* Servicio */}
            <div>
              <label htmlFor="servicioId" className="block text-sm font-medium text-zinc-300 mb-2">
                Servicio *
              </label>
              <select
                id="servicioId"
                name="servicioId"
                value={formData.servicioId}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 bg-zinc-950/50 border border-zinc-700/50 rounded-xl text-white focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
              >
                <option value="">Seleccionar servicio</option>
                {SERVICIOS.map((servicio) => (
                  <option key={servicio.id} value={servicio.id}>
                    {servicio.nombre} - ${servicio.precio} ({servicio.duracion} min)
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={isSubmitting}
              className="w-full mt-8"
            >
              {isSubmitting ? 'ENVIANDO...' : 'CONFIRMAR RESERVA'}
            </Button>
          </form>

          {/* Note */}
          <p className="text-center text-zinc-500 text-sm mt-6">
            * Te confirmaremos la cita vía WhatsApp
          </p>
        </div>
      </section>
    </div>
  );
}