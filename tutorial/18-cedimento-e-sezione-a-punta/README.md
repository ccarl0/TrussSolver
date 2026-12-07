**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 18 · Cedimento in G, pattini e sezione a punta

Scegli **Modelli → Tema 18** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a2506b.041** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con cedimento in G, pattini in D, E e H, molle in F e in H](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli: carrello verticale in A, carrelli orizzontali in C e in I, carrello orizzontale con molla $k_F=4EJ/b^3$ in F, carrello verticale in G con cedimento imposto $v_G=-\delta$ (`uy: -1`).
- Pattini che scorrono lungo l’asta: in D sull’asta GD, in E sull’asta EC, in H sull’asta HI. Molla rotazionale $k_{HG}=4EJ/b$ fra l’asta GH e il nodo H.
- Cerniere in A sulle aste AB e DA, in F sulle aste DF e HF, in G sulle aste GD e GH, in I sulle aste IE e HI.
- Carichi: $V_I=4F$, $V_F=-F$, $V_C=-F$, $p_{DA}=-q$, $\varepsilon_{GH}=-b^2F/EJ$ e $\theta_{GD}=-bF/EJ$.
- La sezione della trave DA ha il fondo a punta: il profilo parte da larghezza zero, `[[0, 0], [9, 72], ...]`.
- Incognita della soluzione: $X=V_A$.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^3/EJ$ | $f$ in $b^3/EJ$ |
| --- | ---: | ---: |
| DF | −1/3 | 1/3 |
| GD | 2 | 1/3 |
| HF | 2 | 1/3 |
| GH | 2/3 | 1/3 |
| GD, curvatura | 1/2 | 0 |
| GH, molla | 1/2 | 1/4 |
| GH, elongazione | −1 | 0 |
| VG, cedimento | −1 | 0 |
| **Totale** | **10/3** | **19/12** |

$$
X=V_{A}=-\frac{40}{19}F.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 15/2 | 0 | 1 |
| BC | 15/2 | 1 | 2 |
| DA | −59/19 | −7 | 0 |
| EC | 0 | −1 | −2 |
| DF | −395/38 | 59/19 | 0 |
| GD | 0 | 0 | −74/19 |
| HF | −78/19 | −74/19 | 0 |
| IE | 0 | 0 | −1 |
| GH | 74/19 | 0 | 2/19 |
| HI | 0 | 4 | 0 |

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione D della trave DA, con il lembo inferiore sul tratteggio: con $b=890$ mm e $F=1270$ N valgono $N=−3 944$ N, $T=8255$ N e $M=−7 912 100$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 2 934 mm² |
| $y_g$ | 34,84 mm |
| $J_u$ | 1 736 406 mm⁴ |
| $S^*$ nel punto a $y=61$ mm | 25 557 mm³ |
| $\sigma_m$ | 209,0 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | 117,9 e 6,750 N/mm² |
| von Mises nel punto * | 118,4 N/mm² |

[Indice dei tutorial](../README.md)
