"use client"

import { useState, useEffect } from "react"

interface Country {
  name: string
  code: string
  dialCode: string
  flag: string
}

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch("https://restcountries.com/v3.1/all?fields=name,cca2,idd,flag")
        const data = await response.json()

        const formattedCountries: Country[] = data
          .filter((country: any) => country.idd?.root && country.idd?.suffixes)
          .map((country: any) => ({
            name: country.name.common,
            code: country.cca2,
            dialCode: country.idd.root + (country.idd.suffixes[0] || ""),
            flag: country.flag,
          }))
          .sort((a: Country, b: Country) => a.name.localeCompare(b.name))

        setCountries(formattedCountries)
      } catch (error) {
        console.error("Failed to fetch countries:", error)
        // Fallback to some common countries
        setCountries([
          { name: "United States", code: "US", dialCode: "+1", flag: "🇺🇸" },
          { name: "United Kingdom", code: "GB", dialCode: "+44", flag: "🇬🇧" },
          { name: "India", code: "IN", dialCode: "+91", flag: "🇮🇳" },
          { name: "Canada", code: "CA", dialCode: "+1", flag: "🇨🇦" },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchCountries()
  }, [])

  return { countries, isLoading }
}
