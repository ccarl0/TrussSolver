**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# Temi svolti

Ogni tema si apre dal menu **Modelli** dell’editor oppure con **Apri**, scegliendo il file `modello.json` della sua cartella. Premi **Calcola** e confronta le schede dei risultati con i valori riportati nella guida.

| Tema | Che cosa mostra | Incognita |
| --- | --- | --- |
| [1 · Telaio libero con biella BE](01-telaio-con-biella/README.md) · a1905a.053 | Struttura senza vincoli a terra, elongazione termica, cambio dell’incognita | W_BC = −13/16 Fb |
| [2 · Carrello inclinato e molla rotazionale](02-telaio-con-molla/README.md) · a1904a.059 | Carrello interno su piano inclinato, molla nel PLV, sezione con tratti inclinati | W_CD = −1/14 Fb |
| [8 · Doppio pendolo e molla traslazionale](08-doppio-pendolo-e-molla/README.md) · a1803a.061 | Doppio pendolo a terra, vincolo elastico, curvatura termica | W_D = −73/66 Fb |
| [11 · Pattini interni](11-pattini-interni/README.md) · a1601a.001 | Pattini fra aste, carichi su un lato del nodo | W_AD = 57/31 Fb |
| [13 · Cedimento imposto](13-cedimento-imposto/README.md) · a1603a.094 | Cedimento di un vincolo, incognita forza, lunghezza √5 b | H_I = −4/5 F |
| [Telaio con diagonale AB e molla in I](telaio-diagonale-ab/README.md) · a2001a.148 | Carrello interno verticale, pattini, molla rotazionale, curvatura termica | W_FI = −31/63 Fb |
| [14 · Molla in E e carrello inclinato in F](14-molla-e-carrello-inclinato/README.md) · a2103a.002 | Molla traslazionale, carrello interno inclinato, bielle | W_AC = 42/31 Fb |
| [15 · Carrello inclinato in H e due molle](15-carrello-inclinato-e-due-molle/README.md) · a2204a.040 | Carrello su piano inclinato, due molle, incognita forza | H_B = 171/275 F |
| [16 · Cedimento in F e carrello interno in C](16-cedimento-e-carrello-interno/README.md) · a2302b.199 | Cedimento imposto, carrello interno, molla rotazionale | V_G = −27/2 F |
| [17 · Tre pattini interni e due molle](17-tre-pattini/README.md) · a2504a.020 | Tre pattini interni, due molle, elongazione e curvatura | W_FI = 13/54 Fb |
| [18 · Cedimento in G, pattini e sezione a punta](18-cedimento-e-sezione-a-punta/README.md) · a2506b.041 | Cedimento imposto, pattini, sezione con il fondo a punta | V_A = −40/19 F |

Ogni tema è una traccia di *Esercizi vari su PLV 2009-2026*: lettere, carichi, incognita e sezione sono quelli della traccia, e ogni guida riporta i valori della soluzione pubblicata.

## Come leggere schemi e risultati

- $F$ è la forza di riferimento, $b$ la lunghezza di riferimento ed $EJ$ la rigidezza flessionale. $W=Fb$ è la coppia di riferimento e $q=F/b$ il carico distribuito di riferimento.
- La doppia lettera di un’asta indica il verso di percorrenza: su CA l’ascissa $x$ parte da C e cresce verso A.
- Il tratteggio sta a destra di chi percorre l’asta e identifica il lembo teso per **momento positivo**. Il diagramma del momento si disegna sul lembo teso.
- $W_{AB}$ è la coppia che il nodo A trasmette all’asta AB, positiva se antioraria. $H$ e $V$ sono positive verso destra e verso l’alto.
- Le ordinate dei diagrammi sono multipli di $F$ per normale e taglio e di $Fb$ per il momento.

Nella scheda **Lavori virtuali** il quadro dei contributi riporta ogni asta letta dai due estremi, per esempio CA e AC. Le due righe descrivono lo stesso diagramma e danno lo stesso integrale.

[Torna al progetto](../README.md)
