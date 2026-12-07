**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 8 · Doppio pendolo e molla traslazionale

Scegli **Modelli → Tema 8** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a1803a.061** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con asta inclinata AB, doppio pendolo in D e carrello con molla in E](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli: carrello a terra in A, doppio pendolo in D che scorre in orizzontale (**Doppio pendolo**, reazioni V e W), carrello contro la parete in E con molla $k_E=4EJ/b^3$.
- L’asta AB, lunga $5b$, ha la curvatura termica $\theta_{AB}=-bF/EJ$, positiva se convessa a destra andando da A.
- Cerniere in C sull’asta FC, in E sulle aste DE e HE, in G sull’asta FG.
- Carichi: $H_{AB}=-4F$ all’estremo A di AB, $W_F=-W$ e $q_{GH}=-q$.
- Incognita della soluzione: $X=W_D$, la coppia del doppio pendolo.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 15/4 | 5/12 |
| BC | 25/8 | 19/24 |
| CD | −31/12 | 37/24 |
| AB, curvatura | −5/4 | 0 |
| **Totale** | **73/24** | **11/4** |

$$
X=W_{D}=-\frac{73}{66}Fb.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 3879/880 | 0 | 521/132 |
| BC | 4 | 521/132 | −7/88 |
| CD | 37/10 | −7/88 | −152/33 |
| DE | 37/10 | −7/2 | 0 |
| FC | 1/4 | 3/2 | 0 |
| FG | 3/10 | −1/2 | 0 |
| GH | 3/10 | 0 | −3/2 |
| HE | 7/4 | −3/2 | 0 |

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione D della trave DE, con il lembo inferiore sul tratteggio: con $b=180$ mm e $F=2330$ N valgono $N=8 621$ N, $T=4077,5$ N e $M=−1 467 900$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 840 mm² |
| $y_g$ | 18,55 mm |
| $J_u$ | 261 182 mm⁴ |
| $S^*$ nel punto a $y=45$ mm | 4 355 mm³ |
| $\sigma_m$ | 209,5 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | 158,9 e 11,33 N/mm² |
| von Mises nel punto * | 160,1 N/mm² |

[Indice dei tutorial](../README.md)
