import Counter from '../components/Counter';

export default function CounterPage() {
  return (
    <main>
      <h1>Counters</h1>
      {/* Same component, two instances, different props */}
      <Counter label="Counter A (+1)" step={1} color="seagreen" />
      <Counter label="Counter B (+2)" step={2} color="crimson" />
    </main>
  );
}
