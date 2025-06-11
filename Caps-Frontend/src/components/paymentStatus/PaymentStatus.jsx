export default function PaymentStatus({ statusText }) {
  return (
    <div className="flex items-center justify-center h-screen">
      <h2 className="text-xl font-semibold">{statusText}</h2>
    </div>
  );
}
