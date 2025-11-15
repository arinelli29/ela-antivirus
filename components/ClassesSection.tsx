'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Pill, Heart, Droplet, Activity, Thermometer, AlertTriangle } from 'lucide-react'

export default function ClassesSection() {
  const antiviralClasses = [
    {
      icon: Heart,
      title: "Contra Herpes",
      subtitle: "HSV, Varicela-zoster",
      medications: ["Aciclovir", "Valaciclovir", "Famciclovir"],
      action: "Inibem a replicação do DNA viral",
      color: "from-red-500 to-pink-500",
      note: "Em casos de herpes, você pode prescrever! Aplicar 5x/dia durante 5 dias"
    },
    {
      icon: Thermometer,
      title: "Contra Gripe",
      subtitle: "Influenza",
      medications: ["Oseltamivir (Tamiflu)", "Zanamivir"],
      action: "Impedem a liberação de novos vírus",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Activity,
      title: "Contra HIV",
      subtitle: "Antirretrovirais - TARV",
      medications: ["Tenofovir", "Lamivudina", "Efavirenz", "Dolutegravir", "Ritonavir", "Atazanavir"],
      action: "Bloqueiam diversas etapas da replicação viral",
      color: "from-purple-500 to-violet-500",
      note: "Controlam o vírus, mas não curam"
    },
    {
      icon: Droplet,
      title: "Contra Hepatites",
      subtitle: "Hepatite B e C",
      medications: {
        B: ["Tenofovir", "Entecavir"],
        C: ["Sofosbuvir", "Daclatasvir", "Glecaprevir/Pibrentasvir"]
      },
      action: "Inibem replicação viral",
      color: "from-green-500 to-emerald-500",
      note: "Tratamento de hepatite C pode curar em 95% dos casos"
    },
    {
      icon: Pill,
      title: "Contra COVID-19",
      subtitle: "SARS-CoV-2",
      medications: ["Remdesivir", "Nirmatrelvir/Ritonavir (Paxlovid)", "Molnupiravir"],
      action: "Inibem RNA-polimerase e protease viral",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: AlertTriangle,
      title: "Contra Dengue",
      subtitle: "Vírus da Dengue",
      medications: ["Não há antiviral específico"],
      action: "Tratamento de suporte: hidratação e controle de sintomas",
      color: "from-yellow-500 to-orange-500",
      note: "Use apenas Paracetamol ou Dipirona. NUNCA anti-inflamatórios (risco de sangramento)"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-dark-100 via-gray-dark to-dark">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Principais <span className="text-gradient">Classes de Antivirais</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Cada classe de antiviral é projetada para combater vírus específicos com mecanismos únicos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {antiviralClasses.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:border-primary-500/50 transition-all group overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} opacity-20 flex items-center justify-center group-hover:opacity-30 transition-opacity`}>
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  
                  <CardTitle className="text-2xl">{item.title}</CardTitle>
                  <CardDescription className="text-primary-400 font-medium">
                    {item.subtitle}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Medications */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Medicamentos:</h4>
                    {typeof item.medications === 'object' && !Array.isArray(item.medications) ? (
                      <div className="space-y-2">
                        {Object.entries(item.medications).map(([key, meds]) => (
                          <div key={key}>
                            <span className="text-xs text-primary-400 font-semibold">Hepatite {key}:</span>
                            <div className="flex flex-wrap gap-2 mt-1">
                              {(meds as string[]).map((med, i) => (
                                <span key={i} className="text-xs px-2 py-1 rounded-full bg-gray-light/50 text-gray-300">
                                  {med}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {(item.medications as string[]).map((med, i) => (
                          <span key={i} className="text-xs px-2 py-1 rounded-full bg-gray-light/50 text-gray-300">
                            {med}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action */}
                  <div className="p-3 rounded-lg bg-primary-500/5 border border-primary-500/20">
                    <p className="text-sm text-gray-300">
                      <span className="font-semibold text-primary-400">Ação:</span> {item.action}
                    </p>
                  </div>

                  {/* Note */}
                  {item.note && (
                    <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                      <p className="text-xs text-yellow-200">
                        <span className="font-semibold">⚠️ Importante:</span> {item.note}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 glass-effect p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            <span className="text-gradient">Informações Importantes</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-primary-400 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Dengue - Cuidados Essenciais
              </h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Use apenas <strong>Paracetamol ou Dipirona</strong> para febre e dor</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">✗</span>
                  <span>NUNCA use anti-inflamatórios (Ibuprofeno, Diclofenaco, AAS) - risco de sangramento</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">💧</span>
                  <span>Hidratação intensa: água, sucos, água de coco</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-primary-400 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Herpes - Tratamento
              </h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-primary-400 mt-1">→</span>
                  <span><strong>Aciclovir (Creme Dermatológico):</strong> Aplicar 5x/dia durante 5 dias</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-400 mt-1">→</span>
                  <span><strong>Aciclovir (200mg):</strong> 5x/dia, via oral, durante 5 dias</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
