'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dna, Activity, Microscope, AlertCircle } from 'lucide-react'

export default function VirusSection() {
  const features = [
    {
      icon: Microscope,
      title: "Microrganismo Acelular",
      description: "Vírus não são compostos como células, sendo estruturas extremamente pequenas invisíveis a olho nu."
    },
    {
      icon: Dna,
      title: "Material Genético",
      description: "Contém DNA ou RNA como material genético, mas não ambos simultaneamente."
    },
    {
      icon: Activity,
      title: "Parasita Intracelular Obrigatório",
      description: "Só consegue se reproduzir invadindo células vivas e usando sua maquinaria celular."
    },
    {
      icon: AlertCircle,
      title: "Causador de Doenças",
      description: "Responsável por doenças como gripe, COVID-19, dengue, herpes, hepatite, HIV, entre outras."
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-dark via-dark-100 to-dark">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O que é um <span className="text-gradient">Vírus</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Um vírus é um microrganismo muito pequeno, incapaz de realizar funções básicas sozinho. 
            Ele não consegue se reproduzir sem invadir uma célula.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:border-primary-500/50 transition-all group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary-500/10 flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Visual representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 glass-effect p-8 rounded-2xl"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4 text-gradient">
                Como funciona?
              </h3>
              <p className="text-gray-300 mb-4">
                Por isso, ele entra nas células humanas e usa a "maquinaria" delas para se multiplicar.
              </p>
              <div className="space-y-3">
                {[
                  "O vírus se liga à superfície da célula",
                  "Penetra através da membrana celular",
                  "Libera seu material genético (DNA ou RNA)",
                  "Usa os ribossomos da célula para produzir proteínas virais",
                  "Montagem de novos vírus",
                  "Liberação de novos vírus para infectar outras células"
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-400 font-semibold text-sm">{index + 1}</span>
                    </div>
                    <span className="text-gray-300">{step}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 flex justify-center">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="relative w-64 h-64"
              >
                <div className="absolute inset-0 rounded-full border-4 border-primary-500/30"></div>
                <div className="absolute inset-4 rounded-full border-4 border-primary-500/20"></div>
                <div className="absolute inset-8 rounded-full bg-primary-500/10 flex items-center justify-center">
                  <Microscope className="w-20 h-20 text-primary-500" />
                </div>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
                  <motion.div
                    key={index}
                    className="absolute w-4 h-4 bg-primary-500 rounded-full"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `rotate(${angle}deg) translateY(-130px)`,
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
