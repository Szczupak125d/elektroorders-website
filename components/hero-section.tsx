"use client"

import { Button } from "@/components/ui/button"
import { Zap, Shield, Clock, Award } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-br from-slate-50 to-yellow-50">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Profesjonalne
                <span className="text-yellow-500 block">Usługi Elektryczne</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                ElektroOrders to Twój zaufany partner w zakresie instalacji elektrycznych, napraw i modernizacji.
                Działamy szybko, profesjonalnie i bezpiecznie na terenie całego Dolnego Śląska.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3"
                onClick={() => {
                  document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Zamów wycenę
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-300 px-8 py-3 bg-transparent"
                onClick={() => {
                  document.getElementById("uslugi")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Nasze realizacje
              </Button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Zap className="h-6 w-6 text-yellow-600" />
                </div>
                <p className="text-sm font-medium text-slate-700">Szybka realizacja</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Shield className="h-6 w-6 text-yellow-600" />
                </div>
                <p className="text-sm font-medium text-slate-700">Bezpieczeństwo</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <p className="text-sm font-medium text-slate-700">24/7 Serwis</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Award className="h-6 w-6 text-yellow-600" />
                </div>
                <p className="text-sm font-medium text-slate-700">Gwarancja</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-3xl p-8 shadow-2xl">
              <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Zap className="h-24 w-24 text-yellow-500 mx-auto" />
                  <h3 className="text-2xl font-bold text-slate-900">ElektroOrders</h3>
                  <p className="text-slate-600">Twój elektryczny partner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
