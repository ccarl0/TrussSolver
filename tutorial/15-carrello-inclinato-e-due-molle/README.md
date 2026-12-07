**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 15 · Carrello inclinato in H e due molle

Scegli **Modelli → Tema 15** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a2204a.040** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con carrello su piano inclinato in H, molle in C e in F, bielle BD ed EA](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli: carrello orizzontale in B, carrello verticale in C con molla $k_C=4EJ/b^3$, carrello orizzontale in F con molla $k_F=4EJ/b^3$, carrello su piano inclinato 1:1 in H (`roller`, `dx: 1, dy: 1`).
- BD ed EA sono **Bielle**. Cerniere in B sull’asta AB, in D sull’asta CD, in E sulle aste FE ed EC, in G sulle aste FG e GH.
- Carichi: $H_E=-F$, $V_D=-4F$, $p_{AB}=-q$ orizzontale verso sinistra e curvatura $\theta_{FE}=-bF/EJ$.
- Incognita della soluzione: $X=H_B$, una forza: il quadro dei lavori virtuali è in $Fb^3/EJ$.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^3/EJ$ | $f$ in $b^3/EJ$ |
| --- | ---: | ---: |
| AB | 10/3 | 8/3 |
| FG | −9 | 9 |
| GH | −1/3 | 1/3 |
| FE | −6 | 6 |
| HA | 2 | 14/3 |
| FE, curvatura | −3 | 0 |
| VC, molla | −5/4 | 1/4 |
| **Totale** | **−57/4** | **275/12** |

$$
X=H_{B}=\frac{171}{275}F.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 0 | 892/275 | 0 |
| CD | 2 | 4 | 0 |
| DB | 2 | 0 | 0 |
| EA | −669/275 | 0 | 0 |
| FG | 394/275 | 312/275 | 0 |
| GH | 394/275 | 0 | −104/275 |
| FE | −104/275 | −312/275 | 0 |
| HA | 0 | −104/275 | 892/275 |
| EC | −104/275 | 0 | 4 |

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione C della trave CD, con il lembo inferiore sul tratteggio: con $b=280$ mm e $F=3030$ N valgono $N=6 060$ N, $T=−12120$ N e $M=3 393 600$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 1 736 mm² |
| $y_g$ | 35,68 mm |
| $J_u$ | 616 553 mm⁴ |
| $S^*$ nel punto a $y=15$ mm | 11 540 mm³ |
| $\sigma_m$ | 199,9 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | 117,3 e 16,20 N/mm² |
| von Mises nel punto * | 120,6 N/mm² |

[Indice dei tutorial](../README.md)
