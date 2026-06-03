"use client";

import { Button } from "@/components/ui/Button";
import {
  calculateQuote,
  type QuoterInput,
} from "@/lib/quoter";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";
import { Calculator, Clock, Gauge } from "lucide-react";
import { useMemo } from "react";
import { useForm } from "react-hook-form";

const defaultValues: QuoterInput = {
  service: "fotogrametria",
  projectType: "construccion",
  surface: 10,
  surfaceUnit: "hectareas",
  vegetation: "baja",
  accessibility: "media",
  urgency: "normal",
};

export function Quoter() {
  const { register, watch } = useForm<QuoterInput>({ defaultValues });
  const values = watch();

  const result = useMemo(() => {
    if (!values.surface || values.surface <= 0) return null;
    return calculateQuote(values);
  }, [values]);

  const complexityColor = {
    Baja: "text-green-500",
    Media: "text-yellow-500",
    Alta: "text-orange-500",
    "Muy Alta": "text-red-500",
  };

  return (
    <section className="section-padding topo-section-bg">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          <form className="survey-card space-y-5 p-6 lg:col-span-3">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="form-label">Tipo de servicio</label>
                <select {...register("service")} className="form-input">
                  <option value="estacion-total">Estación Total</option>
                  <option value="gnss">GNSS</option>
                  <option value="fotogrametria">Fotogrametría</option>
                  <option value="lidar">LiDAR</option>
                </select>
              </div>
              <div>
                <label className="form-label">Tipo de proyecto</label>
                <select {...register("projectType")} className="form-input">
                  <option value="construccion">Construcción</option>
                  <option value="carretera">Carretera</option>
                  <option value="catastro">Catastro</option>
                  <option value="mineria">Minería</option>
                  <option value="agricultura">Agricultura</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div>
                <label className="form-label">Superficie</label>
                <input
                  type="number"
                  min={0.1}
                  step={0.1}
                  {...register("surface", { valueAsNumber: true })}
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Unidad</label>
                <select {...register("surfaceUnit")} className="form-input">
                  <option value="m2">m²</option>
                  <option value="hectareas">Hectáreas</option>
                  <option value="kilometros">Kilómetros</option>
                </select>
              </div>
              <div>
                <label className="form-label">Vegetación</label>
                <select {...register("vegetation")} className="form-input">
                  <option value="ninguna">Ninguna</option>
                  <option value="baja">Baja</option>
                  <option value="media">Media</option>
                  <option value="densa">Densa</option>
                </select>
              </div>
              <div>
                <label className="form-label">Accesibilidad</label>
                <select {...register("accessibility")} className="form-input">
                  <option value="facil">Fácil</option>
                  <option value="media">Media</option>
                  <option value="dificil">Difícil</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="form-label">Urgencia</label>
                <select {...register("urgency")} className="form-input">
                  <option value="normal">Normal</option>
                  <option value="prioritaria">Prioritaria</option>
                </select>
              </div>
            </div>
            <Button href="/contacto" className="w-full sm:w-auto">
              Solicitar cotización formal
            </Button>
          </form>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden border-2 border-jusa-navy bg-jusa-navy p-6 text-white shadow-[6px_6px_0_0_#d4642a] lg:col-span-2"
          >
            <h3 className="mb-6 flex items-center gap-2 text-lg font-bold">
              <Calculator className="text-jusa-accent" />
              Resultado estimado
            </h3>

            {result ? (
              <div className="space-y-6">
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                  <p className="text-sm text-white/70">Rango estimado</p>
                  <p className="mt-1 text-2xl font-bold text-jusa-accent md:text-3xl">
                    {formatCurrency(result.minPrice)} – {formatCurrency(result.maxPrice)}
                  </p>
                  <p className="mt-1 text-xs text-white/50">MXN · Referencia orientativa</p>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-white/10 p-4">
                  <Clock className="h-8 w-8 text-jusa-accent" />
                  <div>
                    <p className="text-sm text-white/70">Tiempo estimado</p>
                    <p className="text-xl font-bold">{result.estimatedDays} días hábiles</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-white/10 p-4">
                  <Gauge className="h-8 w-8 text-jusa-accent" />
                  <div>
                    <p className="text-sm text-white/70">Nivel de complejidad</p>
                    <p className={`text-xl font-bold ${complexityColor[result.complexity]}`}>
                      {result.complexity}
                    </p>
                  </div>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/20">
                  <motion.div
                    className="h-full rounded-full bg-jusa-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${result.complexityScore}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>
            ) : (
              <p className="text-white/70">Ingresa la superficie para calcular la estimación.</p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
