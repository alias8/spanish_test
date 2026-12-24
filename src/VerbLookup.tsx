import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { INFINITIVE_ITEMS, TENSE_META, VERBS_BY_INFINITIVE, VERBS_BY_FORM, VERBS_BY_TRANSLATION, VERB_SEARCH_INDEX, type VerbEntry } from './verbs'
import type { CharRange } from './verbs/types'
import ClampedText from './ClampedText'
import { findMatchIndexes, matchesWordStart, normalize } from './utils'

type MatchReason = 'conjugated' | 'translation' | 'partial'

// why a given verb showed up for a query — mirrors the branches in the matches useMemo below.
// only an exact hit on a conjugated/inflected form gets called out specifically as that; any
// other partial hit (in the infinitive or a conjugated form) is just a "partial match", except a
// translation hit (a word in it starting with the query), which is worth naming since it's easy to miss
function getMatchReason(verb: VerbEntry, q: string): MatchReason | null {
  if (normalize(verb.infinitive) === q) return null // exact infinitive match, nothing to explain
  // infinitiveForms[0] is the bare infinitive itself — only participle/gerund (the rest) count as "conjugated"
  const isExactConjugatedForm =
    verb.infinitiveForms.slice(1).some(f => normalize(f.spanish) === q) ||
    (VERBS_BY_FORM.get(q) ?? []).includes(verb)
  if (isExactConjugatedForm) return 'conjugated'
  if (matchesWordStart(normalize(verb.translation), q)) return 'translation'
  return 'partial'
}

export default function VerbLookup({ query, onQueryChange, onResolvedChange }: {
  query: string
  onQueryChange: (query: string) => void
  onResolvedChange?: (infinitive: string | null) => void
}) {
  const [selected, setSelected] = useState<string | null>(null)
  const [prevQuery, setPrevQuery] = useState(query)

  if (query !== prevQuery) {
    setPrevQuery(query)
    setSelected(null)
  }

  // an empty box shows ser rather than nothing
  const effectiveQuery = query || 'ser'

  const matches = useMemo(() => {
    const q = normalize(effectiveQuery)
    if (!q) return []
    const exact = VERBS_BY_INFINITIVE.get(q) // checks if perfect match for spanish infinitive
    if (exact) return [exact]
    // checks if perfect match for spanish conjugations — collect every verb that shares this
    // form (e.g. "fue" is the preterite of both "ser" and "ir"), not just the first one found
    const conjugated = VERBS_BY_FORM.get(q) ?? []
    // checks if perfect match for an english gloss (translation is comma-separated,
    // e.g. "to owe" exact-matches deber's "should, to owe, must")
    const byTranslation = VERBS_BY_TRANSLATION.get(q) ?? []
    // offer both kinds together, since accent-insensitive form matches can collide with
    // english words (e.g. "tire" is both tiré from tirar and the translation of cansar)
    if (conjugated.length > 0 || byTranslation.length > 0) {
      return [...new Map([...conjugated, ...byTranslation].map(v => [v.infinitive, v])).values()]
    }
    // check for partial match on spanish infinitive, or a word in the english translation starting
    // with the query (so "ring" doesn't pull in traer's "to bring")
    const direct = VERB_SEARCH_INDEX.filter(e => e.normInfinitive.includes(q) || matchesWordStart(e.normTranslation, q)).map(e => e.verb)
    // also catch partial matches within conjugated forms (e.g. "estu" -> "estuvo" -> estar), gated by
    // length so short queries like "en" don't match almost every verb via some conjugated form:
    // 3 letters only match the start of a form (e.g. "dij" -> "dijeron" -> decir), 4+ match anywhere
    if (q.length < 3) return direct
    const formMatches = (f: string) => (q.length < 4 ? f.startsWith(q) : f.includes(q))
    const viaForm = VERB_SEARCH_INDEX.filter(e => e.normForms.some(formMatches)).map(e => e.verb)
    return [...new Map([...direct, ...viaForm].map(v => [v.infinitive, v])).values()]
  }, [effectiveQuery])

  const match = matches.length === 1 ? matches[0] : matches.find(v => v.infinitive === selected) ?? null
  const matchReason = match !== null ? getMatchReason(match, normalize(effectiveQuery)) : null
  const highlight = matchReason !== null ? normalize(effectiveQuery) : undefined

  useEffect(() => {
    onResolvedChange?.(match?.infinitive ?? null)
  }, [match, onResolvedChange])

  function renderResults() {
    if (matches.length === 0) return <p className="verb-hint">No verb found for "{effectiveQuery}" yet.</p>
    if (match) return <VerbDetail verb={match} matchedFrom={matchReason !== null ? effectiveQuery : undefined} matchReason={matchReason ?? undefined} highlight={highlight} />

    return (
      <div className="verb-picker">
        <p className="verb-hint">Multiple matches — pick one:</p>
        {matches.map(v => (
          <button key={v.infinitive} className="verb-picker-btn" onClick={() => setSelected(v.infinitive)}>
            {v.infinitive} <span className="english">— {v.translation}</span>
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="verb-lookup">
      <input
        className="verb-search"
        type="text"
        value={query}
        onChange={e => onQueryChange(e.target.value.replace(/[^\p{L}]/gu, ''))} // letters only (accented ones included)
        placeholder="Search a verb, e.g. &quot;ser&quot; or &quot;to be&quot;..."
        autoFocus
        autoComplete="off"
        spellCheck={false}
      />

      <div className="verb-results">
        {renderResults()}
      </div>
    </div>
  )
}

// English text, so only highlight the query where it starts a word, matching how English is searched
function highlightMatches(text: string, query: string | undefined) {
  if (!query) return text
  const indexes = findMatchIndexes(normalize(text), query, true)
  if (indexes.length === 0) return text
  const parts: ReactNode[] = []
  let i = 0
  let key = 0
  for (const idx of indexes) {
    if (idx > i) parts.push(<Fragment key={key++}>{text.slice(i, idx)}</Fragment>)
    parts.push(<mark className="search-highlight" key={key++}>{text.slice(idx, idx + query.length)}</mark>)
    i = idx + query.length
  }
  if (i < text.length) parts.push(<Fragment key={key++}>{text.slice(i)}</Fragment>)
  return parts
}

// Spanish text with its irregular letters in red, plus the search highlight on top. The two can
// overlap, so each character gets both flags and runs of identical flags become one element.
function renderSpanish(text: string, irregular: CharRange[] | undefined, query: string | undefined) {
  // keep each form whole (nos preocupemos, me he levantado), so a line can only break at a " / "
  // between two forms (me gusta / me gustan). Same length, so the ranges still line up.
  text = text.split(' / ').map(part => part.replaceAll(' ', '\u00a0')).join(' / ')
  if (!irregular) return highlightMatches(text, query)
  const red = new Array<boolean>(text.length).fill(false)
  for (const [start, end] of irregular) red.fill(true, start, end)
  const hit = new Array<boolean>(text.length).fill(false)
  if (query) {
    for (const idx of findMatchIndexes(normalize(text), query)) hit.fill(true, idx, idx + query.length)
  }
  // one <mark> per highlighted run, with the red spans inside it, so the mark's padding only
  // appears at the run's two ends rather than at every red/black boundary inside it
  const colored = (start: number, end: number) => {
    const out: ReactNode[] = []
    for (let i = start; i < end;) {
      let j = i + 1
      while (j < end && red[j] === red[i]) j++
      const slice = text.slice(i, j)
      out.push(red[i] ? <span className="irregular-letters" key={i}>{slice}</span> : <Fragment key={i}>{slice}</Fragment>)
      i = j
    }
    return out
  }
  const parts: ReactNode[] = []
  for (let i = 0; i < text.length;) {
    let j = i + 1
    while (j < text.length && hit[j] === hit[i]) j++
    parts.push(hit[i]
      ? <mark className="search-highlight" key={i}>{colored(i, j)}</mark>
      : <Fragment key={i}>{colored(i, j)}</Fragment>)
    i = j
  }
  return parts
}

function VerbDetail({ verb, matchedFrom, matchReason, highlight }: {
  verb: VerbEntry
  matchedFrom?: string
  matchReason?: MatchReason
  highlight?: string
}) {
  const label = verb.infinitive[0].toUpperCase() + verb.infinitive.slice(1)
  // Every verb is shown at the larger size first. If that makes any box scroll (long forms wrap,
  // like me había gustado / me habían gustado or se habían preocupado), it switches to smaller,
  // tighter rows instead, before the browser paints, so the whole verb fits on screen.
  const detailRef = useRef<HTMLDivElement>(null)
  const [tight, setTight] = useState(false)
  const [prevVerb, setPrevVerb] = useState(verb)
  if (verb !== prevVerb) {
    setPrevVerb(verb)
    setTight(false)
  }
  useLayoutEffect(() => {
    if (tight || !detailRef.current) return
    const boxes = detailRef.current.querySelectorAll('.verb-box')
    if ([...boxes].some(b => b.scrollHeight > b.clientHeight + 1)) setTight(true)
  }, [verb, tight])

  function renderTense(i: number) {
    const tense = verb.tenses[i]
    const meta = TENSE_META[i]
    return (
      <div className="verb-box" key={meta.name}>
        <h3 title={`${label} in the ${meta.name}`}>{label} in the {meta.name}</h3>
        {tense.description && (
          <ClampedText className="verb-summary">
            {tense.description}
            {tense.example && (
              <> For example, "<em>{tense.example.spanish}</em>", meaning "<em>{tense.example.english}</em>".</>
            )}
            {' '}In Spanish, known as "{meta.spanishName}".
          </ClampedText>
        )}
        <table className="verb-table">
          <thead>
            <tr>
              <th>Pronoun</th>
              <th>Spanish</th>
              <th>English</th>
            </tr>
          </thead>
          <tbody>
            {tense.forms.map((form, j) => (
              <tr key={meta.pronouns[j]}>
                <td>{meta.pronouns[j]}</td>
                <td>{renderSpanish(form.spanish, form.irregular, highlight)}</td>
                <td className="english">{highlightMatches(form.english, highlight)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div ref={detailRef} className={tight ? 'verb-detail verb-detail-tight' : 'verb-detail'}>
      <div className="verb-box">
        {matchedFrom && matchReason && (
          <p className="verb-hint">
            {matchReason === 'conjugated' && <>"{matchedFrom}" is a conjugated form of <strong>{verb.infinitive}</strong>.</>}
            {matchReason === 'translation' && <>"{matchedFrom}" matches the English translation of <strong>{verb.infinitive}</strong>.</>}
            {matchReason === 'partial' && <>"{matchedFrom}" is a partial match for <strong>{verb.infinitive}</strong>.</>}
          </p>
        )}
        {verb.summary && <ClampedText className="verb-summary verb-summary-intro">{highlightMatches(verb.summary, highlight)}</ClampedText>}
        <table className="verb-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Spanish</th>
              <th>English</th>
            </tr>
          </thead>
          <tbody>
            {verb.infinitiveForms.map((row, i) => (
              <tr key={INFINITIVE_ITEMS[i]}>
                <td>{INFINITIVE_ITEMS[i]}</td>
                <td>{renderSpanish(row.spanish, row.irregular, highlight)}</td>
                <td className="english">{highlightMatches(row.english, highlight)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* the infinitive box plus the 11 tenses fill the 4 x 3 grid */}
      {verb.tenses.map((_, i) => renderTense(i))}
    </div>
  )
}
