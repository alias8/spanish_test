import type { VerbEntry, VerbForm, VerbTense } from './types'

// Generates the present perfect (he hablado, has hablado…) and the pluperfect (había hablado…)
// for every verb: haber plus the past participle each verb already stores, with any reflexive or
// indirect object pronoun in front (me he levantado, me había gustado). Irregular letters in the
// participle (hecho, puesto, vuelto…) are marked afterwards, in irregularity.ts.

type Perfect = { haber: string[]; english: string[]; dolerAux: string; describe: (participle: string) => string }

const PRESENT_PERFECT: Perfect = {
    haber: ['he', 'has', 'ha', 'hemos', 'han'],
    english: ['I have', 'you have', 's/he has', 'we have', 'they have'],
    dolerAux: 'has',
    describe: participle => `The Present Perfect is used for things that have happened recently, or in a period of time that isn't over yet (hoy, esta semana, este año), and for experiences up to now (¿has estado en México?). It is formed with the present of haber plus the past participle, ${participle}.`,
}

const PLUPERFECT: Perfect = {
    haber: ['había', 'habías', 'había', 'habíamos', 'habían'],
    english: ['I had', 'you had', 's/he had', 'we had', 'they had'],
    dolerAux: 'had',
    describe: participle => `The Pluperfect is used for something that had already happened before another past event (cuando llegué, ya se había ido — when I arrived, s/he had already left). It is formed with the imperfect of haber plus the past participle, ${participle}.`,
}

export const buildPresentPerfect = (verb: VerbEntry) => buildPerfect(verb, PRESENT_PERFECT)
export const buildPluperfect = (verb: VerbEntry) => buildPerfect(verb, PLUPERFECT)

function buildPerfect(verb: VerbEntry, perfect: Perfect): VerbTense {
    const [firstWord] = verb.infinitive.split(' ')
    const base = firstWord.endsWith('se') ? firstWord.slice(0, -2) : firstWord
    const participle = verb.infinitiveForms[1]
    const [participleWord] = participle.spanish.split(' ')
    const irregular = participleWord !== base.slice(0, -2) + (base.endsWith('ar') ? 'ado' : 'ido')

    const forms = verb.tenses[0].forms.map((present, i): VerbForm => {
        let spanish: string
        let english = `${perfect.english[i]} ${participle.english}`
        if (present.spanish.includes(' / ')) {
            // gustar-style verbs show both singular and plural (me gusta / me gustan)
            const object = present.spanish.split(' ')[0]
            spanish = `${object} ${perfect.haber[2]} ${participle.spanish} / ${object} ${perfect.haber[4]} ${participle.spanish}`
            if (verb.infinitive === 'doler') english = present.english.replace('hurts', `${perfect.dolerAux} hurt`).replace('feels', `${perfect.dolerAux} felt`)
        } else {
            const pronoun = firstWord.endsWith('se') ? present.spanish.split(' ')[0] + ' ' : ''
            spanish = `${pronoun}${perfect.haber[i]} ${participle.spanish}`
        }
        return { spanish, english }
    })

    return { description: perfect.describe(participle.spanish + (irregular ? ', which is irregular' : '')), forms }
}
