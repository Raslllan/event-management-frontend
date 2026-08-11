
interface EventStatusAlertProps {
  isPast: boolean;
  isFull: boolean;
}

export default function EventStatusAlert({ isPast, isFull }: EventStatusAlertProps) {
  return (
    <>
      {isPast && (
        <div className="mt-5 rounded-lg bg-red-100 p-3 text-red-700">
          ❌ This event has already passed.
        </div>
      )}

      {isFull && !isPast && (
        <div className="mt-5 rounded-lg bg-orange-100 p-3 text-orange-700">
          ✅ This event is fully booked.  
        </div>
      )}
    </>
  );
}