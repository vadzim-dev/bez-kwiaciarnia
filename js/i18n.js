const I18N = {
  pl: {
    locale: 'pl-PL',
    meta: { title: 'Bez · pracownia kwiatów' },
    ui: { skip: 'Przejdź do treści', menu: 'Menu', close: 'Zamknij' },
    nav: { shop: 'Bukiety', builder: 'Własny bukiet', plans: 'Subskrypcja', delivery: 'Dostawa' },
    hero: {
      title: 'Kwiaty<br>bez okazji.',
      lead: 'Mała pracownia florystyczna na Mokotowie. Co rano wybieramy kwiaty na giełdzie, wiążemy je ręcznie i dowozimy po Warszawie jeszcze tego samego dnia.',
      shop: 'Wybierz bukiet',
      build: 'Złóż własny',
      fact1: 'Dostawa po Warszawie w 2 godziny',
      fact2: 'Kartka z Twoim tekstem gratis',
      fact3: 'Świeżość gwarantowana przez 7 dni',
      tag: 'bez lilak, od niego mamy nazwę',
      tagMeta: 'kwitnie w maju'
    },
    sameDay: {
      open: 'Zamów w ciągu {h} h {m} min, a dowieziemy jeszcze dziś',
      early: 'Zamów do 14:00, a dowieziemy jeszcze dziś',
      tomorrow: 'Dziś już po 14:00. Dowieziemy jutro od 9:00',
      monday: 'Po 14:00 w sobotę przyjmujemy zamówienia na poniedziałek',
      sunday: 'W niedzielę odpoczywamy. Dowieziemy w poniedziałek od 9:00'
    },
    shop: {
      title: 'Bukiety na dziś',
      lead: 'Każdy bukiet ma trzy rozmiary. Na zdjęciu widzisz rozmiar M.',
      sort: 'Sortuj',
      sortFeatured: 'Polecane',
      sortAsc: 'Od najtańszych',
      sortDesc: 'Od najdroższych',
      filters: { all: 'Wszystkie', love: 'Dla ukochanej osoby', birthday: 'Urodziny', thanks: 'Podziękowanie', none: 'Bez okazji' },
      empty: 'Nic tu nie ma. Wybierz inną okazję.',
      season: 'sezonowy',
      size: 'Rozmiar',
      sizes: { s: 'mały', m: 'średni', l: 'duży' },
      add: 'Do koszyka',
      items: {
        poranek: { name: 'Poranek', desc: 'Różowe róże i goździki w mlecznym papierze. Delikatny bukiet na randkę albo przeprosiny.', alt: 'Bukiet różowych róż w białym papierze' },
        ogrod: { name: 'Ogród', desc: 'Róże, goździki i ciemna zieleń w jednym bujnym bukiecie. Wygląda, jakby przyszedł prosto z ogrodu.', alt: 'Bujny bukiet róż w szklanym wazonie' },
        piwonie: { name: 'Piwonie', desc: 'Pachnące piwonie z liśćmi. W wazonie rozwijają się jeszcze przez kilka dni.', alt: 'Różowe piwonie na białym tle' },
        jaskry: { name: 'Jaskry', desc: 'Różowe jaskry w szarym papierze. Mają dziesiątki płatków i stoją nawet tydzień.', alt: 'Różowe jaskry w szarym papierze' },
        pudrowy: { name: 'Pudrowy', desc: 'Suszone kwiaty w brzoskwiniowym papierze. Nie potrzebują wody i postoją miesiącami.', alt: 'Bukiet suszonych kwiatów w brzoskwiniowym papierze' },
        biel: { name: 'Biel', desc: 'Białe róże, hortensja i eukaliptus. Spokojny bukiet na podziękowanie albo ślub.', alt: 'Biały bukiet róż w papierze kraft' },
        tulipany: { name: 'Tulipany', desc: 'Różowe tulipany związane sznurkiem. Prosto i zawsze trafnie.', alt: 'Różowe tulipany na drewnianym blacie' },
        niebo: { name: 'Niebo', desc: 'Ostróżki i białe kwiaty w szarym papierze. Chłodne kolory na podziękowanie.', alt: 'Bukiet niebieskich i białych kwiatów w papierze' },
        lato: { name: 'Lato', desc: 'Pomarańczowe róże z zielenią. Dużo słońca w jednym bukiecie.', alt: 'Pomarańczowe róże w papierze' },
        bez: { name: 'Bez', desc: 'Fioletowy bez, od którego wzięła się nazwa pracowni. Tylko w sezonie.', alt: 'Fioletowy bez w białym wazonie' },
        biale: { name: 'Białe tulipany', desc: 'Białe tulipany w papierze. Minimalistyczny prezent, który pasuje do każdego wnętrza.', alt: 'Białe tulipany w papierze' },
        fiesta: { name: 'Fiesta', desc: 'Róże w kolorach brzoskwini, różu i żółci. Na urodziny, które mają być głośne.', alt: 'Kolorowy bukiet róż w wazonie' }
      }
    },
    builder: {
      title: 'Złóż własny bukiet',
      lead: 'Dobierz kwiaty łodyga po łodydze. Podgląd z góry pokazuje, jak mniej więcej ułożymy bukiet.',
      wrap: 'Opakowanie',
      total: 'Razem',
      shuffle: 'Zaskocz mnie',
      add: 'Dodaj do koszyka',
      perStem: 'za sztukę',
      less: 'Mniej',
      more: 'Więcej',
      free: 'gratis',
      min: 'Dodaj co najmniej {n} łodyg, żeby zamówić',
      max: 'To już {n} łodyg. Więcej nie zmieści się w dłoni',
      count: '{n} {word} w bukiecie',
      stemWords: ['łodyga', 'łodygi', 'łodyg'],
      emptyPosy: 'Tu pojawi się Twój bukiet',
      stems: {
        rose: { name: 'Róża', latin: 'Rosa', short: 'róża' },
        peony: { name: 'Piwonia', latin: 'Paeonia', short: 'piwonia' },
        tulip: { name: 'Tulipan', latin: 'Tulipa', short: 'tulipan' },
        ranunculus: { name: 'Jaskier', latin: 'Ranunculus', short: 'jaskier' },
        lilac: { name: 'Bez', latin: 'Syringa', short: 'bez' },
        gypsophila: { name: 'Gipsówka', latin: 'Gypsophila', short: 'gipsówka' },
        eucalyptus: { name: 'Eukaliptus', latin: 'Eucalyptus', short: 'eukaliptus' }
      },
      wraps: { kraft: 'Papier kraft', lilac: 'Liliowy papier', box: 'Pudełko' }
    },
    plans: {
      title: 'Kwiaty w subskrypcji',
      lead: 'Sezonowy bukiet przywieziemy pod drzwi regularnie, w wybrany dzień tygodnia. Przerwę lub rezygnację ustawisz jedną wiadomością.',
      day: 'Dzień dostawy',
      add: 'Zamów subskrypcję',
      perDelivery: 'za dostawę',
      days: ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'],
      items: {
        weekly: { name: 'Co tydzień', note: 'Dla biur i domów, w których kwiaty mają stać zawsze.' },
        biweekly: { name: 'Co dwa tygodnie', note: 'Wybierany najczęściej. Bukiet zdąży przekwitnąć, zanim przyjdzie nowy.' },
        monthly: { name: 'Raz w miesiącu', note: 'Na początek albo w prezencie na kilka miesięcy.' }
      }
    },
    delivery: {
      title: 'Dowieziemy?',
      lead: 'Wpisz kod pocztowy odbiorcy, a powiemy, ile kosztuje dostawa i kiedy możemy być na miejscu.',
      zipLabel: 'Kod pocztowy',
      check: 'Sprawdź',
      note: 'Zamówienia złożone do 14:00 dowozimy tego samego dnia. W niedziele i święta pracownia odpoczywa.',
      th: { zone: 'Strefa', price: 'Dostawa', time: 'Czas' },
      zones: { city: 'Warszawa', suburbs: 'Okolice Warszawy', pickup: 'Odbiór w pracowni' },
      freeFrom: 'gratis od {n} zł',
      time: { city: 'od 2 godzin', suburbs: 'od 3 godzin', pickup: 'o wybranej godzinie' },
      result: {
        invalid: 'Wpisz kod w formacie 00-000.',
        out: 'Tam jeszcze nie dowozimy. Bukiet możesz odebrać w pracowni.',
        city: 'Dowozimy. Dostawa kosztuje 19 zł, a przy zamówieniu od 200 zł jest gratis.',
        suburbs: 'Dowozimy. Dostawa do okolic Warszawy kosztuje 29 zł.'
      }
    },
    studio: {
      title: 'Pracownia',
      p1: 'Wiążemy bukiety przy dużym stole w witrynie, więc możesz zajrzeć, jak powstaje Twój. Nie trzymamy kwiatów tygodniami w chłodni: zamawiamy tyle, ile sprzedamy w dwa, trzy dni.',
      p2: 'Folia nie wychodzi z pracowni. Pakujemy w papier z recyklingu, a resztki łodyg trafiają do kompostu.',
      addressLabel: 'Adres',
      address: 'ul. Przykładowa 12, Warszawa',
      hoursLabel: 'Otwarte',
      hours: 'pon–pt 8–20, sob 9–16',
      phoneLabel: 'Telefon'
    },
    care: {
      title: 'Żeby postał dłużej',
      lead: 'Cztery rzeczy, które robimy z kwiatami w pracowni. W domu działają tak samo.',
      items: [
        { title: 'Ścinaj na skos', text: 'Przed wstawieniem do wody skróć łodygi o 2 cm ostrym nożem. Skośne cięcie pije więcej wody.' },
        { title: 'Zmieniaj wodę', text: 'Co dwa dni świeża, chłodna woda i umyty wazon. Odżywka z saszetki wystarczy na pierwsze napełnienie.' },
        { title: 'Z dala od owoców', text: 'Dojrzewające owoce wydzielają etylen, przez który kwiaty szybciej więdną. Kaloryfer i pełne słońce też im nie służą.' },
        { title: 'Liście nad wodą', text: 'Usuń liście poniżej linii wody. Gniją najszybciej i to od nich mętnieje woda.' }
      ]
    },
    faq: {
      title: 'Pytania',
      items: [
        { q: 'Czy mogę dołączyć kartkę?', a: 'Tak, w koszyku wpiszesz treść do 200 znaków. Kartkę piszemy odręcznie i dokładamy gratis.' },
        { q: 'Czy mogę wybrać godzinę dostawy?', a: 'Wybierasz trzygodzinne okno, na przykład 12:00–15:00. Kurier dzwoni do odbiorcy 15 minut przed przyjazdem.' },
        { q: 'Co, jeśli odbiorcy nie będzie w domu?', a: 'Kurier spróbuje zostawić bukiet u sąsiada albo na recepcji. Jeśli się nie uda, wróci jeszcze raz tego samego dnia bez dopłaty.' },
        { q: 'Czy bukiet będzie wyglądał jak na zdjęciu?', a: 'Kolory i styl tak. Kwiaty kupujemy codziennie na giełdzie, więc zieleń i pojedyncze odmiany mogą się trochę różnić.' },
        { q: 'Jak płacę?', a: 'To projekt koncepcyjny, więc płatności nie są podłączone. W prawdziwej wersji byłby BLIK, karta i płatność przy odbiorze.' }
      ]
    },
    cart: {
      open: 'Koszyk',
      title: 'Koszyk',
      empty: 'Koszyk jest pusty. Wybierz bukiet albo złóż własny.',
      custom: 'Własny bukiet',
      plan: 'Subskrypcja: {name}',
      planDetails: 'dzień dostawy: {day}',
      remove: 'Usuń',
      nudge: 'Do darmowej dostawy po Warszawie brakuje {n}',
      freeDone: 'Dostawa po Warszawie gratis',
      subtotal: 'Produkty',
      next: 'Dalej: dostawa',
      added: '„{name}” jest w koszyku'
    },
    checkout: {
      title: 'Dostawa',
      delivery: 'Dostawa',
      pickup: 'Odbiór w pracowni',
      date: 'Dzień',
      today: 'dziś',
      slot: 'Godziny',
      name: 'Imię i nazwisko odbiorcy',
      yourName: 'Twoje imię',
      phone: 'Telefon do odbiorcy',
      yourPhone: 'Twój telefon',
      street: 'Ulica i numer',
      zip: 'Kod pocztowy',
      pickupNote: 'Bukiet będzie czekał w pracowni przy ul. Przykładowej 12.',
      card: 'Treść kartki',
      cardPlaceholder: 'Wszystkiego dobrego!',
      anon: 'Nie podpisuj bukietu moim imieniem',
      fee: 'Dostawa',
      total: 'Do zapłaty',
      back: 'Wstecz',
      submit: 'Zamawiam',
      pay: 'Płatność przy odbiorze. To wersja demonstracyjna, nic nie zostanie pobrane.'
    },
    done: {
      title: 'Gotowe',
      lead: 'Zamówienie {no} przyjęte. Zaczynamy wiązać.',
      pickup: 'Odbiór',
      when: 'Dostawa',
      where: 'Adres',
      total: 'Do zapłaty',
      card: 'Kartka',
      close: 'Wróć do kwiatów'
    },
    errors: {
      name: 'Wpisz imię.',
      phone: 'Wpisz numer telefonu, co najmniej 9 cyfr.',
      street: 'Wpisz ulicę i numer.',
      zip: 'Wpisz kod w formacie 00-000.',
      zone: 'Pod ten kod nie dowozimy. Wybierz odbiór w pracowni.'
    },
    footer: {
      concept: 'Projekt koncepcyjny. Bez to fikcyjna kwiaciarnia, a zamówienia zapisują się wyłącznie w Twojej przeglądarce.',
      made: 'Projekt i kod',
      photos: 'Zdjęcia'
    }
  },

  en: {
    locale: 'en-GB',
    meta: { title: 'Bez · flower studio' },
    ui: { skip: 'Skip to content', menu: 'Menu', close: 'Close' },
    nav: { shop: 'Bouquets', builder: 'Build your own', plans: 'Subscription', delivery: 'Delivery' },
    hero: {
      title: 'Flowers,<br>no occasion needed.',
      lead: 'A small flower studio in Mokotów. Every morning we pick flowers at the wholesale market, tie them by hand and deliver across Warsaw the same day.',
      shop: 'Choose a bouquet',
      build: 'Build your own',
      fact1: 'Delivery across Warsaw in 2 hours',
      fact2: 'A card with your message, free',
      fact3: 'Freshness guaranteed for 7 days',
      tag: 'common lilac, “bez” in Polish',
      tagMeta: 'blooms in May'
    },
    sameDay: {
      open: 'Order within {h} h {m} min for delivery today',
      early: 'Order by 2 pm for delivery today',
      tomorrow: 'It’s past 2 pm. We’ll deliver tomorrow from 9 am',
      monday: 'After 2 pm on Saturday we take orders for Monday',
      sunday: 'We rest on Sundays. Delivery on Monday from 9 am'
    },
    shop: {
      title: 'Today’s bouquets',
      lead: 'Every bouquet comes in three sizes. The photo shows size M.',
      sort: 'Sort',
      sortFeatured: 'Featured',
      sortAsc: 'Price: low to high',
      sortDesc: 'Price: high to low',
      filters: { all: 'All', love: 'For someone you love', birthday: 'Birthday', thanks: 'Thank you', none: 'No occasion' },
      empty: 'Nothing here. Try another occasion.',
      season: 'seasonal',
      size: 'Size',
      sizes: { s: 'small', m: 'medium', l: 'large' },
      add: 'Add to bag',
      items: {
        poranek: { name: 'Morning', desc: 'Pink roses and carnations in milky paper. A gentle bouquet for a date or an apology.', alt: 'Pink rose bouquet in white paper' },
        ogrod: { name: 'Garden', desc: 'Roses, carnations and dark greenery in one lush bouquet. Looks like it came straight from the garden.', alt: 'Lush rose bouquet in a glass vase' },
        piwonie: { name: 'Peonies', desc: 'Fragrant peonies with leaves. They keep opening in the vase for days.', alt: 'Pink peonies on a white background' },
        jaskry: { name: 'Ranunculus', desc: 'Pink ranunculus in grey paper. Dozens of petals each, and they last up to a week.', alt: 'Pink ranunculus in grey paper' },
        pudrowy: { name: 'Powder', desc: 'Dried flowers in peach paper. No water needed, they last for months.', alt: 'Dried flower bouquet in peach paper' },
        biel: { name: 'White', desc: 'White roses, hydrangea and eucalyptus. A calm bouquet for a thank you or a wedding.', alt: 'White rose bouquet in kraft paper' },
        tulipany: { name: 'Tulips', desc: 'Pink tulips tied with string. Simple and always right.', alt: 'Pink tulips on a wooden table' },
        niebo: { name: 'Sky', desc: 'Larkspur and white flowers in grey paper. Cool colours for a thank you.', alt: 'Blue and white flower bouquet in paper' },
        lato: { name: 'Summer', desc: 'Orange roses with greenery. A lot of sunshine in one bouquet.', alt: 'Orange roses in paper' },
        bez: { name: 'Lilac', desc: 'Purple lilac, the flower that gave the studio its name. Seasonal only.', alt: 'Purple lilac in a white vase' },
        biale: { name: 'White tulips', desc: 'White tulips in paper. A minimalist gift that suits any interior.', alt: 'White tulips in paper' },
        fiesta: { name: 'Fiesta', desc: 'Roses in peach, pink and yellow. For birthdays that should be loud.', alt: 'Colourful rose bouquet in a vase' }
      }
    },
    builder: {
      title: 'Build your own bouquet',
      lead: 'Pick flowers stem by stem. The top view shows roughly how we’ll arrange it.',
      wrap: 'Wrapping',
      total: 'Total',
      shuffle: 'Surprise me',
      add: 'Add to bag',
      perStem: 'per stem',
      less: 'Fewer',
      more: 'More',
      free: 'free',
      min: 'Add at least {n} stems to order',
      max: 'That’s {n} stems. Any more won’t fit in a hand',
      count: '{n} {word} in the bouquet',
      stemWords: ['stem', 'stems'],
      emptyPosy: 'Your bouquet will appear here',
      stems: {
        rose: { name: 'Rose', latin: 'Rosa', short: 'rose' },
        peony: { name: 'Peony', latin: 'Paeonia', short: 'peony' },
        tulip: { name: 'Tulip', latin: 'Tulipa', short: 'tulip' },
        ranunculus: { name: 'Ranunculus', latin: 'Ranunculus', short: 'ranunculus' },
        lilac: { name: 'Lilac', latin: 'Syringa', short: 'lilac' },
        gypsophila: { name: 'Baby’s breath', latin: 'Gypsophila', short: 'baby’s breath' },
        eucalyptus: { name: 'Eucalyptus', latin: 'Eucalyptus', short: 'eucalyptus' }
      },
      wraps: { kraft: 'Kraft paper', lilac: 'Lilac paper', box: 'Box' }
    },
    plans: {
      title: 'Flower subscription',
      lead: 'A seasonal bouquet delivered to your door on the weekday you choose. Pause or cancel with a single message.',
      day: 'Delivery day',
      add: 'Subscribe',
      perDelivery: 'per delivery',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      items: {
        weekly: { name: 'Every week', note: 'For offices and homes that should always have flowers.' },
        biweekly: { name: 'Every two weeks', note: 'The most popular. One bouquet fades just as the next arrives.' },
        monthly: { name: 'Once a month', note: 'A good start, or a gift for a few months.' }
      }
    },
    delivery: {
      title: 'Do we deliver there?',
      lead: 'Enter the recipient’s postcode and we’ll tell you the delivery price and when we can be there.',
      zipLabel: 'Postcode',
      check: 'Check',
      note: 'Orders placed by 2 pm are delivered the same day. The studio is closed on Sundays and public holidays.',
      th: { zone: 'Area', price: 'Delivery', time: 'Time' },
      zones: { city: 'Warsaw', suburbs: 'Around Warsaw', pickup: 'Pick up at the studio' },
      freeFrom: 'free from {n} zł',
      time: { city: 'from 2 hours', suburbs: 'from 3 hours', pickup: 'at a time you choose' },
      result: {
        invalid: 'Enter a postcode like 00-000.',
        out: 'We don’t deliver there yet. You can pick the bouquet up at the studio.',
        city: 'Yes, we deliver. Delivery is 19 zł, and free for orders from 200 zł.',
        suburbs: 'Yes, we deliver. Delivery around Warsaw is 29 zł.'
      }
    },
    studio: {
      title: 'The studio',
      p1: 'We tie bouquets at a big table in the shop window, so you can watch yours being made. We don’t keep flowers in cold storage for weeks: we buy only what we sell in two or three days.',
      p2: 'Plastic wrap never leaves the studio. We use recycled paper, and leftover stems go to compost.',
      addressLabel: 'Address',
      address: 'ul. Przykładowa 12, Warsaw',
      hoursLabel: 'Open',
      hours: 'Mon–Fri 8–20, Sat 9–16',
      phoneLabel: 'Phone'
    },
    care: {
      title: 'To make it last',
      lead: 'Four things we do with flowers in the studio. They work just as well at home.',
      items: [
        { title: 'Cut at an angle', text: 'Before putting them in water, trim 2 cm off the stems with a sharp knife. An angled cut drinks more water.' },
        { title: 'Change the water', text: 'Fresh cool water and a clean vase every two days. The flower food sachet is enough for the first fill.' },
        { title: 'Keep away from fruit', text: 'Ripening fruit gives off ethylene, which makes flowers wilt faster. Radiators and direct sun don’t help either.' },
        { title: 'Leaves above water', text: 'Remove leaves below the waterline. They rot first and cloud the water.' }
      ]
    },
    faq: {
      title: 'Questions',
      items: [
        { q: 'Can I add a card?', a: 'Yes, write up to 200 characters at checkout. We handwrite the card and add it for free.' },
        { q: 'Can I choose a delivery time?', a: 'You choose a three-hour window, for example 12:00–15:00. The courier calls the recipient 15 minutes before arriving.' },
        { q: 'What if the recipient isn’t home?', a: 'The courier will try to leave the bouquet with a neighbour or at reception. If that doesn’t work, they come back the same day at no extra cost.' },
        { q: 'Will it look like the photo?', a: 'The colours and style, yes. We buy flowers at the market every day, so greenery and single varieties can differ a little.' },
        { q: 'How do I pay?', a: 'This is a concept project, so payments aren’t connected. A real version would have BLIK, cards and payment on delivery.' }
      ]
    },
    cart: {
      open: 'Bag',
      title: 'Your bag',
      empty: 'Your bag is empty. Choose a bouquet or build your own.',
      custom: 'Custom bouquet',
      plan: 'Subscription: {name}',
      planDetails: 'delivery day: {day}',
      remove: 'Remove',
      nudge: '{n} more for free delivery in Warsaw',
      freeDone: 'Free delivery in Warsaw',
      subtotal: 'Items',
      next: 'Next: delivery',
      added: '“{name}” is in your bag'
    },
    checkout: {
      title: 'Delivery',
      delivery: 'Delivery',
      pickup: 'Pick up',
      date: 'Day',
      today: 'today',
      slot: 'Time',
      name: 'Recipient’s full name',
      yourName: 'Your name',
      phone: 'Recipient’s phone',
      yourPhone: 'Your phone',
      street: 'Street and number',
      zip: 'Postcode',
      pickupNote: 'Your bouquet will wait at the studio, ul. Przykładowa 12.',
      card: 'Card message',
      cardPlaceholder: 'All the best!',
      anon: 'Don’t sign the bouquet with my name',
      fee: 'Delivery',
      total: 'To pay',
      back: 'Back',
      submit: 'Place order',
      pay: 'Pay on delivery. This is a demo, nothing will be charged.'
    },
    done: {
      title: 'Done',
      lead: 'Order {no} received. We’re starting to tie it.',
      pickup: 'Pick-up',
      when: 'Delivery',
      where: 'Address',
      total: 'To pay',
      card: 'Card',
      close: 'Back to the flowers'
    },
    errors: {
      name: 'Enter a name.',
      phone: 'Enter a phone number, at least 9 digits.',
      street: 'Enter the street and number.',
      zip: 'Enter a postcode like 00-000.',
      zone: 'We don’t deliver to this postcode. Choose pick-up instead.'
    },
    footer: {
      concept: 'Concept project. Bez is a fictional flower shop, and orders are saved only in your browser.',
      made: 'Design and code',
      photos: 'Photos'
    }
  },

  ru: {
    locale: 'ru-RU',
    meta: { title: 'Bez · цветочная мастерская' },
    ui: { skip: 'К содержанию', menu: 'Меню', close: 'Закрыть' },
    nav: { shop: 'Букеты', builder: 'Свой букет', plans: 'Подписка', delivery: 'Доставка' },
    hero: {
      title: 'Цветы<br>без повода.',
      lead: 'Небольшая цветочная мастерская на Мокотуве. Каждое утро выбираем цветы на оптовом рынке, собираем букеты вручную и доставляем по Варшаве в тот же день.',
      shop: 'Выбрать букет',
      build: 'Собрать свой',
      fact1: 'Доставка по Варшаве за 2 часа',
      fact2: 'Открытка с вашим текстом бесплатно',
      fact3: 'Гарантия свежести 7 дней',
      tag: 'сирень, по-польски «bez»',
      tagMeta: 'цветёт в мае'
    },
    sameDay: {
      open: 'Закажите в течение {h} ч {m} мин, и привезём сегодня',
      early: 'Закажите до 14:00, и привезём сегодня',
      tomorrow: 'Уже после 14:00. Привезём завтра с 9:00',
      monday: 'После 14:00 в субботу принимаем заказы на понедельник',
      sunday: 'В воскресенье отдыхаем. Привезём в понедельник с 9:00'
    },
    shop: {
      title: 'Букеты на сегодня',
      lead: 'У каждого букета три размера. На фото размер M.',
      sort: 'Сортировка',
      sortFeatured: 'Рекомендуем',
      sortAsc: 'Сначала дешевле',
      sortDesc: 'Сначала дороже',
      filters: { all: 'Все', love: 'Любимому человеку', birthday: 'День рождения', thanks: 'Спасибо', none: 'Без повода' },
      empty: 'Здесь пусто. Выберите другой повод.',
      season: 'сезонный',
      size: 'Размер',
      sizes: { s: 'малый', m: 'средний', l: 'большой' },
      add: 'В корзину',
      items: {
        poranek: { name: 'Утро', desc: 'Розовые розы и гвоздики в молочной бумаге. Нежный букет для свидания или извинения.', alt: 'Букет розовых роз в белой бумаге' },
        ogrod: { name: 'Сад', desc: 'Розы, гвоздики и тёмная зелень в одном пышном букете. Будто только что из сада.', alt: 'Пышный букет роз в стеклянной вазе' },
        piwonie: { name: 'Пионы', desc: 'Ароматные пионы с листьями. В вазе раскрываются ещё несколько дней.', alt: 'Розовые пионы на белом фоне' },
        jaskry: { name: 'Ранункулюсы', desc: 'Розовые ранункулюсы в серой бумаге. Десятки лепестков, стоят до недели.', alt: 'Розовые ранункулюсы в серой бумаге' },
        pudrowy: { name: 'Пудровый', desc: 'Сухоцветы в персиковой бумаге. Не нужна вода, стоят месяцами.', alt: 'Букет сухоцветов в персиковой бумаге' },
        biel: { name: 'Белый', desc: 'Белые розы, гортензия и эвкалипт. Спокойный букет в благодарность или на свадьбу.', alt: 'Белый букет роз в крафтовой бумаге' },
        tulipany: { name: 'Тюльпаны', desc: 'Розовые тюльпаны, перевязанные бечёвкой. Просто и всегда в точку.', alt: 'Розовые тюльпаны на деревянном столе' },
        niebo: { name: 'Небо', desc: 'Дельфиниумы и белые цветы в серой бумаге. Прохладные цвета, чтобы сказать спасибо.', alt: 'Букет синих и белых цветов в бумаге' },
        lato: { name: 'Лето', desc: 'Оранжевые розы с зеленью. Много солнца в одном букете.', alt: 'Оранжевые розы в бумаге' },
        bez: { name: 'Сирень', desc: 'Фиолетовая сирень, от которой мастерская получила название. Только в сезон.', alt: 'Фиолетовая сирень в белой вазе' },
        biale: { name: 'Белые тюльпаны', desc: 'Белые тюльпаны в бумаге. Минималистичный подарок, который подойдёт любому интерьеру.', alt: 'Белые тюльпаны в бумаге' },
        fiesta: { name: 'Фиеста', desc: 'Розы персикового, розового и жёлтого цвета. Для громкого дня рождения.', alt: 'Яркий букет роз в вазе' }
      }
    },
    builder: {
      title: 'Соберите свой букет',
      lead: 'Подбирайте цветы по одному стеблю. Вид сверху показывает, как примерно мы его соберём.',
      wrap: 'Упаковка',
      total: 'Итого',
      shuffle: 'Удивите меня',
      add: 'В корзину',
      perStem: 'за стебель',
      less: 'Меньше',
      more: 'Больше',
      free: 'бесплатно',
      min: 'Добавьте хотя бы {n} стеблей, чтобы заказать',
      max: 'Уже {n} стеблей. Больше не поместится в руке',
      count: '{n} {word} в букете',
      stemWords: ['стебель', 'стебля', 'стеблей'],
      emptyPosy: 'Здесь появится ваш букет',
      stems: {
        rose: { name: 'Роза', latin: 'Rosa', short: 'роза' },
        peony: { name: 'Пион', latin: 'Paeonia', short: 'пион' },
        tulip: { name: 'Тюльпан', latin: 'Tulipa', short: 'тюльпан' },
        ranunculus: { name: 'Ранункулюс', latin: 'Ranunculus', short: 'ранункулюс' },
        lilac: { name: 'Сирень', latin: 'Syringa', short: 'сирень' },
        gypsophila: { name: 'Гипсофила', latin: 'Gypsophila', short: 'гипсофила' },
        eucalyptus: { name: 'Эвкалипт', latin: 'Eucalyptus', short: 'эвкалипт' }
      },
      wraps: { kraft: 'Крафтовая бумага', lilac: 'Сиреневая бумага', box: 'Коробка' }
    },
    plans: {
      title: 'Цветы по подписке',
      lead: 'Сезонный букет к вашей двери в выбранный день недели. Пауза или отмена одним сообщением.',
      day: 'День доставки',
      add: 'Оформить подписку',
      perDelivery: 'за доставку',
      days: ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'],
      items: {
        weekly: { name: 'Каждую неделю', note: 'Для офисов и домов, где цветы должны стоять всегда.' },
        biweekly: { name: 'Раз в две недели', note: 'Самый популярный. Букет успевает отцвести, когда приходит новый.' },
        monthly: { name: 'Раз в месяц', note: 'Для начала или в подарок на несколько месяцев.' }
      }
    },
    delivery: {
      title: 'Доставим?',
      lead: 'Введите почтовый индекс получателя, и мы скажем, сколько стоит доставка и когда сможем приехать.',
      zipLabel: 'Индекс',
      check: 'Проверить',
      note: 'Заказы до 14:00 доставляем в тот же день. В воскресенье и праздники мастерская отдыхает.',
      th: { zone: 'Зона', price: 'Доставка', time: 'Время' },
      zones: { city: 'Варшава', suburbs: 'Пригороды Варшавы', pickup: 'Самовывоз из мастерской' },
      freeFrom: 'бесплатно от {n} zł',
      time: { city: 'от 2 часов', suburbs: 'от 3 часов', pickup: 'в выбранное время' },
      result: {
        invalid: 'Введите индекс в формате 00-000.',
        out: 'Туда пока не доставляем. Букет можно забрать в мастерской.',
        city: 'Доставим. Доставка 19 zł, а при заказе от 200 zł бесплатно.',
        suburbs: 'Доставим. Доставка в пригороды Варшавы стоит 29 zł.'
      }
    },
    studio: {
      title: 'Мастерская',
      p1: 'Мы собираем букеты за большим столом у витрины, так что можно посмотреть, как появляется ваш. Мы не держим цветы неделями в холодильнике: закупаем столько, сколько продадим за два-три дня.',
      p2: 'Плёнка не покидает мастерскую. Упаковываем в переработанную бумагу, а обрезки стеблей уходят в компост.',
      addressLabel: 'Адрес',
      address: 'ul. Przykładowa 12, Варшава',
      hoursLabel: 'Открыто',
      hours: 'пн–пт 8–20, сб 9–16',
      phoneLabel: 'Телефон'
    },
    care: {
      title: 'Чтобы простоял дольше',
      lead: 'Четыре вещи, которые мы делаем с цветами в мастерской. Дома они работают так же.',
      items: [
        { title: 'Срезайте наискосок', text: 'Перед тем как поставить в воду, укоротите стебли на 2 см острым ножом. Косой срез пьёт больше воды.' },
        { title: 'Меняйте воду', text: 'Каждые два дня свежая прохладная вода и чистая ваза. Подкормки из пакетика хватит на первый раз.' },
        { title: 'Подальше от фруктов', text: 'Созревающие фрукты выделяют этилен, от которого цветы вянут быстрее. Батарея и прямое солнце тоже вредят.' },
        { title: 'Листья над водой', text: 'Уберите листья ниже уровня воды. Они гниют первыми, и от них мутнеет вода.' }
      ]
    },
    faq: {
      title: 'Вопросы',
      items: [
        { q: 'Можно добавить открытку?', a: 'Да, при оформлении впишите текст до 200 символов. Открытку подпишем от руки и положим бесплатно.' },
        { q: 'Можно выбрать время доставки?', a: 'Вы выбираете трёхчасовое окно, например 12:00–15:00. Курьер позвонит получателю за 15 минут до приезда.' },
        { q: 'Что если получателя не будет дома?', a: 'Курьер попробует оставить букет у соседей или на ресепшене. Если не получится, приедет ещё раз в тот же день без доплаты.' },
        { q: 'Букет будет как на фото?', a: 'Цвета и стиль да. Цветы мы покупаем на рынке каждый день, поэтому зелень и отдельные сорта могут немного отличаться.' },
        { q: 'Как оплатить?', a: 'Это концепт-проект, оплата не подключена. В настоящей версии были бы BLIK, карта и оплата при получении.' }
      ]
    },
    cart: {
      open: 'Корзина',
      title: 'Корзина',
      empty: 'Корзина пуста. Выберите букет или соберите свой.',
      custom: 'Свой букет',
      plan: 'Подписка: {name}',
      planDetails: 'день доставки: {day}',
      remove: 'Удалить',
      nudge: 'До бесплатной доставки по Варшаве осталось {n}',
      freeDone: 'Доставка по Варшаве бесплатно',
      subtotal: 'Товары',
      next: 'Далее: доставка',
      added: '«{name}» в корзине'
    },
    checkout: {
      title: 'Доставка',
      delivery: 'Доставка',
      pickup: 'Самовывоз',
      date: 'День',
      today: 'сегодня',
      slot: 'Время',
      name: 'Имя и фамилия получателя',
      yourName: 'Ваше имя',
      phone: 'Телефон получателя',
      yourPhone: 'Ваш телефон',
      street: 'Улица и номер дома',
      zip: 'Индекс',
      pickupNote: 'Букет будет ждать в мастерской на ul. Przykładowa 12.',
      card: 'Текст открытки',
      cardPlaceholder: 'Всего самого доброго!',
      anon: 'Не подписывать букет моим именем',
      fee: 'Доставка',
      total: 'К оплате',
      back: 'Назад',
      submit: 'Заказать',
      pay: 'Оплата при получении. Это демо-версия, деньги не спишутся.'
    },
    done: {
      title: 'Готово',
      lead: 'Заказ {no} принят. Начинаем собирать.',
      pickup: 'Самовывоз',
      when: 'Доставка',
      where: 'Адрес',
      total: 'К оплате',
      card: 'Открытка',
      close: 'Вернуться к цветам'
    },
    errors: {
      name: 'Введите имя.',
      phone: 'Введите номер телефона, минимум 9 цифр.',
      street: 'Введите улицу и номер дома.',
      zip: 'Введите индекс в формате 00-000.',
      zone: 'По этому индексу не доставляем. Выберите самовывоз.'
    },
    footer: {
      concept: 'Концепт-проект. Bez — вымышленный цветочный магазин, заказы сохраняются только в вашем браузере.',
      made: 'Дизайн и код',
      photos: 'Фото'
    }
  }
};
