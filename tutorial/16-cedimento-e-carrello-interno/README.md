**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 16 · Cedimento in F e carrello interno in C

Scegli **Modelli → Tema 16** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a2302b.199** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con cedimento imposto in F, carrello interno in C e molla rotazionale in I](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli: cerniera a terra in F con cedimento verticale imposto $v_F=7\delta=7b^3F/EJ$ (`uy: 7`), carrello verticale in G, cerniera a terra in J.
- Carrello interno in C: l’asta CB ha in C cerniera e scorrimento orizzontale. Molla rotazionale $k_{IJ}=5EJ/b$ fra l’asta IJ e il nodo I.
- Cerniere in A sulle aste FA e GA, in H sulle aste HG ed EH, in C sull’asta DC, in J sull’asta IJ.
- Carichi: $H_D=-4F$, $W_E=-3W$, $q_{CB}=2q$ e curvatura $\theta_{HG}=9bF/EJ$.
- Incognita della soluzione: $X=V_G$.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^3/EJ$ | $f$ in $b^3/EJ$ |
| --- | ---: | ---: |
| GA | 0 | 1/12 |
| HG | 0 | 1/12 |
| EH | 0 | 1/12 |
| IE | 2 | 1/4 |
| IJ | 1/2 | 1/12 |
| HG, curvatura | 9/4 | 0 |
| IJ, molla | 3/10 | 1/20 |
| VF, cedimento | 7/2 | 0 |
| **Totale** | **171/20** | **19/30** |

$$
X=V_{G}=-\frac{27}{2}F.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | −1 | −2 | −2 |
| CB | 0 | 0 | 2 |
| DC | 0 | −6 | 0 |
| ED | 3 | −2 | −6 |
| FA | −31/4 | 0 | −2 |
| GA | −2 | −27/4 | 0 |
| HG | −2 | 0 | −27/4 |
| EH | −2 | 27/4 | 0 |
| IE | −15/4 | 15/4 | 7/4 |
| IJ | −2 | −15/4 | 0 |

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione D della trave ED, con il lembo inferiore sul tratteggio: con $b=930$ mm e $F=440$ N valgono $N=1 320$ N, $T=−1760,0$ N e $M=−2 455 200$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 972 mm² |
| $y_g$ | 31,31 mm |
| $J_u$ | 321 252 mm⁴ |
| $S^*$ nel punto a $y=10$ mm | 5 196 mm³ |
| $\sigma_m$ | −238,0 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | −161,5 e 2,372 N/mm² |
| von Mises nel punto * | 161,6 N/mm² |

[Indice dei tutorial](../README.md)
