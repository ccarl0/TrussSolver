**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# Telaio con diagonale AB e molla in I

Scegli **Modelli → Telaio con diagonale AB e molla in I** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a2001a.148** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con diagonale AB, pattino in D, molla rotazionale e pattino fra I e G](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli: cerniera a terra in H, carrelli verticali in C, in I e in E.
- La diagonale AB, lunga $\sqrt5\,b$, è incernierata in A e ha in B un carrello interno che scorre in verticale: trasmette solo una forza orizzontale.
- Pattino in D sull’asta CD, che scorre di traverso all’asta. Cerniere in A sull’asta AC, in F sull’asta AF, in H sull’asta HF, in E sulle aste DE e GE.
- Molla rotazionale $k_{IG}=EJ/b$ in I e pattino in G che scorre lungo l’asta IG.
- Carichi: $H_A=-F$, $W_D=-W$, $q_{DE}=-q$ e curvatura $\theta_{FI}=-bF/EJ$.
- Incognita della soluzione: $X=W_{FI}$.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| HF | 0 | 1/3 |
| FI | 7/3 | 26/3 |
| IG | 1 | 3 |
| FI, curvatura | 4 | 0 |
| IG, molla | 3 | 9 |
| **Totale** | **31/3** | **21** |

$$
X=W_{FI}=-\frac{31}{63}Fb.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 2√5/5 | −1 | 0 |
| AC | −1 | 0 | 1/2 |
| CD | −1 | 1/2 | 1/2 |
| DE | 0 | 1/2 | 0 |
| AF | −1/2 | 1 | 0 |
| DB | 0 | 1 | 0 |
| GE | 10/21 | 0 | 0 |
| HF | −1 | 0 | 31/63 |
| FI | 0 | 31/63 | 10/21 |
| IG | 0 | 10/21 | 0 |

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione D della trave DB, con il lembo inferiore sul tratteggio: con $b=930$ mm e $F=3570$ N valgono $N=0$ N, $T=−3570,0$ N e $M=3 320 100$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 1 190 mm² |
| $y_g$ | 24,42 mm |
| $J_u$ | 572 929 mm⁴ |
| $S^*$ nel punto a $y=49$ mm | 9 755 mm³ |
| $\sigma_m$ | −229,4 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | −142,5 e 8,683 N/mm² |
| von Mises nel punto * | 143,2 N/mm² |

[Indice dei tutorial](../README.md)
