import { ref } from 'vue'
import { defineStore } from 'pinia'

const API = 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba'

function datumNaText(datum) {
  let mesiac = datum.getMonth() + 1
  let den = datum.getDate()
  if (mesiac < 10) mesiac = '0' + mesiac
  if (den < 10) den = '0' + den
  return datum.getFullYear() + '-' + mesiac + '-' + den
}

function vcerajsiDatum() {
  const datum = new Date()
  datum.setDate(datum.getDate() - 1)
  return datumNaText(datum)
}

function upravTim(tim) {
  const stvrtiny = []
  if (tim.linescores) {
    for (const stvrtina of tim.linescores) {
      stvrtiny.push(stvrtina.displayValue)
    }
  }
  return {
    id: tim.team.id,
    skratka: tim.team.abbreviation,
    nazov: tim.team.displayName,
    farba: '#' + tim.team.color,
    skore: Number(tim.score),
    vyhral: tim.winner,
    stvrtiny: stvrtiny,
  }
}

function upravZapas(zapas) {
  const hostia = zapas.competitors.find((tim) => tim.homeAway === 'away')
  const domaci = zapas.competitors.find((tim) => tim.homeAway === 'home')
  const stav = zapas.status.type

  let text = stav.shortDetail
  if (stav.state === 'pre') text = 'Ešte sa nehralo'
  if (stav.completed) text = 'Koniec'

  return {
    id: zapas.id,
    datum: zapas.date,
    stav: text,
    zacal: stav.state !== 'pre',
    skoncil: stav.completed,
    hostia: upravTim(hostia),
    domaci: upravTim(domaci),
  }
}

function upravHracov(boxscore, timId) {
  const hraci = []
  if (!boxscore.players) return hraci

  const tim = boxscore.players.find((t) => t.team.id === timId)
  for (const hrac of tim.statistics[0].athletes) {
    if (hrac.stats.length > 0) {
      hraci.push({
        meno: hrac.athlete.displayName,
        minuty: hrac.stats[0],
        body: Number(hrac.stats[1]),
        strelba: hrac.stats[2],
        trojky: hrac.stats[3],
        doskoky: hrac.stats[5],
        asistencie: hrac.stats[6],
        plusMinus: hrac.stats[13],
      })
    }
  }
  return hraci
}

export const useResultsStore = defineStore('results', () => {
  const datum = ref(vcerajsiDatum())
  const zapasy = ref([])
  const detail = ref(null)
  const nacitava = ref(false)
  const chyba = ref('')

  async function nacitajZapasy() {
    if (datum.value === '') return
    nacitava.value = true
    chyba.value = ''
    try {
      const odpoved = await fetch(API + '/scoreboard?dates=' + datum.value.replaceAll('-', ''))
      const data = await odpoved.json()
      zapasy.value = []
      for (const udalost of data.events) {
        zapasy.value.push(upravZapas(udalost.competitions[0]))
      }
    } catch (error) {
      console.log(error)
      zapasy.value = []
      chyba.value = 'Výsledky sa nepodarilo načítať.'
    }
    nacitava.value = false
  }

  function posunDen(pocet) {
    const novy = new Date(datum.value)
    novy.setDate(novy.getDate() + pocet)
    datum.value = datumNaText(novy)
    nacitajZapasy()
  }

  async function nacitajDetail(id) {
    nacitava.value = true
    chyba.value = ''
    detail.value = null
    try {
      const odpoved = await fetch(API + '/summary?event=' + id)
      const data = await odpoved.json()
      const zapas = upravZapas(data.header.competitions[0])
      zapas.hostia.hraci = upravHracov(data.boxscore, zapas.hostia.id)
      zapas.domaci.hraci = upravHracov(data.boxscore, zapas.domaci.id)
      if (data.gameInfo.venue) {
        zapas.hala = data.gameInfo.venue.fullName
      }
      detail.value = zapas
    } catch (error) {
      console.log(error)
      chyba.value = 'Zápas sa nepodarilo načítať.'
    }
    nacitava.value = false
  }

  return { datum, zapasy, detail, nacitava, chyba, nacitajZapasy, posunDen, nacitajDetail }
})
