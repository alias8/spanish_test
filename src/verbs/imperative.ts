import type { VerbEntry, VerbForm, VerbTense } from './types'

// Generates the affirmative and negative imperatives (tú, usted, ustedes) for every verb from data it
// already has, rather than hand-writing ~270 tables:
//   - tú is the present-tense él/ella form (habla, come, piensa), except a few irregulars
//   - usted/ustedes are the present subjunctive: the yo form minus -o, with the vowel swapped
//     (hablo → hable, tengo → tenga), plus the -car/-gar/-zar/-guar spelling changes
//   - the negative is "no" + the present subjunctive for all three (no hables, no hable, no hablen)
//   - reflexive verbs attach the pronoun (levántate, levántese, levántense), or put it in front
//     of the verb in the negative (no te levantes)
// Irregular letters are marked afterwards, in irregularity.ts.

// Verbs with no natural command form (impersonal, gustar-style, or modal) get no imperative box.
const NO_IMPERATIVE = new Set([
    'haber', 'poder', 'deber', 'soler', 'gustar', 'encantar', 'doler', 'llover', 'nevar',
    'amanecer', 'anochecer', 'ocurrir', 'resultar', 'existir', 'durar', 'costar', 'faltar', 'convenir', 'parecer', 'nacer',
])

const TU_OVERRIDES: Record<string, string> = {
    decir: 'di', hacer: 'haz', ir: 've', poner: 'pon', salir: 'sal', ser: 'sé', tener: 'ten', venir: 'ven',
    mantener: 'mantén', suponer: 'supón', proponer: 'propón', sostener: 'sostén', contener: 'contén',
}

const USTED_OVERRIDES: Record<string, [usted: string, ustedes: string]> = {
    ser: ['sea', 'sean'], estar: ['esté', 'estén'], ir: ['vaya', 'vayan'], dar: ['dé', 'den'], saber: ['sepa', 'sepan'],
}

const STRONG_VOWELS = 'aeoáéó'
const VOWELS = 'aeiouáéíóúü'
const ACCENTED: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' }

// Adds the written accent needed once an extra syllable is attached (levanta → levánta-te).
// The base forms are all stressed on their second-to-last syllable, so that's where it goes.
// A form already accented on its last syllable (propón, mantén) drops the accent instead, since
// that syllable becomes the second-to-last one (propón → propon-te).
export function addStressAccent(word: string): string {
    const lastSyllableAccent = word.match(/[áéíóú][^aeiouáéíóú]*$/)
    if (lastSyllableAccent && /[aeiouáéíóú]/.test(word.slice(0, lastSyllableAccent.index))) {
        const i = lastSyllableAccent.index!
        return word.slice(0, i) + word[i].normalize('NFD')[0] + word.slice(i + 1)
    }
    if (/[áéíóú]/.test(word)) return word
    // vowel nuclei, splitting two adjacent strong vowels (pre-o-cu-pa) into separate syllables
    const nuclei: { start: number; end: number }[] = []
    for (let i = 0; i < word.length; i++) {
        if (!VOWELS.includes(word[i])) continue
        const prev = nuclei[nuclei.length - 1]
        const joinsPrev = prev && prev.end === i &&
            !(STRONG_VOWELS.includes(word[i - 1]) && STRONG_VOWELS.includes(word[i]))
        if (joinsPrev) prev.end = i + 1
        else nuclei.push({ start: i, end: i + 1 })
    }
    if (nuclei.length < 2) return word // one syllable (pon → ponte, ve → vete) needs no accent
    const { start, end } = nuclei[nuclei.length - 2]
    const group = word.slice(start, end)
    // the accent goes on the strong vowel of a diphthong (siente → siéntete), or the second of two weak ones (cuida → cuídate)
    let offset = [...group].findIndex(c => STRONG_VOWELS.includes(c))
    if (offset === -1) offset = group.length - 1
    const pos = start + offset
    return word.slice(0, pos) + (ACCENTED[word[pos]] ?? word[pos]) + word.slice(pos + 1)
}

export function presentSubjunctive(yo: string, isAr: boolean): string {
    const stem = yo.slice(0, -1)
    if (!isAr) return stem + 'a'
    if (stem.endsWith('gu')) return stem.slice(0, -2) + 'güe'
    if (stem.endsWith('c')) return stem.slice(0, -1) + 'que'
    if (stem.endsWith('g')) return stem + 'ue'
    if (stem.endsWith('z')) return stem.slice(0, -1) + 'ce'
    return stem + 'e'
}

export function buildImperatives(verb: VerbEntry): [affirmative: VerbTense, negative: VerbTense] | null {
    if (NO_IMPERATIVE.has(verb.infinitive)) return null
    const [firstWord, ...rest] = verb.infinitive.split(' ')
    const tail = rest.length ? ' ' + rest.join(' ') : '' // e.g. pedir prestado, hacer snowboard
    const reflexive = firstWord.endsWith('se')
    const base = reflexive ? firstWord.slice(0, -2) : firstWord
    const isAr = base.endsWith('ar')

    // present forms without the reflexive pronoun or the tail (me levanto → levanto)
    const bare = (form: VerbForm) => {
        let s = form.spanish
        if (tail && s.endsWith(tail)) s = s.slice(0, -tail.length)
        if (reflexive) s = s.split(' ').slice(1).join(' ')
        return s
    }
    const [yo, , el] = verb.tenses[0].forms.map(bare)

    const tu = TU_OVERRIDES[base] ?? el
    const [usted, ustedes] = USTED_OVERRIDES[base] ?? (() => {
        const subj = presentSubjunctive(yo, isAr)
        return [subj, subj + 'n']
    })()

    const gloss = verb.infinitiveForms[0].english.split(',')[0].replace(/^to /, '').replace(/\s*\(.*?\)/g, '').replace('oneself', 'yourself').trim()
    const english = [`${gloss}! (you, informal)`, `${gloss}! (you, formal)`, `${gloss}! (you all)`]
    const pronouns = ['te', 'se', 'se']

    const forms = [tu, usted, ustedes].map((form, i): VerbForm => {
        const spanish = (reflexive ? addStressAccent(form) + pronouns[i] : form) + tail
        return { spanish, english: english[i] }
    })

    const description = reflexive
        ? `The Affirmative Imperative is used to tell someone to ${gloss}. The reflexive pronoun is attached to the end (${forms[0].spanish}), usually adding a written accent to keep the stress.`
        : `The Affirmative Imperative is used to tell someone to ${gloss}. Use tú with friends and family, usted to be polite, and ustedes for more than one person.`

    // the subjunctive tú form is usted + s, dropping the accent only dé has (dé → des, but esté → estés)
    const negativeTu = usted === 'dé' ? 'des' : usted + 's'
    const negativeForms = [negativeTu, usted, ustedes].map((form, i): VerbForm => ({
        spanish: `no ${reflexive ? pronouns[i] + ' ' : ''}${form}${tail}`,
        english: `don't ${english[i]}`,
    }))
    const negativeDescription = `Used to tell someone not to do something. It uses the present subjunctive${reflexive ? ', with the reflexive pronoun before the verb' : ''}.`

    return [{ description, forms }, { description: negativeDescription, forms: negativeForms }]
}
