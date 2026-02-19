# 001-regras-calculadora.md

## Objetivo
Calcular custo real por KM e definir metas financeiras para motoboys.

## Variáveis e Entradas

### 1. Propriedade
- Tipo: Própria, Financiada, Alugada.
- Custo Mensal (se Financiada/Alugada).

### 2. Uso
- KM Médio Diário (Estimativa para diluir custos fixos).
- Dias Trabalhados por Semana.
- Horas Trabalhadas por Dia.

### 3. Consumo
- Preço Gasolina (R$/L).
- Consumo (KM/L).
- **Fórmula**: `CustoGasolinaKM = PreçoGasolina / Consumo`.

### 4. Manutenção (Custo por KM)
Para cada item (Pneus, Óleo, Relação, Freios, Outros):
- **Fórmula**: `CustoItemKM = PreçoItem / DurabilidadeKM`.
- `CustoManutencaoTotalKM = Soma(CustoItemKM)`.

### 5. Custos Pessoais/Fixos
- Alimentação Diária (R$).
- Plano Celular/Internet Mensal (R$).
- Outros Mensais (R$).
- Seguro/IPVA Anual -> Converter para Mensal (/12).

### 6. Metas
- Renda Líquida Mensal Desejada.

## Cálculos do Dashboard

### A. Custos Fixos por KM
1. `DiasTrabalhadosMes = DiasSemana * 4.3`.
2. `KMTotalMes = KMMedioDiario * DiasTrabalhadosMes`.
3. `CustoFixoMensalTotal = AluguelMoto + Internet + (IPVA/12) + OutrosMensais`.
4. `CustoFixoDiarioTotal = Alimentacao`.
5. `CustoFixoTotalMes = CustoFixoMensalTotal + (CustoFixoDiarioTotal * DiasTrabalhadosMes)`.
6. **`CustoFixoPorKM = CustoFixoTotalMes / KMTotalMes`**.

### B. Custo Total por KM (O NÚMERO MÁGICO)
`CustoTotalKM = CustoGasolinaKM + CustoManutencaoTotalKM + CustoFixoPorKM`.

### C. Metas Brutas (O que cobrar/faturar)
Para sobrar a `RendaLiquidaMensal`:
1. `FaturamentoBrutoNecessarioMes = RendaLiquidaMensal + CustoFixoTotalMes + ( (CustoGasolinaKM + CustoManutencaoTotalKM) * KMTotalMes )`.
2. **`MetaDiaria = FaturamentoBrutoNecessarioMes / DiasTrabalhadosMes`**.
3. **`MetaSemanal = MetaDiaria * DiasSemana`**.
4. **`MetaHora = MetaDiaria / HorasDia`**.

### D. Simulador de Corrida
Entrada: Distancia (KM).
- `CustoCorrida = Distancia * CustoTotalKM`.
- `PrecoSugerido = CustoCorrida / 0.7` (Margem de 30% sobre o preço final, ou Markup 1.43? *Decisão: Margem de Lucro 30% -> Preço = Custo / (1 - 0.3)*). 
