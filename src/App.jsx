import { useEffect, useMemo, useRef, useState } from 'react'
import QRCode from 'react-qr-code'
import {
  AlertCircle,
  Award,
  Check,
  Clock,
  Compass,
  CreditCard,
  CupSoda,
  Download,
  ExternalLink,
  Flame,
  Info,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  QrCode,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Utensils,
  Wand2,
  X,
} from 'lucide-react'
import {
  BUSINESS,
  CATEGORIES,
  CROSS_SELL_DRINK_IDS,
  FEATURED_IDS,
  ITEMS,
  formatBRL,
  isOpenNow,
} from './data.js'
import { BUSINESS_I18N, CHOICE_I18N, ITEMS_I18N, OPTION_GROUP_I18N } from './i18n-data.js'

function localizeItem(item, lang) {
  if (!item || lang === 'pt') return item
  const tr = ITEMS_I18N[item.id]?.[lang]
  if (!tr) return item
  return {
    ...item,
    name: tr.name || item.name,
    desc: tr.desc || item.desc,
    tag: tr.tag || item.tag,
  }
}

const CART_STORAGE_KEY = BUSINESS.storageKey || `cardapio_cart_${BUSINESS.slug || 'v1'}`
const LANG_STORAGE_KEY = 'menu_lang_v1'

const UI_I18N = {
  pt: {
    demoFull: 'Como funciona (Demo)',
    demoShort: 'Demo',
    qrBtn: 'QR Code',
    openNow: 'Aberto agora',
    closedNow: 'Consulte horário',
    searchPlaceholder: 'Pesquisar hambúrguer, tábua, picanha, açaí...',
    bestsellers: 'Campeões de pedidos',
    featuredTitle: 'Destaques da Casa',
    inCart: 'no pedido',
    orderBtn: 'Pedir',
    chooseBtn: 'Escolher',
    addBtn: 'Adicionar',
    emptySearch: 'Nenhum artigo encontrado para',
    aboutTitle: 'Sobre a casa',
    addressTitle: 'Morada & Horário',
    paymentTitle: 'Pagamentos',
    yourOrder: 'O seu pedido',
    emptyCart: 'O seu pedido está vazio',
    emptyCartHint: 'Adicione pratos ou bebidas para fazer a sua encomenda.',
    orderType: 'Modalidade',
    namePlaceholder: 'O seu nome *',
    tablePlaceholder: 'Número da mesa *',
    addressPlaceholder: 'Morada completa (rua, nº, código postal) *',
    payment: 'Pagamento',
    mbwayHint: 'Número MB Way enviado pelo WhatsApp logo após a confirmação da encomenda.',
    changePlaceholder: 'Precisa de troco para quanto? (Ex.: 20,00 €)',
    notesPlaceholder: 'Observações gerais (opcional)',
    fillTest: 'Modo demo: preencher teste',
    clearCart: 'Limpar pedido',
    sendWa: 'Enviar pedido pelo WhatsApp',
    viewOrder: 'Ver pedido',
    item: 'item',
    items: 'itens',
    obsLabel: 'Observação (opcional)',
    obsPlaceholder: 'Ex.: Sem cebola, carne ao ponto...',
    addedToast: 'Adicionado:',
    crossSellTitle: 'Complete com uma bebida gelada',
    qrTitle: 'QR Code da Ementa',
    qrSubtitle: 'Aponte a câmara para abrir a ementa e pedir na hora',
    qrDownload: 'Descarregar SVG',
    qrPrint: 'Imprimir',
    errEmpty: 'Adicione pelo menos 1 artigo antes de enviar.',
    errName: 'Indique o seu nome para identificar o pedido.',
    errTable: 'Indique o número da sua mesa.',
    errAddress: 'Indique a morada completa para entrega.',
  },
  en: {
    demoFull: 'How it works (Demo)',
    demoShort: 'Demo',
    qrBtn: 'QR Code',
    openNow: 'Open now',
    closedNow: 'Check hours',
    searchPlaceholder: 'Search burgers, platters, drinks...',
    bestsellers: 'Customer favorites',
    featuredTitle: 'House Highlights',
    inCart: 'in order',
    orderBtn: 'Order',
    chooseBtn: 'Select',
    addBtn: 'Add',
    emptySearch: 'No items found for',
    aboutTitle: 'About us',
    addressTitle: 'Address & Hours',
    paymentTitle: 'Payments',
    yourOrder: 'Your order',
    emptyCart: 'Your order is empty',
    emptyCartHint: 'Add dishes or drinks to start your order.',
    orderType: 'Order type',
    namePlaceholder: 'Your name *',
    tablePlaceholder: 'Table number *',
    addressPlaceholder: 'Full delivery address (street, number, postcode) *',
    payment: 'Payment',
    mbwayHint: 'MB Way number sent on WhatsApp right after order confirmation.',
    changePlaceholder: 'Need change for how much? (E.g.: 20.00 €)',
    notesPlaceholder: 'General notes (optional)',
    fillTest: 'Demo mode: fill test data',
    clearCart: 'Clear order',
    sendWa: 'Send order via WhatsApp',
    viewOrder: 'View order',
    item: 'item',
    items: 'items',
    obsLabel: 'Notes (optional)',
    obsPlaceholder: 'E.g.: No onions, medium rare...',
    addedToast: 'Added:',
    crossSellTitle: 'Add a cold drink',
    qrTitle: 'Menu QR Code',
    qrSubtitle: 'Scan with your camera to open the menu instantly',
    qrDownload: 'Download SVG',
    qrPrint: 'Print',
    errEmpty: 'Add at least 1 item before sending.',
    errName: 'Please enter your name.',
    errTable: 'Please enter your table number.',
    errAddress: 'Please enter your delivery address.',
  },
  es: {
    demoFull: 'Cómo funciona (Demo)',
    demoShort: 'Demo',
    qrBtn: 'Código QR',
    openNow: 'Abierto ahora',
    closedNow: 'Ver horario',
    searchPlaceholder: 'Buscar hamburguesas, tablas, bebidas...',
    bestsellers: 'Los más pedidos',
    featuredTitle: 'Destacados de la Casa',
    inCart: 'en el pedido',
    orderBtn: 'Pedir',
    chooseBtn: 'Elegir',
    addBtn: 'Añadir',
    emptySearch: 'No se encontraron platos para',
    aboutTitle: 'Sobre la casa',
    addressTitle: 'Dirección y Horario',
    paymentTitle: 'Pagos',
    yourOrder: 'Tu pedido',
    emptyCart: 'Tu pedido está vacío',
    emptyCartHint: 'Añade platos o bebidas para hacer tu pedido.',
    orderType: 'Modalidad',
    namePlaceholder: 'Tu nombre *',
    tablePlaceholder: 'Número de mesa *',
    addressPlaceholder: 'Dirección completa (calle, nº, código postal) *',
    payment: 'Pago',
    mbwayHint: 'Número MB Way enviado por WhatsApp tras confirmar el pedido.',
    changePlaceholder: '¿Necesitas cambio para cuánto? (Ej.: 20,00 €)',
    notesPlaceholder: 'Observaciones generales (opcional)',
    fillTest: 'Modo demo: rellenar prueba',
    clearCart: 'Vaciar pedido',
    sendWa: 'Enviar pedido por WhatsApp',
    viewOrder: 'Ver pedido',
    item: 'artículo',
    items: 'artículos',
    obsLabel: 'Observaciones (opcional)',
    obsPlaceholder: 'Ej.: Sin cebolla, al punto...',
    addedToast: 'Añadido:',
    crossSellTitle: 'Completa con una bebida fría',
    qrTitle: 'Código QR de la Carta',
    qrSubtitle: 'Escanea con la cámara para abrir la carta al instante',
    qrDownload: 'Descargar SVG',
    qrPrint: 'Imprimir',
    errEmpty: 'Añade al menos 1 artículo antes de enviar.',
    errName: 'Indica tu nombre.',
    errTable: 'Indica el número de mesa.',
    errAddress: 'Indica la dirección completa.',
  },
}

const TUTORIAL_ICONS = { Utensils, ShoppingBag, MessageCircle, Sparkles }

function loadSavedCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function getInitialLang() {
  if (typeof window === 'undefined') return 'pt'
  try {
    const p = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
    if (p === 'en' || p === 'es' || p === 'pt') return p
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === 'en' || saved === 'es' || saved === 'pt') return saved
  } catch {}
  return 'pt'
}

function getInitialTableFromUrl() {
  if (typeof window === 'undefined') return ''
  try {
    const mesa = new URLSearchParams(window.location.search).get('mesa')
    return mesa ? mesa.trim().slice(0, 10) : ''
  } catch {
    return ''
  }
}

function normalize(str = '') {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export default function App() {
  const [lang, setLangState] = useState(getInitialLang)
  const ui = UI_I18N[lang] || UI_I18N.pt
  const biz = useMemo(() => {
    const tr = lang !== 'pt' ? BUSINESS_I18N[lang] : null
    return tr ? { ...BUSINESS, ...tr } : BUSINESS
  }, [lang])
  const localizedItems = useMemo(() => ITEMS.map((it) => localizeItem(it, lang)), [lang])
  const setLang = (next) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next)
      const url = new URL(window.location.href)
      if (next === 'pt') url.searchParams.delete('lang')
      else url.searchParams.set('lang', next)
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
      document.documentElement.lang = next === 'pt' ? 'pt-PT' : next
    } catch {}
  }

  const initialTable = useMemo(() => getInitialTableFromUrl(), [])
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState(CATEGORIES[0].id)
  const [cart, setCart] = useState(loadSavedCart)
  const [customizing, setCustomizing] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)
  const [tutorialOpen, setTutorialOpen] = useState(false)
  const [toast, setToast] = useState('')
  const navRef = useRef(null)
  const open = isOpenNow()

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {}
  }, [cart])

  const anyOverlayOpen = Boolean(customizing || cartOpen || qrOpen || tutorialOpen)
  useEffect(() => {
    if (!anyOverlayOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [anyOverlayOpen])

  const sections = useMemo(() => {
    const q = normalize(query)
    return CATEGORIES.map((cat) => ({
      ...cat,
      items: localizedItems.filter((it) => {
        if (it.category !== cat.id) return false
        if (!q) return true
        return normalize(`${it.name} ${it.desc} ${it.tag || ''}`).includes(q)
      }),
    })).filter((s) => s.items.length > 0)
  }, [query, localizedItems])

  const featuredItems = useMemo(() => {
    const byIds = (FEATURED_IDS || []).map((id) => localizedItems.find((i) => i.id === id)).filter(Boolean)
    return byIds.length ? byIds : localizedItems.filter((i) => i.featured).slice(0, 4)
  }, [localizedItems])

  const showToast = (msg) => {
    setToast(msg)
    window.clearTimeout(window.__toastTimer)
    window.__toastTimer = window.setTimeout(() => setToast(''), 2200)
  }

  const addToCart = (item, qty, details, unitPrice) => {
    const key = `${item.id}::${details.join('|')}::${unitPrice}`
    setCart((prev) => {
      const idx = prev.findIndex((l) => l.key === key)
      if (idx >= 0) {
        return prev.map((l, i) => (i === idx ? { ...l, qty: l.qty + qty } : l))
      }
      return [
        ...prev,
        {
          key,
          id: item.id,
          category: item.category,
          name: item.name,
          image: item.image,
          price: unitPrice,
          qty,
          details,
        },
      ]
    })
    showToast(`${ui.addedToast} ${item.name}`)
  }

  const qtyByItemId = useMemo(() => {
    const map = {}
    for (const l of cart) map[l.id] = (map[l.id] || 0) + l.qty
    return map
  }, [cart])

  const setQty = (key, q) => {
    setCart((prev) =>
      q <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: q } : l)),
    )
  }

  const count = cart.reduce((s, l) => s + l.qty, 0)
  const subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0)

  const goCategory = (id) => {
    setActiveCat(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-dvh bg-(--c-bg) text-(--c-text)">
      {/* BARRA SUPERIOR PRETA (ESTILO HAMBURGUERIA) */}
      <div className="bg-(--c-ink) text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            {BUSINESS.logoImage ? (
              <img
                src={BUSINESS.logoImage}
                alt={BUSINESS.name}
                className="h-7 w-auto shrink-0 rounded-md object-contain"
              />
            ) : null}
            <span className="hidden truncate font-semibold text-(--c-yellow) sm:inline">{biz.neighborhood}</span>
            <span className="truncate font-bold text-(--c-yellow) sm:hidden">{BUSINESS.shortName}</span>
            {initialTable ? (
              <span className="inline-flex shrink-0 items-center rounded-full bg-emerald-400 px-2 py-0.5 text-[11px] font-extrabold text-black">
                Mesa {initialTable}
              </span>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-full border border-white/25 bg-white/10 p-0.5"
            >
              {['pt', 'en', 'es'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`min-h-7 rounded-full px-2 text-[11px] font-extrabold uppercase transition-colors ${
                    lang === code ? 'bg-(--c-yellow) text-(--c-ink)' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTutorialOpen(true)}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-(--c-accent) px-2.5 py-1 font-bold text-white transition-transform hover:scale-[1.03] sm:px-3"
            >
              <Compass className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{ui.demoFull}</span>
              <span className="sm:hidden">{ui.demoShort}</span>
            </button>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/30 px-2.5 py-1 font-bold text-white transition-colors hover:bg-white/15 sm:px-3"
            >
              <QrCode className="size-3.5 text-(--c-yellow)" aria-hidden="true" />
              <span className="hidden sm:inline">{ui.qrBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* HERO AMARELO VIBRANTE NEO-BRUTALISTA */}
      <header className="border-b-2 border-(--c-ink) bg-(--c-yellow)">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-6 sm:py-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-(--c-ink) bg-white px-3 py-1 text-(--c-ink)">
                <span
                  className={`size-2.5 rounded-full ${open ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  aria-hidden="true"
                />
                {open ? (lang === 'pt' ? BUSINESS.openLabel : ui.openNow) : (lang === 'pt' ? BUSINESS.closedLabel : ui.closedNow)}
              </span>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border-2 border-(--c-ink) bg-(--c-ink) px-3 py-1 text-(--c-yellow) transition-transform hover:-translate-y-0.5"
              >
                <Star className="size-3.5 fill-current" aria-hidden="true" />
                {BUSINESS.ratingLabel}
              </a>
            </div>

            <h1 className="font-display mt-4 text-4xl uppercase leading-[1.02] text-(--c-ink) sm:text-6xl">
              {BUSINESS.name}
            </h1>
            <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-(--c-ink)/85 sm:text-base">
              {biz.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => goCategory(BUSINESS.primaryCta?.categoryId || CATEGORIES[0].id)}
                className="pop-btn inline-flex min-h-11 items-center gap-2 rounded-full bg-(--c-accent) px-5 text-sm font-extrabold uppercase text-white hover:bg-(--c-accent-hover)"
              >
                <Flame className="size-4" aria-hidden="true" />
                {BUSINESS.primaryCta?.i18n?.[lang] || BUSINESS.primaryCta?.label}
              </button>
              <button
                type="button"
                onClick={() => goCategory(BUSINESS.secondaryCta?.categoryId || CATEGORIES[1].id)}
                className="pop-btn inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-extrabold uppercase text-(--c-ink) hover:bg-(--c-surface-2)"
              >
                {BUSINESS.secondaryCta?.i18n?.[lang] || BUSINESS.secondaryCta?.label}
              </button>
            </div>

            <div className="mt-5 hidden flex-wrap items-center gap-2 text-xs font-bold text-(--c-ink) sm:flex">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-(--c-ink) bg-white/85 px-3 py-1 hover:bg-white"
              >
                <MapPin className="size-3.5 text-(--c-accent)" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
                <ExternalLink className="size-3 opacity-70" aria-hidden="true" />
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-(--c-ink) bg-white/85 px-3 py-1">
                <Clock className="size-3.5 text-(--c-accent)" aria-hidden="true" />
                {BUSINESS.hoursText}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="pop-box relative overflow-hidden rounded-[22px]">
              <img
                src={BUSINESS.heroImage}
                alt={BUSINESS.name}
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full border-2 border-(--c-ink) bg-(--c-yellow) px-3 py-1 text-xs font-extrabold uppercase text-(--c-ink) shadow-[2px_2px_0_#141414]">
                {biz.heroBadge || 'Menu +2,00 € · Zero Comissões'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* BUSCA + CATEGORIAS STICKY */}
      <div className="sticky top-0 z-30 border-b-2 border-(--c-ink) bg-(--c-bg)/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-(--c-ink)/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'pt' ? (BUSINESS.searchPlaceholder || ui.searchPlaceholder) : ui.searchPlaceholder}
              aria-label={ui.searchPlaceholder}
              className="h-11 w-full rounded-xl border-2 border-(--c-ink) bg-white pl-10 pr-10 text-base font-medium text-(--c-ink) placeholder:text-(--c-muted)/75 focus:outline-none focus:ring-2 focus:ring-(--c-accent)"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-(--c-ink) hover:bg-black/10"
                aria-label="Limpar busca"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <nav
            ref={navRef}
            aria-label="Categorias"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pt-3 pb-0.5"
          >
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goCategory(s.id)}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-full border-2 border-(--c-ink) px-4 text-xs font-extrabold uppercase tracking-wide transition-colors ${
                  activeCat === s.id
                    ? 'bg-(--c-ink) text-(--c-yellow) shadow-[2px_2px_0_#d0300f]'
                    : 'bg-white text-(--c-ink) hover:bg-(--c-surface-2)'
                }`}
              >
                {s.i18n?.[lang] || s.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="mx-auto max-w-6xl px-4 py-8 pb-32">
        {/* DESTAQUES DA CASA */}
        {!query.trim() ? (
          <section aria-labelledby="destaques-heading" className="mb-12">
            <div className="mb-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-(--c-accent)">
                <Sparkles className="size-4" aria-hidden="true" />
                {ui.bestsellers}
              </p>
              <div className="mt-1">
                <h2 id="destaques-heading" className="section-badge text-xl sm:text-2xl">
                  {ui.featuredTitle}
                </h2>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredItems.map((item) => {
                const inCart = qtyByItemId[item.id] || 0
                return (
                  <article
                    key={item.id}
                    onClick={() => setCustomizing(item)}
                    className="pop-box group flex cursor-pointer flex-col overflow-hidden rounded-[20px]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-(--c-ink) bg-(--c-surface-2)">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {item.tag ? (
                        <span className="absolute left-2.5 top-2.5 rounded-full border-2 border-(--c-ink) bg-(--c-yellow) px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-(--c-ink)">
                          {item.tag}
                        </span>
                      ) : null}
                      {inCart > 0 ? (
                        <span className="absolute right-2.5 top-2.5 rounded-full border-2 border-(--c-ink) bg-(--c-accent) px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                          {inCart} {ui.inCart}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-lg uppercase leading-snug text-(--c-ink)">{item.name}</h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-(--c-muted)">{item.desc}</p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                        <span className="font-display text-xl tabular-nums text-(--c-accent)">
                          {formatBRL(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setCustomizing(item)
                          }}
                          className="pop-btn inline-flex min-h-10 items-center gap-1 rounded-full bg-(--c-yellow) px-4 text-xs font-extrabold uppercase text-(--c-ink) hover:bg-(--c-ink) hover:text-(--c-yellow)"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                          {ui.orderBtn}
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        ) : null}

        {/* ESTADO VAZIO */}
        {sections.length === 0 ? (
          <div className="pop-box rounded-3xl py-14 text-center">
            <p className="font-display text-2xl uppercase">
              {ui.emptySearch} &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-sm text-(--c-muted)">{BUSINESS.emptySearchHint}</p>
          </div>
        ) : null}

        {/* SEÇÕES POR CATEGORIA */}
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="mb-14 scroll-mt-36">
            <div className="mb-6">
              <h2 className="section-badge text-xl sm:text-3xl">{section.i18n?.[lang] || section.name}</h2>
            </div>

            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item) => {
                const inCart = qtyByItemId[item.id] || 0
                return (
                  <li
                    key={item.id}
                    onClick={() => setCustomizing(item)}
                    className="pop-box group flex cursor-pointer gap-3.5 overflow-hidden rounded-2xl p-3.5"
                  >
                    <div className="relative size-26 shrink-0 overflow-hidden rounded-xl border-2 border-(--c-ink) bg-(--c-surface-2) sm:size-28">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {inCart > 0 ? (
                        <span className="absolute right-1 top-1 grid min-w-6 place-items-center rounded-full border-2 border-(--c-ink) bg-(--c-accent) px-1.5 py-0.5 text-[11px] font-extrabold text-white">
                          {inCart}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="font-display text-base uppercase leading-snug text-(--c-ink)">{item.name}</h3>
                      {item.tag ? (
                        <span className="mt-1 self-start rounded-full border border-(--c-ink) bg-(--c-surface-2) px-2 py-0.5 text-[10px] font-extrabold uppercase text-(--c-ink)">
                          {item.tag}
                        </span>
                      ) : null}
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-(--c-muted)">{item.desc}</p>

                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <span className="font-display whitespace-nowrap text-lg tabular-nums text-(--c-accent)">
                          {formatBRL(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setCustomizing(item)
                          }}
                          className="pop-btn inline-flex min-h-9 items-center gap-1 rounded-full bg-(--c-accent) px-3.5 text-xs font-extrabold uppercase text-white hover:bg-(--c-accent-hover)"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                          {ui.chooseBtn}
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}

        {/* BLOCO INFORMATIVO */}
        <section className="pop-box mt-12 grid gap-6 rounded-3xl p-6 sm:grid-cols-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-(--c-accent)">
              <Award className="size-4" aria-hidden="true" />
              {ui.aboutTitle}
            </p>
            <p className="font-display mt-1.5 text-xl uppercase">{BUSINESS.name}</p>
            <ul className="mt-2.5 space-y-1.5 text-xs font-medium text-(--c-muted)">
              {(biz.highlights || []).map((h) => (
                <li key={h} className="flex items-start gap-1.5">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-(--c-accent)" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-(--c-accent)">
              <MapPin className="size-4" aria-hidden="true" />
              {ui.addressTitle}
            </p>
            <p className="mt-1.5 text-sm font-bold">{BUSINESS.address}</p>
            <p className="mt-1 text-xs text-(--c-muted)">{BUSINESS.hoursText}</p>
          </div>

          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-(--c-accent)">
              <CreditCard className="size-4" aria-hidden="true" />
              {ui.paymentTitle}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {BUSINESS.payments.map((p) => (
                <span
                  key={p}
                  className="rounded-full border-2 border-(--c-ink) bg-(--c-surface-2) px-3 py-1 text-xs font-extrabold text-(--c-ink)"
                >
                  {p}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-(--c-muted)">{biz.deliveryFeeNote}</p>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="border-t-2 border-(--c-ink) bg-(--c-ink) px-4 py-10 pb-28 text-center text-xs text-white/80">
        <p className="font-display text-xl uppercase text-(--c-yellow)">{BUSINESS.name}</p>
        <p className="mt-1.5">
          {BUSINESS.address} · {BUSINESS.hoursText}
        </p>
      </footer>

      {/* BARRA FLUTUANTE DO CARRINHO */}
      {count > 0 && !cartOpen ? (
        <div className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-(--c-bg) via-(--c-bg)/95 to-transparent px-4 pb-3 pt-4">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="pop-btn mx-auto flex min-h-13 w-full max-w-lg items-center justify-between rounded-full bg-(--c-accent) px-6 font-extrabold uppercase text-white hover:bg-(--c-accent-hover)"
          >
            <span className="inline-flex items-center gap-2 text-sm">
              <ShoppingBag className="size-5" aria-hidden="true" />
              {ui.viewOrder} · {count} {count === 1 ? ui.item : ui.items}
            </span>
            <span className="font-display text-lg tabular-nums">{formatBRL(subtotal)}</span>
          </button>
        </div>
      ) : null}

      {/* TOAST */}
      {toast && !cartOpen ? (
        <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4">
          <p className="rounded-full border-2 border-(--c-ink) bg-(--c-ink) px-4 py-2 text-xs font-extrabold text-(--c-yellow) shadow-lg">
            {toast}
          </p>
        </div>
      ) : null}

      {customizing ? (
        <OptionsModal
          key={`${customizing.id}-${lang}`}
          item={localizeItem(customizing, lang)}
          lang={lang}
          ui={ui}
          onClose={() => setCustomizing(null)}
          onAdd={(qty, details, unitPrice) => {
            addToCart(localizeItem(customizing, lang), qty, details, unitPrice)
            setCustomizing(null)
          }}
        />
      ) : null}

      {cartOpen ? (
        <CartDrawer
          cart={cart}
          subtotal={subtotal}
          initialTable={initialTable}
          lang={lang}
          biz={biz}
          localizedItems={localizedItems}
          ui={ui}
          onQuickAddDrink={(drink) => addToCart(drink, 1, [], drink.price)}
          onSetQty={setQty}
          onClear={() => setCart([])}
          onClose={() => setCartOpen(false)}
        />
      ) : null}

      {qrOpen ? <QrModal ui={ui} biz={biz} onClose={() => setQrOpen(false)} /> : null}
      {tutorialOpen ? <TutorialModal biz={biz} onClose={() => setTutorialOpen(false)} /> : null}
    </div>
  )
}

function useEscapeKey(onClose) {
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])
}

function OptionsModal({ item, lang = 'pt', ui, onClose, onAdd }) {
  useEscapeKey(onClose)
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const [picked, setPicked] = useState(() =>
    Object.fromEntries(
      (item.options ?? []).map((g) => [g.id, g.defaults ?? (g.default != null ? [g.default] : [])]),
    ),
  )

  const toggle = (g, idx) => {
    setPicked((prev) => {
      const cur = prev[g.id] ?? []
      if (g.type === 'single') return { ...prev, [g.id]: [idx] }
      if (cur.includes(idx)) return { ...prev, [g.id]: cur.filter((x) => x !== idx) }
      if (g.max && cur.length >= g.max) return prev
      return { ...prev, [g.id]: [...cur, idx] }
    })
  }

  const extrasDelta = useMemo(() => {
    let sum = 0
    for (const g of item.options ?? []) {
      for (const idx of picked[g.id] ?? []) {
        const c = g.choices[idx]
        const d = c && typeof c === 'object' ? (c.delta ?? c.price ?? 0) : 0
        if (d) sum += d
      }
    }
    return sum
  }, [item.options, picked])

  const unitPrice = item.price + extrasDelta

  const handleConfirm = () => {
    const details = (item.options ?? []).flatMap((g) => {
      const labels = (picked[g.id] ?? []).map((i) => {
        const c = g.choices[i]
        if (typeof c === 'string') return c
        const d = c.delta ?? c.price ?? 0
        return d ? `${c.label} (+${formatBRL(d)})` : c.label
      })
      return labels.length ? [labels.join(', ')] : []
    })
    if (note.trim()) details.push(`Obs: ${note.trim()}`)
    onAdd(qty, details, unitPrice)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-slide-up flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border-2 border-(--c-ink) bg-(--c-bg) shadow-[6px_6px_0_#141414] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full shrink-0 border-b-2 border-(--c-ink) bg-(--c-surface-2)">
          <img src={item.image} alt={item.name} className="size-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 grid size-10 place-items-center rounded-full border-2 border-(--c-ink) bg-white text-(--c-ink) shadow-[2px_2px_0_#141414] hover:bg-(--c-yellow)"
            aria-label="Fechar"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          {item.tag ? (
            <span className="absolute left-3 top-3 rounded-full border-2 border-(--c-ink) bg-(--c-yellow) px-3 py-1 text-xs font-extrabold uppercase text-(--c-ink)">
              {item.tag}
            </span>
          ) : null}
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl uppercase text-(--c-ink)">{item.name}</h3>
            <span className="font-display shrink-0 text-xl tabular-nums text-(--c-accent)">
              {formatBRL(unitPrice)}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-(--c-muted)">{item.desc}</p>

          {(item.options ?? []).map((g) => (
            <div key={g.id}>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-(--c-ink)">
                {lang !== 'pt' ? (OPTION_GROUP_I18N[g.id]?.[lang] || g.label) : g.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {g.choices.map((raw, idx) => {
                  const baseLabel = typeof raw === 'string' ? raw : raw.label
                  const label = lang !== 'pt' ? (CHOICE_I18N[baseLabel]?.[lang] || baseLabel) : baseLabel
                  const delta = typeof raw === 'object' ? (raw.delta ?? raw.price ?? 0) : 0
                  const on = (picked[g.id] ?? []).includes(idx)
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => toggle(g, idx)}
                      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-(--c-ink) px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        on
                          ? 'bg-(--c-accent) text-white shadow-[2px_2px_0_#141414]'
                          : 'bg-white text-(--c-ink) hover:bg-(--c-surface-2)'
                      }`}
                    >
                      {on ? <Check className="size-3.5 shrink-0" aria-hidden="true" /> : null}
                      <span>{label}</span>
                      {delta > 0 ? (
                        <span className={`font-extrabold tabular-nums ${on ? 'text-(--c-yellow)' : 'text-(--c-accent)'}`}>
                          +{formatBRL(delta)}
                        </span>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}

          <label className="block">
            <span className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-(--c-ink)">
              {ui.obsLabel}
            </span>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={ui.obsPlaceholder}
              className="h-11 w-full rounded-xl border-2 border-(--c-ink) bg-white px-3.5 text-sm text-(--c-ink) focus:outline-none focus:ring-2 focus:ring-(--c-accent)"
            />
          </label>
        </div>

        <div className="flex items-center gap-3 border-t-2 border-(--c-ink) bg-white px-5 py-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid size-10 place-items-center rounded-full border-2 border-(--c-ink) bg-(--c-surface-2) text-(--c-ink)"
              aria-label="Diminuir"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="w-7 text-center text-base font-extrabold tabular-nums">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="grid size-10 place-items-center rounded-full border-2 border-(--c-ink) bg-(--c-surface-2) text-(--c-ink)"
              aria-label="Aumentar"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={handleConfirm}
            className="pop-btn flex min-h-12 flex-1 items-center justify-between rounded-full bg-(--c-accent) px-5 text-sm font-extrabold uppercase text-white hover:bg-(--c-accent-hover)"
          >
            <span>{ui.addBtn}</span>
            <span className="tabular-nums">{formatBRL(unitPrice * qty)}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function CartDrawer({ cart, subtotal, initialTable, lang, biz, localizedItems, ui, onQuickAddDrink, onSetQty, onClear, onClose }) {
  useEscapeKey(onClose)
  const [name, setName] = useState('')
  const [orderType, setOrderType] = useState(
    initialTable ? 'mesa' : (BUSINESS.orderTypes[0]?.id || 'retirada'),
  )
  const [table, setTable] = useState(initialTable || '')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState(BUSINESS.payments[0])
  const [changeFor, setChangeFor] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')

  const hasDrinkInCart = useMemo(() => cart.some((l) => l.category === 'bebidas'), [cart])
  const crossSellDrinks = useMemo(
    () => (CROSS_SELL_DRINK_IDS || []).map((id) => localizedItems.find((i) => i.id === id)).filter(Boolean),
    [localizedItems],
  )

  const fillTest = () => {
    const def = initialTable ? 'mesa' : (BUSINESS.orderTypes[0]?.id || 'retirada')
    setName('Ana (Teste)')
    setOrderType(def)
    if (def === 'mesa') setTable(initialTable || '05')
    if (def === 'delivery') setAddress('Av. Principal, 42 - Almada')
    setPayment(BUSINESS.payments[0] || 'MB Way')
    setError('')
  }

  const lines = [
    `*NOVO PEDIDO - ${BUSINESS.name.toUpperCase()}*`,
    '--------------------------------',
    name.trim() ? `*Cliente:* ${name.trim()}` : null,
    `*Modalidade:* ${BUSINESS.orderTypes.find((t) => t.id === orderType)?.label}`,
    orderType === 'mesa' && table.trim() ? `*Mesa:* ${table.trim()}` : null,
    orderType === 'delivery' && address.trim() ? `*Morada:* ${address.trim()}` : null,
    '--------------------------------',
    '*ITENS:*',
    ...cart.flatMap((l) => [
      `- ${l.qty}x ${l.name} (${formatBRL(l.price * l.qty)})`,
      ...l.details.map((d) => `   > ${d}`),
    ]),
    '--------------------------------',
    `*Total:* ${formatBRL(subtotal)}`,
    `*Pagamento:* ${payment}`,
    payment === 'Dinheiro' && changeFor.trim() ? `*Troco para:* ${changeFor.trim()}` : null,
    notes.trim() ? `*Obs:* ${notes.trim()}` : null,
  ].filter(Boolean)

  const waUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`

  const handleSendClick = (e) => {
    if (!cart.length) {
      e.preventDefault()
      setError(ui.errEmpty)
      return
    }
    if (!name.trim()) {
      e.preventDefault()
      setError(ui.errName)
      return
    }
    if (orderType === 'mesa' && !table.trim()) {
      e.preventDefault()
      setError(ui.errTable)
      return
    }
    if (orderType === 'delivery' && !address.trim()) {
      e.preventDefault()
      setError(ui.errAddress)
      return
    }
    setError('')
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex justify-end bg-black/65" onClick={onClose}>
      <div
        className="animate-drawer flex h-dvh w-full max-w-md flex-col border-l-2 border-(--c-ink) bg-(--c-bg)"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b-2 border-(--c-ink) bg-(--c-yellow) px-5 py-4">
          <h2 className="font-display text-2xl uppercase text-(--c-ink)">{ui.yourOrder}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full border-2 border-(--c-ink) bg-white text-(--c-ink)"
            aria-label="Fechar"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-xl uppercase">{ui.emptyCart}</p>
              <p className="mt-1 text-xs text-(--c-muted)">{ui.emptyCartHint}</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((l) => (
                <li key={l.key} className="flex items-start justify-between gap-3 rounded-2xl border-2 border-(--c-ink) bg-white p-3">
                  {l.image ? (
                    <img src={l.image} alt={l.name} className="size-14 shrink-0 rounded-xl border border-(--c-ink) object-cover" />
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <p className="font-bold leading-snug text-(--c-ink)">{l.name}</p>
                    {l.details.length ? (
                      <p className="mt-0.5 text-xs leading-relaxed text-(--c-muted)">{l.details.join(' · ')}</p>
                    ) : null}
                    <p className="font-display mt-1 text-sm tabular-nums text-(--c-accent)">{formatBRL(l.price * l.qty)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSetQty(l.key, l.qty - 1)}
                      className="grid size-8 place-items-center rounded-full border-2 border-(--c-ink) bg-(--c-surface-2)"
                      aria-label="Diminuir"
                    >
                      {l.qty === 1 ? <Trash2 className="size-3.5 text-(--c-accent)" /> : <Minus className="size-3.5" />}
                    </button>
                    <span className="w-5 text-center text-sm font-extrabold tabular-nums">{l.qty}</span>
                    <button
                      type="button"
                      onClick={() => onSetQty(l.key, l.qty + 1)}
                      className="grid size-8 place-items-center rounded-full border-2 border-(--c-ink) bg-(--c-surface-2)"
                      aria-label="Aumentar"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {cart.length > 0 && !hasDrinkInCart && crossSellDrinks.length > 0 ? (
            <div className="rounded-2xl border-2 border-(--c-ink) bg-(--c-surface-2) p-3.5">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold uppercase text-(--c-ink)">
                <CupSoda className="size-4 text-(--c-accent)" aria-hidden="true" />
                {ui.crossSellTitle}
              </p>
              <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
                {crossSellDrinks.map((drink) => (
                  <div key={drink.id} className="flex w-36 shrink-0 flex-col rounded-xl border-2 border-(--c-ink) bg-white p-2">
                    <div className="flex items-center gap-2">
                      <img src={drink.image} alt={drink.name} className="size-10 shrink-0 rounded-lg border border-(--c-ink) object-cover" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold">{drink.name}</p>
                        <p className="font-display text-xs tabular-nums text-(--c-accent)">{formatBRL(drink.price)}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickAddDrink(drink)}
                      className="mt-2 inline-flex min-h-8 w-full items-center justify-center gap-1 rounded-lg border border-(--c-ink) bg-(--c-yellow) text-[11px] font-extrabold uppercase text-(--c-ink) hover:bg-(--c-ink) hover:text-(--c-yellow)"
                    >
                      <Plus className="size-3" />
                      {ui.addBtn}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-(--c-ink)">{ui.orderType}</p>
            <div className={`grid gap-2 ${BUSINESS.orderTypes.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {BUSINESS.orderTypes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setOrderType(t.id)
                    setError('')
                  }}
                  className={`min-h-11 rounded-xl border-2 border-(--c-ink) px-2 text-xs font-extrabold transition-colors ${
                    orderType === t.id
                      ? 'bg-(--c-ink) text-(--c-yellow)'
                      : 'bg-white text-(--c-ink) hover:bg-(--c-surface-2)'
                  }`}
                >
                  {t.i18n?.[lang] || t.label}
                </button>
              ))}
            </div>
          </div>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={ui.namePlaceholder}
            className="h-11 w-full rounded-xl border-2 border-(--c-ink) bg-white px-3.5 text-sm font-medium"
          />

          {orderType === 'mesa' ? (
            <input
              value={table}
              onChange={(e) => setTable(e.target.value)}
              placeholder={ui.tablePlaceholder}
              className="h-11 w-full rounded-xl border-2 border-(--c-ink) bg-white px-3.5 text-sm font-medium"
            />
          ) : null}

          {orderType === 'delivery' ? (
            <div className="space-y-1.5">
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={ui.addressPlaceholder}
                className="h-11 w-full rounded-xl border-2 border-(--c-ink) bg-white px-3.5 text-sm font-medium"
              />
              <p className="flex items-start gap-1.5 text-[11px] font-medium text-(--c-muted)">
                <Info className="mt-0.5 size-3.5 shrink-0 text-(--c-accent)" />
                {biz.deliveryFeeNote}
              </p>
            </div>
          ) : null}

          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-(--c-ink)">{ui.payment}</p>
            <div className="grid grid-cols-3 gap-2">
              {BUSINESS.payments.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPayment(p)}
                  className={`min-h-10 rounded-xl border-2 border-(--c-ink) px-2 text-xs font-extrabold ${
                    payment === p ? 'bg-(--c-accent) text-white' : 'bg-white text-(--c-ink)'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            {payment === 'MB Way' ? (
              <p className="mt-2 flex items-start gap-1.5 text-[11px] font-medium text-(--c-muted)">
                <Info className="mt-0.5 size-3.5 shrink-0 text-(--c-accent)" />
                {ui.mbwayHint}
              </p>
            ) : null}
          </div>

          {payment === 'Dinheiro' ? (
            <input
              value={changeFor}
              onChange={(e) => setChangeFor(e.target.value)}
              placeholder={ui.changePlaceholder}
              className="h-11 w-full rounded-xl border-2 border-(--c-ink) bg-white px-3.5 text-sm font-medium"
            />
          ) : null}

          <input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={ui.notesPlaceholder}
            className="h-11 w-full rounded-xl border-2 border-(--c-ink) bg-white px-3.5 text-sm font-medium"
          />

          <div className="flex items-center justify-between border-t-2 border-(--c-ink)/15 pt-3">
            <button
              type="button"
              onClick={fillTest}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-dashed border-(--c-ink) px-3 py-1.5 text-[11px] font-bold text-(--c-ink) hover:bg-(--c-yellow)"
            >
              <Wand2 className="size-3.5" />
              {ui.fillTest}
            </button>
            {cart.length > 0 ? (
              <button type="button" onClick={onClear} className="text-xs font-bold underline">
                {ui.clearCart}
              </button>
            ) : null}
          </div>
        </div>

        <footer className="border-t-2 border-(--c-ink) bg-white px-5 py-4">
          {error ? (
            <div role="alert" className="mb-3 flex items-start gap-2 rounded-xl border-2 border-(--c-accent) bg-red-50 px-3 py-2 text-xs font-bold text-(--c-accent)">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}

          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-sm font-bold text-(--c-muted)">Total</span>
            <strong className="font-display text-2xl tabular-nums text-(--c-accent)">{formatBRL(subtotal)}</strong>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSendClick}
            className="pop-btn inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-(--c-accent) px-5 text-sm font-extrabold uppercase text-white hover:bg-(--c-accent-hover)"
          >
            <MessageCircle className="size-5" />
            {ui.sendWa}
          </a>
        </footer>
      </div>
    </div>
  )
}

function QrModal({ ui, biz, onClose }) {
  useEscapeKey(onClose)
  const [mesaNum, setMesaNum] = useState('')
  const wrapRef = useRef(null)

  const qrUrl = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const base = `${window.location.origin}${window.location.pathname}`
    const clean = mesaNum.trim()
    return clean ? `${base}?mesa=${encodeURIComponent(clean)}` : base
  }, [mesaNum])

  const handleDownload = () => {
    const svg = wrapRef.current?.querySelector('svg')
    if (!svg) return
    const xml = new XMLSerializer().serializeToString(svg)
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `qrcode-${BUSINESS.slug}.svg`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4" onClick={onClose}>
      <div className="pop-box w-full max-w-sm rounded-3xl bg-(--c-bg) p-6 text-center" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl uppercase">{ui.qrTitle}</h3>
          <button type="button" onClick={onClose} className="grid size-9 place-items-center rounded-full border-2 border-(--c-ink) bg-white">
            <X className="size-4" />
          </button>
        </div>
        <p className="mt-1 text-xs text-(--c-muted)">{ui.qrSubtitle}</p>

        <div ref={wrapRef} className="mx-auto mt-4 inline-flex flex-col items-center rounded-2xl border-2 border-(--c-ink) bg-white p-4">
          <QRCode value={qrUrl || 'https://trem-food-almada.pages.dev'} size={172} />
          <p className="font-display mt-2 text-sm uppercase">{BUSINESS.name}</p>
        </div>

        <input
          value={mesaNum}
          onChange={(e) => setMesaNum(e.target.value)}
          placeholder={biz.qrTablePlaceholder || 'Mesa opcional (ex.: 05)'}
          className="mt-4 h-10 w-full rounded-xl border-2 border-(--c-ink) bg-white px-3 text-center text-sm font-medium"
        />

        <div className="mt-4 flex gap-2">
          <button type="button" onClick={handleDownload} className="pop-btn inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-(--c-accent) text-xs font-extrabold uppercase text-white">
            <Download className="size-4" />
            {ui.qrDownload}
          </button>
          <button type="button" onClick={() => window.print()} className="pop-btn inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-white text-xs font-extrabold uppercase text-(--c-ink)">
            <Printer className="size-4" />
            {ui.qrPrint}
          </button>
        </div>
      </div>
    </div>
  )
}

function TutorialModal({ biz, onClose }) {
  useEscapeKey(onClose)
  const steps = (biz.tutorialSteps || []).map((s) => ({
    ...s,
    icon: TUTORIAL_ICONS[s.iconName] || Sparkles,
  }))

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4" onClick={onClose}>
      <div className="pop-box w-full max-w-md rounded-3xl bg-(--c-bg) p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg uppercase">{biz.tutorialTitle || 'Como funciona'}</h3>
          <button type="button" onClick={onClose} className="grid size-9 place-items-center rounded-full border-2 border-(--c-ink) bg-white">
            <X className="size-4" />
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {steps.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.title} className="flex items-start gap-3 rounded-2xl border-2 border-(--c-ink) bg-white p-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border-2 border-(--c-ink) bg-(--c-yellow) text-(--c-ink)">
                  <Icon className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-extrabold">{s.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-(--c-muted)">{s.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
