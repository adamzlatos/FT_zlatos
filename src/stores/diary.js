import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useDiaryStore = defineStore('diary', () => {
  const zapisy = ref(JSON.parse(localStorage.getItem('dennik')) || [])

  const pocetZapasov = computed(() => zapisy.value.length)

  const priemerneHodnotenie = computed(() => {
    if (zapisy.value.length === 0) return 0
    let sucet = 0
    for (const zapis of zapisy.value) {
      sucet += zapis.hodnotenie
    }
    return (sucet / zapisy.value.length).toFixed(1)
  })

  const priemerBodov = computed(() => {
    if (zapisy.value.length === 0) return 0
    let sucet = 0
    for (const zapis of zapisy.value) {
      sucet += zapis.zapas.hostia.skore + zapis.zapas.domaci.skore
    }
    return Math.round(sucet / zapisy.value.length)
  })

  const videneTimy = computed(() => {
    const timy = []
    for (const zapis of zapisy.value) {
      for (const tim of [zapis.zapas.hostia, zapis.zapas.domaci]) {
        let najdeny = timy.find((t) => t.skratka === tim.skratka)
        if (!najdeny) {
          najdeny = { skratka: tim.skratka, nazov: tim.nazov, farba: tim.farba, pocet: 0, vyhry: 0 }
          timy.push(najdeny)
        }
        najdeny.pocet++
        if (tim.vyhral) najdeny.vyhry++
      }
    }
    return timy.sort((a, b) => b.pocet - a.pocet)
  })

  const najcastejsiHrac = computed(() => {
    const hraci = []
    for (const zapis of zapisy.value) {
      if (zapis.hracZapasu !== '') {
        let najdeny = hraci.find((h) => h.meno === zapis.hracZapasu)
        if (!najdeny) {
          najdeny = { meno: zapis.hracZapasu, pocet: 0 }
          hraci.push(najdeny)
        }
        najdeny.pocet++
      }
    }
    if (hraci.length === 0) return null
    hraci.sort((a, b) => b.pocet - a.pocet)
    return hraci[0]
  })

  const najlepsiZapis = computed(() => {
    let najlepsi = null
    for (const zapis of zapisy.value) {
      if (najlepsi === null || zapis.hodnotenie > najlepsi.hodnotenie) {
        najlepsi = zapis
      }
    }
    return najlepsi
  })

  const najlepsiVykon = computed(() => {
    let najlepsi = null
    for (const zapis of zapisy.value) {
      for (const tim of [zapis.zapas.hostia, zapis.zapas.domaci]) {
        for (const hrac of tim.hraci) {
          if (najlepsi === null || hrac.body > najlepsi.body) {
            najlepsi = { meno: hrac.meno, body: hrac.body, tim: tim.skratka }
          }
        }
      }
    }
    return najlepsi
  })

  function uloz() {
    localStorage.setItem('dennik', JSON.stringify(zapisy.value))
  }

  function najdiZapis(id) {
    return zapisy.value.find((zapis) => zapis.id === id)
  }

  function ulozZapis(zapas, hodnotenie, poznamka, hracZapasu) {
    vymazZapis(zapas.id)
    zapisy.value.push({
      id: zapas.id,
      zapas: zapas,
      hodnotenie: hodnotenie,
      poznamka: poznamka,
      hracZapasu: hracZapasu,
    })
    uloz()
  }

  function vymazZapis(id) {
    const index = zapisy.value.findIndex((zapis) => zapis.id === id)
    if (index !== -1) {
      zapisy.value.splice(index, 1)
    }
    uloz()
  }

  return {
    zapisy,
    pocetZapasov,
    priemerneHodnotenie,
    priemerBodov,
    videneTimy,
    najcastejsiHrac,
    najlepsiZapis,
    najlepsiVykon,
    najdiZapis,
    ulozZapis,
    vymazZapis,
  }
})
