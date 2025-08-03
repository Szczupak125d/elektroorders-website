import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()

    // Tutaj normalnie wysłałbyś email przez serwis emailowy
    // Na razie symulujemy wysłanie emaila

    const emailContent = `
Nowe zlecenie od ElektroOrders:

Imię i nazwisko: ${formData.name}
Email: ${formData.email}
Telefon: ${formData.phone}
Rodzaj usługi: ${formData.service}

Opis zlecenia:
${formData.message}

---
Wysłane z formularza ElektroOrders
    `

    console.log("Email wysłany na KuOs90392@gmail.com:")
    console.log(emailContent)

    // Symulacja opóźnienia wysyłania emaila
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "Zlecenie zostało wysłane pomyślnie!",
    })
  } catch (error) {
    console.error("Błąd wysyłania emaila:", error)
    return NextResponse.json({ success: false, message: "Wystąpił błąd podczas wysyłania zlecenia." }, { status: 500 })
  }
}
