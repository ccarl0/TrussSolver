**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 🏗️ TrussSolver 🏗️

Disegni una struttura piana come quella della traccia d’esame, premi **Calcola** e ottieni lo svolgimento completo con il metodo delle forze: i diagrammi N, T e M, il valore dell’incognita iperstatica e tutti i passaggi dei lavori virtuali.

Risolve anche la sezione: inserisci il profilo disegnato sulla traccia e calcola area, baricentro, momenti d’inerzia e le tensioni σ, τ e von Mises nel punto richiesto.

È pensato per studenti di ingegneria che vogliono controllare i propri conti passo per passo. Funziona nel browser e non richiede installazioni.

Metti una ⭐️ alla repo per rimanere aggiornato!

**È gratis per tutti.** Se ti è stato utile e ti va, puoi [offrirmi un caffè ☕](https://www.paypal.com/paypalme/mattiagottiii)

Hai domande, consigli o ti interessano ripetizioni su materie di Aerospaziale? [Contattami](mailto:mattia2002a@gmail.com?subject=TrussSolver)

| Lo schema che disegni | I diagrammi che ottieni |
| --- | --- |
| ![Schema del tema 1 con vincoli e carichi](tutorial/01-telaio-con-biella/schema.svg) | ![Diagrammi finali di normale, taglio e momento](tutorial/01-telaio-con-biella/diagrammi.svg) |

## Come iniziare

### Telefono e tablet

Dopo la pubblicazione su GitHub Pages, apri [TrussSolver](https://ccarl0.github.io/TrussSolver/) in Safari o Chrome. L’anteprima di File su iPhone e iPad può impedire l’avvio dell’editor.

Tocca un nodo o un’asta e usa **Proprietà** per modificarli. Sposta la tavola con la manina e usa due dita o i pulsanti dello zoom per ingrandire. Scorri fuori dalla tavola per muoverti nella pagina.

### Computer

Per passarlo a uno studente basta [TrussSolver.html](TrussSolver.html). Su GitHub premi **Download raw file** nella pagina del file, poi apri il file scaricato con Chrome. Contiene editor, grafica, solutore ed esempi e funziona offline.

1. **Scarica.** In questa pagina premi **Code → Download ZIP** ed estrai la cartella. Su Windows fai clic destro sullo ZIP e scegli **Estrai tutto**.
2. **Apri.** Fai doppio clic su `index.html`. Questo file contiene stili e script e funziona offline anche copiato da solo.
3. **Prova.** All’avvio trovi il tema 1 già risolto. Dal menu **Modelli** puoi aprire gli altri temi pronti.

In alto a destra scegli la lingua, **Italiano** o **English**.

## Risolvere un tema in sei passi

Scegli **Modelli → Nuovo disegno** e segui l’ordine della traccia.

1. **Nodi.** Con **Nodo** tocca la griglia nei punti con una lettera. Un quadretto vale mezzo b. Poi seleziona ogni nodo e scrivi nel campo **Nome** la lettera che ha sulla traccia.
2. **Aste.** Con **Asta** tocca il primo e poi il secondo nodo, nell’ordine del nome dell’asta: per l’asta CA tocca prima C e poi A.
3. **Vincoli a terra.** Seleziona il nodo e premi **＋ Aggiungi vincolo**, poi scegli il tipo. Un nodo può avere più vincoli, ognuno con le sue molle e i suoi cedimenti.
4. **Cerniere, pattini e carrelli interni.** Seleziona l’asta e in **Collegamenti ai nodi** scegli come si attacca a ciascun estremo.
5. **Carichi.** Forze e coppie sui nodi, carico distribuito ed effetti termici sulle aste.
6. **Calcola.** In **Modello completo** scegli l’incognita indicata dalla traccia, poi premi **Calcola**.

**Seleziona** serve per modificare, **Mano** per spostare la tavola, la freccia curva per annullare. **Salva** scarica il disegno e **Apri** lo ricarica.

## Dalla traccia all’editor

| Sulla traccia | Dove si inserisce |
| --- | --- |
| Carrello, cerniera a terra, incastro, doppio pendolo | Nodo → **Vincoli esterni** → **＋ Aggiungi vincolo** |
| Carrello su piano inclinato a terra | Nodo → vincolo **Carrello su piano inclinato**, con Δx e Δy del piano |
| Cerniera a terra con molla rotazionale, più vincoli sullo stesso nodo | Nodo → aggiungi un vincolo per ciascuno: **Cerniera a terra** e **Blocco della rotazione** con k |
| Cerchio centrato su un nodo: cerniera fra le aste | Asta → **Collegamenti ai nodi** → Cerniera |
| Pattino: due trattini sull’asta o manicotto a U | Asta → **Collegamenti ai nodi** → Pattino |
| Carrello fra due aste, anche con «Piano 1:1» | Asta → **Collegamenti ai nodi** → Carrello. Per il piano 1:1 scrivi Δx = 1 e Δy = 1 |
| Doppio cerchio con k = 3EJ/b: molla rotazionale | Asta → **Molle rotazionali agli estremi** → `3` |
| Molla sotto un vincolo, cedimento v = 3δ | Nodo → **Molle e cedimenti del vincolo** |
| H_A = −3F, V_A, W_A | Nodo → **Carichi nodali** → `-3` |
| H_BA, W_CF: carichi su un’asta precisa | Asta → **Carichi su un solo lato del nodo** |
| q_AB = −q, p_AB | Asta → **Carico uniforme**: q lungo y, p lungo x |
| ε = −b²F/EJ, quadratino sull’asta | Asta → **Deformazioni impresse** → ε = `-1` |
| θ = −bF/EJ, trapezio sull’asta | Asta → **Deformazioni impresse** → θ = `-1` |
| X = W_BC | **Modello completo → Incognita da rilasciare** |
| Sezione, b in mm e F in N | **Modello completo → Sezione e tensioni** |

## Come si scrivono i numeri

Si scrive solo il coefficiente che compare sulla traccia: le unità sono già F, b ed EJ.

| Sulla traccia | Nel campo |
| --- | --- |
| H = −3F | `-3` |
| W = 5Fb | `5` |
| q = −7F/b | `-7` |
| k = 3EJ/b | `3` |
| lunghezza 2b | coordinate che distano `2` |

Tutte le aste dei temi hanno rigidezza EJ, cioè `1`, già impostata. Puoi scrivere frazioni come `3/2` oppure decimali come `1,5`. I risultati sono frazioni: con **Mostra decimali** diventano numeri.

Per le tracce con soli simboli scrivi direttamente il simbolo nel campo: `q`, `-q`, `2W`, `ε`, `θ`, `-δ` per carichi, deformazioni e cedimenti, `K`, `k`, `EA` per le rigidezze. I risultati compaiono anche in forma simbolica, come sulle soluzioni (per esempio `√2 εb − θb² − √2 qb³/(2K) …`), e il valore numerico di ogni simbolo per i diagrammi si sceglie nel pannello **Simboli** del modello. Dettagli in [API.md](API.md#risultati-simbolici).

## Leggere i risultati

| Scheda | Che cosa trovi |
| --- | --- |
| **Azioni interne** | I diagrammi N, T e M della struttura finale, della principale e di servizio. Sotto, le equazioni N(x), T(x) e M(x) dell’asta che scegli |
| **Reazioni** | Ogni asta isolata con le forze ai suoi estremi, e le reazioni dei vincoli |
| **Equilibrio** | Il sistema delle equazioni di equilibrio |
| **Lavori virtuali** | Schema di calcolo, diagrammi M₀ e Mₓ, quadro dei contributi del PLV, integrali svolti e valore di X; spostamento o rotazione di qualsiasi punto con il carico unitario virtuale, il suo quadro e gli integrali |
| **Sezione** | Baricentro, momenti d’inerzia e tensioni σ, τ e von Mises |

Il **tratteggio** accanto a ogni asta indica il lato teso per momento positivo. All’inizio sta a destra di chi percorre l’asta dalla prima alla seconda lettera, come sulle tracce.

## Se qualcosa non torna

| Che cosa vedi | Che cosa controllare |
| --- | --- |
| «Iperstatica · grado 2» ma la traccia ne ha una sola | Manca una cerniera. Un cerchio centrato sul nodo è una cerniera fra le aste, anche se sotto c’è un carrello |
| «Struttura labile» | Manca un vincolo, c’è una cerniera di troppo oppure il pattino è sull’asta sbagliata |
| «Compatibilità singolare» | L’incognita lavora solo assialmente: spunta **Includi la deformabilità assiale** |
| Segni opposti a quelli della soluzione | Verso dell’asta, lato del tratteggio o segno di θ. Il verso si legge dal nome: CA parte da C |
| Incognite con nomi diversi dalla traccia | Rinomina i nodi con le lettere della traccia |
| Frazioni lunghe e poco leggibili | Attiva **Mostra decimali** |

## Temi già pronti

Undici temi d’esame sono già inseriti e confrontati con le soluzioni pubblicate. Ognuno ha una guida passo per passo.

| Tema | Che cosa contiene | Risultato |
| --- | --- | --- |
| [Tema 1](tutorial/01-telaio-con-biella/README.md) · a1905a.053 | Telaio senza vincoli a terra, biella con elongazione termica | W_BC = −13/16 Fb |
| [Tema 2](tutorial/02-telaio-con-molla/README.md) · a1904a.059 | Carrello interno su piano inclinato, molla rotazionale | W_CD = −1/14 Fb |
| [Tema 8](tutorial/08-doppio-pendolo-e-molla/README.md) · a1803a.061 | Doppio pendolo, molla traslazionale, curvatura termica | W_D = −73/66 Fb |
| [Tema 11](tutorial/11-pattini-interni/README.md) · a1601a.001 | Pattini interni, carichi su un lato del nodo | W_AD = 57/31 Fb |
| [Tema 13](tutorial/13-cedimento-imposto/README.md) · a1603a.094 | Cedimento imposto, asta lunga √5 b | H_I = −4/5 F |
| [Tema 14](tutorial/14-molla-e-carrello-inclinato/README.md) · a2103a.002 | Molla traslazionale, carrello interno inclinato, bielle | W_AC = 42/31 Fb |
| [Tema 15](tutorial/15-carrello-inclinato-e-due-molle/README.md) · a2204a.040 | Carrello su piano inclinato, due molle, incognita forza | H_B = 171/275 F |
| [Tema 16](tutorial/16-cedimento-e-carrello-interno/README.md) · a2302b.199 | Cedimento imposto, carrello interno, molla rotazionale | V_G = −27/2 F |
| [Tema 17](tutorial/17-tre-pattini/README.md) · a2504a.020 | Tre pattini interni, due molle, elongazione e curvatura | W_FI = 13/54 Fb |
| [Tema 18](tutorial/18-cedimento-e-sezione-a-punta/README.md) · a2506b.041 | Cedimento imposto, pattini, sezione con il fondo a punta | V_A = −40/19 F |

Sesto modello: [telaio con diagonale AB e molla in I](tutorial/telaio-diagonale-ab/README.md), traccia a2001a.148, con W_FI = −31/63 Fb.

Ogni tema è una traccia di *Esercizi vari su PLV 2009-2026* con le sue lettere, i suoi carichi e l’incognita della soluzione: iperstatica, quadro dei lavori virtuali, diagrammi e verifica della sezione coincidono con i valori pubblicati.

L’[indice dei tutorial](tutorial/README.md) spiega come leggere schemi e segni.

## Che cosa calcola e che cosa no

Telai piani elastici con aste rettilinee, risolti con il metodo delle forze e il principio dei lavori virtuali. Contano la flessione, gli effetti termici, le molle e i cedimenti. La deformabilità assiale è facoltativa e nei temi è spenta.

Non sono previsti carichi distribuiti variabili e sezioni non simmetriche.

## Per assistenti AI e script

Il modello si può scrivere direttamente in JSON e risolvere senza disegnarlo. Nella pagina, ad esempio con Claude in Chrome, basta `TrussSolver.setModel(modello)`; da terminale `node scripts/solve.cjs modello.json`. Il formato, le convenzioni dei segni e tutti i comandi sono in [API.md](API.md). Senza JavaScript si usa **Modello completo → Modello JSON**.

## Per chi vuole guardare il codice

Il progetto è in JavaScript puro, senza pacchetti da installare.

| File | Che cosa fa |
| --- | --- |
| [src/solver.js](src/solver.js) | Equilibrio, vincoli, lavori virtuali e congruenza |
| [src/api.js](src/api.js) e [scripts/solve.cjs](scripts/solve.cjs) | Modello JSON controllato campo per campo e risultati in JSON |
| [src/examples.js](src/examples.js) | I temi del menu Modelli |
| [src/section.js](src/section.js) | Sezione e tensioni |
| [src/numbers.js](src/numbers.js) | Frazioni, radici e decimali |
| [src/i18n.js](src/i18n.js) | Testi in inglese |
| [src/drawing.js](src/drawing.js) e [src/navigation.js](src/navigation.js) | Disegno, diagrammi e zoom |
| [src/report.js](src/report.js) e [src/app.js](src/app.js) | Schede dei risultati ed editor |

Con Node.js 18 o successivo i test si avviano dalla cartella del progetto:

Per lo sviluppo apri `editor.html` per caricare direttamente i sorgenti CSS e JavaScript. Dopo averli modificati rigenera entrambi i file HTML autonomi.

```sh
node scripts/build-standalone.cjs
node --test
```

Confrontano il solutore con casi analitici e gli undici temi d’esame con le soluzioni pubblicate.
