import WhatsAppButton from "./WhatsAppButton";

export default function DealerCard({ dealer }) {
  if (!dealer) return null;

  return (
    <div className="rounded-lg border border-gray-100 bg-white p-5">
      <h3 className="font-semibold text-gray-900">{dealer.name}</h3>
      {dealer.agency_name && (
        <p className="text-sm text-gray-500">{dealer.agency_name}</p>
      )}

      <div className="mt-3 space-y-1 text-sm text-gray-600">
        {dealer.phone && <p>Phone: {dealer.phone}</p>}
        {dealer.email && <p>Email: {dealer.email}</p>}
      </div>

      <div className="mt-4">
        <WhatsAppButton phone={dealer.whatsapp || dealer.phone} />
      </div>
    </div>
  );
}
