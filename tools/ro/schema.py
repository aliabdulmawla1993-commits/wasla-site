# Fælles structured data for wasla.dk
ORG_ID = 'https://wasla.dk/#org'
ORG = {"@context": "https://schema.org", "@type": "ProfessionalService", "@id": ORG_ID, "name": "Wasla", "url": "https://wasla.dk/",
       "logo": "https://wasla.dk/some/profilbillede.png", "image": "https://wasla.dk/og-wasla.jpg", "telephone": "+45 60 48 44 70",
       "founder": {"@type": "Person", "name": "Ali"}, "areaServed": "DK", "knowsLanguage": ["da", "ar", "en"],
       "description": "Wasla hjælper små virksomheder med hjemmeside, Google, sociale medier, bogføring og CVR.", "priceRange": "795–11.995 kr.",
       "sameAs": ["https://www.instagram.com/wasla_danmark/", "https://www.facebook.com/1451032071432465"]}
# (navn, beskrivelse, laveste pris, enhed) – samme priser som på forsiden
SERVICES = [
 ('Hjemmeside', 'Op til 5 sider med booking, bestilling eller webshop. Klar på cirka 14 dage, når vi har jeres tekster, billeder og godkendelser.', 9495, None),
 ('Drift af hjemmeside', 'Vi flytter, retter og passer jeres nuværende side.', 245, 'MON'),
 ('Synlig på Google', 'Google-profil sat op og passet, svar på anmeldelser og NFC-skilt.', 1795, 'MON'),
 ('Sociale medier', '3 opslag og 3 stories om ugen på Facebook, Instagram og TikTok.', 795, 'MON'),
 ('Foto og video', 'Fotodag, reels og korte film.', 2395, 'MON'),
 ('AI-assistent', 'Svarer kunder på hjemmesiden, Messenger og WhatsApp.', 1195, 'MON'),
 ('Start virksomhed', 'CVR, moms og MitID Erhverv sammen med jer.', 2395, None),
]
def offer(price, unit=None):
    o = {"@type": "Offer", "priceCurrency": "DKK", "price": str(price), "priceSpecification": {"@type": "UnitPriceSpecification", "price": str(price), "priceCurrency": "DKK", "valueAddedTaxIncluded": False}}
    if unit: o["priceSpecification"]["unitCode"] = unit
    return o
def service(name, desc, price=None, unit=None, area="DK", url=None):
    s = {"@context": "https://schema.org", "@type": "Service", "name": name, "description": desc, "serviceType": name,
         "provider": {"@id": ORG_ID}, "areaServed": area}
    if url: s["url"] = url
    if price: s["offers"] = offer(price, unit)
    return s
def all_services():
    return [service(n, d, p, u) for n, d, p, u in SERVICES]
