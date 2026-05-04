import { useEffect, useState } from "react";
import { getGuests, getGuest } from "./guests";

export default function App() {
  const [guestId, setGuestId] = useState(null);

  return (
    <>
      <h1>Guests</h1>
      <GuestList setGuestId={setGuestId} />
      <GuestDetails guestId={guestId} />
    </>
  );
}

function GuestList({ setGuestId }) {
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    const syncGuests = async () => {
      const data = await getGuests();
      setGuests(data);
    };
    syncGuests();
  }, []);

  return (
    <ul className="guests">
      {guests.map((guest) => (
        <li key={guest.id} onClick={() => setGuestId(guest.id)}>
          {guest.name} — {guest.email}
        </li>
      ))}
    </ul>
  );
}

function GuestDetails({ guestId }) {
  const [guest, setGuest] = useState(null);

  useEffect(() => {
    const syncGuest = async () => {
      if (!guestId) return;
      const data = await getGuest(guestId);
      setGuest(data);
    };
    syncGuest();
  }, [guestId]);

  if (!guest) {
    return <p>Select a guest to see more details.</p>;
  }

  return (
    <article className="guest">
      <h2>
        {guest.name} #{guest.id}
      </h2>
      <p>Email: {guest.email}</p>
      <p>Phone: {guest.phone}</p>
      <p>Job: {guest.job}</p>
      <p>Bio: {guest.bio}</p>
    </article>
  );
}
