import type { VerbEntry, VerbForm, VerbTense } from './types'

// Generates the conditional (hablaría, tendría…) for every verb: the -ía endings added to the
// whole infinitive, or to one of the dozen irregular stems the future uses too (tendr-, dir-…).
// Reflexive and indirect object pronouns go in front (me levantaría, me gustaría). Irregular
// letters are marked afterwards, in irregularity.ts.

const ENDINGS = ['ía', 'ías', 'ía', 'íamos', 'ían']
const ENGLISH_SUBJECTS = ['I', 'you', 's/he', 'we', 'they']

// matched against the end of the infinitive, so compounds follow along (mantener → mantendr-,
// satisfacer → satisfar-), except decir, whose compounds (bendecir) are regular
const IRREGULAR_STEMS: [ending: string, stem: string][] = [
    ['tener', 'tendr'], ['poner', 'pondr'], ['venir', 'vendr'], ['salir', 'saldr'], ['valer', 'valdr'],
    ['poder', 'podr'], ['querer', 'querr'], ['saber', 'sabr'], ['haber', 'habr'], ['caber', 'cabr'], ['hacer', 'har'], ['facer', 'far'],
]

// modal verbs read better with their own English modal than with "would"
const MODAL_ENGLISH: Record<string, string> = { poder: 'could', deber: 'should' }

export function conditionalStem(base: string): string {
    if (base === 'decir') return 'dir'
    const irregular = IRREGULAR_STEMS.find(([ending]) => base.endsWith(ending))
    if (irregular) return base.slice(0, -irregular[0].length) + irregular[1]
    return base.replace('í', 'i') // oír → oiría, reír → reiría
}

// "s/he has breakfast" → "s/he would have breakfast", taking the verb's plain form from the yo
// row (I have breakfast) since the other rows are conjugated (has, is…)
function conditionalEnglish(row: string, i: number, yoEnglish: string, base: string): string {
    const subject = ENGLISH_SUBJECTS[i]
    if (MODAL_ENGLISH[base]) return `${subject} ${MODAL_ENGLISH[base]}`
    if (row.startsWith(subject + ' ') && yoEnglish.startsWith('I ')) {
        const yoVerb = yoEnglish.split(' ')[1]
        const rest = row.slice(subject.length + 1).split(' ').slice(1).join(' ')
        return `${subject} would ${yoVerb === 'am' ? 'be' : yoVerb}${rest ? ' ' + rest : ''}`
    }
    // rows that don't start with the person, like "it hurts me" or "it dawns, s/he wakes up"
    return row.split(', ').map(clause => clause.replace(/^(\S+) (\w+?)s\b/, '$1 would $2')).join(', ')
}

export function buildConditional(verb: VerbEntry): VerbTense {
    const [firstWord, ...rest] = verb.infinitive.split(' ')
    const tail = rest.length ? ' ' + rest.join(' ') : '' // pedir prestado, hacer snowboard
    const reflexive = firstWord.endsWith('se')
    const base = reflexive ? firstWord.slice(0, -2) : firstWord
    const stem = conditionalStem(base)
    const present = verb.tenses[0].forms
    const yoEnglish = present[0].english

    const forms = present.map((form, i): VerbForm => {
        const english = conditionalEnglish(form.english, i, yoEnglish, base)
        if (form.spanish.includes(' / ')) {
            // gustar-style verbs show both singular and plural (me gustaría / me gustarían)
            const object = form.spanish.split(' ')[0]
            return { spanish: `${object} ${stem}ía / ${object} ${stem}ían`, english }
        }
        const pronoun = reflexive ? form.spanish.split(' ')[0] + ' ' : ''
        return { spanish: `${pronoun}${stem}${ENDINGS[i]}${tail}`, english }
    })

    const regular = stem === base.replace('í', 'i')
    const formation = regular
        ? `It is formed by adding the -ía endings to the whole infinitive (${base} → ${stem}ía).`
        : `It uses the irregular stem ${stem}- (the same one as the future) plus the -ía endings.`
    const description = `The Conditional is used for what would happen (if something else were true), for polite requests (¿podría ayudarme?), and for wishes (me gustaría). ${formation}`
    return { description, forms }
}
