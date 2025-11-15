'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Ban, Lock, Zap, TrendingDown } from 'lucide-react'

export default function AntiviraisSection() {
  const mechanisms = [
    {
      icon: Lock,
      title: "Bloquear a Entrada",
      description: "Evitam que o vírus se conecte e penetre nas células",
      example: "Inibidores de entrada para HIV",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Ban,
      title: "Impedir Replicação",
      description: "O vírus não consegue se multiplicar",
      example: "Aciclovir (herpes), Remdesivir (COVID-19)",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Zap,
      title: "Inibir Proteínas Essenciais",
      description: "Sem essas proteínas, o vírus não funciona",
      example: "Oseltamivir (Tamiflu), Antirretrovirais",
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: TrendingDown,
      title: "Evitar Liberação",
      description: "Reduz a disseminação pelo corpo",
      example: "Inibidores de neuraminidase (gripe)",
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: Shield,
      title: "Estimular Imunidade",
      description: "Antivirais imunoestimulantes",
      example: "Interferons (hepatite B e C)",
      color: "from-purple-600 to-pink-600"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-dark via-gray-dark to-dark-100">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O que são <span className="text-gradient">Antivirais</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Antivirais são medicamentos desenvolvidos especificamente para combater vírus. 
            Ao contrário dos antibióticos (que combatem bactérias), os antivirais atuam de forma diferente.
          </p>
        </motion.div>

        {/* Key Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-effect p-8 rounded-2xl mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, text: "Impedem a replicação do vírus" },
              { icon: Lock, text: "Bloqueiam a entrada do vírus nas células" },
              { icon: Ban, text: "Interrompem a liberação de novos vírus" },
              { icon: TrendingDown, text: "Reduzem a carga viral" }
            ].map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-3 p-4 rounded-lg bg-primary-500/5 hover:bg-primary-500/10 transition-colors"
              >
                <point.icon className="w-6 h-6 text-primary-500 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{point.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Important Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-r from-primary-600/20 to-purple-600/20 border border-primary-500/30 p-6 rounded-xl mb-16"
        >
          <p className="text-center text-lg text-gray-200">
            <span className="font-bold text-primary-400">Importante:</span> Eles não matam o vírus como antibióticos matam bactérias. 
            Em vez disso, <span className="text-primary-300 font-semibold">atrapalham o ciclo de vida viral</span> para que o corpo consiga 
            eliminar ou controlar a infecção.
          </p>
        </motion.div>

        {/* Mechanisms */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Como os Antivirais <span className="text-gradient">Agem</span>?
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mechanisms.map((mechanism, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-primary-500/50 transition-all group overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${mechanism.color}`} />
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <mechanism.icon className="w-7 h-7 text-primary-400" />
                    </div>
                    <CardTitle className="text-xl">{mechanism.title}</CardTitle>
                    <CardDescription className="text-gray-400">
                      {mechanism.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-3 rounded-lg bg-primary-500/5 border border-primary-500/20">
                      <p className="text-sm text-primary-300 font-medium">
                        Exemplo: <span className="text-gray-300">{mechanism.example}</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
