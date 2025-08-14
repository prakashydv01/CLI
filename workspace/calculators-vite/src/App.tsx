import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <div className="card">
      <h2>Welcome</h2>
      <p>Select a calculator from the navigation.</p>
    </div>
  )
}

function BasicCalculator() {
  return <CalculatorBasic />
}

function BmiCalculator() {
  return <CalculatorBmi />
}

function TipCalculator() {
  return <CalculatorTip />
}

function LoanCalculator() {
  return <CalculatorLoan />
}

function UnitConverter() {
  return <ConverterUnits />
}

function App() {
  return (
    <>
      <header>
        <h1>Multi Calculator</h1>
        <nav style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/basic">Basic</NavLink>
          <NavLink to="/bmi">BMI</NavLink>
          <NavLink to="/tip">Tip</NavLink>
          <NavLink to="/loan">Loan</NavLink>
          <NavLink to="/units">Units</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/basic" element={<BasicCalculator />} />
        <Route path="/bmi" element={<BmiCalculator />} />
        <Route path="/tip" element={<TipCalculator />} />
        <Route path="/loan" element={<LoanCalculator />} />
        <Route path="/units" element={<UnitConverter />} />
      </Routes>
    </>
  )
}

export default App

import { useMemo, useState } from 'react'

function Section({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h2 style={{ marginBottom: '0.5rem' }}>{title}</h2>
      {children}
    </section>
  )
}

function InputRow({ label, children }: { label: string, children: React.ReactNode }) {
  return (
    <label style={{ display: 'grid', gap: '0.5rem', marginBottom: '0.75rem' }}>
      <span style={{ fontWeight: 600 }}>{label}</span>
      {children}
    </label>
  )
}

function NumberInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="number"
      inputMode="decimal"
      step="any"
      {...props}
      style={{ padding: '0.5rem 0.75rem', borderRadius: 8, border: '1px solid #555', ...props.style }}
    />
  )
}

function ResultBox({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: '1rem', border: '1px dashed #777', borderRadius: 8, marginTop: '0.5rem' }}>{children}</div>
  )
}

function CalculatorBasic() {
  const [a, setA] = useState<number | ''>('')
  const [b, setB] = useState<number | ''>('')
  const [op, setOp] = useState<'+' | '-' | '*' | '/'>('+')

  const value = useMemo(() => {
    if (a === '' || b === '') return ''
    const x = Number(a)
    const y = Number(b)
    switch (op) {
      case '+': return x + y
      case '-': return x - y
      case '*': return x * y
      case '/': return y === 0 ? '∞' : x / y
    }
  }, [a, b, op])

  return (
    <div className="card">
      <Section title="Basic Calculator">
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <InputRow label="First number">
            <NumberInput value={a} onChange={(e) => setA(e.target.value === '' ? '' : Number(e.target.value))} />
          </InputRow>
          <InputRow label="Operator">
            <select value={op} onChange={(e) => setOp(e.target.value as any)} style={{ padding: '0.5rem 0.75rem', borderRadius: 8, border: '1px solid #555' }}>
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>
          </InputRow>
          <InputRow label="Second number">
            <NumberInput value={b} onChange={(e) => setB(e.target.value === '' ? '' : Number(e.target.value))} />
          </InputRow>
          <ResultBox>
            <strong>Result: </strong>{value === '' ? '—' : value}
          </ResultBox>
        </div>
      </Section>
    </div>
  )
}

function CalculatorBmi() {
  const [heightCm, setHeightCm] = useState<number | ''>('')
  const [weightKg, setWeightKg] = useState<number | ''>('')

  const bmi = useMemo(() => {
    if (heightCm === '' || weightKg === '') return ''
    const h = Number(heightCm) / 100
    const w = Number(weightKg)
    const value = w / (h * h)
    return Number.isFinite(value) ? value : ''
  }, [heightCm, weightKg])

  const category = useMemo(() => {
    if (bmi === '') return ''
    if (bmi < 18.5) return 'Underweight'
    if (bmi < 25) return 'Normal'
    if (bmi < 30) return 'Overweight'
    return 'Obesity'
  }, [bmi])

  return (
    <div className="card">
      <Section title="BMI Calculator">
        <InputRow label="Height (cm)">
          <NumberInput value={heightCm} onChange={(e) => setHeightCm(e.target.value === '' ? '' : Number(e.target.value))} />
        </InputRow>
        <InputRow label="Weight (kg)">
          <NumberInput value={weightKg} onChange={(e) => setWeightKg(e.target.value === '' ? '' : Number(e.target.value))} />
        </InputRow>
        <ResultBox>
          <div><strong>BMI: </strong>{bmi === '' ? '—' : bmi.toFixed(1)}</div>
          <div><strong>Category: </strong>{category || '—'}</div>
        </ResultBox>
      </Section>
    </div>
  )
}

function CalculatorTip() {
  const [bill, setBill] = useState<number | ''>('')
  const [tipPercent, setTipPercent] = useState<number>(15)
  const [people, setPeople] = useState<number>(1)

  const tip = useMemo(() => bill === '' ? 0 : Number(bill) * (tipPercent / 100), [bill, tipPercent])
  const total = useMemo(() => (bill === '' ? 0 : Number(bill)) + tip, [bill, tip])
  const perPerson = useMemo(() => people > 0 ? total / people : 0, [total, people])

  return (
    <div className="card">
      <Section title="Tip Calculator">
        <InputRow label="Bill amount">
          <NumberInput value={bill} onChange={(e) => setBill(e.target.value === '' ? '' : Number(e.target.value))} />
        </InputRow>
        <InputRow label="Tip (%)">
          <input type="range" min={0} max={50} value={tipPercent} onChange={(e) => setTipPercent(Number(e.target.value))} />
          <div>{tipPercent}%</div>
        </InputRow>
        <InputRow label="People">
          <NumberInput value={people} onChange={(e) => setPeople(Number(e.target.value) || 1)} />
        </InputRow>
        <ResultBox>
          <div><strong>Tip: </strong>{tip.toFixed(2)}</div>
          <div><strong>Total: </strong>{total.toFixed(2)}</div>
          <div><strong>Per person: </strong>{perPerson.toFixed(2)}</div>
        </ResultBox>
      </Section>
    </div>
  )
}

function CalculatorLoan() {
  const [principal, setPrincipal] = useState<number | ''>('')
  const [annualRate, setAnnualRate] = useState<number | ''>('')
  const [years, setYears] = useState<number | ''>('')

  const monthly = useMemo(() => {
    if (principal === '' || annualRate === '' || years === '') return ''
    const P = Number(principal)
    const r = Number(annualRate) / 100 / 12
    const n = Number(years) * 12
    if (r === 0) return (P / n).toFixed(2)
    const m = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    return m.toFixed(2)
  }, [principal, annualRate, years])

  return (
    <div className="card">
      <Section title="Loan Calculator">
        <InputRow label="Principal">
          <NumberInput value={principal} onChange={(e) => setPrincipal(e.target.value === '' ? '' : Number(e.target.value))} />
        </InputRow>
        <InputRow label="Annual rate (%)">
          <NumberInput value={annualRate} onChange={(e) => setAnnualRate(e.target.value === '' ? '' : Number(e.target.value))} />
        </InputRow>
        <InputRow label="Term (years)">
          <NumberInput value={years} onChange={(e) => setYears(e.target.value === '' ? '' : Number(e.target.value))} />
        </InputRow>
        <ResultBox>
          <div><strong>Monthly payment: </strong>{monthly === '' ? '—' : monthly}</div>
        </ResultBox>
      </Section>
    </div>
  )
}

function ConverterUnits() {
  const [meters, setMeters] = useState<number | ''>('')
  const [kilograms, setKilograms] = useState<number | ''>('')

  const feet = useMemo(() => meters === '' ? '' : (Number(meters) * 3.28084).toFixed(2), [meters])
  const pounds = useMemo(() => kilograms === '' ? '' : (Number(kilograms) * 2.20462).toFixed(2), [kilograms])

  return (
    <div className="card">
      <Section title="Unit Converter">
        <InputRow label="Meters to Feet">
          <NumberInput value={meters} onChange={(e) => setMeters(e.target.value === '' ? '' : Number(e.target.value))} />
          <ResultBox>
            <div><strong>Feet: </strong>{feet || '—'}</div>
          </ResultBox>
        </InputRow>
        <InputRow label="Kilograms to Pounds">
          <NumberInput value={kilograms} onChange={(e) => setKilograms(e.target.value === '' ? '' : Number(e.target.value))} />
          <ResultBox>
            <div><strong>Pounds: </strong>{pounds || '—'}</div>
          </ResultBox>
        </InputRow>
      </Section>
    </div>
  )
}
