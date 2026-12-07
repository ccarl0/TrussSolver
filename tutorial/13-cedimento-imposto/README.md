**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 13 · Cedimento imposto e asta inclinata

Scegli **Modelli → Tema 13** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a1603a.094** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con cedimento imposto in I, carrello interno in F e asta inclinata FE](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli: carrello verticale in G, carrello contro la parete in H, cerniera a terra in I con cedimento verticale imposto $v_I=8\delta=8b^3F/EJ$, cioè `uy: 8`.
- Cerniera in B sull’asta BC. L’asta inclinata FE, lunga $\sqrt5\,b$, ha in F un carrello interno: cerniera e scorrimento orizzontale.
- Carichi: $V_A=-6F$, $W_H=-4W$, $p_{BC}=3q$ orizzontale verso destra e curvatura $\theta_{GH}=bF/EJ$.
- Incognita della soluzione: $X=H_I$, una forza: il quadro dei lavori virtuali è in $Fb^3/EJ$.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^3/EJ$ | $f$ in $b^3/EJ$ |
| --- | ---: | ---: |
| GH | 41/12 | 1/6 |
| HF | 0 | 1/12 |
| FI | −7/12 | 1/6 |
| GH, curvatura | −1/2 | 0 |
| VI, cedimento | −2 | 0 |
| **Totale** | **1/3** | **5/12** |

$$
X=H_{I}=-\frac{4}{5}F.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 0 | 0 | −12 |
| BC | 3/4 | 0 | 3/2 |
| CD | 0 | 3/2 | 0 |
| DE | 0 | 0 | −3/2 |
| FE | −3√5/20 | 0 | 3/2 |
| BG | −21/4 | −12 | −9 |
| GH | −3 | −9 | −107/20 |
| HF | −73/40 | −27/20 | −43/20 |
| FI | −4/5 | −43/20 | 0 |

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione B della trave AB, con il lembo inferiore sul tratteggio: con $b=440$ mm e $F=560$ N valgono $N=0$ N, $T=−3360$ N e $M=−2 956 800$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 1 044 mm² |
| $y_g$ | 25,73 mm |
| $J_u$ | 366 752 mm⁴ |
| $S^*$ nel punto a $y=7$ mm | 6 777 mm³ |
| $\sigma_m$ | 236,0 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | −151,0 e 5,174 N/mm² |
| von Mises nel punto * | 151,3 N/mm² |

[Indice dei tutorial](../README.md)
