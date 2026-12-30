const modules = [
  ["01", "Identity", "Tożsamość użytkownika, urządzenia i bezpieczne sesje."],
  ["02", "Personal Memory", "Pamięć projektów, decyzji i kontekstu."],
  ["03", "Local Data", "Lokalny magazyn danych i praca bez sieci."],
  ["04", "Sync Engine", "Kolejka zmian, synchronizacja i konflikty."],
  ["05", "Permissions", "Uprawnienia aplikacji i potwierdzanie ważnych działań."],
  ["06", "AI Gateway", "Wspólna warstwa dostępu do modeli różnych dostawców."]
];

const products = [
  ["Willa Panorama", "Geoprzestrzeń, mapy i analiza otoczenia."],
  ["ACELER VideoLab", "Tworzenie i obróbka audio-wideo."],
  ["Studio młodych twórców", "Narzędzia kreatywne, edukacja i AI."]
];

export default function Home() {
  return (
    <main className="shell">
      <header className="hero">
        <div className="eyebrow">ACELER · PLATFORM ENGINEERING</div>
        <div className="topline"><h1>ACELER AI OS</h1><span className="status">CORE FOUNDATION · 0.1</span></div>
        <p>Jeden wspólny rdzeń dla aplikacji Aceler i wielu urządzeń. Tożsamość, pamięć, dane lokalne, synchronizacja, uprawnienia i dostęp do modeli AI.</p>
      </header>
      <section>
        <div className="section-heading"><span>01 / PLATFORM</span><h2>ACELER Core</h2></div>
        <div className="grid">{modules.map(([n, name, desc]) => <article className="card" key={n}><span className="number">CORE {n}</span><h3>{name}</h3><p>{desc}</p><span className="label">PLANOWANY MODUŁ</span></article>)}</div>
      </section>
      <section>
        <div className="section-heading"><span>02 / ECOSYSTEM</span><h2>Aplikacje zintegrowane z Core</h2></div>
        <div className="grid">{products.map(([name, desc]) => <article className="card product" key={name}><h3>{name}</h3><p>{desc}</p></article>)}</div>
      </section>
      <footer>Wersja startowa repozytorium. Architektura robocza — implementacja usług i klientów natywnych będzie następować etapami.</footer>
    </main>
  );
}
