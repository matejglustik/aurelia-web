# ARKON — Premium Edition + Decap CMS
Ukážkový web GLSTK Studio. Fiktívna spoločnosť, ilustračné vizualizácie. Kontaktný formulár je demo.

## 1. GitHub a Netlify
- Rozbaľ ZIP a nahraj **obsah** priečinka ARKON-Premium-Edit do koreňa repozitára na GitHube (vetva main).
- Na Netlify zvoľ Add new project → Import an existing project → GitHub a vyber repozitár. Nie ručný Netlify Drop, pretože potrebuješ automatické nasadenie po zmenách.
- Nastavenia buildu sa načítajú z netlify.toml. Build command: `node scripts/configure-cms.cjs`, publish directory: `.`. Skript doplní názov GitHub repozitára z REPOSITORY_URL alebo git origin. Ak sa to nepodarí, zmeň `repo: YOUR-GITHUB/arkon` v admin/config.yml na svoje `pouzivatel/repozitar`. Vetva je main; pri inej vetve uprav branch.

## 2. Prihlásenie do /admin/ (jednorazovo)
1. Otvor https://github.com/settings/applications/new a vytvor OAuth App.
2. Application name: ARKON CMS; Homepage URL: tvoja skutočná Netlify adresa.
3. Authorization callback URL: `https://api.netlify.com/auth/done`.
4. Zaregistruj aplikáciu a vytvor Client Secret. Client ID a Client Secret vlož len do nastavení Netlify, nie do GitHubu, HTML ani verejného config.yml.
5. Netlify → Project configuration → Security (alebo Access & security) → OAuth → Authentication providers → Install provider → GitHub. Vlož Client ID a Client Secret a potvrď.
6. Otvor svoju doménu s `/admin/`, klikni na Login with GitHub a povoľ autorizáciu. Účet musí mať právo zapisovať do repozitára.
7. Vyber Obsah stránky ARKON → sekciu → uprav polia → Publish. Netlify automaticky nasadí nový commit na main. Ak máš zapnuté pravidlá ochrany vetvy, musí byť povolený zápis cez tento účet.

Používa sa GitHub backend s Netlify OAuth, nie zastaraný Git Gateway. Dokumentácia: https://decapcms.org/docs/github-backend/ a https://docs.netlify.com/manage/security/secure-access-to-sites/oauth-provider-tokens/.

## Čo sa dá meniť
- Značka, voliteľné logo, úvodné texty, fotografie, tlačidlá.
- Pridávanie, mazanie a zmena poradia služieb a projektov. Každá služba má ikonu; prvé štyri sú aj v skratkách pod hero. Projekty majú tri kategórie a galériu s prepínaním šípkami. Služby môžu mať vlastnú fotografiu.
- Texty o firme, postup, kontaktné údaje, SEO a vybrané farby, zapnutie/vypnutie animácií.
- Obrázky sa ukladajú do assets/images. Nahraj ostré fotografie; pre hero odporúčame šírku aspoň 1920 px.
CMS nie je drag-and-drop editor rozloženia. Nové typy sekcií, CSS, navigácia a ďalšie funkcie sa upravujú v kóde. Formulár reálne neposiela dopyty.

## Lokálne testovanie
Web: `python -m http.server 8000` → http://localhost:8000. Pri file:// funguje aktualizovaný záložný obsah. Voliteľný lokálny CMS: `npx decap-server` v koreňovom priečinku a v druhom termináli HTTP server. Potrebuje Node.js a internet pri prvom spustení. Admin načítava Decap CMS z CDN. Produkčné prihlásenie vyžaduje vyššie uvedené OAuth nastavenie.

## Aktualizácia existujúceho webu
Nahraď súbory na existujúcom GitHub repozitári, ponechaj svoje nastavenia Netlify OAuth. Ak si už manuálne nastavil backend.repo, zachovaj svoju hodnotu. Pred nahradením JSON súborov si zálohuj vlastné CMS zmeny.

## Nové nastavenia pätičky
V /admin/ → Obsah stránky ARKON → Pätička a sklenený efekt môžeš meniť slogan, texty odkazov, copyright, podpis, fotografiu pozadia, nepriehľadnosť skla (35–90 %) a zobrazenie kontaktných údajov. Údaje pre e-mail, telefón a adresu sa berú zo sekcie Kontakt. Prázdne kontaktné údaje sa nezobrazujú.
