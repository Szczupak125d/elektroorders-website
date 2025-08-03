"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Building, Wrench, Lightbulb, Shield, Zap, Settings, AlertTriangle } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Instalacje domowe",
    description: "Kompleksowe instalacje elektryczne w domach jednorodzinnych i mieszkaniach",
    features: ["Instalacje od podstaw", "Modernizacja starych instalacji", "Instalacje inteligentnego domu"],
  },
  {
    icon: Building,
    title: "Instalacje przemysłowe",
    description: "Profesjonalne rozwiązania dla firm, biur i obiektów przemysłowych",
    features: ["Instalacje biurowe", "Systemy przemysłowe", "Instalacje magazynowe"],
  },
  {
    icon: Wrench,
    title: "Naprawy i serwis",
    description: "Szybkie naprawy awarii elektrycznych i serwis instalacji",
    features: ["Usuwanie awarii", "Serwis prewencyjny", "Wymiana uszkodzonych elementów"],
  },
  {
    icon: Lightbulb,
    title: "Oświetlenie",
    description: "Projektowanie i montaż systemów oświetleniowych",
    features: ["Oświetlenie LED", "Systemy sterowania", "Oświetlenie dekoracyjne"],
  },
  {
    icon: Shield,
    title: "Systemy bezpieczeństwa",
    description: "Instalacja systemów alarmowych i monitoringu",
    features: ["Alarmy antywłamaniowe", "Monitoring CCTV", "Kontrola dostępu"],
  },
  {
    icon: Settings,
    title: "Automatyka",
    description: "Nowoczesne systemy automatyki budynkowej",
    features: ["Smart home", "Automatyka przemysłowa", "Systemy sterowania"],
  },
]

export function ServicesSection() {
  return (
    <section id="uslugi" className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">
            Nasze <span className="text-yellow-500">Usługi</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Oferujemy kompleksowe usługi elektryczne dla klientów indywidualnych i biznesowych. Każde zlecenie
            realizujemy z najwyższą starannością i profesjonalizmem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-500 transition-colors">
                  <service.icon className="h-8 w-8 text-yellow-600 group-hover:text-white transition-colors" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">{service.title}</CardTitle>
                <CardDescription className="text-slate-600">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-slate-600">
                      <Zap className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white"
                  onClick={() => {
                    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  Zamów usługę
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-3xl p-8 lg:p-12 text-center text-white">
          <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">Awaria? Dzwonisz - jedziemy!</h3>
          <p className="text-xl mb-6 opacity-90">Serwis 24/7 dla pilnych napraw elektrycznych</p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-yellow-600 hover:bg-slate-100"
            onClick={() => {
              document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Zamów usługę awaryjną
          </Button>
        </div>
      </div>
    </section>
  )
}
