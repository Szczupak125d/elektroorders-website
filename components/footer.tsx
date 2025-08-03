import Link from "next/link"
import { Zap, Facebook, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo i opis */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 bg-yellow-500 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">
                Elektro<span className="text-yellow-500">Orders</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Profesjonalne usługi elektryczne dla domu i biznesu. Działamy szybko, bezpiecznie i z gwarancją jakości.
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-yellow-500 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-yellow-500 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-yellow-500 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Usługi */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Usługi</h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Instalacje domowe
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Instalacje przemysłowe
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Naprawy i serwis
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Oświetlenie LED
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Systemy bezpieczeństwa
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Automatyka
                </Link>
              </li>
            </ul>
          </div>

          {/* Firma */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Firma</h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  O nas
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Nasze realizacje
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Certyfikaty
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Kariera
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-500 transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-2 text-slate-400">
              <li>ul. Elektryczna 123</li>
              <li>50-001 Wrocław</li>
              <li className="text-sm text-slate-400">Obsługa: cały Dolny Śląsk</li>
              <li className="pt-2">
                <Link href="tel:+48123456789" className="hover:text-yellow-500 transition-colors">
                  +48 123 456 789
                </Link>
              </li>
              <li>
                <Link href="mailto:kontakt@elektroorders.pl" className="hover:text-yellow-500 transition-colors">
                  kontakt@elektroorders.pl
                </Link>
              </li>
              <li className="pt-2 text-yellow-500 font-medium">Awarie 24/7</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">© 2024 ElektroOrders. Wszystkie prawa zastrzeżone.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-slate-400 hover:text-yellow-500 text-sm transition-colors">
              Polityka prywatności
            </Link>
            <Link href="#" className="text-slate-400 hover:text-yellow-500 text-sm transition-colors">
              Regulamin
            </Link>
            <Link href="#" className="text-slate-400 hover:text-yellow-500 text-sm transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
