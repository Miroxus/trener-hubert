# Trener Hubert — Hubert Duszyński

[Otwórz stronę](https://miroxus.github.io/trener-hubert/) · [Otwórz formularz](https://tally.so/r/Xxd9jg)

To statyczna strona w HTML i CSS. Galeria używa krótkiego skryptu do obsługi przycisków i licznika. Bez JavaScriptu można nadal przewijać zdjęcia i otworzyć formularz. Zgłoszenia przyjmuje wyłącznie Tally. Repozytorium i zawartość gałęzi `main` są publiczne. Publikuj tylko materiały przeznaczone do publicznego udostępnienia. Nie wpisuj tu danych kontaktowych klientów ani kluczy API.

## Jak zmienić ofertę

1. Otwórz [index.html](index.html) na GitHubie i kliknij ikonę ołówka.
2. Zmień tekst między znacznikami. Główny opis znajdziesz po `class="lead"`. Kolejne sekcje mają identyfikatory `oferta`, `dla-kogo`, `o-mnie`, `efekty` i `kontakt`. Zostaw identyfikatory, żeby stare linki nadal działały. Tytuł i opis w wyszukiwarkach są na początku pliku.
3. Aby zmienić formularz, użyj funkcji **Zamień wszystko** w edytorze. Zamień `https://tally.so/r/Xxd9jg` na nowy publiczny link do Tally w całym pliku `index.html`. Powinny być **3 zamiany** (nagłówek, opis, kontakt). Każdy przycisk otwiera formularz bezpośrednio w tej samej karcie. Zaktualizuj również link poglądowy na górze tego README.
4. Kliknij **Commit changes**. Zapisanie do `main` uruchamia publikację przez GitHub Pages. Jeśli pracujesz w osobnej gałęzi, najpierw sprawdź podgląd, a potem połącz ją z `main`.

Kolory i układ są w [style.css](style.css). Zdjęcie `hubert.webp` jest lżejszą wersją oryginalnego `hubert.jpg`. Krój Anton jest dostępny lokalnie na [licencji OFL](Anton-LICENSE.txt).

## Zdjęcia i podpisy

W [index.html](index.html) wyszukaj `id="przemiany"`. Każdy blok od `<figure>` do `</figure>` zawiera jedną przemianę. Tekst pod zdjęciem jest w `<figcaption>`. Zmień imię w `<strong>`, czas współpracy w opcjonalnym `<span>` i wynik w `<p>`. Kolejność bloków decyduje o kolejności w galerii.

Aby dodać przemianę, zapisz w [efekty/](efekty/) plik WebP o wymiarach 1080 × 760 px ze zdjęciem „przed” po lewej i „po” po prawej. Skopiuj jeden blok `<figure>`, zmień ścieżkę `src`, opis `alt` oraz podpis. Licznik zaktualizuje się automatycznie. Po usunięciu slajdu usuń też niepotrzebny plik z katalogu.

Link do Instagrama występuje dwa razy w `index.html`, w opisie trenera i w stopce. Przy zmianie nazwy popraw też widoczny tekst linku.

## Podgląd i test

W katalogu repozytorium uruchom `python3 -m http.server 3000 --bind 127.0.0.1` i otwórz [podgląd](http://127.0.0.1:3000/). Sprawdź widok na telefonie i komputerze. Kliknij kolejno trzy przyciski i za każdym razem sprawdź tytuł formularza. Wróć do strony bez wysyłania zgłoszenia.

## GitHub Pages

W **Settings → Pages** źródłem jest **Deploy from a branch → main → / (root)**. Plik `.nojekyll` pozwala publikować statyczne pliki bez przetwarzania przez Jekyll. Po zapisie sprawdź [status wdrożenia](https://github.com/Miroxus/trener-hubert/actions) i otwórz stronę bez dopisku `#o-mnie`, aby zobaczyć początek oferty.

## Opcjonalne wdrożenie przez Cloudflare Pages

1. W Cloudflare wejdź do **Workers & Pages**, utwórz projekt **Pages** i połącz GitHub z repozytorium `Miroxus/trener-hubert`.
2. Wybierz gałąź produkcyjną `main`, bez frameworka. Zostaw domyślny katalog główny. Ustaw polecenie budowania na `sh build.sh`, a katalog wynikowy na `dist`. Nie są potrzebne żadne zmienne środowiskowe.
3. Kliknij **Save and Deploy**. Sprawdź przyznany adres `pages.dev` oraz trzy przyciski. Po połączeniu każda zmiana w `main` wdroży się także w Cloudflare.
4. Przed podłączeniem własnej domeny lub zmianą DNS uzgodnij docelowy adres z Hubertem.

Pakiet do ręcznego przesłania można przygotować lokalnie poleceniem `sh build.sh`. Wgraj zawartość katalogu `dist`.
