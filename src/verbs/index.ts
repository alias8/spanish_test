import type { VerbEntry } from './types'
import { BULK_VERBS_1 } from './bulkVerbs1'
import { BULK_VERBS_2 } from './bulkVerbs2'
import { BULK_VERBS_3 } from './bulkVerbs3'
import { BULK_VERBS_4 } from './bulkVerbs4'
import { VERB_DETAILS } from './details'
import { buildImperatives } from './imperative'
import { buildPluperfect, buildPresentPerfect } from './presentPerfect'
import { buildConditional, buildFuture } from './conditional'
import { buildImperfectSubjunctive, buildPresentSubjunctive } from './subjunctive'
import { AFFIRMATIVE_IMPERATIVE, PRESENT_PERFECT } from './types'
import { markIrregularLetters } from './irregularity'
import { normalize } from '../utils'

export const VERBS: VerbEntry[] = [...BULK_VERBS_1, ...BULK_VERBS_2, ...BULK_VERBS_3, ...BULK_VERBS_4]

// Every tense after the first three is generated rather than hand-written (see conditional.ts,
// presentPerfect.ts, subjunctive.ts and imperative.ts), in TENSE_META order. The length check
// keeps this idempotent, since dev hot-reload can re-run this module on the same verb objects.
for (const verb of VERBS) {
    if (verb.tenses.length > 3) continue
    verb.tenses.push(
        buildFuture(verb), buildConditional(verb), buildPresentPerfect(verb), buildPluperfect(verb),
        buildPresentSubjunctive(verb), buildImperfectSubjunctive(verb),
    )
    const imperatives = buildImperatives(verb)
    if (imperatives) verb.tenses.push(...imperatives)
    markIrregularLetters(verb)
}

// Original summaries and tense descriptions (not copied from any external source),
// merged onto matching entries above by infinitive. Only a subset of verbs have
// these — the rest stay conjugation-only.
for (const verb of VERBS) {
    const details = VERB_DETAILS[verb.infinitive]
    if (!details) continue
    verb.summary = details.summary
    const [present, preterite, imperfect] = verb.tenses
    const presentPerfect = verb.tenses[PRESENT_PERFECT]
    const imperative = verb.tenses[AFFIRMATIVE_IMPERATIVE]
    Object.assign(present, details.present)
    Object.assign(preterite, details.preterite)
    Object.assign(imperfect, details.imperfect)
    if (details.presentPerfect) Object.assign(presentPerfect, details.presentPerfect)
    if (imperative && details.imperative) Object.assign(imperative, details.imperative)
}

// Indices built once from VERBS, so exact-match lookups (infinitive or any conjugated
// form) are O(1) instead of scanning the array. They don't help substring/partial
// matches — a hashmap only helps when you're checking for an exact key.
export const VERBS_BY_INFINITIVE = new Map(VERBS.map(v => [normalize(v.infinitive), v]))

export const VERBS_BY_FORM = new Map<string, VerbEntry[]>()
for (const v of VERBS) {
    const forms = new Set<string>()
    v.infinitiveForms.forEach(f => forms.add(normalize(f.spanish)))
    v.tenses.forEach(t => t.forms.forEach(f => {
        const form = normalize(f.spanish)
        forms.add(form)
        // index negative commands without their "no" too, so "mires" exact-matches "no mires"
        if (form.startsWith('no ')) forms.add(form.slice(3))
    }))
    for (const form of forms) {
        const list = VERBS_BY_FORM.get(form)
        if (list) list.push(v)
        else VERBS_BY_FORM.set(form, [v])
    }
}

// translation is a comma-separated list of English glosses (e.g. "to do, to make"), so
// index each gloss individually — a search for "to owe" should exact-match "should, to
// owe, must" even though that phrase isn't the whole field.
export const VERBS_BY_TRANSLATION = new Map<string, VerbEntry[]>()
for (const v of VERBS) {
    // also index each gloss without its parenthetical qualifier, so "to play" exact-matches
    // tocar's "to play (an instrument)" alongside jugar's "to play"
    const withBare = v.translation.split(',').map(g => normalize(g)).flatMap(g => {
        const bare = g.replace(/\s*\([^)]*\)/g, '').trim()
        return bare && bare !== g ? [g, bare] : [g]
    })
    // also index each gloss without its leading "to ", so "tire" exact-matches "to tire"
    const glosses = new Set(withBare.flatMap(g => g.startsWith('to ') ? [g, g.slice(3)] : [g]))
    for (const gloss of glosses) {
        const list = VERBS_BY_TRANSLATION.get(gloss)
        if (list) list.push(v)
        else VERBS_BY_TRANSLATION.set(gloss, [v])
    }
}

// Precomputed normalized strings for partial/substring search, so VerbLookup's
// .filter() calls don't re-run normalize() on every verb on every keystroke.
export type VerbSearchEntry = {
    verb: VerbEntry
    normInfinitive: string
    normTranslation: string
    normForms: string[]
}

export const VERB_SEARCH_INDEX: VerbSearchEntry[] = VERBS.map(v => ({
    verb: v,
    normInfinitive: normalize(v.infinitive),
    normTranslation: normalize(v.translation),
    normForms: [
        ...v.infinitiveForms.map(f => normalize(f.spanish)),
        ...v.tenses.flatMap(t => t.forms.map(f => normalize(f.spanish))),
    ],
}))

export * from './types'
export { CONJUGATION_SCREENS } from './conjugationPractice'
export { FREQUENCY_RANK } from './frequency'
