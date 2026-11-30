// Inicjalizacja lokalnej warstwy danych dla GTM
window.dataLayer = window.dataLayer || [];

// Otwieranie okna ustawień zgód Cookiebot po kliknięciu przycisku „Ustawienia prywatności”
function openPrivacySettings() {
    if (window.Cookiebot && typeof window.Cookiebot.renew === 'function') {
        window.Cookiebot.renew();
    } else {
        showToast("Baner zgód Cookiebot nie jest jeszcze załadowany.");
    }
}

// Obsługa cofnięcia zgody na podstawie zdarzenia CookiebotOnConsentReady (bez pętli odświeżania)
let previousConsentState = null;

window.addEventListener('CookiebotOnConsentReady', function () {
    if (!window.Cookiebot || !window.Cookiebot.consent) return;

    const currentConsent = {
        preferences: Boolean(window.Cookiebot.consent.preferences),
        statistics: Boolean(window.Cookiebot.consent.statistics),
        marketing: Boolean(window.Cookiebot.consent.marketing)
    };

    // Pierwszy odczyt po załadowaniu strony zapisuje tylko stan bazowy (chroni przed pętlą reloadu)
    if (previousConsentState === null) {
        previousConsentState = currentConsent;
        return;
    }

    // Sprawdzenie, czy którakolwiek wcześniej udzielona kategoria (true) została cofnięta (false)
    const wasAnyCategoryRevoked =
        (previousConsentState.preferences && !currentConsent.preferences) ||
        (previousConsentState.statistics && !currentConsent.statistics) ||
        (previousConsentState.marketing && !currentConsent.marketing);

    previousConsentState = currentConsent;

    if (wasAnyCategoryRevoked) {
        window.location.reload();
    }
});

// Flagi kontrolujące jednorazowe wysłanie zdarzeń formularza w ramach jednego wyświetlenia strony
let formStarted = false;
let leadSubmitted = false;

function pushToDataLayer(payload) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
}

// Mock bazy danych biegów (sezon 2027)
const biegiData = [
    {
        id: 1,
        nazwa: "Półmaraton Warszawski",
        miasto: "Warszawa",
        wojewodztwo: "mazowieckie",
        data: "2027-03-28",
        dystans: "półmaraton",
        dystansLabel: "Półmaraton (21.1 km)",
        nawierzchnia: "Ulica",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "22.11.2026",
        url: "https://polmaratonwarszawski.pl/zapisy"
    },
    {
        id: 2,
        nazwa: "Bieg Uliczny Krakusa",
        miasto: "Kraków",
        wojewodztwo: "małopolskie",
        data: "2027-04-11",
        dystans: "10k",
        dystansLabel: "10 km",
        nawierzchnia: "Ulica",
        status: "Ostatnie miejsca",
        statusClass: "bg-amber-100 text-amber-800 border-amber-200",
        dataWeryfikacji: "22.11.2026",
        url: "https://biegkrakusa.pl/zapisy"
    },
    {
        id: 3,
        nazwa: "Maraton Dolnośląski",
        miasto: "Wrocław",
        wojewodztwo: "dolnośląskie",
        data: "2027-05-09",
        dystans: "maraton",
        dystansLabel: "Maraton (42.2 km)",
        nawierzchnia: "Ulica / Asfalt",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "22.11.2026",
        url: "https://maratondolnoslaski.pl/rejestracja"
    },
    {
        id: 4,
        nazwa: "Poznańska Piątka",
        miasto: "Poznań",
        wojewodztwo: "wielkopolskie",
        data: "2027-04-04",
        dystans: "5k",
        dystansLabel: "5 km",
        nawierzchnia: "Ulica",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "21.11.2026",
        url: "https://poznanskapiatka.pl"
    },
    {
        id: 5,
        nazwa: "Bieg Górski Ultra Tatry",
        miasto: "Zakopane",
        wojewodztwo: "małopolskie",
        data: "2027-06-05",
        dystans: "górski",
        dystansLabel: "Bieg górski / Ultra",
        nawierzchnia: "Góry / Szlak",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "22.11.2026",
        url: "https://ultratatry.pl/zapisy"
    },
    {
        id: 6,
        nazwa: "Gdańska Dycha nad Zatoką",
        miasto: "Gdańsk",
        wojewodztwo: "pomorskie",
        data: "2027-04-25",
        dystans: "10k",
        dystansLabel: "10 km",
        nawierzchnia: "Ulica / Bulwar",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "20.11.2026",
        url: "https://gdanskadycha.pl/zapisy"
    },
    {
        id: 7,
        nazwa: "Półmaraton Wielkopolski",
        miasto: "Poznań",
        wojewodztwo: "wielkopolskie",
        data: "2027-05-16",
        dystans: "półmaraton",
        dystansLabel: "Półmaraton (21.1 km)",
        nawierzchnia: "Ulica",
        status: "Ostatnie miejsca",
        statusClass: "bg-amber-100 text-amber-800 border-amber-200",
        dataWeryfikacji: "22.11.2026",
        url: "https://polmaratonwielkopolski.pl"
    },
    {
        id: 8,
        nazwa: "Wiosenny Bieg nad Wisłą",
        miasto: "Płock",
        wojewodztwo: "mazowieckie",
        data: "2027-05-01",
        dystans: "5k",
        dystansLabel: "5 km",
        nawierzchnia: "Ścieżka / Park",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "19.11.2026",
        url: "https://biegnadwisla.pl/rejestracja"
    },
    {
        id: 9,
        nazwa: "Sudecka Setka i Górskie 5 km",
        miasto: "Szklarska Poręba",
        wojewodztwo: "dolnośląskie",
        data: "2027-06-19",
        dystans: "górski",
        dystansLabel: "Bieg górski / Ultra",
        nawierzchnia: "Góry / Szlak",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "22.11.2026",
        url: "https://sudeckabiegi.pl/zapisy"
    },
    {
        id: 10,
        nazwa: "Maraton Gdański",
        miasto: "Gdańsk",
        wojewodztwo: "pomorskie",
        data: "2027-08-29",
        dystans: "maraton",
        dystansLabel: "Maraton (42.2 km)",
        nawierzchnia: "Ulica",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "18.11.2026",
        url: "https://maratongdanski.pl/zapisy"
    },
    {
        id: 11,
        nazwa: "Jesienny Półmaraton Królewski",
        miasto: "Kraków",
        wojewodztwo: "małopolskie",
        data: "2027-10-10",
        dystans: "półmaraton",
        dystansLabel: "Półmaraton (21.1 km)",
        nawierzchnia: "Ulica",
        status: "Zapisy zakończone",
        statusClass: "bg-slate-100 text-slate-600 border-slate-200",
        dataWeryfikacji: "15.11.2026",
        url: "https://polmaratonkrolewski.pl"
    },
    {
        id: 12,
        nazwa: "Listopadowa Dycha w Stolicy",
        miasto: "Warszawa",
        wojewodztwo: "mazowieckie",
        data: "2027-11-11",
        dystans: "10k",
        dystansLabel: "10 km",
        nawierzchnia: "Ulica",
        status: "Zapisy otwarte",
        statusClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dataWeryfikacji: "22.11.2026",
        url: "https://listopadowadycha.pl/zapisy"
    }
];

let activeBiegZgłoszenie = "";

function renderBiegi(dataToRender) {
    const grid = document.getElementById('biegiGrid');
    const noResults = document.getElementById('noResults');
    const licznik = document.getElementById('licznikBiegow');

    if (!grid || !noResults || !licznik) return;

    licznik.innerText = dataToRender.length;

    if (dataToRender.length === 0) {
        grid.innerHTML = '';
        noResults.classList.remove('hidden');
        return;
    }

    noResults.classList.add('hidden');
    grid.innerHTML = dataToRender.map(bieg => `
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 flex flex-col justify-between hover:shadow-md transition">
            <div>
                <div class="flex justify-between items-start gap-2 mb-3">
                    <span class="px-2.5 py-1 rounded-full text-xs font-semibold border ${bieg.statusClass}">
                        ${bieg.status}
                    </span>
                    <span class="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">
                        <i class="fa-solid fa-calendar-days mr-1"></i> ${bieg.data}
                    </span>
                </div>
                <h3 class="text-lg font-bold text-slate-900 mb-1">${bieg.nazwa}</h3>
                <p class="text-xs text-slate-500 mb-4 flex items-center gap-1">
                    <i class="fa-solid fa-location-dot text-brand-600"></i> ${bieg.miasto} (${bieg.wojewodztwo}) • <span class="font-medium text-slate-700">${bieg.dystansLabel}</span>
                </p>
            </div>

            <div class="pt-4 border-t border-slate-100 mt-2">
                <div class="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span>Dane zweryfikowano: <strong class="text-slate-700">${bieg.dataWeryfikacji}</strong></span>
                    <button onclick="openBladModal('${bieg.nazwa}')" class="text-slate-400 hover:text-amber-600 transition underline cursor-pointer">Zgłoś błąd</button>
                </div>
                <button id="cta-oferta-${bieg.id}" data-cta-location="oferta" onclick="openModal('${bieg.url}')" class="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5 px-4 rounded-xl text-sm shadow-sm transition flex items-center justify-center gap-2 cursor-pointer">
                    Przejdź do zapisów <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function filterBiegow() {
    const searchInput = document.getElementById('searchInput');
    const regionSelect = document.getElementById('regionSelect');
    const distanceSelect = document.getElementById('distanceSelect');

    if (!searchInput || !regionSelect || !distanceSelect) return;

    const query = searchInput.value.toLowerCase();
    const region = regionSelect.value;
    const distance = distanceSelect.value;

    const filtered = biegiData.filter(bieg => {
        const matchQuery = bieg.nazwa.toLowerCase().includes(query) || bieg.miasto.toLowerCase().includes(query);
        const matchRegion = region === "" || bieg.wojewodztwo === region;
        const matchDistance = distance === "" || bieg.dystans === distance;
        return matchQuery && matchRegion && matchDistance;
    });

    renderBiegi(filtered);
}

function resetFiltrow() {
    const searchInput = document.getElementById('searchInput');
    const regionSelect = document.getElementById('regionSelect');
    const distanceSelect = document.getElementById('distanceSelect');

    if (searchInput) searchInput.value = '';
    if (regionSelect) regionSelect.value = '';
    if (distanceSelect) distanceSelect.value = '';
    renderBiegi(biegiData);
}

function sortujBiegi() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;

    const sortBy = sortSelect.value;
    let sorted = [...biegiData];
    if (sortBy === 'nazwa') {
        sorted.sort((a, b) => a.nazwa.localeCompare(b.nazwa));
    } else {
        sorted.sort((a, b) => new Date(a.data) - new Date(b.data));
    }
    renderBiegi(sorted);
}

// Podpięcie event listenerów po załadowaniu DOM
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const regionSelect = document.getElementById('regionSelect');
    const distanceSelect = document.getElementById('distanceSelect');
    const newsletterEmail = document.getElementById('newsletterEmail');

    if (searchInput) searchInput.addEventListener('input', filterBiegow);
    if (regionSelect) regionSelect.addEventListener('change', filterBiegow);
    if (distanceSelect) distanceSelect.addEventListener('change', filterBiegow);

    // Sygnał form_start: pierwsza zmiana wartości pola formularza w tym wyświetleniu strony
    if (newsletterEmail) {
        const handleFirstFormInteraction = () => {
            if (!formStarted && newsletterEmail.value.trim().length > 0) {
                formStarted = true;
                pushToDataLayer({
                    event: 'form_start',
                    form_id: 'lead-form'
                });
            }
        };
        newsletterEmail.addEventListener('input', handleFirstFormInteraction);
        newsletterEmail.addEventListener('change', handleFirstFormInteraction);
    }

    // Sygnał cta_click: delegacja zdarzeń dla wszystkich przycisków z atrybutem data-cta-location
    document.addEventListener('click', (event) => {
        const ctaElement = event.target.closest('[data-cta-location]');
        if (ctaElement) {
            const location = ctaElement.getAttribute('data-cta-location');
            pushToDataLayer({
                event: 'cta_click',
                cta_location: location
            });
        }
    });

    renderBiegi(biegiData);
});

// Obsługa modali
function openModal(url) {
    const modalUrlText = document.getElementById('modalUrlText');
    const modalConfirmBtn = document.getElementById('modalConfirmBtn');
    const zapisyModal = document.getElementById('zapisyModal');

    if (modalUrlText) modalUrlText.innerText = url;
    if (modalConfirmBtn) modalConfirmBtn.href = url;
    if (zapisyModal) zapisyModal.classList.remove('hidden');
}

function closeModal() {
    const zapisyModal = document.getElementById('zapisyModal');
    if (zapisyModal) zapisyModal.classList.add('hidden');
}

function openBladModal(nazwaBiegu) {
    activeBiegZgłoszenie = nazwaBiegu;
    const bladBiegInfo = document.getElementById('bladBiegInfo');
    const bladModal = document.getElementById('bladModal');

    if (bladBiegInfo) bladBiegInfo.innerText = "Dotyczy: " + nazwaBiegu;
    if (bladModal) bladModal.classList.remove('hidden');
}

function closeBladModal() {
    const bladModal = document.getElementById('bladModal');
    const bladOpis = document.getElementById('bladOpis');

    if (bladModal) bladModal.classList.add('hidden');
    if (bladOpis) bladOpis.value = '';
}

function handleBladSubmit(e) {
    e.preventDefault();
    closeBladModal();
    showToast("Dziękujemy! Zgłoszenie błędu dla \"" + activeBiegZgłoszenie + "\" zostało wysłane.");
}

function handleNewsletter(e) {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const successDiv = document.getElementById('newsletterSuccess');
    const form = document.getElementById('newsletterForm');

    // Walidacja poprawności formularza
    if (!emailInput || !emailInput.checkValidity() || !emailInput.value.trim()) {
        if (emailInput) emailInput.reportValidity();
        return;
    }

    // Obsługa potwierdzonego sukcesu
    if (successDiv) successDiv.classList.remove('hidden');
    if (form) form.reset();
    showToast("Zapisano pomyślnie do newslettera!");

    // Wysłanie sygnału lead_success (najwyżej raz na wyświetlenie strony, bez danych osobowych)
    if (!leadSubmitted) {
        leadSubmitted = true;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: 'lead_success',
            form_id: 'lead-form'
        });
    }
}

function showToast(text) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    if (!toast || !toastText) return;

    toastText.innerText = text;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 4000);
}
