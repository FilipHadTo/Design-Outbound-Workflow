## High Level Idea

MasterBorn szuka ofert pracy (kontrakty / full time itp.) w produktach, które właśnie dostały rundę finansowania. Bierzemy te oferty, analizujemy je i szybko przygotowujemy jedną z tych rzeczy: landing page / audit / apkę itp., wysyłamy do nich i może uda się to zamienić w kontrakt z MasterBornem i z zespołem. Szybko dowozimy produkty, więc jesteśmy idealnym dopasowaniem. Jeśli chcą tylko designera z MasterBorna, to też jest okej.

## Random thoughts

- Tylko landing page z kilkoma sekcjami, nie cała strona, jeśli obecna jest rozbudowana
- Potrzebujemy konkretnego zrozumienia produktu / usługi klienta, żeby uniknąć "yolo vibe designingu"
- Potrzebujemy precyzyjnego skilla, który poprowadzi LLM-a, jak ma brzmieć i wyglądać tekst / copy, żeby uniknąć AI slopu (unslop skill, transkrypt filmu z YT, który muszę znaleźć, kilka pytań do ustalenia tone of voice z propozycjami w stylu "grill me" Matta Pococka) (albo w ogóle pominąć skilla i użyć Opusa 5.5 na max dla najlepszych rezultatów)
- To workflow, który da się powtarzać na różnych stronach: ten sam flow, zawsze zapisujemy plik RUN. Może to być 1:1 zestaw skilli Matta Pococka albo coś mocno na nich oparte, z bardziej dopracowanymi skillami pod ten cel (więcej o tym w osobnym bloku)
- "Warstwy", które widzę na ten moment:
  1. zrozumieć (produkt / usługę i obecną stronę) -> output "discovery phase / spec" (nie wiem)
  2. ciąg dalszy powyższego: tutaj przygotowujemy nowe sekcje i copy. Ważne, żeby to nie było 1:1 obecne copy z innym UI. Ma być lepszy UI UX writing / logika / ekspozycja produktu: dobrze zdefiniowane, nie generyczny AI slop, krótkie i łatwe do zrozumienia sekcje. Tu trzeba myśleć nieszablonowo
     1. jak zdefiniować, co mam tu na myśli. Mam redesigny Damiana, które robią tę robotę bardzo dobrze:
        a) ich strona: http://kobaltlabs.com/
        nasz koncept: https://kobaltlabs-concept.vercel.app/
        b) ich strona: https://www.pokalabs.com/
        nasz koncept: https://pokalabs-concept.vercel.app/
        c) ich strona:
        nasz koncept: https://seedglass-site-one.vercel.app/
  3. kiedy szkielet jest gotowy (zatwierdzone teksty i sekcje), czas na kreatywną robotę. AI może zaproponować "vibe", ale ja dorzucam inspiracje (landbook, awwwards, siteinspire, linki do prawdziwych stron, drafty z Figmy itd.). AI powinno dokładnie dopytać, jeśli tego nie opisałem, co mi się podoba w każdej inspiracji: wszystko? kolory? fonty? microinteractions, animacje, styl ilustracji? Wszystko musi być ustalone, żeby uniknąć scenariusza, w którym AI bierze 2 bardzo różne inspiracje i na chybił trafił próbuje je zmerge'ować w jedną propozycję. Outputem tego procesu powinien być uzgodniony styleguide / design system dla landingu, który robimy. Tak jak widać w propozycji Damiana
     1. ważna myśl do tego procesu: żeby uniknąć ładnych, ale wciąż generycznych stron (jak obecny kobaltlabs), musimy myśleć nie tylko o tekście, kolorach i fontach, ale też o "THE TWISTS". Na przykład Damian lubi wrzucać w tło jakiś interaktywny wektorowy pattern z hover interaction, albo zamiast zwykłych nudnych ikon robi ikony na siatce "rounded pixel", albo gradienty z grain overlay, albo wektorowe linie z "uderzającymi" liniami na wektorze, żeby było bardziej dynamicznie. Albo tekst umieszczony w kontenerze z zaokrąglonymi rogami. Możliwości jest dużo i podnosząc w ten sposób poziom designu o jeden stopień, naprawdę tego potrzebujemy. Powinno to współgrać z ogólnie zaakceptowanym Key Visual, pasować do firmy / produktu, jeśli to możliwe, i być przemyślane pod kątem całej strony, a nie pojedynczej sekcji, żebyśmy nie skończyli z losowymi / różnymi "twistami" w każdej sekcji!
     2. kiedy mamy już to wszystko, czas na implementację w vue/astro itp. i uczynienie tego bardziej interaktywnym: microanimations (które powinny dobrze pasować do twista, więc może trzeba o nich pomyśleć wcześniej?), animowane gradienty, scroll animations itd. Mamy wylądować na high-endowym finalnym designie z interakcjami, które dobrze się kleją z resztą składników. Nie tylko wyróżniającym się, ale przemyślanym i przyjemnym w użyciu.

Extra thoughts:
1. po audycie oferty i firmy, do której startujemy, AI mogłoby zasugerować styl / twist?
2. kroki / skille w "warstwach", które widzę teraz, to mój braindump. Roast the order / ilość / może czegoś brakuje, a może część z nich dałoby się połączyć w jeden większy krok? Musimy to ustalić
3. ogólna idea tego "workflow" to przyspieszenie robienia stron na bardzo wysokim poziomie, ale też przeprowadzenie nowszych designerów w MasterBornie przez "flow" i proces dobrze zrobionych stron. Powinien też być dobry balans między "AI delegation" a dobrym gustem operatora, czyli w tym przypadku designera
4. Kilka skilli, które lubię i które mogłyby być włączone. Nigdy zahardcodowane w proces, ale proces mógłby dać wskazówkę typu "hej, może tu pasowałby skill do ilustracji, pasuje do naszego pomysłu na sekcję nr 2"
   1. https://github.com/lucasmarkes/hairline - najlepsze jest tu "create your own" ze skillem "/hairline-create ...". Komenda instalacji: "npx skills add lucasmarkes/hairline"
   2. shaders - https://radiant-shaders.com/ - świetna galeria shaderów. Jeśli twistem albo składnikiem brandu ma być "ładny shader", to jedna z opcji do przejrzenia
   3. better-interface - bardzo dobry, używam codziennie, szczególnie better-animate https://github.com/jakubkrehel/skills
   4. fajnie byłoby też stworzyć skill podobny do hairline, ale do płaskich, symetrycznych ilustracji 2D vector, nowoczesnych patternów / teł. Nie korpo-art ilustracje "szczęśliwych ludzi", tylko techowe gridy itp., jak w tłach Damiana, dopasowane do firmy / produktu
   5. EXTRA THOUGHT O SKILLACH - największa obawa to odpalić je za wcześnie i pozwolić im zdefiniować styl strony, albo za późno i przegapić okazję. Workflow powinien "wyczuć", kiedy jest dobry moment, żeby pomyśleć o danej sekcji z ilustracją z hairline albo flat 2D, albo bez ilustracji, może ze zdjęciem itd. Super byłoby zapytać usera, czy chce przejść fazę designu z skillami czy bez, ALBO! z 2 lub więcej subagentami, które nie komunikują się ze sobą: jeden robi bez skilli, drugi Z skillami, a potem porównujemy output.
   6. UNSLOP świetny skill opisujący jak claude ma odpisywać a moze i pisac, wklejam jego zawartość - BTW robiąc ten punkt ogarnąlem e brakuje w naszym workflow miejsca w ktrym właśnie gdzieś na poczatku pisząc te teksty ustalamy tone of voice i stilo pisania - bardzo wane by teksty na stronach które będziemy z tym robić unikały typowego dla AI pisania (który przy okazji jest wlasnie opisany nizej w skillu - to tez musimy uwzględić)
        "name: unslop
        description: Cut AI tells from any writing.
        # Unslop
        Edit text to remove AI patterns. Scan for the patterns below, then rewrite. Preserve meaning and match the intended tone.

        Rule numbers are stable ids that other skills cite. A removed rule leaves a gap.

        3. No trailing "-ing" phrases that add no fact ("highlighting...", "ensuring...").
        5. No vague attributions ("experts believe"). Name the source or delete.
        7. No AI vocabulary: additionally, crucial, delve, enhance, foster, landscape, pivotal, showcase, testament, underscore, vibrant.
        8. Say "is" or "has", not "serves as", "stands as", "boasts", "features".
        9. No "not just X, but Y". State the point.
        10. Don't force ideas into threes.
        11. One name per thing. Repeat it.
        12. No "from X to Y" unless X and Y sit on a real scale.
        13. No em dashes, en dashes, or hyphens used as dashes, and no parentheses in their place. Use a period or a comma.
        14. A colon goes before a list or an example, never mid-sentence as a connector.
        15. Don't bold every proper noun or acronym.
        16. No bold label and colon that restates its line ("**Performance:** Performance improved..."). A bold lead-in that ends in a period and adds new detail is fine.
        17. Sentence case headings.
        18. No decorative emojis.
        19. Straight quotes.
        20. No chatbot phrases ("I hope this helps!", "Let me know if...").
        22. No praise or agreement openers. Respond directly.
        23. Cut filler. "In order to" becomes "to". Delete "it is important to note that".
        24. One hedge at most: "may".
        25. No generic conclusions. State specific plans or facts.
        26. No abstract metaphor nouns: substrate, wedge, vector, nexus, primitive, harness, surface, scaffolding, paradigm, ratchet, north star, flywheel. Use the concrete word.
        27. Say what it does, not how it feels. Name the mechanism or the number. Cut a sentence that could appear unchanged in another project's docs.
        28. One idea per sentence. Split a sentence the reader has to reread.
        29. Active voice. Name the actor unless it is unknown or doesn't matter.
        30. Cut adverbs or use a stronger verb. Give the number.
        31. Use the plain word: "use", not "utilize" or "leverage".
        32. No metaphor, aphorism, personified code, or figurative verb where a literal phrase exists.
        33. Write whole sentences with their articles and verbs. Spell out arrows and abbreviations."
5. cały ten workflow jest teraz zbudowany wokół firm TECH, więc mimo że mamy różne style / twisty itd., to wciąż nowoczesny, techowy / saas / awwwards-owy typ strony. W przyszłości, jeśli brief będzie o zupełnie innej firmie, np. karma dla psów, workflow powinien zatrzymać usera i wyjaśnić, że jest zbudowany z założeniem, że to tylko dla środowiska tech. Rozszerzę to na inne przypadki w przyszłości.
6. to duży brain dump: zaproponuj zmiany, jeśli jest za ciężki, śmiało dopytaj i utnij, jeśli czegoś brakuje, dopytaj i dodaj. Trzymaj to czysto, dobrze w sensie "engineeringu" jak u Matta Pococka, nie rób skilli / CLAUDE.md za długich i zbyt skomplikowanych, ma działać "czysto": maszyna może być złożona, ale user ma ją łatwo obsługiwać, a ona ma dawać bardzo high-endowe outputy
