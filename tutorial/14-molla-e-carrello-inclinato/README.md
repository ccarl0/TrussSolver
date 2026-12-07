**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 14 · Molla in E e carrello inclinato in F

Scegli **Modelli → Tema 14** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a2103a.002** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con bielle BD e BE, carrello con molla in E e carrello interno inclinato in F](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli: carrello orizzontale contro la parete in A, carrello verticale in B, carrello verticale in E con molla $k_E=4EJ/b^3$.
- Carrello interno in F: l’asta BF ha in F cerniera e scorrimento sul piano 1:1 della traccia (Piano FB), direzione $(1,1)$.
- Molla rotazionale $k_{CA}=4EJ/b$ fra l’asta CA e il nodo C. BD e BE sono **Bielle**. Cerniere in B sulle aste AB e BF, in D sulle aste CD e DE, in E sulle aste DE ed EF.
- Carichi: $H_C=-F$, $W_F=-W$, $W_{DE}=-W$ all’estremo D dell’asta DE, $q_{AB}=-q$ e curvatura $\theta_{CA}=-bF/EJ$.
- Incognita della soluzione: $X=W_{AC}$, la coppia del nodo A sull’asta CA.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 1/3 | 2/3 |
| CA | −1 | 1 |
| CD | −4/3 | 2/3 |
| CA, molla | −1/2 | 1/4 |
| CA, curvatura | −1 | 0 |
| **Totale** | **−7/2** | **31/12** |

$$
X=W_{AC}=\frac{42}{31}Fb.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | −3 | 42/31 | 0 |
| CA | 10/31 | −20/31 | 42/31 |
| DB | 21/31 | 0 | 0 |
| CD | 3 | 20/31 | 0 |
| EF | 1/2 | 0 | −1/2 |
| BF | −1/2 | 0 | −1/2 |
| BE | −5√2/2 | 0 | 0 |
| DE | 3 | 1 | 0 |

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione D della trave DE, con il lembo inferiore sul tratteggio: con $b=570$ mm e $F=4040$ N valgono $N=12 120$ N, $T=−4040$ N e $M=2 302 800$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 980 mm² |
| $y_g$ | 40,42 mm |
| $J_u$ | 449 357 mm⁴ |
| $S^*$ nel punto a $y=11$ mm | 6 308 mm³ |
| $\sigma_m$ | 219,5 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | 163,2 e 8,102 N/mm² |
| von Mises nel punto * | 163,8 N/mm² |

[Indice dei tutorial](../README.md)
