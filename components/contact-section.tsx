"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage("Dziękujemy za zgłoszenie! Skontaktujemy się z Tobą w ciągu 24 godzin.")
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        })
      } else {
        setSubmitMessage("Wystąpił błąd podczas wysyłania zlecenia. Spróbuj ponownie lub skontaktuj się telefonicznie.")
      }
    } catch (error) {
      console.error("Błąd:", error)
      setSubmitMessage("Wystąpił błąd podczas wysyłania zlecenia. Spróbuj ponownie lub skontaktuj się telefonicznie.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const getServiceName = (value: string) => {
    const services = {
      "instalacje-domowe": "Instalacje domowe",
      "instalacje-przemyslowe": "Instalacje przemysłowe",
      naprawy: "Naprawy i serwis",
      oswietlenie: "Oświetlenie",
      bezpieczenstwo: "Systemy bezpieczeństwa",
      automatyka: "Automatyka",
      awaria: "Awaria - pilne",
    }
    return services[value as keyof typeof services] || value
  }

  return (
    <section id="kontakt" className="py-20 bg-slate-50">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">
            Skontaktuj się z <span className="text-yellow-500">nami</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Masz pytania lub potrzebujesz wyceny? Wypełnij formularz lub skontaktuj się z nami bezpośrednio.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formularz kontaktowy */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-slate-900">Zamów wycenę</CardTitle>
              <CardDescription>Wypełnij formularz, a my skontaktujemy się z Tobą w ciągu 24 godzin</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Imię i nazwisko *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">Rodzaj usługi</Label>
                  <Select
                    onValueChange={(value) => handleInputChange("service", getServiceName(value))}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Wybierz rodzaj usługi" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instalacje-domowe">Instalacje domowe</SelectItem>
                      <SelectItem value="instalacje-przemyslowe">Instalacje przemysłowe</SelectItem>
                      <SelectItem value="naprawy">Naprawy i serwis</SelectItem>
                      <SelectItem value="oswietlenie">Oświetlenie</SelectItem>
                      <SelectItem value="bezpieczenstwo">Systemy bezpieczeństwa</SelectItem>
                      <SelectItem value="automatyka">Automatyka</SelectItem>
                      <SelectItem value="awaria">Awaria - pilne</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Opis zlecenia *</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    placeholder="Opisz szczegółowo czego potrzebujesz..."
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Wysyłanie..." : "Wyślij zapytanie"}
                </Button>

                {submitMessage && (
                  <div
                    className={`mt-4 p-4 rounded-lg text-center ${
                      submitMessage.includes("Dziękujemy")
                        ? "bg-green-100 text-green-800 border border-green-200"
                        : "bg-red-100 text-red-800 border border-red-200"
                    }`}
                  >
                    {submitMessage}
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Informacje kontaktowe */}
          <div className="space-y-8">
            <Card id="dane-kontaktowe" className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">Dane kontaktowe</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Telefon</h4>
                    <p className="text-slate-600">+48 123 456 789</p>
                    <p className="text-sm text-slate-500">Pon-Pt: 9:00-17:00, Awarie 24/7</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Email</h4>
                    <p className="text-slate-600">kontakt@elektroorders.pl</p>
                    <p className="text-sm text-slate-500">Odpowiadamy w ciągu 2 godzin</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Adres</h4>
                    <p className="text-slate-600">ul. Elektryczna 123</p>
                    <p className="text-slate-600">50-001 Wrocław</p>
                    <p className="text-sm text-slate-500">Obsługujemy cały Dolny Śląsk</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Godziny pracy</h4>
                    <p className="text-slate-600">Pon-Pt: 9:00-17:00</p>
                    <p className="text-yellow-600 font-medium">Awarie: 24/7</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-0 bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Darmowa wycena!</h3>
                <p className="mb-6 opacity-90">
                  Każda wycena jest bezpłatna i bez zobowiązań. Dojedziemy do Ciebie w dogodnym terminie na terenie
                  Dolnego Śląska.
                </p>
                <Button
                  variant="secondary"
                  className="bg-white text-yellow-600 hover:bg-slate-100"
                  onClick={() => {
                    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  Zamów usługę
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
